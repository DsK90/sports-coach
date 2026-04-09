"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { applyWorkoutCompletionRewardsTx } from "@/lib/gamification-award";
import prisma from "@/lib/prisma";
import type { PainZone } from "@prisma/client";

export async function startWorkoutFromPlan(planId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  const plan = await prisma.workoutPlan.findFirst({
    where: { id: planId, userId: session.user.id },
    include: { exercises: { orderBy: { sortOrder: "asc" } } },
  });
  if (!plan) throw new Error("Plan nicht gefunden");

  const ws = await prisma.$transaction(async (tx) => {
    const w = await tx.workoutSession.create({
      data: {
        userId: session.user.id,
        planId: plan.id,
        status: "IN_PROGRESS",
      },
    });
    for (const pe of plan.exercises) {
      await tx.workoutSessionExercise.create({
        data: {
          sessionId: w.id,
          exerciseId: pe.exerciseId,
          sortOrder: pe.sortOrder,
        },
      });
    }
    return w;
  });
  revalidatePath("/dashboard");
  return ws.id;
}

export async function logWorkoutSet(opts: {
  sessionExerciseId: string;
  setIndex: number;
  reps?: number | null;
  weightKg?: number | null;
  durationSec?: number | null;
  rpe?: number | null;
}) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  const se = await prisma.workoutSessionExercise.findFirst({
    where: { id: opts.sessionExerciseId, session: { userId: session.user.id } },
  });
  if (!se) throw new Error("Übung nicht gefunden");

  await prisma.workoutSet.upsert({
    where: {
      sessionExerciseId_setIndex: {
        sessionExerciseId: opts.sessionExerciseId,
        setIndex: opts.setIndex,
      },
    },
    create: {
      sessionExerciseId: opts.sessionExerciseId,
      setIndex: opts.setIndex,
      reps: opts.reps ?? null,
      weightKg: opts.weightKg ?? null,
      durationSec: opts.durationSec ?? null,
      rpe: opts.rpe ?? null,
      completedAt: new Date(),
    },
    update: {
      reps: opts.reps ?? null,
      weightKg: opts.weightKg ?? null,
      durationSec: opts.durationSec ?? null,
      rpe: opts.rpe ?? null,
      completedAt: new Date(),
    },
  });

  await prisma.workoutSessionExercise.update({
    where: { id: opts.sessionExerciseId },
    data: { completed: true },
  });
}

export async function finishWorkoutSession(
  sessionId: string,
  extra?: {
    perceivedDifficulty?: number;
    notes?: string;
    painAfter?: PainZone[];
  },
) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  const userId = session.user.id;

  const applied = await prisma.$transaction(async (tx) => {
    const updated = await tx.workoutSession.updateMany({
      where: {
        id: sessionId,
        userId,
        status: "IN_PROGRESS",
      },
      data: {
        status: "COMPLETED",
        endedAt: new Date(),
        perceivedDifficulty: extra?.perceivedDifficulty,
        notes: extra?.notes,
        painZonesAfter: extra?.painAfter ?? [],
      },
    });

    if (updated.count === 0) {
      const exists = await tx.workoutSession.findFirst({
        where: { id: sessionId, userId },
        select: { id: true },
      });
      if (!exists) throw new Error("Session nicht gefunden");
      return false;
    }

    await tx.adaptationDecisionLog.create({
      data: {
        userId,
        sessionId,
        source: "HEURISTIC",
        decision: { type: "session_completed", sessionId },
      },
    });

    await applyWorkoutCompletionRewardsTx(tx, userId, sessionId);
    return true;
  });

  if (applied) {
    revalidatePath("/dashboard");
    revalidatePath("/history");
  }
}
