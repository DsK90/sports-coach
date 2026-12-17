"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { startWorkoutSessionAction } from "@/actions/workout-start";

const PAINS = [
  { v: "NECK", l: "Nacken" },
  { v: "SHOULDER", l: "Schulter" },
  { v: "UPPER_BACK", l: "oberer Rücken" },
  { v: "LOWER_BACK", l: "unterer Rücken" },
  { v: "KNEE", l: "Knie" },
  { v: "WRIST", l: "Handgelenk" },
  { v: "HIP", l: "Hüfte" },
  { v: "ELBOW", l: "Ellbogen" },
  { v: "CHEST", l: "Brust" },
  { v: "ANKLE", l: "Sprunggelenk" },
] as const;

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="min-h-14 w-full rounded-2xl bg-emerald-500 text-base font-semibold text-neutral-950 hover:bg-emerald-400 disabled:opacity-50"
    >
      {pending ? "…" : "Training starten"}
    </button>
  );
}

export function WorkoutStartPainForm({
  planId,
  initialSelected,
}: {
  planId: string;
  initialSelected: string[];
}) {
  const selected = new Set(initialSelected);
  const [state, formAction] = useActionState(startWorkoutSessionAction, {});

  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Vor dem Start</h1>
        <p className="text-sm text-neutral-500 mt-1">
          Schmerz- oder Problemzonen für heute — wir speichern sie im Profil und für diese Session.
          Ohne Auswahl = keine markierten Zonen.
        </p>
      </header>

      {state.error ? (
        <p className="text-sm text-red-400 border border-red-900/50 rounded-lg px-3 py-2">{state.error}</p>
      ) : null}

      <form action={formAction} className="space-y-6">
        <input type="hidden" name="planId" value={planId} />
        <section className="space-y-2">
          <h2 className="text-sm font-medium text-neutral-300">Schmerz-/Problemzonen heute</h2>
          <div className="flex flex-wrap gap-2">
            {PAINS.map((p) => (
              <label
                key={p.v}
                className="flex min-h-12 cursor-pointer items-center gap-2 rounded-2xl border border-neutral-700 px-4 py-3 text-sm hover:bg-neutral-900"
              >
                <input
                  type="checkbox"
                  name="painZones"
                  value={p.v}
                  defaultChecked={selected.has(p.v)}
                  className="rounded"
                />
                {p.l}
              </label>
            ))}
          </div>
        </section>
        <Submit />
      </form>

      <Link href="/dashboard" className="text-sm text-neutral-500 block text-center">
        Abbrechen
      </Link>
    </div>
  );
}
