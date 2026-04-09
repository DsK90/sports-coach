"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import type { Exercise, ExerciseMedia } from "@prisma/client";
import { ExerciseDetailModal } from "@/components/ExerciseDetailModal";
import { ExerciseMediaDisplay } from "@/components/ExerciseMediaDisplay";
import { useWorkoutAudio } from "@/hooks/use-workout-audio";
import { finishWorkoutSession, logWorkoutSet } from "@/actions/workout";

export type RunnerItem = {
  sessionExerciseId: string;
  exercise: Exercise;
  displayMedia: Pick<
    ExerciseMedia,
    | "kind"
    | "url"
    | "alt"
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
  targetSets: number;
  targetReps: number;
  targetDurationSec: number | null;
  restSec: number;
  isTimeBased: boolean;
};

export function WorkoutRunner({
  sessionId,
  items,
  musicNote,
}: {
  sessionId: string;
  items: RunnerItem[];
  musicNote: string;
}) {
  const audio = useWorkoutAudio();
  const [ix, setIx] = useState(0);
  const [setIndex, setSetIndex] = useState(0);
  const [reps, setReps] = useState(String(items[0]?.targetReps ?? 12));
  const [weight, setWeight] = useState("");
  const [workLeft, setWorkLeft] = useState(0);
  const [restLeft, setRestLeft] = useState(0);
  const [roundStarted, setRoundStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);

  const cur = items[ix];
  const totalSets = cur?.targetSets ?? 3;

  useEffect(() => {
    if (!cur) return;
    setReps(String(cur.targetReps));
    setWeight("");
    setWorkLeft(0);
    setRestLeft(0);
    setRoundStarted(false);
    setDetailOpen(false);
  }, [cur]);

  const advanceAfterSet = useCallback(async () => {
    if (!cur) return;
    if (setIndex + 1 < totalSets) {
      setRestLeft(cur.restSec);
      return;
    }
    if (ix + 1 < items.length) {
      setIx((i) => i + 1);
      setSetIndex(0);
      return;
    }
    await finishWorkoutSession(sessionId, {});
    setDone(true);
  }, [cur, setIndex, totalSets, ix, items.length, sessionId]);

  useEffect(() => {
    if (restLeft <= 0) return;
    const iv = setInterval(() => {
      setRestLeft((prev) => {
        if (prev <= 1) {
          clearInterval(iv);
          setSetIndex((x) => x + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [restLeft > 0]);

  useEffect(() => {
    if (!cur?.isTimeBased || workLeft <= 0 || !roundStarted) return;
    const iv = setInterval(() => {
      setWorkLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(iv);
  }, [cur?.isTimeBased, roundStarted, workLeft > 0]);

  async function runCountdown() {
    await audio.unlock();
    for (let n = 3; n >= 1; n--) {
      audio.countdownTick();
      await new Promise((r) => setTimeout(r, 900));
    }
    audio.startSignal();
    if (cur.isTimeBased && cur.targetDurationSec) {
      setRoundStarted(true);
      setWorkLeft(cur.targetDurationSec);
    }
  }

  async function confirmRepSet() {
    if (!cur) return;
    const r = parseInt(reps, 10) || cur.targetReps;
    const w = weight.trim() ? parseFloat(weight) : null;
    await logWorkoutSet({
      sessionExerciseId: cur.sessionExerciseId,
      setIndex,
      reps: r,
      weightKg: w,
    });
    await advanceAfterSet();
  }

  async function confirmTimeSet() {
    if (!cur) return;
    await logWorkoutSet({
      sessionExerciseId: cur.sessionExerciseId,
      setIndex,
      durationSec: cur.targetDurationSec,
    });
    setWorkLeft(0);
    setRoundStarted(false);
    await advanceAfterSet();
  }

  const muscleList = cur
    ? [...cur.exercise.primaryMuscles, ...cur.exercise.secondaryMuscles].join(", ")
    : "";

  if (done) {
    return (
      <div className="text-center space-y-6 py-12">
        <h1 className="text-2xl font-semibold">Training abgeschlossen</h1>
        <Link href="/dashboard" className="text-emerald-400 underline">
          Zum Dashboard
        </Link>
      </div>
    );
  }

  if (!cur) return null;

  return (
    <div className="space-y-6">
      <p className="text-xs text-neutral-500">
        {ix + 1} / {items.length} Übungen
      </p>
      <button
        type="button"
        onClick={() => setDetailOpen(true)}
        className="text-left w-full group"
      >
        <h1 className="text-2xl font-bold leading-tight group-hover:text-emerald-300 transition-colors">
          {cur.exercise.name}
        </h1>
        <span className="text-xs text-neutral-500 block mt-1">Tippen für Details und Anleitung</span>
      </button>
      <p className="text-sm text-neutral-400">{muscleList}</p>
      <p className="text-sm leading-relaxed text-neutral-300 line-clamp-3">{cur.exercise.description}</p>
      <button
        type="button"
        onClick={() => setDetailOpen(true)}
        className="text-sm text-emerald-400 hover:text-emerald-300"
      >
        Vollständige Beschreibung und Hinweise
      </button>

      <ExerciseDetailModal
        exercise={cur.exercise}
        displayMedia={cur.displayMedia}
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
      />

      {cur.displayMedia && <ExerciseMediaDisplay media={cur.displayMedia} />}

      <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-4 space-y-2">
        <p className="text-sm text-neutral-400">
          Satz {setIndex + 1} von {totalSets}
        </p>
        {restLeft > 0 ? (
          <p className="text-2xl font-mono">Pause {restLeft}s</p>
        ) : cur.isTimeBased ? (
          <p className="text-3xl font-mono tabular-nums">{workLeft}s</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs text-neutral-500">
              Wdh.
              <input
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                className="mt-1 w-full rounded-lg bg-neutral-950 border border-neutral-700 px-2 py-2"
                inputMode="numeric"
              />
            </label>
            <label className="text-xs text-neutral-500">
              kg (optional)
              <input
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="mt-1 w-full rounded-lg bg-neutral-950 border border-neutral-700 px-2 py-2"
                inputMode="decimal"
              />
            </label>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {restLeft === 0 && (
          <>
            <button
              type="button"
              onClick={() => void runCountdown()}
              className="rounded-xl bg-emerald-600 hover:bg-emerald-500 py-4 font-semibold"
            >
              Audio: Countdown 3-2-1 + Start
            </button>
            {cur.isTimeBased ? (
              !roundStarted ? (
                <p className="text-xs text-neutral-500 text-center">
                  Start drücken: Countdown, dann Timer. Wenn Zeit abgelaufen, Satz speichern.
                </p>
              ) : workLeft > 0 ? (
                <p className="text-xs text-amber-200/80 text-center">Timer läuft…</p>
              ) : (
                <button
                  type="button"
                  onClick={() => void confirmTimeSet()}
                  className="rounded-xl border border-neutral-600 py-3"
                >
                  Satz speichern (Zeit)
                </button>
              )
            ) : (
              <button
                type="button"
                onClick={() => void confirmRepSet()}
                className="rounded-xl border border-neutral-600 py-3"
              >
                Satz bestätigen
              </button>
            )}
          </>
        )}
      </div>

      <p className="text-xs text-neutral-600 border-t border-neutral-800 pt-4">{musicNote}</p>

      <Link href="/dashboard" className="text-sm text-neutral-500 block text-center">
        Später weitermachen
      </Link>
    </div>
  );
}
