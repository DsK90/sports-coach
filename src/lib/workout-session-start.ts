import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";

/** Erstellt eine IN_PROGRESS-Session inkl. Übungen aus dem Plan (für RSC, ohne Server-Action). */
export async function createWorkoutSessionFromPlan(opts: {
  userId: string;
  planId: string;
}): Promise<string> {
  const plan = await prisma.workoutPlan.findFirst({
    where: { id: opts.planId, userId: opts.userId },
    include: { exercises: { orderBy: { sortOrder: "asc" } } },
  });
  if (!plan) throw new Error("Plan nicht gefunden");
  if (plan.exercises.length === 0) throw new Error("Plan hat keine Übungen");

  const ws = await prisma.$transaction(async (tx) => {
    const w = await tx.workoutSession.create({
      data: {
        userId: opts.userId,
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
