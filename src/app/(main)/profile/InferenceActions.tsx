"use client";

import { useTransition } from "react";
import { confirmInferenceAction } from "@/actions/equipment-photo";

export function InferenceActions({ inferenceId }: { inferenceId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex gap-2">
      <button
        type="button"
        disabled={pending}
        className="rounded-lg bg-emerald-700 hover:bg-emerald-600 px-3 py-1.5 text-sm"
        onClick={() =>
          startTransition(() => void confirmInferenceAction(inferenceId, true))
        }
      >
        Übernehmen
      </button>
      <button
        type="button"
        disabled={pending}
        className="rounded-lg border border-neutral-600 px-3 py-1.5 text-sm"
        onClick={() =>
          startTransition(() => void confirmInferenceAction(inferenceId, false))
        }
      >
        Ablehnen
      </button>
    </div>
  );
}
