import type { PrismaClient } from "@prisma/client";

/** Aus Liste abgeschlossener Sessions (beliebige Reihenfolge) Streak berechnen. */
export function streakLengthFromSessions(sessions: { startedAt: Date }[]): number {
  const days = new Set(
    sessions.map((s) => {
      const d = new Date(s.startedAt);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    }),
  );
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 400; i++) {
    const check = new Date(today);
    check.setDate(check.getDate() - i);
    check.setHours(0, 0, 0, 0);
    if (days.has(check.getTime())) streak++;
    else break;
  }
  return streak;
}

/** Aufeinanderfolgende Kalendertage mit mindestens einem abgeschlossenen Training (ab heute rückwärts). */
export async function computeTrainingStreak(
  prisma: PrismaClient,
  userId: string,
): Promise<number> {
  const sessions = await prisma.workoutSession.findMany({
    where: { userId, status: "COMPLETED" },
    select: { startedAt: true },
    orderBy: { startedAt: "desc" },
    take: 400,
  });
  return streakLengthFromSessions(sessions);
}
