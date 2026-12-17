import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import { ProfileBackLink } from "@/components/profile-back-link";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Historie",
};

export default async function HistoryPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const rows = await prisma.workoutSession.findMany({
    where: { userId: session.user.id, status: "COMPLETED" },
    orderBy: { startedAt: "desc" },
    take: 40,
    include: {
      plan: { select: { name: true } },
    },
  });

  return (
    <div className="space-y-6">
      <ProfileBackLink />
      <h1 className="text-3xl font-semibold tracking-tight">Historie</h1>
      <ul className="space-y-3 text-sm">
        {rows.length === 0 && (
          <li className="rounded-2xl border border-dashed border-neutral-800 px-4 py-8 text-center text-neutral-500">
            Noch keine abgeschlossenen Trainings.
          </li>
        )}
        {rows.map((r) => (
          <li key={r.id}>
            <Link
              href={`/history/${r.id}`}
              className="border border-neutral-800 rounded-xl p-4 flex justify-between gap-4 hover:border-neutral-600 transition-colors block"
            >
              <div>
                <p className="font-medium">
                  {r.startedAt.toLocaleString("de-DE", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
                <p className="text-neutral-500">{r.plan?.name ?? "Training"}</p>
              </div>
              <div className="text-right text-neutral-400">
                {r.perceivedDifficulty != null ? (
                  <span>RPE {r.perceivedDifficulty}</span>
                ) : (
                  <span>—</span>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
