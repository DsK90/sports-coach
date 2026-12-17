import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import { ACHIEVEMENT_META, xpProgressInLevel } from "@/lib/gamification";
import prisma from "@/lib/prisma";
import { ensureDailyPlan } from "@/lib/planning/generate-daily-plan";
import { computeTrainingStreak } from "@/lib/streak";

export const metadata: Metadata = {
  title: "Heute",
};

const PAIN_LABELS: Record<string, string> = {
  NECK: "Nacken",
  SHOULDER: "Schulter",
  UPPER_BACK: "oberer Rücken",
  LOWER_BACK: "unterer Rücken",
  KNEE: "Knie",
  WRIST: "Handgelenk",
  HIP: "Hüfte",
  ELBOW: "Ellbogen",
  CHEST: "Brust",
  ANKLE: "Sprunggelenk",
};

const WEEKDAY_LABELS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"] as const;

function startOfWeek(now: Date) {
  const start = new Date(now);
  const dow = now.getDay();
  const fromMonday = dow === 0 ? -6 : 1 - dow;
  start.setDate(now.getDate() + fromMonday);
  start.setHours(0, 0, 0, 0);
  return start;
}

function sameLocalDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;
  const userId = session.user.id;
  const now = new Date();
  const weekStart = startOfWeek(now);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);

  const [plan, recent, streak, goals, profile, weekSessions, active, gam, achievements] =
    await Promise.all([
      ensureDailyPlan(userId),
      prisma.workoutSession.findMany({
        where: { userId, status: "COMPLETED" },
        orderBy: { startedAt: "desc" },
        take: 3,
        include: { plan: { select: { name: true } } },
      }),
      computeTrainingStreak(prisma, userId),
      prisma.trainingGoal.findMany({
        where: { userId, active: true },
        orderBy: { createdAt: "desc" },
        take: 3,
      }),
      prisma.userProfile.findUnique({
        where: { userId },
        include: { painZones: true },
      }),
      prisma.workoutSession.findMany({
        where: {
          userId,
          status: "COMPLETED",
          startedAt: { gte: weekStart, lt: weekEnd },
        },
        select: { startedAt: true },
      }),
      prisma.workoutSession.findFirst({
        where: { userId, status: "IN_PROGRESS" },
        orderBy: { startedAt: "desc" },
        select: { id: true, planId: true, plan: { select: { name: true } } },
      }),
      prisma.userGamification.findUnique({ where: { userId } }),
      prisma.userAchievement.findMany({
        where: { userId },
        orderBy: { unlockedAt: "asc" },
      }),
    ]);

  const xpInfo = xpProgressInLevel(gam?.totalXp ?? 0);
  const xpPct = Math.min(100, (xpInfo.xpIntoLevel / xpInfo.xpForNextLevel) * 100);
  const painLabels = profile?.painZones.map((p) => PAIN_LABELS[p.zone] ?? p.zone) ?? [];
  const weekMarks = WEEKDAY_LABELS.map((label, index) => {
    const day = new Date(weekStart);
    day.setDate(weekStart.getDate() + index);
    return {
      label,
      trained: weekSessions.some((row) => sameLocalDay(row.startedAt, day)),
      isToday: sameLocalDay(now, day),
    };
  });
  const sessionsThisWeek = weekSessions.length;
  const heroName = active?.plan?.name ?? plan.name;
  const heroMeta = active
    ? "Offene Session"
    : `${plan.exercises.length} Übungen`;
  const primaryHref = active ? `/workout/session/${active.id}` : `/workout/today?planId=${plan.id}`;
  const primaryLabel = active ? "Training fortsetzen" : "Training starten";
  const dateLabel = now.toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm capitalize text-neutral-500">{dateLabel}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">Heute</h1>
        </div>
        <p className="pb-1 text-right text-sm text-neutral-400">
          <span className="font-semibold text-emerald-400">{streak}</span>
          <span className="block text-xs text-neutral-500">Tage in Folge</span>
        </p>
      </header>

      <section aria-label="Diese Woche" className="space-y-2">
        <ol className="grid grid-cols-7 gap-1.5">
          {weekMarks.map((day) => (
            <li key={day.label} className="text-center">
              <span
                className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-xs font-medium ${
                  day.trained
                    ? "bg-emerald-500 text-neutral-950"
                    : "bg-neutral-900 text-neutral-500"
                } ${day.isToday && !day.trained ? "ring-1 ring-emerald-500/80 text-neutral-200" : ""}`}
              >
                {day.label}
              </span>
            </li>
          ))}
        </ol>
        <p className="text-xs text-neutral-500">
          {sessionsThisWeek === 0
            ? "Diese Woche noch kein Training"
            : sessionsThisWeek === 1
              ? "1 Training diese Woche"
              : `${sessionsThisWeek} Trainings diese Woche`}
        </p>
      </section>

      <section className="rounded-3xl border border-neutral-800 bg-neutral-900/70 p-5 space-y-4">
        <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
          {active ? "Laufendes Training" : "Nächstes Training"}
        </p>
        <div>
          <h2 className="text-2xl font-semibold leading-tight">{heroName}</h2>
          <p className="mt-1 text-sm text-neutral-400">{heroMeta}</p>
        </div>
        <Link
          href={primaryHref}
          className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-emerald-500 text-lg font-semibold text-neutral-950 hover:bg-emerald-400"
        >
          {primaryLabel}
        </Link>
        {active && active.planId !== plan.id ? (
          <Link
            href={`/workout/today?planId=${plan.id}`}
            className="block text-center text-sm text-neutral-500 hover:text-neutral-300"
          >
            Stattdessen heutiges Training
          </Link>
        ) : null}
      </section>

      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-2">
          <p className="text-xs text-neutral-500">Level {xpInfo.level}</p>
          <p className="text-lg font-semibold">{gam?.totalXp ?? 0} XP</p>
          <div className="h-1.5 overflow-hidden rounded-full bg-neutral-800">
            <div className="h-full bg-emerald-500" style={{ width: `${xpPct}%` }} />
          </div>
        </div>
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4">
          <p className="text-xs text-neutral-500">Ziele</p>
          {goals.length === 0 ? (
            <p className="mt-2 text-sm text-neutral-400">Noch keine aktiven Ziele.</p>
          ) : (
            <ul className="mt-2 space-y-1 text-sm text-neutral-200">
              {goals.map((goal) => (
                <li key={goal.id} className="truncate">
                  {goal.title}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {painLabels.length > 0 ? (
        <p className="rounded-2xl border border-amber-900/40 bg-amber-950/20 px-4 py-3 text-sm text-amber-100/90">
          Schonzonen: {painLabels.join(", ")}
        </p>
      ) : null}

      {achievements.length > 0 ? (
        <ul className="flex flex-wrap gap-2" aria-label="Abzeichen">
          {achievements.map((badge) => {
            const meta = ACHIEVEMENT_META[badge.key];
            return (
              <li
                key={badge.id}
                title={meta?.description ?? badge.key}
                className="rounded-xl border border-neutral-800 bg-neutral-900 px-2.5 py-1 text-lg"
              >
                {meta?.icon ?? "🏆"}
              </li>
            );
          })}
        </ul>
      ) : null}

      <section className="space-y-2">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-medium text-neutral-300">Zuletzt</h2>
          <Link href="/history" className="text-sm text-emerald-400">
            Historie
          </Link>
        </div>
        {recent.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-neutral-800 px-4 py-6 text-sm text-neutral-500">
            Noch kein abgeschlossenes Training. Der erste Satz zählt.
          </p>
        ) : (
          <ul className="divide-y divide-neutral-800 overflow-hidden rounded-2xl border border-neutral-800">
            {recent.map((row) => (
              <li key={row.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <span>
                  <span className="block text-neutral-200">
                    {row.plan?.name ?? "Training"}
                  </span>
                  <span className="text-xs text-neutral-500">
                    {row.startedAt.toLocaleDateString("de-DE", { dateStyle: "medium" })}
                  </span>
                </span>
                <span className="text-neutral-500">
                  {row.perceivedDifficulty != null ? `RPE ${row.perceivedDifficulty}` : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
