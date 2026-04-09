import type { EquipmentTag, MuscleGroup, PainZone } from "@prisma/client";
import prisma from "@/lib/prisma";
import { aiEnabled } from "@/lib/ai/config";
import { requestTextPlanSuggestion } from "@/lib/ai/text-planner";

function hasEquipment(
  required: EquipmentTag[],
  available: Set<EquipmentTag>,
): boolean {
  if (required.length === 0) return true;
  return required.every((t) => available.has(t));
}

function painConflict(zones: PainZone[], caution: PainZone[]) {
  const s = new Set(zones);
  return caution.some((c) => s.has(c));
}

/** Deterministischer Tie-Break statt Math.random (vermeidet unnötige Varianz bei SSR/Logs). */
function slugTieBreak(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i++) {
    h = (Math.imul(31, h) + slug.charCodeAt(i)) | 0;
  }
  return ((h >>> 0) % 1000) / 10_000;
}

export async function ensureDailyPlan(userId: string) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  const existing = await prisma.workoutPlan.findFirst({
    where: {
      userId,
      scheduledFor: { gte: start, lt: end },
      exercises: { some: {} },
    },
    include: { exercises: { include: { exercise: true } } },
  });
  if (existing) return existing;

  await prisma.workoutPlan.deleteMany({
    where: {
      userId,
      scheduledFor: { gte: start, lt: end },
      exercises: { none: {} },
    },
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

  let ordered: typeof candidates = [];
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

  const scored = candidates.map((ex) => {
    let score = 0;
    for (const m of ex.primaryMuscles) {
      score += recentMuscles.has(m) ? -1 : 2;
    }
    score += slugTieBreak(ex.slug);
    return { ex, score };
  });
  scored.sort((a, b) => b.score - a.score);
  ordered = scored.slice(0, 8).map((s) => s.ex);

  if (aiEnabled()) {
    const ai = await requestTextPlanSuggestion({
      userId,
      purpose: "PLAN_ADJUST",
      promptSummary: JSON.stringify({
        goal: profile.primaryGoal,
        minutes: profile.availableMinutes,
        level: profile.trainingLevel,
        candidateSlugs: ordered.map((e) => e.slug).slice(0, 30),
      }),
    });
    if (ai?.exerciseSlugs?.length) {
      const map = new Map(all.map((e) => [e.slug, e]));
      const picked = ai.exerciseSlugs
        .map((s) => map.get(s))
        .filter(Boolean) as typeof all;
      if (picked.length) ordered = picked.slice(0, 8);
    }
  }

  const minutesBudget = profile.availableMinutes;
  let estMinutes = 0;
  const picked: typeof ordered = [];
  for (const ex of ordered) {
    const perSet = ex.isTimeBased
      ? (ex.defaultDurationSec ?? 40) / 60
      : 1.2;
    const sets = ex.defaultSets;
    const restMin = (ex.defaultRestSec * sets) / 60;
    const add = sets * perSet + restMin + 2;
    if (estMinutes + add > minutesBudget + 5 && picked.length >= 4) break;
    picked.push(ex);
    estMinutes += add;
    if (picked.length >= 7) break;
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
        create: picked.map((ex, idx) => ({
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
        reason: "daily_plan",
        exerciseIds: picked.map((e) => e.id),
        equipment: [...available],
      },
    },
  });

  return plan;
}
