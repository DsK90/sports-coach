import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import {
  pickFirstDisplayableMedia,
  toClientExerciseMedia,
} from "@/lib/exercise-media";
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
    const displayMedia = toClientExerciseMedia(
      pickFirstDisplayableMedia(se.exercise.media),
    );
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

  if (targets.length === 0) {
    return (
      <div className="space-y-4 rounded-2xl border border-amber-900/40 bg-amber-950/20 p-6 text-center">
        <h1 className="text-lg font-semibold text-amber-100">Keine Übungen in dieser Session</h1>
        <p className="text-sm text-neutral-400">
          Der Plan hatte keine Einträge oder die Session ist unvollständig. Bitte neues Training vom
          Dashboard starten.
        </p>
        <Link
          href="/dashboard"
          className="inline-block rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-sm font-medium"
        >
          Zum Dashboard
        </Link>
      </div>
    );
  }

  return (
    <WorkoutRunner
      sessionId={ws.id}
      items={targets}
      musicNote="Musik parallel über Spotify/Youtube im anderen Tab — hier nur Platzhalter."
    />
  );
}
