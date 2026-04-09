import type { Prisma } from "@prisma/client";
import {
  ACHIEVEMENT_META,
  XP_PER_SET,
  XP_WORKOUT_BASE,
  levelFromTotalXp,
} from "@/lib/gamification";
import { streakLengthFromSessions } from "@/lib/streak";

export async function applyWorkoutCompletionRewardsTx(
  tx: Prisma.TransactionClient,
  userId: string,
  sessionId: string,
) {
  const setCount = await tx.workoutSet.count({
    where: { sessionExercise: { sessionId } },
  });
  const xpGain = XP_WORKOUT_BASE + setCount * XP_PER_SET;

  const existing = await tx.userGamification.findUnique({ where: { userId } });
  const newTotal = (existing?.totalXp ?? 0) + xpGain;
  const newLevel = levelFromTotalXp(newTotal);

  await tx.userGamification.upsert({
    where: { userId },
    create: {
      userId,
      totalXp: xpGain,
      level: levelFromTotalXp(xpGain),
    },
    update: {
      totalXp: newTotal,
      level: newLevel,
    },
  });

  const totalWorkouts = await tx.workoutSession.count({
    where: { userId, status: "COMPLETED" },
  });
  const sessionsForStreak = await tx.workoutSession.findMany({
    where: { userId, status: "COMPLETED" },
    select: { startedAt: true },
    orderBy: { startedAt: "desc" },
    take: 400,
  });
  const streak = streakLengthFromSessions(sessionsForStreak);

  const toUnlock = new Set<string>();
  if (totalWorkouts >= 1) toUnlock.add("FIRST_WORKOUT");
  if (totalWorkouts >= 10) toUnlock.add("WORKOUTS_10");
  if (totalWorkouts >= 50) toUnlock.add("WORKOUTS_50");
  if (streak >= 3) toUnlock.add("STREAK_3");
  if (streak >= 7) toUnlock.add("STREAK_7");
  if (newLevel >= 5) toUnlock.add("LEVEL_5");
  if (newTotal >= 2000) toUnlock.add("XP_2000");

  for (const key of toUnlock) {
    if (!ACHIEVEMENT_META[key]) continue;
    await tx.userAchievement.upsert({
      where: {
        userId_key: { userId, key },
      },
      create: { userId, key },
      update: {},
    });
  }
}
