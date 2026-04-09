import Link from "next/link";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";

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
        <h1 className="text-2xl font-semibold">Programme & Pläne</h1>
        <p className="text-neutral-400 text-sm mt-1">
          Erstellte Tagespläne, gruppiert nach Wochen-Label. Regelbasierte Pläne erhalten beim
          Erzeugen ein Label (siehe tägliche Planung).
        </p>
      </header>

      {orderedKeys.length === 0 ? (
        <p className="text-neutral-500 text-sm">Noch keine Pläne.</p>
      ) : (
        <ul className="space-y-6">
          {orderedKeys.map((label) => (
            <li key={label}>
              <h2 className="text-sm font-medium text-emerald-400/90 mb-2">{label}</h2>
              <ul className="space-y-2 text-sm border border-neutral-800 rounded-xl p-3 bg-neutral-900/30">
                {groups.get(label)!.map((p) => (
                  <li key={p.id} className="flex justify-between gap-2 text-neutral-300">
                    <span>{p.name}</span>
                    <span className="text-neutral-500 shrink-0">
                      {p.scheduledFor
                        ? p.scheduledFor.toLocaleDateString("de-DE", {
                            dateStyle: "medium",
                          })
                        : "—"}
                      {p._count.sessions > 0 && (
                        <span className="ml-2">· {p._count.sessions} Session(s)</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}

      <p className="text-xs text-neutral-600">
        <Link href="/progress" className="text-emerald-500/90">
          ← Fortschritt
        </Link>
      </p>
    </div>
  );
}
