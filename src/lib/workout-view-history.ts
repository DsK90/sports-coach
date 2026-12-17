/**
 * Browser-history helpers for the workout runner.
 *
 * The exercise view is marked in the URL with ?exercise=<index>. Opening an
 * exercise from the overview pushes one history entry, so the mobile back
 * swipe / browser Back returns to the workout's exercise overview instead of
 * leaving the workout. Switching exercises inside the detail view replaces
 * that entry, so one Back always reaches the overview.
 */
export const EXERCISE_PARAM = "exercise";

type HistoryState = Record<string, unknown> | null | undefined;

/** Merge our marker into the existing state so Next.js router state is kept. */
export function withExerciseMarker(state: HistoryState, marked: boolean) {
  const base = state && typeof state === "object" ? { ...state } : {};
  if (marked) base.scWorkoutExercise = true;
  else delete base.scWorkoutExercise;
  return base;
}

export function isExerciseEntry(state: HistoryState): boolean {
  return Boolean(state && typeof state === "object" && state.scWorkoutExercise === true);
}

export function exerciseIndexFromSearch(search: string, count: number): number | null {
  const raw = new URLSearchParams(search).get(EXERCISE_PARAM);
  if (raw == null || !/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  return n >= 0 && n < count ? n : null;
}

export function urlWithExercise(pathname: string, search: string, hash: string, index: number | null): string {
  const params = new URLSearchParams(search);
  if (index == null) params.delete(EXERCISE_PARAM);
  else params.set(EXERCISE_PARAM, String(index));
  const q = params.toString();
  return pathname + (q ? "?" + q : "") + hash;
}
