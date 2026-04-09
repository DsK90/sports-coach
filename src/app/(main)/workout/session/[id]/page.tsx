import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import type { Exercise, PlanSegment } from "@prisma/client";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { exerciseForClientComponent } from "@/lib/exercise-client";
import {
  pickFirstDisplayableMedia,
  rewriteCatalogMediaUrl,
  toClientExerciseMedia,
} from "@/lib/exercise-media";
import { clampSetsPerExercise } from "@/lib/training-preferences";
import { WorkoutRunner } from "./WorkoutRunner";

type Props = { params: Promise<{ id: string }> };

function fallbackMediaForExercise(ex: Exercise) {
  const urlByType: Record<Exercise["exerciseType"], string> = {
    STRENGTH: "/catalog/exercises/full-body.svg",
    MOBILITY: "/catalog/exercises/mobility.svg",
    CARDIO: "/catalog/exercises/cardio.svg",
    REHAB: "/catalog/exercises/rehab-shoulder.svg",
    CORE: "/catalog/exercises/plank-core.svg",
  };
  return {
    kind: "IMAGE" as const,
    url: rewriteCatalogMediaUrl(
      urlByType[ex.exerciseType] ?? "/catalog/exercises/full-body.svg",
    ),
    alt: `Symbolbild ${ex.name}`,
    license: "CLEARED_NO_ATTRIBUTION_NEEDED" as const,
    origin: "OWN_OR_LICENSE_FREE" as const,
    attributionText: null,
    attributionAuthor: null,
    attributionSource: "Sports Coach (eigenes SVG-Symbolbild)",
    attributionLicenseType: null,
    attributionUsageHint: null,
    attributionOriginalUrl: null,
    attributionUrl: null,
  };
}

function inferLegacyPlanSegment(index: number, total: number): PlanSegment {
  const warmCount = total >= 6 ? 2 : 1;
  const coolCount = total >= 6 ? 2 : 1;
  if (index < warmCount) return "WARMUP";
  if (index >= Math.max(warmCount, total - coolCount)) return "COOLDOWN";
  return "MAIN";
}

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

  const filteredExercises = ws.exercises.filter((se) => se.exercise);
  const exerciseIds = [
    ...new Set(filteredExercises.map((se) => se.exerciseId)),
  ];
  const [prefs, profileForSets] = await Promise.all([
    prisma.userExerciseSetsPreference.findMany({
      where: {
        userId: session.user.id,
        exerciseId: { in: exerciseIds },
      },
      select: { exerciseId: true, preferredSets: true },
    }),
    prisma.userProfile.findUnique({
      where: { userId: session.user.id },
      select: { setsPerExercise: true },
    }),
  ]);
  const prefSetsMap = new Map(
    prefs.map((p) => [
      p.exerciseId,
      clampSetsPerExercise(p.preferredSets),
    ]),
  );
  const globalSets = profileForSets
    ? clampSetsPerExercise(profileForSets.setsPerExercise)
    : 3;

  const totalItems = filteredExercises.length;
  const targets = filteredExercises.map((se, idx) => {
      const ex = se.exercise!;
      const pe = ws.plan?.exercises.find(
        (p) => p.exerciseId === se.exerciseId && p.sortOrder === se.sortOrder,
      );
      const displayMedia = toClientExerciseMedia(
        pickFirstDisplayableMedia(ex.media),
      ) ?? fallbackMediaForExercise(ex);
      const targetSets = Math.max(
        1,
        prefSetsMap.get(se.exerciseId) ??
          pe?.targetSets ??
          globalSets ??
          ex.defaultSets ??
          3,
      );
      const targetReps = Math.max(
        1,
        pe?.targetReps ?? ex.repMax ?? 12,
      );
      const restSec = Math.max(0, pe?.restSec ?? ex.defaultRestSec ?? 60);
      return {
        sessionExerciseId: se.id,
        exercise: exerciseForClientComponent(ex),
        displayMedia,
        planSegment: pe?.planSegment ?? inferLegacyPlanSegment(idx, totalItems),
        targetSets,
        targetReps,
        targetDurationSec: pe?.targetDurationSec ?? ex.defaultDurationSec,
        restSec,
        isTimeBased: ex.isTimeBased,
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

  return <WorkoutRunner sessionId={ws.id} items={targets} />;
}
