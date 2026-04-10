"use client";

import { useState, useTransition } from "react";
import { updateRestBetweenSetsSecAction } from "@/actions/training-preferences";
import {
  REST_BETWEEN_SETS_SEC_MAX,
  REST_BETWEEN_SETS_SEC_MIN,
  clampRestBetweenSetsSec,
} from "@/lib/training-preferences";

export function RestBetweenSetsForm({ initialValue }: { initialValue: number }) {
  const [pending, startTransition] = useTransition();
  const [value, setValue] = useState(() => clampRestBetweenSetsSec(initialValue));
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        setNotice(null);
        startTransition(async () => {
          const r = await updateRestBetweenSetsSecAction(value);
          if (r.error) setNotice(r.error);
          else setNotice("Gespeichert. Gilt für Pausen zwischen den Sätzen im Training.");
        });
      }}
    >
      <label className="flex flex-col gap-1.5 text-sm max-w-xs">
        <span className="text-neutral-400">Pause zwischen Sätzen (Sekunden)</span>
        <input
          name="restBetweenSetsSec"
          type="number"
          min={REST_BETWEEN_SETS_SEC_MIN}
          max={REST_BETWEEN_SETS_SEC_MAX}
          value={value}
          onChange={(e) =>
            setValue(clampRestBetweenSetsSec(parseInt(e.target.value, 10)))
          }
          className="rounded-lg bg-neutral-950 border border-neutral-700 px-3 py-2 text-neutral-100"
        />
        <span className="text-xs text-neutral-600">
          {REST_BETWEEN_SETS_SEC_MIN}–{REST_BETWEEN_SETS_SEC_MAX} Sekunden. Nach jedem bestätigten Satz
          (außer dem letzten einer Übung) startet diese Pause.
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
