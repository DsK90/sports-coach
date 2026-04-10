import type { PainZone } from "@prisma/client";
import prisma from "@/lib/prisma";

/**
 * Erstellt eine IN_PROGRESS-Session aus dem Plan, speichert Schmerzzonen im Profil
 * und als painZonesBefore auf der Session (tägliche Abfrage beim Start).
 */
export async function createWorkoutSessionFromPlan(opts: {
  userId: string;
  planId: string;
  painZones: PainZone[];
}): Promise<string> {
  const plan = await prisma.workoutPlan.findFirst({
    where: { id: opts.planId, userId: opts.userId },
    include: { exercises: { orderBy: { sortOrder: "asc" } } },
  });
  if (!plan) throw new Error("Plan nicht gefunden");
  if (plan.exercises.length === 0) throw new Error("Plan hat keine Übungen");

  const profile = await prisma.userProfile.findUnique({
    where: { userId: opts.userId },
    select: { id: true },
  });
  if (!profile) throw new Error("Profil fehlt");

  const id = await prisma.$transaction(async (tx) => {
    await tx.userProfilePainZone.deleteMany({ where: { profileId: profile.id } });
    for (const z of opts.painZones) {
      await tx.userProfilePainZone.create({
        data: { profileId: profile.id, zone: z },
      });
    }

    const w = await tx.workoutSession.create({
      data: {
        userId: opts.userId,
        planId: plan.id,
        status: "IN_PROGRESS",
        painZonesBefore: opts.painZones,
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
    return w.id;
  });

  return id;
}
