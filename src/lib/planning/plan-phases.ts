import type { Exercise } from "@prisma/client";

/** Cardio mit hoher Stoßbelastung → Hauptteil, nicht Warm-up/Cool-down. */
export const HIGH_IMPACT_CARDIO_SLUGS = new Set([
  "jumping-jacks",
  "jump-rope",
  "mountain-climber",
  "burpee",
  "burpee-no-jump",
  "skater-hops",
]);

/** Rehab-Züge, die als Kraft-/Hauptteil zählen (nicht nur Mobilisation). */
export const MAIN_REHAB_SLUGS = new Set(["band-face-pull", "band-pull-apart"]);

export function isWarmOrCoolCandidate(
  ex: Pick<Exercise, "exerciseType" | "slug">,
): boolean {
  if (ex.exerciseType === "MOBILITY") return true;
  if (ex.exerciseType === "CARDIO") return !HIGH_IMPACT_CARDIO_SLUGS.has(ex.slug);
  if (ex.exerciseType === "REHAB") return !MAIN_REHAB_SLUGS.has(ex.slug);
  return false;
}

export function isMainCandidate(ex: Pick<Exercise, "exerciseType" | "slug">): boolean {
  if (ex.exerciseType === "STRENGTH") return true;
  if (ex.exerciseType === "CORE") return true;
  if (ex.exerciseType === "CARDIO") return HIGH_IMPACT_CARDIO_SLUGS.has(ex.slug);
  if (ex.exerciseType === "REHAB") return MAIN_REHAB_SLUGS.has(ex.slug);
  return false;
}
