import Link from "next/link";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";

type Props = { params: Promise<{ sessionId: string }> };

export default async function HistorySessionDetailPage({ params }: Props) {
  const session = await auth();
  if (!session?.user?.id) return null;
  const { sessionId } = await params;

  const ws = await prisma.workoutSession.findFirst({
    where: {
      id: sessionId,
      userId: session.user.id,
      status: "COMPLETED",
    },
    include: {
      plan: { select: { name: true } },
      exercises: {
        orderBy: { sortOrder: "asc" },
        include: {
          exercise: { select: { name: true, isTimeBased: true } },
          sets: { orderBy: { setIndex: "asc" } },
        },
      },
    },
  });

  if (!ws) notFound();

  return (
    <div className="space-y-6">
      <p className="text-sm">
        <Link href="/history" className="text-emerald-400 hover:text-emerald-300">
          ← Historie
        </Link>
      </p>
      <header>
        <h1 className="text-2xl font-semibold">
          {ws.plan?.name ?? "Training"}
        </h1>
        <p className="text-neutral-400 text-sm mt-1">
          {ws.startedAt.toLocaleString("de-DE", {
            dateStyle: "full",
            timeStyle: "short",
          })}
          {ws.endedAt && (
            <span className="text-neutral-500">
              {" "}
              — Ende {ws.endedAt.toLocaleTimeString("de-DE", { timeStyle: "short" })}
            </span>
          )}
        </p>
        {ws.perceivedDifficulty != null && (
          <p className="text-sm text-neutral-500 mt-2">
            Wahrgenommene Anstrengung (RPE): {ws.perceivedDifficulty}
          </p>
        )}
        {ws.notes && (
          <p className="text-sm text-neutral-300 mt-2 whitespace-pre-wrap border border-neutral-800 rounded-lg p-3 bg-neutral-900/50">
            {ws.notes}
          </p>
        )}
      </header>

      <ul className="space-y-6">
        {ws.exercises.map((se) => (
          <li
            key={se.id}
            className="border border-neutral-800 rounded-xl p-4 bg-neutral-900/30"
          >
            <h2 className="font-medium text-neutral-100 mb-3">{se.exercise.name}</h2>
            {se.skippedReason && (
              <p className="text-xs text-amber-200/80 mb-2">Übersprungen: {se.skippedReason}</p>
            )}
            <ul className="space-y-1 text-sm">
              {se.sets.map((st) => (
                <li
                  key={st.id}
                  className="flex flex-wrap gap-x-4 gap-y-1 text-neutral-300 border-b border-neutral-800/60 pb-1 last:border-0"
                >
                  <span className="text-neutral-500 w-16">Satz {st.setIndex + 1}</span>
                  {se.exercise.isTimeBased ? (
                    <span>{st.durationSec != null ? `${st.durationSec} s` : "—"}</span>
                  ) : (
                    <>
                      <span>
                        {st.reps != null ? `${st.reps} Wdh.` : "—"}
                        {st.weightKg != null && ` · ${st.weightKg} kg`}
                      </span>
                    </>
                  )}
                  {st.rpe != null && (
                    <span className="text-neutral-500">RPE {st.rpe}</span>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
