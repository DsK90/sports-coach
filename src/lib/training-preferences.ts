export const SETS_PER_EXERCISE_MIN = 1;
export const SETS_PER_EXERCISE_MAX = 12;

export const REST_BETWEEN_SETS_SEC_MIN = 15;
export const REST_BETWEEN_SETS_SEC_MAX = 600;

export function clampSetsPerExercise(n: number): number {
  if (!Number.isFinite(n)) return 3;
  return Math.min(
    SETS_PER_EXERCISE_MAX,
    Math.max(SETS_PER_EXERCISE_MIN, Math.round(n)),
  );
}

export function clampRestBetweenSetsSec(n: number): number {
  if (!Number.isFinite(n)) return 60;
  return Math.min(
    REST_BETWEEN_SETS_SEC_MAX,
    Math.max(REST_BETWEEN_SETS_SEC_MIN, Math.round(n)),
  );
}
