"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Exercise, PlanSegment } from "@prisma/client";
import { ExerciseDemonstration } from "@/components/ExerciseDemonstration";
import { ExerciseDetailModal } from "@/components/ExerciseDetailModal";
import { ExerciseMediaDisplay } from "@/components/ExerciseMediaDisplay";
import { MusicMiniController } from "@/components/music/music-mini-controller";
import { MusicPlayer } from "@/components/music/music-player";
import { useWorkoutCues } from "@/lib/audio/workout-cues";
import {
  exerciseIndexFromSearch,
  isExerciseEntry,
  urlWithExercise,
  withExerciseMarker,
} from "@/lib/workout-view-history";
import type { ClientExerciseMediaDisplay } from "@/lib/exercise-media";
import type { ClearedFrames } from "@/lib/exercise-frames";
import { saveExercisePreferredSetsAction } from "@/actions/exercise-sets-preference";
import { finishWorkoutSession, logWorkoutSet } from "@/actions/workout";
import {
  SETS_PER_EXERCISE_MAX,
  SETS_PER_EXERCISE_MIN,
  clampSetsPerExercise,
} from "@/lib/training-preferences";

export type RunnerItem = {
  sessionExerciseId: string;
  exercise: Exercise;
  displayMedia: ClientExerciseMediaDisplay | null;
  /** Local demonstration still or start/end pair, or null when no cleared image exists. */
  demonstration: ClearedFrames | null;
  /** Aus Tagesplan; null bei älteren Plänen → UI behandelt als Hauptteil. */
  planSegment: PlanSegment | null;
  targetSets: number;
  targetReps: number;
  targetDurationSec: number | null;
  restSec: number;
  isTimeBased: boolean;
};

const SEGMENT_ORDER: PlanSegment[] = ["WARMUP", "MAIN", "COOLDOWN"];
const SEGMENT_LABEL: Record<PlanSegment, string> = {
  WARMUP: "Aufwärmen",
  MAIN: "Hauptteil",
  COOLDOWN: "Ausklang",
};

function segmentFor(item: RunnerItem): PlanSegment {
  return item.planSegment ?? "MAIN";
}

function DoneCheckIcon() {
  return (
    <svg
      className="h-9 w-9 text-emerald-400"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function WorkoutRunner({
  sessionId,
  items,
  restBetweenSetsSec,
}: {
  sessionId: string;
  items: RunnerItem[];
  restBetweenSetsSec: number;
}) {
  const [view, setView] = useState<"overview" | "exercise">("overview");
  const [musicOpen, setMusicOpen] = useState(false);
  const [overviewAutoResume, setOverviewAutoResume] = useState(false);
  const [ix, setIx] = useState(0);
  const [setIndex, setSetIndex] = useState(0);
  const [reps, setReps] = useState(String(items[0]?.targetReps ?? 12));
  const [weight, setWeight] = useState("");
  const [elapsedSec, setElapsedSec] = useState(0);
  const [restLeft, setRestLeft] = useState(0);
  const [roundStarted, setRoundStarted] = useState(false);
  const [done, setDone] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [targetOverrides, setTargetOverrides] = useState<Record<string, number>>(
    {},
  );
  const [setsDraft, setSetsDraft] = useState(
    String(items[0]?.targetSets ?? 3),
  );
  const [setsSaving, setSetsSaving] = useState(false);
  const [setsNotice, setSetsNotice] = useState<string | null>(null);
  const cues = useWorkoutCues();
  const itemCount = items.length;

  const currentUrl = (index: number | null) =>
    urlWithExercise(window.location.pathname, window.location.search, window.location.hash, index);

  /** Open the exercise view; adds one history entry unless we are already on one. */
  const pushExerciseHistory = useCallback((index: number) => {
    if (typeof window === "undefined") return;
    if (isExerciseEntry(window.history.state)) {
      window.history.replaceState(window.history.state, "", currentUrl(index));
    } else {
      window.history.pushState(withExerciseMarker(window.history.state, true), "", currentUrl(index));
    }
  }, []);

  /** Switch exercise while staying in the detail view: no extra history entry. */
  const replaceExerciseHistory = useCallback((index: number) => {
    if (typeof window === "undefined") return;
    if (isExerciseEntry(window.history.state)) {
      window.history.replaceState(window.history.state, "", currentUrl(index));
    }
  }, []);

  /** Leave the exercise view for the overview, keeping history in sync. */
  const leaveExerciseHistory = useCallback(() => {
    if (typeof window === "undefined") return;
    if (isExerciseEntry(window.history.state)) {
      // Pops our own entry; the popstate handler switches to the overview.
      window.history.back();
    } else if (exerciseIndexFromSearch(window.location.search, itemCount) != null) {
      window.history.replaceState(withExerciseMarker(window.history.state, false), "", currentUrl(null));
      setView("overview");
    } else {
      setView("overview");
    }
  }, [itemCount]);

  // Back swipe / browser Back: exercise view -> overview (never out of the workout).
  useEffect(() => {
    const onPop = () => {
      const idx = exerciseIndexFromSearch(window.location.search, itemCount);
      if (idx != null && isExerciseEntry(window.history.state)) {
        setOverviewAutoResume(false);
        setIx(idx);
        setView("exercise");
      } else {
        setOverviewAutoResume(false);
        setView("overview");
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [itemCount]);

  // Reload / direct link with ?exercise=N: show that exercise with one entry above the overview.
  const restoredRef = useRef(false);
  useEffect(() => {
    if (restoredRef.current) return;
    restoredRef.current = true;
    const idx = exerciseIndexFromSearch(window.location.search, itemCount);
    if (idx == null) return;
    setIx(idx);
    setView("exercise");
    if (!isExerciseEntry(window.history.state)) {
      window.history.replaceState(withExerciseMarker(window.history.state, false), "", currentUrl(null));
      window.history.pushState(withExerciseMarker(window.history.state, true), "", currentUrl(idx));
    }
  }, [itemCount]);

  const cur = items[ix];
  const effectiveSets = (exerciseId: string, fallback: number) =>
    targetOverrides[exerciseId] ?? fallback;
  const totalSets = cur
    ? effectiveSets(cur.exercise.id, cur.targetSets)
    : 3;

  useEffect(() => {
    if (!cur) return;
    setReps(String(cur.targetReps));
    setWeight("");
    setElapsedSec(0);
    setRestLeft(0);
    setRoundStarted(false);
    setDetailOpen(false);
  }, [cur]);

  const curExerciseId = cur?.exercise.id;
  const curTargetSets = cur?.targetSets;
  useEffect(() => {
    if (curExerciseId == null || curTargetSets == null) return;
    const v = targetOverrides[curExerciseId] ?? curTargetSets;
    setSetsDraft(String(v));
    setSetsNotice(null);
  }, [curExerciseId, curTargetSets, targetOverrides]);

  const advanceAfterSet = useCallback(async () => {
    if (!cur) return;
    setRoundStarted(false);
    if (setIndex + 1 < totalSets) {
      setRestLeft(restBetweenSetsSec);
      return;
    }
    if (ix + 1 < items.length) {
      setIx((i) => i + 1);
      setSetIndex(0);
      leaveExerciseHistory();
      setOverviewAutoResume(true);
      return;
    }
    await finishWorkoutSession(sessionId, {});
    setDone(true);
  }, [cur, setIndex, totalSets, ix, items.length, sessionId, restBetweenSetsSec]);

  useEffect(() => {
    if (!overviewAutoResume || view !== "overview") return;
    const t = setTimeout(() => {
      setView("exercise");
      pushExerciseHistory(ix);
      setOverviewAutoResume(false);
    }, 2000);
    return () => clearTimeout(t);
  }, [overviewAutoResume, view, ix, pushExerciseHistory]);

  useEffect(() => {
    if (restLeft <= 0) return;
    const iv = setInterval(() => {
      setRestLeft((prev) => {
        if (prev <= 1) {
          clearInterval(iv);
          cues.restEndSignal();
          setSetIndex((x) => x + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(iv);
  }, [cues, restLeft]);

  useEffect(() => {
    if (!roundStarted || restLeft > 0) return;
    const iv = setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => clearInterval(iv);
  }, [roundStarted, restLeft]);

  function startSet() {
    if (!cur || restLeft > 0) return;
    setElapsedSec(0);
    setRoundStarted(true);
    void cues.unlock().then(() => cues.startSignal());
  }

  async function confirmRepSet() {
    if (!cur || !roundStarted) return;
    const r = parseInt(reps, 10) || cur.targetReps;
    const w = weight.trim() ? parseFloat(weight) : null;
    await logWorkoutSet({
      sessionExerciseId: cur.sessionExerciseId,
      setIndex,
      reps: r,
      weightKg: w,
      durationSec: elapsedSec > 0 ? elapsedSec : null,
    });
    await advanceAfterSet();
  }

  async function confirmTimeSet() {
    if (!cur || !roundStarted) return;
    const duration = Math.max(1, elapsedSec || cur.targetDurationSec || 1);
    await logWorkoutSet({
      sessionExerciseId: cur.sessionExerciseId,
      setIndex,
      durationSec: duration,
    });
    await advanceAfterSet();
  }

  function endRestNow() {
    if (restLeft <= 0) return;
    setRestLeft(0);
    setSetIndex((x) => x + 1);
  }

  async function savePreferredSetsForCurrentExercise() {
    if (!cur) return;
    const parsed = parseInt(setsDraft, 10);
    const next = clampSetsPerExercise(
      Number.isFinite(parsed) ? parsed : cur.targetSets,
    );
    setSetsSaving(true);
    setSetsNotice(null);
    const r = await saveExercisePreferredSetsAction(
      sessionId,
      cur.exercise.id,
      next,
    );
    setSetsSaving(false);
    if (r.error) {
      setSetsNotice(r.error);
      return;
    }
    setSetsNotice("Gespeichert.");
    setTargetOverrides((o) => ({ ...o, [cur.exercise.id]: next }));
    if (setIndex >= next) {
      setSetIndex(Math.max(0, next - 1));
    }
  }

  function fmt(sec: number) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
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

  if (view === "overview") {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-semibold">Übersicht Übungen</h1>
        <MusicMiniController onOpen={() => setMusicOpen((v) => !v)} />
        {musicOpen ? (
          <MusicPlayer onCollapse={() => setMusicOpen(false)} />
        ) : null}
        <p className="text-xs text-neutral-500">
          Wähle eine Übung zum Starten oder Fortfahren.
        </p>
        {(() => {
          const indexed = items.map((item, idx) => ({ item, idx }));
          const nonEmptySegments = SEGMENT_ORDER.filter((seg) =>
            indexed.some(({ item }) => segmentFor(item) === seg),
          );
          const showSegmentTitles = nonEmptySegments.length > 1;
          return (
            <div className="space-y-5">
              {SEGMENT_ORDER.map((seg) => {
                const rows = indexed.filter(({ item }) => segmentFor(item) === seg);
                if (rows.length === 0) return null;
                return (
                  <section
                    key={seg}
                    className={
                      showSegmentTitles
                        ? "rounded-xl border border-neutral-800/70 bg-neutral-900/25 p-3 space-y-2"
                        : "space-y-2"
                    }
                  >
                    {showSegmentTitles ? (
                      <h2 className="text-[11px] font-semibold uppercase tracking-wider text-emerald-500/90 px-1">
                        {SEGMENT_LABEL[seg]}
                      </h2>
                    ) : null}
                    <ul className="space-y-2">
                      {rows.map(({ item, idx }) => {
                        const isDone = idx < ix;
                        const isCurrent = idx === ix;
                        const thumb =
                          item.displayMedia && item.displayMedia.kind !== "VIDEO_LINK"
                            ? item.displayMedia.url
                            : (item.demonstration?.frames[0]?.file ?? null);
                        return (
                          <li key={item.sessionExerciseId}>
                            <button
                              type="button"
                              className={`w-full text-left rounded-xl border px-3 py-3 flex gap-3 items-center ${
                                isCurrent
                                  ? "border-emerald-600/70 bg-emerald-950/20"
                                  : isDone
                                    ? "border-neutral-700 bg-neutral-900/40"
                                    : "border-neutral-800 bg-neutral-900/20"
                              }`}
                              onClick={() => {
                                setOverviewAutoResume(false);
                                setIx(idx);
                                setSetIndex(0);
                                setRestLeft(0);
                                setRoundStarted(false);
                                setElapsedSec(0);
                                setView("exercise");
                                pushExerciseHistory(idx);
                              }}
                            >
                              {isDone ? (
                                <div
                                  className="h-16 w-16 shrink-0 rounded-lg bg-emerald-950/35 border border-emerald-700/45 flex items-center justify-center"
                                  aria-label="Abgeschlossen"
                                >
                                  <DoneCheckIcon />
                                </div>
                              ) : thumb ? (
                                // eslint-disable-next-line @next/next/no-img-element -- dynamische Katalog-/Lizenz-URLs
                                <img
                                  src={thumb}
                                  alt=""
                                  className="h-16 w-16 shrink-0 rounded-lg object-cover bg-neutral-950 border border-neutral-800/80"
                                />
                              ) : (
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-neutral-800/80 bg-neutral-950 px-1 text-center">
                                  <span className="text-[10px] leading-tight text-neutral-500">
                                    Kein Bild
                                  </span>
                                </div>
                              )}
                              <div className="min-w-0 flex-1">
                                <p className="font-medium">{item.exercise.name}</p>
                                <p className="text-xs text-neutral-500 mt-1">
                                  {isDone ? "Erledigt" : isCurrent ? "Aktuell" : "Ausstehend"} ·{" "}
                                  {effectiveSets(item.exercise.id, item.targetSets)} Sätze
                                </p>
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })}
            </div>
          );
        })()}
        <Link href="/dashboard" className="text-sm text-neutral-500 block text-center">
          Später weitermachen
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <MusicMiniController onOpen={() => setMusicOpen((v) => !v)} />
      {musicOpen ? (
        <MusicPlayer onCollapse={() => setMusicOpen(false)} />
      ) : null}
      <button
        type="button"
        onClick={() => {
          setOverviewAutoResume(false);
          leaveExerciseHistory();
        }}
        className="text-xs text-emerald-400 hover:text-emerald-300"
      >
        Zur Übersicht
      </button>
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

      {cur.displayMedia ? (
        <ExerciseMediaDisplay media={cur.displayMedia} />
      ) : (
        <ExerciseDemonstration frames={cur.demonstration} name={cur.exercise.name} />
      )}

      <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 space-y-2">
        <p className="text-xs text-neutral-500">Sätze für diese Übung</p>
        <div className="flex flex-wrap items-end gap-2">
          <label className="text-xs text-neutral-500 flex flex-col gap-1 min-w-[5rem]">
            <span>Anzahl</span>
            <input
              type="number"
              min={SETS_PER_EXERCISE_MIN}
              max={SETS_PER_EXERCISE_MAX}
              value={setsDraft}
              onChange={(e) => setSetsDraft(e.target.value)}
              className="rounded-lg bg-neutral-950 border border-neutral-700 px-3 py-2 text-neutral-100 w-20"
            />
          </label>
          <button
            type="button"
            disabled={setsSaving || restLeft > 0}
            onClick={() => void savePreferredSetsForCurrentExercise()}
            className="rounded-xl bg-neutral-700 hover:bg-neutral-600 disabled:opacity-50 px-3 py-2 text-sm"
          >
            {setsSaving ? "Speichern…" : "Speichern"}
          </button>
        </div>
        {setsNotice ? (
          <p
            className={`text-xs ${
              setsNotice.startsWith("Gespeichert")
                ? "text-emerald-500/90"
                : "text-amber-400"
            }`}
          >
            {setsNotice}
          </p>
        ) : (
          <p className="text-xs text-neutral-600">
            Wird für diese Übung dauerhaft gespeichert und in neuen Tagesplänen genutzt.
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-4 space-y-2">
        <p className="text-sm text-neutral-400">
          Satz {setIndex + 1} von {totalSets}
        </p>
        <p className="text-sm text-neutral-400">
          Timer: <span className="font-mono text-neutral-200">{fmt(elapsedSec)}</span>
        </p>
        {restLeft > 0 ? (
          <p className="text-2xl font-mono">Pause {restLeft}s</p>
        ) : !cur.isTimeBased ? (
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
        ) : (
          <p className="text-xs text-neutral-500">
            Zeitbasierte Übung: Beim Bestätigen wird die gemessene Zeit gespeichert.
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3">
        {restLeft > 0 ? (
          <button
            type="button"
            onClick={endRestNow}
            className="rounded-xl border border-neutral-600 py-3"
          >
            Pause beenden
          </button>
        ) : !roundStarted ? (
          <button
            type="button"
            onClick={startSet}
            className="rounded-xl bg-emerald-600 hover:bg-emerald-500 py-4 font-semibold"
          >
            Start
          </button>
        ) : (
          <>
            {cur.isTimeBased ? (
              <button
                type="button"
                onClick={() => void confirmTimeSet()}
                className="rounded-xl border border-neutral-600 py-3"
              >
                Satz bestätigen (Zeit)
              </button>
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

      <Link href="/dashboard" className="text-sm text-neutral-500 block text-center">
        Später weitermachen
      </Link>
    </div>
  );
}
