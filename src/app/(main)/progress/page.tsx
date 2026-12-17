import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import { WeeklyVolumeChart } from "@/components/WeeklyVolumeChart";
import prisma from "@/lib/prisma";
import { computePersonalRecords, prSetInclude } from "@/lib/personal-records";
import { aggregateSessionsToWeeklyVolume } from "@/lib/training-stats";

export const metadata: Metadata = {
  title: "Fortschritt",
};

const WEEKS = 10;

export default async function ProgressPage() {
  const session = await auth();
  if (!session?.user?.id) return null;
  const userId = session.user.id;

  const since = new Date();
  since.setDate(since.getDate() - WEEKS * 7);

  const [sessionsForVol, prSets] = await Promise.all([
    prisma.workoutSession.findMany({
      where: {
        userId,
        status: "COMPLETED",
        startedAt: { gte: since },
      },
      include: {
        exercises: {
          include: {
            exercise: { select: { isTimeBased: true } },
            sets: true,
          },
        },
      },
      orderBy: { startedAt: "asc" },
    }),
    prisma.workoutSet.findMany({
      where: {
        sessionExercise: { session: { userId, status: "COMPLETED" } },
      },
      include: prSetInclude,
    }),
  ]);

  const weekly = aggregateSessionsToWeeklyVolume(sessionsForVol, WEEKS);
  const prs = computePersonalRecords(prSets).slice(0, 20);

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Fortschritt</h1>
          <p className="mt-2 text-sm text-neutral-400">Volumen, Rekorde, Export.</p>
        </div>
        <Link href="/api/export/workouts" className="shrink-0 text-sm text-emerald-400">
          CSV
        </Link>
      </header>

      <section className="space-y-3 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4">
        <h2 className="text-sm font-medium text-neutral-200">
          Volumen, letzte {WEEKS} Wochen
        </h2>
        <p className="text-xs text-neutral-500">
          Summe aus Gewicht × Wiederholungen, Montag bis Sonntag.
        </p>
        <WeeklyVolumeChart data={weekly} />
      </section>

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-3">
        <h2 className="text-sm font-medium text-neutral-200">Persönliche Rekorde (Kraft)</h2>
        <p className="text-xs text-neutral-500">
          Bester geloggter Satz nach Tonnage (kg × Wdh.) pro Übung.
        </p>
        {prs.length === 0 ? (
          <p className="text-sm text-neutral-500">Noch keine Kraft-Sätze mit Gewicht.</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {prs.map((r) => (
              <li
                key={r.exerciseId}
                className="flex flex-wrap justify-between gap-2 border-b border-neutral-800/80 pb-2"
              >
                <span className="text-neutral-200 font-medium">{r.exerciseName}</span>
                <span className="text-neutral-400">
                  {r.weightKg} kg × {r.reps}{" "}
                  <span className="text-neutral-500">
                    (
                    {r.sessionDate.toLocaleDateString("de-DE", {
                      dateStyle: "medium",
                    })}
                    )
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="text-sm text-neutral-500">
        Tagespläne nach Woche stehen unter{" "}
        <Link href="/programs" className="text-emerald-400">
          Programme
        </Link>
        .
      </p>
    </div>
  );
}
