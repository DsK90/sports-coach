/** XP pro abgeschlossenem Training (Basis) */
export const XP_WORKOUT_BASE = 45;
/** XP pro geloggtem Satz */
export const XP_PER_SET = 2;
/** XP pro Stufe: level 1 → 0–249, danach +250 pro Stufe */
export const XP_PER_LEVEL = 250;

export function levelFromTotalXp(totalXp: number): number {
  return Math.min(99, Math.floor(totalXp / XP_PER_LEVEL) + 1);
}

export function xpProgressInLevel(totalXp: number): {
  level: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
} {
  const level = levelFromTotalXp(totalXp);
  const xpIntoLevel = totalXp % XP_PER_LEVEL;
  return {
    level,
    xpIntoLevel,
    xpForNextLevel: XP_PER_LEVEL,
  };
}

export const ACHIEVEMENT_META: Record<
  string,
  { title: string; description: string; icon: string }
> = {
  FIRST_WORKOUT: {
    title: "Erster Schritt",
    description: "Ein Training abgeschlossen.",
    icon: "🎯",
  },
  WORKOUTS_10: {
    title: "Routine",
    description: "10 Trainings abgeschlossen.",
    icon: "🔥",
  },
  WORKOUTS_50: {
    title: "Disziplin",
    description: "50 Trainings abgeschlossen.",
    icon: "💪",
  },
  STREAK_3: {
    title: "3-Tage-Flow",
    description: "3 Tage in Folge trainiert.",
    icon: "⚡",
  },
  STREAK_7: {
    title: "Wochen-Fokus",
    description: "7 Tage in Folge trainiert.",
    icon: "🏅",
  },
  LEVEL_5: {
    title: "Level 5",
    description: "Erreiche Level 5.",
    icon: "⭐",
  },
  XP_2000: {
    title: "XP-Sammler",
    description: "2000 XP gesammelt.",
    icon: "✨",
  },
};
