"use client";

import type { Exercise, ExerciseMedia } from "@prisma/client";
import { useEffect } from "react";
import { ExerciseMediaAttribution } from "@/components/ExerciseMediaDisplay";
import { exerciseMediaMayDisplay } from "@/lib/exercise-media";

const EQUIP_LABELS: Record<string, string> = {
  NONE: "Kein Equipment",
  DUMBBELL: "Kurzhanteln",
  BARBELL: "Langhantel",
  RESISTANCE_BAND: "Widerstandsbänder",
  KETTLEBELL: "Kettlebell",
  PULLUP_BAR: "Klimmzugstange",
  MACHINES: "Geräte",
  BENCH: "Bank",
  MAT: "Matte",
  CABLE: "Kabelzug",
  OTHER: "Sonstiges",
};

const MUSCLE_LABELS: Record<string, string> = {
  CHEST: "Brust",
  BACK: "Rücken",
  SHOULDERS: "Schultern",
  BICEPS: "Bizeps",
  TRICEPS: "Trizeps",
  FOREARMS: "Unterarme",
  CORE_ABS: "Core/Bauch",
  GLUTES: "Gesäß",
  QUADS: "Oberschenkel vorne",
  HAMSTRINGS: "Oberschenkel hinten",
  CALVES: "Waden",
  FULL_BODY: "Ganzkörper",
  CARDIO_SYSTEM: "Ausdauer",
};

function listMuscles(groups: string[]) {
  return groups.map((g) => MUSCLE_LABELS[g] ?? g).join(", ");
}

export function ExerciseDetailModal({
  exercise,
  displayMedia,
  open,
  onClose,
}: {
  exercise: Exercise;
  /** Katalog-Medium nur für Credit-Zeile im Modal (kein Bild/Video im Modal). */
  displayMedia?: Pick<
    ExerciseMedia,
    | "license"
    | "origin"
    | "attributionText"
    | "attributionAuthor"
    | "attributionSource"
    | "attributionLicenseType"
    | "attributionUsageHint"
    | "attributionOriginalUrl"
    | "attributionUrl"
  > | null;
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/75"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="exercise-detail-title"
        className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border border-neutral-700 bg-neutral-950 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5">
          <div className="flex justify-between items-start gap-4 mb-3">
            <h2 id="exercise-detail-title" className="text-xl font-semibold leading-tight pr-2">
              {exercise.name}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-lg border border-neutral-600 px-2.5 py-1 text-sm text-neutral-400 hover:bg-neutral-900"
            >
              Schließen
            </button>
          </div>

          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-neutral-500 text-xs uppercase tracking-wide mb-1">Beschreibung</dt>
              <dd className="text-neutral-200 leading-relaxed whitespace-pre-wrap">
                {exercise.description}
              </dd>
            </div>
            <div>
              <dt className="text-neutral-500 text-xs uppercase tracking-wide mb-1">Muskeln</dt>
              <dd className="text-neutral-300">
                <span className="text-emerald-400/90">Primär:</span>{" "}
                {listMuscles(exercise.primaryMuscles as unknown as string[])}
                {exercise.secondaryMuscles.length > 0 && (
                  <>
                    <br />
                    <span className="text-neutral-500">Sekundär:</span>{" "}
                    {listMuscles(exercise.secondaryMuscles as unknown as string[])}
                  </>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-neutral-500 text-xs uppercase tracking-wide mb-1">Equipment</dt>
              <dd className="text-neutral-300">
                {exercise.equipment.length === 0
                  ? "—"
                  : exercise.equipment
                      .map((e) => EQUIP_LABELS[e] ?? e)
                      .join(", ")}
              </dd>
            </div>
            {exercise.contraindicationNote && (
              <div>
                <dt className="text-amber-200/80 text-xs uppercase tracking-wide mb-1">Hinweis</dt>
                <dd className="text-amber-100/90">{exercise.contraindicationNote}</dd>
              </div>
            )}
          </dl>
          {displayMedia &&
          exerciseMediaMayDisplay(displayMedia) &&
          (displayMedia.license !== "CLEARED_NO_ATTRIBUTION_NEEDED" ||
            !!displayMedia.attributionSource?.trim()) ? (
            <section
              className="mt-4 pt-4 border-t border-neutral-800"
              aria-labelledby="exercise-attribution-heading"
            >
              <h3
                id="exercise-attribution-heading"
                className="text-neutral-500 text-xs uppercase tracking-wide mb-2 font-normal"
              >
                {displayMedia.license === "CLEARED_NO_ATTRIBUTION_NEEDED"
                  ? "Herkunft"
                  : "Attribution / Credits"}
              </h3>
              <ExerciseMediaAttribution media={displayMedia} embedded />
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
