import type { EquipmentTag, Exercise, MuscleGroup, PainZone, PlanSegment } from "@prisma/client";
import prisma from "@/lib/prisma";
import {
  HIGH_IMPACT_CARDIO_SLUGS,
  isMainCandidate,
  isWarmOrCoolCandidate,
  MAIN_REHAB_SLUGS,
} from "@/lib/planning/plan-phases";
import { clampSetsPerExercise } from "@/lib/training-preferences";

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

/** Deterministischer Tie-Break statt Math.random (vermeidet unnötige Varianz bei SSR/Logs). */
function slugTieBreak(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (Math.imul(31, h) + slug.charCodeAt(i)) | 0;
  }
  return ((h >>> 0) % 1000) / 10_000;
}

/** Tagesbezogener Seed (pro Nutzer), damit Warm-up/Cool-down 1 vs. 2 wechseln ohne Math.random. */
function dayPlanSeed(userId: string, dayStart: Date): number {
  let h = 0;
  const key = `${userId}:${dayStart.toISOString().slice(0, 10)}`;
  for (let i = 0; i < key.length; i++) {
    h = (Math.imul(31, h) + key.charCodeAt(i)) | 0;
  }
  return h >>> 0;
}

function phasedPlanMatchesTargets(
  exercises: { planSegment: PlanSegment | null }[],
): boolean {
  if (!exercises.length) return false;
  if (exercises.some((e) => e.planSegment == null)) return false;
  const w = exercises.filter((e) => e.planSegment === "WARMUP").length;
  const m = exercises.filter((e) => e.planSegment === "MAIN").length;
  const c = exercises.filter((e) => e.planSegment === "COOLDOWN").length;
  return (
    w >= 1 &&
    w <= 2 &&
    m >= 4 &&
    m <= 5 &&
    c >= 1 &&
    c <= 2 &&
    w + m + c === exercises.length
  );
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
  const cap = Math.min(max, available);
  return Math.min(available, Math.max(min, cap));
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

/**
 * Wenn der strenge Schmerzfilter alle Mobilisationen rauswirft, bleibt der Plan ohne Warmup/Cooldown.
 * Dann mit gleichem Equipment nachfüllen: erst ohne Schmerzkonflikt, dann mit (sortiert).
 */
function supplementWarmOrCoolExercises(
  all: Exercise[],
  painZones: PainZone[],
  available: Set<EquipmentTag>,
  recentMuscles: Set<MuscleGroup>,
  used: Set<string>,
  need: number,
): Exercise[] {
  if (need <= 0) return [];
  const scored = all
    .filter(
      (ex) =>
        !used.has(ex.id) &&
        hasEquipment(ex.equipment, available) &&
        isWarmOrCoolCandidate(ex),
    )
    .map((ex) => ({
      ex,
      conflict: painConflict(painZones, ex.cautionPainZones),
      s: scoreExercise(ex, recentMuscles),
    }));
  scored.sort(
    (a, b) => Number(a.conflict) - Number(b.conflict) || b.s - a.s,
  );
  const out: Exercise[] = [];
  for (const row of scored) {
    if (out.length >= need) break;
    used.add(row.ex.id);
    out.push(row.ex);
  }
  return out;
}

/** Letzte Option: irgendeine MOBILITY mit passendem Equipment (ohne Duplikat). */
function pickAnyMobilityForPhase(
  all: Exercise[],
  available: Set<EquipmentTag>,
  used: Set<string>,
): Exercise | null {
  const mob = all.filter(
    (ex) =>
      !used.has(ex.id) &&
      ex.exerciseType === "MOBILITY" &&
      hasEquipment(ex.equipment, available),
  );
  if (mob.length === 0) return null;
  mob.sort((a, b) => slugTieBreak(a.slug) - slugTieBreak(b.slug));
  const ex = mob[0];
  used.add(ex.id);
  return ex;
}

function estimateExerciseMinutes(ex: Exercise, setCount: number): number {
  const perSet = ex.isTimeBased ? (ex.defaultDurationSec ?? 40) / 60 : 1.2;
  const restMin = (ex.defaultRestSec * setCount) / 60;
  return setCount * perSet + restMin + 2;
}

type PlanEntry = { ex: Exercise; segment: PlanSegment };

function trimToTimeBudgetEntries(
  entries: PlanEntry[],
  minutesBudget: number,
  minKeep: number,
  getSetCount: (ex: Exercise) => number,
): PlanEntry[] {
  const out = [...entries];
  function totalMin(list: PlanEntry[]) {
    return list.reduce(
      (s, e) => s + estimateExerciseMinutes(e.ex, getSetCount(e.ex)),
      0,
    );
  }
  const MIN_MAIN_KEEP = 4;
  const minBySegment: Record<PlanSegment, number> = {
    WARMUP: 1,
    MAIN: MIN_MAIN_KEEP,
    COOLDOWN: 1,
  };
  const segmentCount = (seg: PlanSegment) =>
    out.reduce((n, e) => n + (e.segment === seg ? 1 : 0), 0);

  while (out.length > minKeep && totalMin(out) > minutesBudget + 6) {
    const mainCount = segmentCount("MAIN");
    const mainIdxFromEnd =
      mainCount > MIN_MAIN_KEEP
        ? [...out]
            .map((e, i) => ({ e, i }))
            .reverse()
            .find((x) => x.e.segment === "MAIN")
        : undefined;
    if (mainIdxFromEnd) {
      out.splice(mainIdxFromEnd.i, 1);
      continue;
    }

    const removableIdxFromEnd = [...out]
      .map((e, i) => ({ e, i }))
      .reverse()
      .find((x) => segmentCount(x.e.segment) > minBySegment[x.e.segment]);
    if (removableIdxFromEnd) {
      out.splice(removableIdxFromEnd.i, 1);
      continue;
    }

    // Nichts mehr kürzbar, ohne die Phasen-Struktur zu verlieren.
    break;
  }
  return out;
}

/** Falls das Zeitbudget fast alles gestrichen hat: mindestens je eine Warmup-/Cooldown-Übung erzwingen. */
function ensureWarmAndCoolAnchors(
  entries: PlanEntry[],
  all: Exercise[],
  painZones: PainZone[],
  available: Set<EquipmentTag>,
  recentMuscles: Set<MuscleGroup>,
): PlanEntry[] {
  const used = new Set(entries.map((e) => e.ex.id));
  let out = [...entries];

  if (!out.some((e) => e.segment === "WARMUP")) {
    const add = supplementWarmOrCoolExercises(
      all,
      painZones,
      available,
      recentMuscles,
      used,
      1,
    );
    if (add.length > 0) {
      out = [{ ex: add[0], segment: "WARMUP" }, ...out];
    } else {
      const m = pickAnyMobilityForPhase(all, available, used);
      if (m) out = [{ ex: m, segment: "WARMUP" }, ...out];
    }
  }

  if (!out.some((e) => e.segment === "COOLDOWN")) {
    const add = supplementWarmOrCoolExercises(
      all,
      painZones,
      available,
      recentMuscles,
      used,
      1,
    );
    if (add.length > 0) {
      out = [...out, { ex: add[0], segment: "COOLDOWN" }];
    } else {
      const m = pickAnyMobilityForPhase(all, available, used);
      if (m) out = [...out, { ex: m, segment: "COOLDOWN" }];
    }
  }

  return out;
}

export async function ensureDailyPlan(userId: string) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  /** Mindestens 1 Warmup + 4 Main + 1 Cooldown (nach Trim-Schutz). */
  const STRUCTURED_MIN_EXERCISES = 6;
  const existing = await prisma.workoutPlan.findFirst({
    where: {
      userId,
      scheduledFor: { gte: start, lt: end },
      exercises: { some: {} },
    },
    include: { exercises: { include: { exercise: true } } },
  });
  const hasPhaseTags =
    existing?.exercises.length &&
    existing.exercises.every((e) => e.planSegment != null);
  const hasWarmAndCool =
    !!existing &&
    existing.exercises.some((e) => e.planSegment === "WARMUP") &&
    existing.exercises.some((e) => e.planSegment === "COOLDOWN");
  if (
    existing &&
    existing.exercises.length >= STRUCTURED_MIN_EXERCISES &&
    hasPhaseTags &&
    hasWarmAndCool &&
    phasedPlanMatchesTargets(existing.exercises)
  ) {
    return existing;
  }

  await prisma.workoutPlan.deleteMany({
    where: { userId, scheduledFor: { gte: start, lt: end } },
  });

  const profile = await prisma.userProfile.findUnique({ where: { userId } });
  if (!profile) throw new Error("Profil fehlt");

  const setsPerExercise = clampSetsPerExercise(profile.setsPerExercise);

  const exercisePrefs = await prisma.userExerciseSetsPreference.findMany({
    where: { userId },
    select: { exerciseId: true, preferredSets: true },
  });
  const prefSetsMap = new Map(
    exercisePrefs.map((p) => [
      p.exerciseId,
      clampSetsPerExercise(p.preferredSets),
    ]),
  );
  const effectiveSetsForExercise = (ex: Exercise) =>
    prefSetsMap.get(ex.id) ?? setsPerExercise;

  const equipmentRows = await prisma.userEquipment.findMany({
    where: { userId, confirmed: true },
  });
  // Bodyweight ("NONE") muss immer verfügbar sein, auch wenn zusätzliches Equipment vorhanden ist.
  const available = new Set<EquipmentTag>(["NONE"]);
  for (const row of equipmentRows) {
    if (row.tag) available.add(row.tag);
  }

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

  const seed = dayPlanSeed(userId, start);
  const warmTarget = 1 + (seed % 2);
  const coolTarget = 1 + ((seed >>> 3) % 2);

  let warm = pickPhase(warmPool, recentMuscles, warmTarget, warmTarget, used);
  if (warm.length < warmTarget) {
    const extra = candidates.filter(
      (e) => !used.has(e.id) && e.exerciseType === "MOBILITY",
    );
    const need = warmTarget - warm.length;
    const fill = pickPhase(extra, recentMuscles, need, need, used);
    warm = [...warm, ...fill];
  }
  if (warm.length < warmTarget) {
    warm = [
      ...warm,
      ...supplementWarmOrCoolExercises(
        all,
        painZones,
        available,
        recentMuscles,
        used,
        warmTarget - warm.length,
      ),
    ];
  }
  while (warm.length < warmTarget) {
    const m = pickAnyMobilityForPhase(all, available, used);
    if (!m) break;
    warm = [...warm, m];
  }

  const MAIN_TARGET = 5;
  const MAIN_MIN = 4;
  let main = pickPhase(mainPool, recentMuscles, MAIN_TARGET, MAIN_TARGET, used);
  if (main.length < MAIN_TARGET) {
    const fillerPool = candidates.filter(
      (e) =>
        !used.has(e.id) &&
        (e.exerciseType === "STRENGTH" ||
          e.exerciseType === "CORE" ||
          (e.exerciseType === "CARDIO" && HIGH_IMPACT_CARDIO_SLUGS.has(e.slug)) ||
          (e.exerciseType === "REHAB" && MAIN_REHAB_SLUGS.has(e.slug))),
    );
    const need = MAIN_TARGET - main.length;
    const add = pickPhase(fillerPool, recentMuscles, need, need, used);
    main = [...main, ...add];
  }
  if (main.length < MAIN_TARGET) {
    const broad = candidates.filter((e) => !used.has(e.id));
    const need = MAIN_TARGET - main.length;
    main = [...main, ...pickPhase(broad, recentMuscles, need, need, used)];
  }
  if (main.length < MAIN_MIN) {
    const broad = candidates.filter((e) => !used.has(e.id));
    const need = MAIN_MIN - main.length;
    main = [...main, ...pickPhase(broad, recentMuscles, need, need, used)];
  }

  let cool = pickPhase(
    warmPool.filter((e) => !used.has(e.id)),
    recentMuscles,
    coolTarget,
    coolTarget,
    used,
  );
  if (cool.length < coolTarget) {
    const extra = candidates.filter(
      (e) => !used.has(e.id) && isWarmOrCoolCandidate(e),
    );
    const fill = pickPhase(
      extra,
      recentMuscles,
      coolTarget - cool.length,
      coolTarget - cool.length,
      used,
    );
    cool = [...cool, ...fill];
  }
  if (cool.length < coolTarget) {
    cool = [
      ...cool,
      ...supplementWarmOrCoolExercises(
        all,
        painZones,
        available,
        recentMuscles,
        used,
        coolTarget - cool.length,
      ),
    ];
  }
  while (cool.length < coolTarget) {
    const m = pickAnyMobilityForPhase(all, available, used);
    if (!m) break;
    cool = [...cool, m];
  }

  let orderedEntries: PlanEntry[] = [
    ...warm.map((ex) => ({ ex, segment: "WARMUP" as const })),
    ...main.map((ex) => ({ ex, segment: "MAIN" as const })),
    ...cool.map((ex) => ({ ex, segment: "COOLDOWN" as const })),
  ];

  const minutesBudget = profile.availableMinutes;
  orderedEntries = trimToTimeBudgetEntries(
    orderedEntries,
    minutesBudget,
    6,
    effectiveSetsForExercise,
  );
  orderedEntries = ensureWarmAndCoolAnchors(
    orderedEntries,
    all,
    painZones,
    available,
    recentMuscles,
  );

  if (orderedEntries.length === 0 && candidates.length > 0) {
    const scored = candidates.map((ex) => ({
      ex,
      s: scoreExercise(ex, recentMuscles),
    }));
    scored.sort((a, b) => b.s - a.s);
    orderedEntries = scored
      .slice(0, 10)
      .map((x) => ({ ex: x.ex, segment: "MAIN" as const }));
    orderedEntries = trimToTimeBudgetEntries(
      orderedEntries,
      minutesBudget,
      4,
      effectiveSetsForExercise,
    );
    orderedEntries = ensureWarmAndCoolAnchors(
      orderedEntries,
      all,
      painZones,
      available,
      recentMuscles,
    );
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
        create: orderedEntries.map((e, idx) => ({
          exerciseId: e.ex.id,
          planSegment: e.segment,
          sortOrder: idx,
          targetSets: effectiveSetsForExercise(e.ex),
          targetReps: e.ex.isTimeBased ? null : e.ex.repMax ?? 12,
          targetDurationSec: e.ex.isTimeBased ? e.ex.defaultDurationSec : null,
          restSec: e.ex.defaultRestSec,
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
        exerciseIds: orderedEntries.map((e) => e.ex.id),
        equipment: [...available],
        warm: warm.length,
        warmTarget,
        main: main.length,
        cool: cool.length,
        coolTarget,
      },
    },
  });

  return plan;
}
