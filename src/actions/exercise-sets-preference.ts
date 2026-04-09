"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { clampSetsPerExercise } from "@/lib/training-preferences";

function todayRange() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start, end };
}

export async function saveExercisePreferredSetsAction(
  sessionId: string,
  exerciseId: string,
  rawSets: number,
): Promise<{ ok?: true; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "Nicht angemeldet." };

  const sets = clampSetsPerExercise(rawSets);

  const ws = await prisma.workoutSession.findFirst({
    where: { id: sessionId, userId: session.user.id },
    select: { exercises: { select: { exerciseId: true } } },
  });
  if (!ws) return { error: "Training nicht gefunden." };
  if (!ws.exercises.some((e) => e.exerciseId === exerciseId)) {
    return { error: "Übung gehört nicht zu dieser Session." };
  }

  const { start, end } = todayRange();
  const planIds = (
    await prisma.workoutPlan.findMany({
      where: {
        userId: session.user.id,
        scheduledFor: { gte: start, lt: end },
      },
      select: { id: true },
    })
  ).map((p) => p.id);

  await prisma.$transaction([
    prisma.userExerciseSetsPreference.upsert({
      where: {
        userId_exerciseId: {
          userId: session.user.id,
          exerciseId,
        },
      },
      create: {
        userId: session.user.id,
        exerciseId,
        preferredSets: sets,
      },
      update: { preferredSets: sets },
    }),
    ...(planIds.length
      ? [
          prisma.workoutPlanExercise.updateMany({
            where: { planId: { in: planIds }, exerciseId },
            data: { targetSets: sets },
          }),
        ]
      : []),
  ]);

  revalidatePath("/dashboard");
  revalidatePath("/workout/today");
  revalidatePath("/settings");
  revalidatePath(`/workout/session/${sessionId}`);
  return { ok: true };
}
