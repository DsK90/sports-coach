import Link from "next/link";
import { auth } from "@/auth";
import { ACHIEVEMENT_META, xpProgressInLevel } from "@/lib/gamification";
import prisma from "@/lib/prisma";
import { ensureDailyPlan } from "@/lib/planning/generate-daily-plan";
import { computeTrainingStreak } from "@/lib/streak";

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

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) return null;
  const userId = session.user.id;

  const [plan, recent, streak, goals, profile, sessionsThisWeek, gam, achievements] =
    await Promise.all([
      ensureDailyPlan(userId),
      prisma.workoutSession.findMany({
        where: { userId, status: "COMPLETED" },
        orderBy: { startedAt: "desc" },
        take: 5,
      }),
      computeTrainingStreak(prisma, userId),
      prisma.trainingGoal.findMany({
        where: { userId, active: true },
        orderBy: { createdAt: "desc" },
        take: 6,
      }),
      prisma.userProfile.findUnique({
        where: { userId },
        include: { painZones: true },
      }),
      countSessionsThisWeek(userId),
      prisma.userGamification.findUnique({ where: { userId } }),
      prisma.userAchievement.findMany({
        where: { userId },
        orderBy: { unlockedAt: "asc" },
      }),
    ]);

  const xpInfo = xpProgressInLevel(gam?.totalXp ?? 0);
  const xpPct = Math.min(100, (xpInfo.xpIntoLevel / xpInfo.xpForNextLevel) * 100);

  const painLabels =
    profile?.painZones.map((p) => PAIN_LABELS[p.zone] ?? p.zone) ?? [];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-neutral-400 text-sm mt-1">
          Streak: <span className="text-emerald-400 font-medium">{streak}</span> Tage in Folge ·{" "}
          <span className="text-neutral-500">
            diese Woche: {sessionsThisWeek} Session{sessionsThisWeek === 1 ? "" : "s"}
          </span>
        </p>
      </header>

      <section className="rounded-2xl border border-violet-900/40 bg-violet-950/25 p-4 space-y-3">
        <h2 className="text-sm font-medium text-violet-200">Level und XP</h2>
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-2xl font-bold text-white">Level {xpInfo.level}</p>
          <p className="text-sm text-neutral-400">{gam?.totalXp ?? 0} XP gesamt</p>
        </div>
        <div className="h-2 rounded-full bg-neutral-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-600 to-emerald-500 transition-[width]"
            style={{ width: `${xpPct}%` }}
          />
        </div>
        <p className="text-xs text-neutral-500">
          {xpInfo.xpIntoLevel} / {xpInfo.xpForNextLevel} XP bis zur nächsten Stufe · jedes abgeschlossene
          Training bringt Basis-XP + Bonus pro Satz
        </p>
        {achievements.length > 0 && (
          <div className="pt-2 border-t border-violet-900/30">
            <p className="text-xs text-neutral-500 mb-2">Abzeichen</p>
            <ul className="flex flex-wrap gap-2">
              {achievements.map((a) => {
                const meta = ACHIEVEMENT_META[a.key];
                return (
                  <li
                    key={a.id}
                    title={meta?.description ?? a.key}
                    className="text-lg px-2 py-1 rounded-lg bg-neutral-900 border border-neutral-700"
                  >
                    {meta?.icon ?? "🏆"}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </section>

      {goals.length > 0 && (
        <section className="rounded-2xl border border-neutral-800 bg-neutral-900/30 p-4">
          <h2 className="text-sm font-medium text-neutral-300 mb-2">Aktive Ziele</h2>
          <ul className="text-sm space-y-1">
            {goals.map((g) => (
              <li key={g.id}>
                <span className="text-neutral-200">{g.title}</span>
                {g.description && (
                  <span className="text-neutral-500"> — {g.description}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {painLabels.length > 0 && (
        <section className="rounded-2xl border border-amber-900/40 bg-amber-950/20 p-4">
          <h2 className="text-sm font-medium text-amber-200/90 mb-2">Schmerz-/Schonzonen</h2>
          <p className="text-sm text-neutral-400">{painLabels.join(", ")}</p>
          <p className="text-xs text-neutral-600 mt-2">
            Die Planung blendet passende Übungen zurück oder wählt Alternativen.
          </p>
        </section>
      )}

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-4 space-y-3">
        <h2 className="text-sm font-medium text-neutral-300">Heutiges Training</h2>
        <p className="text-lg font-medium">{plan.name}</p>
        <p className="text-sm text-neutral-500">
          {plan.exercises.length} Übungen · regelbasiert mit deinem Equipment
        </p>
        <Link
          href={`/workout/today?planId=${plan.id}`}
          className="inline-flex rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-3 font-medium"
        >
          Training starten
        </Link>
      </section>

      <section>
        <h2 className="text-sm font-medium text-neutral-400 mb-2">Letzte Sessions</h2>
        <ul className="space-y-2 text-sm">
          {recent.length === 0 && (
            <li className="text-neutral-500">Noch keine abgeschlossenen Trainings.</li>
          )}
          {recent.map((s) => (
            <li key={s.id} className="flex justify-between border-b border-neutral-800 py-2">
              <span>{s.startedAt.toLocaleDateString("de-DE")}</span>
              <span className="text-neutral-500">
                {s.perceivedDifficulty != null ? `RPE Ø ${s.perceivedDifficulty}` : "—"}
              </span>
            </li>
          ))}
        </ul>
        <Link href="/history" className="text-sm text-emerald-400 mt-3 inline-block">
          Zur Historie →
        </Link>
      </section>
    </div>
  );
}

async function countSessionsThisWeek(userId: string) {
  const now = new Date();
  const start = new Date(now);
  const dow = now.getDay();
  const fromMonday = dow === 0 ? -6 : 1 - dow;
  start.setDate(now.getDate() + fromMonday);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);

  return prisma.workoutSession.count({
    where: {
      userId,
      status: "COMPLETED",
      startedAt: { gte: start, lt: end },
    },
  });
}
