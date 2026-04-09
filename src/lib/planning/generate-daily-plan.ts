import type { EquipmentTag, Exercise, MuscleGroup, PainZone } from "@prisma/client";
import prisma from "@/lib/prisma";

function hasEquipment(
  required: EquipmentTag[],
  available: Set<EquipmentTag>,
): boolean {
  if (required.length === 0) return true;
  return required.every((t) => available.has(t));
}

/**
 * Weniger streng: Nutzer mit mehreren Schmerzzonen werden nicht schon bei einer
 * einzelnen Überschneidung ausgeschlossen — nur bei ≥2 Treffern in der Vorsichtsliste.
 * Bei nur einer gemeldeten Zone bleibt das Verhalten wie zuvor (jede Überschneidung zählt).
 */
function painConflict(zones: PainZone[], caution: PainZone[]): boolean {
  if (!caution.length) return false;
  const s = new Set(zones);
  const overlap = caution.filter((c) => s.has(c));
  if (overlap.length === 0) return false;
  if (zones.length <= 1) return true;
  return overlap.length >= 2;
}

/** Cardio mit hoher Stoßbelastung → Hauptteil, nicht Warm-up/Cool-down. */
const HIGH_IMPACT_CARDIO_SLUGS = new Set([
  "jumping-jacks",
  "jump-rope",
  "mountain-climber",
  "burpee",
  "burpee-no-jump",
  "skater-hops",
]);

/** Rehab-Züge, die als Kraft-/Hauptteil zählen (nicht nur Mobilisation). */
const MAIN_REHAB_SLUGS = new Set(["band-face-pull", "band-pull-apart"]);

function isWarmOrCoolCandidate(ex: Pick<Exercise, "exerciseType" | "slug">): boolean {
  if (ex.exerciseType === "MOBILITY") return true;
  if (ex.exerciseType === "CARDIO") return !HIGH_IMPACT_CARDIO_SLUGS.has(ex.slug);
  if (ex.exerciseType === "REHAB") return !MAIN_REHAB_SLUGS.has(ex.slug);
  return false;
}

function isMainCandidate(ex: Pick<Exercise, "exerciseType" | "slug">): boolean {
  if (ex.exerciseType === "STRENGTH") return true;
  if (ex.exerciseType === "CORE") return true;
  if (ex.exerciseType === "CARDIO") return HIGH_IMPACT_CARDIO_SLUGS.has(ex.slug);
  if (ex.exerciseType === "REHAB") return MAIN_REHAB_SLUGS.has(ex.slug);
  return false;
}

/** Deterministischer Tie-Break statt Math.random (vermeidet unnötige Varianz bei SSR/Logs). */
function slugTieBreak(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (Math.imul(31, h) + slug.charCodeAt(i)) | 0;
  }
  return ((h >>> 0) % 1000) / 10_000;
}

function scoreExercise(ex: Exercise, recentMuscles: Set<MuscleGroup>): number {
  let score = 0;
  for (const m of ex.primaryMuscles) {
    score += recentMuscles.has(m) ? -1 : 2;
  }
  score += slugTieBreak(ex.slug);
  return score;
}

function phasePickCount(min: number, max: number, available: number): number {
  if (available <= 0) return 0;
  return Math.min(available, Math.min(max, Math.max(min, available)));
}

function pickPhase(
  pool: Exercise[],
  recentMuscles: Set<MuscleGroup>,
  min: number,
  max: number,
  used: Set<string>,
): Exercise[] {
  const avail = pool.filter((e) => !used.has(e.id));
  const n = phasePickCount(min, max, avail.length);
  const scored = avail.map((ex) => ({ ex, s: scoreExercise(ex, recentMuscles) }));
  scored.sort((a, b) => b.s - a.s);
  const out: Exercise[] = [];
  for (let i = 0; i < n; i++) {
    const ex = scored[i].ex;
    used.add(ex.id);
    out.push(ex);
  }
  return out;
}

function estimateExerciseMinutes(ex: Exercise): number {
  const perSet = ex.isTimeBased ? (ex.defaultDurationSec ?? 40) / 60 : 1.2;
  const sets = ex.defaultSets;
  const restMin = (ex.defaultRestSec * sets) / 60;
  return sets * perSet + restMin + 2;
}

function trimToTimeBudget(
  exercises: Exercise[],
  minutesBudget: number,
  minKeep: number,
): Exercise[] {
  const out = [...exercises];
  function totalMin(list: Exercise[]) {
    return list.reduce((s, ex) => s + estimateExerciseMinutes(ex), 0);
  }
  while (out.length > minKeep && totalMin(out) > minutesBudget + 6) {
    out.pop();
  }
  return out;
}

export async function ensureDailyPlan(userId: string) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  const STRUCTURED_MIN_EXERCISES = 9;
  const existing = await prisma.workoutPlan.findFirst({
    where: {
      userId,
      scheduledFor: { gte: start, lt: end },
      exercises: { some: {} },
    },
    include: { exercises: { include: { exercise: true } } },
  });
  if (existing && existing.exercises.length >= STRUCTURED_MIN_EXERCISES) {
    return existing;
  }

  await prisma.workoutPlan.deleteMany({
    where: { userId, scheduledFor: { gte: start, lt: end } },
  });

  const profile = await prisma.userProfile.findUnique({ where: { userId } });
  if (!profile) throw new Error("Profil fehlt");

  const equipmentRows = await prisma.userEquipment.findMany({
    where: { userId, confirmed: true },
  });
  const available = new Set<EquipmentTag>();
  for (const row of equipmentRows) {
    if (row.tag) available.add(row.tag);
  }
  if (available.size === 0) available.add("NONE");

  const pains = await prisma.userProfilePainZone.findMany({
    where: { profileId: profile.id },
  });
  const painZones = pains.map((p) => p.zone);

  const all = await prisma.exercise.findMany();
  let candidates = all.filter((ex) => {
    if (painConflict(painZones, ex.cautionPainZones)) return false;
    return hasEquipment(ex.equipment, available);
  });
  if (candidates.length === 0 && all.length > 0) {
    candidates = all.filter((ex) => hasEquipment(ex.equipment, available));
  }

  const lastSessions = await prisma.workoutSession.findMany({
    where: { userId, status: "COMPLETED" },
    orderBy: { startedAt: "desc" },
    take: 3,
    include: {
      exercises: { include: { exercise: true } },
    },
  });
  const recentMuscles = new Set<MuscleGroup>();
  for (const s of lastSessions) {
    for (const e of s.exercises) {
      e.exercise.primaryMuscles.forEach((m) => recentMuscles.add(m));
    }
  }

  const warmPool = candidates.filter(isWarmOrCoolCandidate);
  const mainPool = candidates.filter(isMainCandidate);
  const used = new Set<string>();

  let warm = pickPhase(warmPool, recentMuscles, 2, 3, used);
  if (warm.length < 2) {
    const extra = candidates.filter(
      (e) => !used.has(e.id) && e.exerciseType === "MOBILITY",
    );
    const fill = pickPhase(extra, recentMuscles, 2 - warm.length, 2 - warm.length, used);
    warm = [...warm, ...fill];
  }

  let main = pickPhase(mainPool, recentMuscles, 5, 5, used);
  if (main.length < 5) {
    const fillerPool = candidates.filter(
      (e) =>
        !used.has(e.id) &&
        (e.exerciseType === "STRENGTH" ||
          e.exerciseType === "CORE" ||
          (e.exerciseType === "CARDIO" && HIGH_IMPACT_CARDIO_SLUGS.has(e.slug)) ||
          (e.exerciseType === "REHAB" && MAIN_REHAB_SLUGS.has(e.slug))),
    );
    const need = 5 - main.length;
    const add = pickPhase(fillerPool, recentMuscles, need, need, used);
    main = [...main, ...add];
  }
  if (main.length < 5) {
    const broad = candidates.filter((e) => !used.has(e.id));
    const need = 5 - main.length;
    main = [...main, ...pickPhase(broad, recentMuscles, need, need, used)];
  }

  let cool = pickPhase(
    warmPool.filter((e) => !used.has(e.id)),
    recentMuscles,
    2,
    3,
    used,
  );
  if (cool.length < 2) {
    const extra = candidates.filter(
      (e) => !used.has(e.id) && isWarmOrCoolCandidate(e),
    );
    const fill = pickPhase(extra, recentMuscles, 2 - cool.length, 3 - cool.length, used);
    cool = [...cool, ...fill];
  }

  let ordered: Exercise[] = [...warm, ...main, ...cool];

  const minutesBudget = profile.availableMinutes;
  ordered = trimToTimeBudget(ordered, minutesBudget, 7);

  if (ordered.length === 0 && candidates.length > 0) {
    const scored = candidates.map((ex) => ({
      ex,
      s: scoreExercise(ex, recentMuscles),
    }));
    scored.sort((a, b) => b.s - a.s);
    ordered = scored.slice(0, 10).map((x) => x.ex);
    ordered = trimToTimeBudget(ordered, minutesBudget, 4);
  }

  const weekLabel = `KW ${start.toLocaleDateString("de-DE", { month: "short", day: "numeric" })}`;

  const plan = await prisma.workoutPlan.create({
    data: {
      userId,
      name: `Training ${start.toLocaleDateString("de-DE")}`,
      scheduledFor: start,
      weekLabel,
      generator: "RULE_BASED",
      exercises: {
        create: ordered.map((ex, idx) => ({
          exerciseId: ex.id,
          sortOrder: idx,
          targetSets: ex.defaultSets,
          targetReps: ex.isTimeBased ? null : ex.repMax ?? 12,
          targetDurationSec: ex.isTimeBased ? ex.defaultDurationSec : null,
          restSec: ex.defaultRestSec,
        })),
      },
    },
    include: { exercises: { include: { exercise: true } } },
  });

  await prisma.adaptationDecisionLog.create({
    data: {
      userId,
      source: "RULE",
      decision: {
        reason: "daily_plan_phased",
        exerciseIds: ordered.map((e) => e.id),
        equipment: [...available],
        warm: warm.length,
        main: main.length,
        cool: cool.length,
      },
    },
  });

  return plan;
}
