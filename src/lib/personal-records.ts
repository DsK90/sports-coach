import type { Prisma } from "@prisma/client";

export type PersonalRecordRow = {
  exerciseId: string;
  exerciseName: string;
  /** Bester Satz nach Tonnage (kg × Wdh.) */
  bestTonnage: number;
  weightKg: number;
  reps: number;
  sessionDate: Date;
};

const setInclude = {
  sessionExercise: {
    include: {
      exercise: { select: { id: true, name: true, isTimeBased: true } },
      session: { select: { startedAt: true, status: true, userId: true } },
    },
  },
} satisfies Prisma.WorkoutSetInclude;

type SetRow = Prisma.WorkoutSetGetPayload<{ include: typeof setInclude }>;

function tonnage(st: SetRow): number | null {
  if (st.sessionExercise.exercise.isTimeBased) return null;
  if (st.weightKg == null || st.reps == null || st.reps <= 0) return null;
  return st.weightKg * st.reps;
}

/** Beste Kraft-PRs pro Übung (max. Tonnage pro Satz). */
export function computePersonalRecords(sets: SetRow[]): PersonalRecordRow[] {
  const byExercise = new Map<string, PersonalRecordRow>();

  for (const st of sets) {
    if (st.sessionExercise.session.status !== "COMPLETED") continue;
    const t = tonnage(st);
    if (t == null) continue;
    const ex = st.sessionExercise.exercise;
    const prev = byExercise.get(ex.id);
    const sessionDate = st.sessionExercise.session.startedAt;
    if (
      !prev ||
      t > prev.bestTonnage ||
      (t === prev.bestTonnage && sessionDate > prev.sessionDate)
    ) {
      byExercise.set(ex.id, {
        exerciseId: ex.id,
        exerciseName: ex.name,
        bestTonnage: t,
        weightKg: st.weightKg!,
        reps: st.reps!,
        sessionDate,
      });
    }
  }

  return [...byExercise.values()].sort((a, b) => b.bestTonnage - a.bestTonnage);
}

export { setInclude as prSetInclude };
