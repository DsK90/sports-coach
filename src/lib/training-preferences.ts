export const SETS_PER_EXERCISE_MIN = 1;
export const SETS_PER_EXERCISE_MAX = 12;

export function clampSetsPerExercise(n: number): number {
  if (!Number.isFinite(n)) return 3;
  return Math.min(
    SETS_PER_EXERCISE_MAX,
    Math.max(SETS_PER_EXERCISE_MIN, Math.round(n)),
  );
}
