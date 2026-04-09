import Link from "next/link";
import { auth } from "@/auth";
import { WeeklyVolumeChart } from "@/components/WeeklyVolumeChart";
import prisma from "@/lib/prisma";
import { computePersonalRecords, prSetInclude } from "@/lib/personal-records";
import { aggregateSessionsToWeeklyVolume } from "@/lib/training-stats";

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
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-semibold">Fortschritt</h1>
        <p className="text-neutral-400 text-sm mt-1">
          Volumen pro Woche, persönliche Rekorde und Export.
        </p>
      </header>

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-medium text-neutral-200">Volumen (letzte {WEEKS} Wochen)</h2>
          <Link
            href="/api/export/workouts"
            className="text-xs text-emerald-400 hover:text-emerald-300"
          >
            CSV exportieren →
          </Link>
        </div>
        <p className="text-xs text-neutral-500">
          Summe Gewicht × Wiederholungen pro Kalenderwoche (Montag–Sonntag).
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

      <section className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4">
        <h2 className="text-sm font-medium text-neutral-200 mb-2">Trainingspläne & Wochen</h2>
        <p className="text-sm text-neutral-400 mb-3">
          Tagespläne werden mit einer Wochen-Markierung gespeichert — Übersicht unter{" "}
          <Link href="/programs" className="text-emerald-400 underline">
            Programme
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
