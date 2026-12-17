"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type React from "react";
import type { ClearedFrames } from "@/lib/exercise-frames";

type Props = {
  frames: ClearedFrames | null;
  name: string;
};

/** One full ping-pong loop takes about this long, whatever the pose count. */
export const LOOP_MS = 2400;

/**
 * Time each pose stays on screen. More poses get shorter steps so the
 * loop speed stays the same: 2 poses 700 ms, 3 poses 600 ms, 5 poses 300 ms.
 */
export function frameMs(count: number): number {
  const steps = pingPong(count).length;
  if (steps < 2) return 0;
  return Math.min(700, Math.max(300, Math.round(LOOP_MS / steps)));
}

/** Crossfade length: most of each step, so neighbouring poses blend smoothly. */
export function fadeMs(count: number): number {
  return Math.round(frameMs(count) * 0.8);
}

/** Ping-pong order: 0,1,2,1 for three frames, 0,1 for two. */
export function pingPong(count: number): number[] {
  if (count < 2) return [0];
  const forward = Array.from({ length: count }, (_, i) => i);
  return [...forward, ...forward.slice(1, -1).reverse()];
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

/**
 * One self-hosted still, or a short pose sequence that crossfades in a
 * ping-pong loop. Tap pauses. Reduced motion shows the first frame only.
 * No cleared frame means the fixed-ratio fallback — never a substitute picture.
 */
export function ExerciseDemonstration({ frames, name }: Props) {
  const list = frames?.frames ?? [];
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const sequence = pingPong(list.length);
  const animate = list.length > 1 && !reduced && !paused;

  useEffect(() => {
    if (!animate) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % sequence.length);
    }, frameMs(list.length));
    return () => window.clearInterval(id);
  }, [animate, sequence.length, list.length]);

  if (!frames || list.length === 0) {
    return (
      <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-neutral-950 px-6 text-center">
          <p className="text-sm text-neutral-400">Keine Abbildung</p>
          <p className="mt-1 text-xs text-neutral-500">{name}</p>
        </div>
      </figure>
    );
  }

  const active = reduced ? 0 : sequence[step % sequence.length] ?? 0;
  const stack = list.map((frame, index) => (
    <Image
      key={frame.file}
      src={frame.file}
      alt={index === 0 ? frames.alt : ""}
      fill
      sizes="(max-width: 768px) 100vw, 36rem"
      className={`object-contain exercise-frame${index === active ? " is-active" : ""}`}
      loading="lazy"
    />
  ));

  if (list.length === 1) {
    return (
      <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
        <div className="relative aspect-[4/3] w-full bg-neutral-950">{stack}</div>
      </figure>
    );
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Animation fortsetzen" : "Animation anhalten"}
        className="exercise-sequence relative block aspect-[4/3] w-full cursor-pointer bg-neutral-950"
        data-frames={list.length}
        style={{ "--frame-fade": `${fadeMs(list.length)}ms` } as React.CSSProperties}
      >
        {stack}
      </button>
    </figure>
  );
}
