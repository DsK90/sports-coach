import type { Metadata } from "next";
import Link from "next/link";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Programme",
};

export default async function ProgramsPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const plans = await prisma.workoutPlan.findMany({
    where: { userId: session.user.id },
    orderBy: { scheduledFor: "desc" },
    take: 80,
    include: {
      _count: { select: { sessions: true } },
    },
  });

  const groups = new Map<string, typeof plans>();
  for (const p of plans) {
    const key = p.weekLabel ?? "Ohne Wochen-Label";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(p);
  }

  const orderedKeys = [...groups.keys()];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Programme</h1>
        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
          Tagespläne nach Woche. Ein neuer Plan entsteht, wenn du das Training für den Tag öffnest.
        </p>
      </header>

      {orderedKeys.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-neutral-800 px-5 py-10 text-center">
          <p className="font-medium">Noch keine Pläne</p>
          <p className="mt-2 text-sm text-neutral-500">
            Starte das heutige Training. Der Plan erscheint danach hier.
          </p>
          <Link
            href="/dashboard"
            className="mt-5 inline-flex min-h-12 items-center justify-center rounded-2xl bg-emerald-500 px-5 font-semibold text-neutral-950"
          >
            Zu Heute
          </Link>
        </div>
      ) : (
        <ul className="space-y-6">
          {orderedKeys.map((label) => (
            <li key={label}>
              <h2 className="mb-2 text-xs font-medium uppercase tracking-wider text-neutral-500">
                {label}
              </h2>
              <ul className="divide-y divide-neutral-800 overflow-hidden rounded-2xl border border-neutral-800">
                {groups.get(label)!.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <span className="text-neutral-100">{p.name}</span>
                    <span className="shrink-0 text-right text-xs text-neutral-500">
                      {p.scheduledFor
                        ? p.scheduledFor.toLocaleDateString("de-DE", {
                            dateStyle: "medium",
                          })
                        : "Ohne Datum"}
                      {p._count.sessions > 0 ? (
                        <span className="mt-0.5 block">
                          {p._count.sessions} {p._count.sessions === 1 ? "Session" : "Sessions"}
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
