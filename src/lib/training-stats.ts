/** Aggregierte Trainingsstatistiken (Volumen, Wochen). */

export type WeekVolumePoint = {
  weekKey: string;
  weekStart: Date;
  weekLabel: string;
  /** Summe Gewicht × Wiederholungen (kg) bei Kraft-Sätzen */
  tonnageKg: number;
  /** Anzahl geloggter Kraft-Sätze (mit reps & weight) */
  strengthSets: number;
  /** Gesamtdauer Zeit-Übungen (Sekunden) */
  timeSec: number;
};

function startOfIsoWeekMonday(d: Date): Date {
  const x = new Date(d);
  const dow = x.getDay();
  const diff = dow === 0 ? -6 : 1 - dow;
  x.setDate(x.getDate() + diff);
  x.setHours(0, 0, 0, 0);
  return x;
}

function weekKeyFromDate(d: Date): string {
  const s = startOfIsoWeekMonday(d);
  return s.toISOString().slice(0, 10);
}

function formatWeekLabel(weekStart: Date): string {
  return weekStart.toLocaleDateString("de-DE", {
    day: "numeric",
    month: "short",
  });
}

export function aggregateSessionsToWeeklyVolume(
  sessions: {
    startedAt: Date;
    exercises: {
      exercise: { isTimeBased: boolean };
      sets: {
        reps: number | null;
        weightKg: number | null;
        durationSec: number | null;
      }[];
    }[];
  }[],
  numWeeks: number,
): WeekVolumePoint[] {
  const bucket = new Map<
    string,
    { tonnage: number; sets: number; time: number; weekStart: Date }
  >();

  for (const s of sessions) {
    const ws = startOfIsoWeekMonday(s.startedAt);
    const key = weekKeyFromDate(ws);
    if (!bucket.has(key)) {
      bucket.set(key, { tonnage: 0, sets: 0, time: 0, weekStart: ws });
    }
    const b = bucket.get(key)!;
    for (const ex of s.exercises) {
      for (const st of ex.sets) {
        if (ex.exercise.isTimeBased && st.durationSec != null) {
          b.time += st.durationSec;
        } else if (
          st.weightKg != null &&
          st.reps != null &&
          st.reps > 0 &&
          st.weightKg > 0
        ) {
          b.tonnage += st.weightKg * st.reps;
          b.sets += 1;
        }
      }
    }
  }

  const now = new Date();
  const points: WeekVolumePoint[] = [];
  for (let i = numWeeks - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i * 7);
    const ws = startOfIsoWeekMonday(d);
    const key = weekKeyFromDate(ws);
    const row = bucket.get(key);
    points.push({
      weekKey: key,
      weekStart: ws,
      weekLabel: formatWeekLabel(ws),
      tonnageKg: row?.tonnage ?? 0,
      strengthSets: row?.sets ?? 0,
      timeSec: row?.time ?? 0,
    });
  }
  return points;
}
