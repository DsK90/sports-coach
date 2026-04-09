"use client";

import { useState, useTransition } from "react";
import { updateSetsPerExerciseAction } from "@/actions/training-preferences";
import {
  SETS_PER_EXERCISE_MAX,
  SETS_PER_EXERCISE_MIN,
  clampSetsPerExercise,
} from "@/lib/training-preferences";

export function SetsPerExerciseForm({ initialValue }: { initialValue: number }) {
  const [pending, startTransition] = useTransition();
  const [value, setValue] = useState(() => clampSetsPerExercise(initialValue));
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        setNotice(null);
        startTransition(async () => {
          const r = await updateSetsPerExerciseAction(value);
          if (r.error) setNotice(r.error);
          else
            setNotice(
              "Gespeichert. Standard für neue Pläne und Übungen ohne eigene Sätze im Training.",
            );
        });
      }}
    >
      <label className="flex flex-col gap-1.5 text-sm max-w-xs">
        <span className="text-neutral-400">Sätze pro Übung</span>
        <input
          name="setsPerExercise"
          type="number"
          min={SETS_PER_EXERCISE_MIN}
          max={SETS_PER_EXERCISE_MAX}
          value={value}
          onChange={(e) =>
            setValue(clampSetsPerExercise(parseInt(e.target.value, 10)))
          }
          className="rounded-lg bg-neutral-950 border border-neutral-700 px-3 py-2 text-neutral-100"
        />
        <span className="text-xs text-neutral-600">
          Standard, wenn du im Training keine Sätze pro Übung gespeichert hast ({SETS_PER_EXERCISE_MIN}–
          {SETS_PER_EXERCISE_MAX}). Pro Übung kannst du im Workout-Screen eine eigene Anzahl setzen.
        </span>
      </label>
      <button
        type="submit"
        disabled={pending}
        className="rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-4 py-2 text-sm font-medium"
      >
        {pending ? "Speichern…" : "Speichern"}
      </button>
      {notice ? (
        <p
          className={`text-xs ${notice.startsWith("Gespeichert") ? "text-emerald-500/90" : "text-amber-400"}`}
        >
          {notice}
        </p>
      ) : null}
    </form>
  );
}
