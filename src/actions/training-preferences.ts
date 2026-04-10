"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import {
  clampRestBetweenSetsSec,
  clampSetsPerExercise,
} from "@/lib/training-preferences";

function todayRange() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start, end };
}

export async function updateSetsPerExerciseAction(
  raw: number,
): Promise<{ ok?: true; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "Nicht angemeldet." };

  const sets = clampSetsPerExercise(raw);

  const existing = await prisma.userProfile.findUnique({
    where: { userId: session.user.id },
    select: { id: true },
  });
  if (!existing) return { error: "Profil fehlt — bitte Onboarding abschließen." };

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

  const prefRows = await prisma.userExerciseSetsPreference.findMany({
    where: { userId: session.user.id },
    select: { exerciseId: true },
  });
  const skipExerciseIds = prefRows.map((r) => r.exerciseId);

  const planExercisePatch =
    planIds.length === 0
      ? null
      : skipExerciseIds.length === 0
        ? prisma.workoutPlanExercise.updateMany({
            where: { planId: { in: planIds } },
            data: { targetSets: sets },
          })
        : prisma.workoutPlanExercise.updateMany({
            where: {
              planId: { in: planIds },
              exerciseId: { notIn: skipExerciseIds },
            },
            data: { targetSets: sets },
          });

  await prisma.$transaction([
    prisma.userProfile.update({
      where: { userId: session.user.id },
      data: { setsPerExercise: sets },
    }),
    ...(planExercisePatch ? [planExercisePatch] : []),
  ]);

  revalidatePath("/settings");
  revalidatePath("/dashboard");
  revalidatePath("/workout/today");
  return { ok: true };
}

export async function updateRestBetweenSetsSecAction(
  raw: number,
): Promise<{ ok?: true; error?: string }> {
  const session = await auth();
  if (!session?.user?.id) return { error: "Nicht angemeldet." };

  const sec = clampRestBetweenSetsSec(raw);

  const existing = await prisma.userProfile.findUnique({
    where: { userId: session.user.id },
    select: { id: true },
  });
  if (!existing) return { error: "Profil fehlt — bitte Onboarding abschließen." };

  await prisma.userProfile.update({
    where: { userId: session.user.id },
    data: { restBetweenSetsSec: sec },
  });

  revalidatePath("/settings");
  revalidatePath("/workout");
  return { ok: true };
}
