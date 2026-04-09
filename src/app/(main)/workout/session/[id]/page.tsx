import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { pickFirstDisplayableMedia } from "@/lib/exercise-media";
import { WorkoutRunner } from "./WorkoutRunner";

type Props = { params: Promise<{ id: string }> };

export default async function WorkoutSessionPage({ params }: Props) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const { id } = await params;

  const ws = await prisma.workoutSession.findFirst({
    where: { id, userId: session.user.id },
    include: {
      plan: {
        include: {
          exercises: { orderBy: { sortOrder: "asc" }, include: { exercise: true } },
        },
      },
      exercises: {
        orderBy: { sortOrder: "asc" },
        include: {
          exercise: { include: { media: { orderBy: { sortOrder: "asc" } } } },
        },
      },
    },
  });
  if (!ws) notFound();

  const targets = ws.exercises.map((se) => {
    const pe = ws.plan?.exercises.find(
      (p) => p.exerciseId === se.exerciseId && p.sortOrder === se.sortOrder,
    );
    const displayMedia = pickFirstDisplayableMedia(se.exercise.media);
    const { media: _media, ...exerciseWithoutMedia } = se.exercise;
    return {
      sessionExerciseId: se.id,
      exercise: exerciseWithoutMedia,
      displayMedia,
      targetSets: pe?.targetSets ?? se.exercise.defaultSets,
      targetReps: pe?.targetReps ?? se.exercise.repMax ?? 12,
      targetDurationSec: pe?.targetDurationSec ?? se.exercise.defaultDurationSec,
      restSec: pe?.restSec ?? se.exercise.defaultRestSec,
      isTimeBased: se.exercise.isTimeBased,
    };
  });

  return (
    <WorkoutRunner
      sessionId={ws.id}
      items={targets}
      musicNote="Musik parallel über Spotify/Youtube im anderen Tab — hier nur Platzhalter."
    />
  );
}
