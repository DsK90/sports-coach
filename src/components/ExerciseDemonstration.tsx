"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ClearedFrames } from "@/lib/exercise-frames";

type Props = {
  frames: ClearedFrames | null;
  name: string;
};

/** Each of the two poses stays fully visible about this long. */
export const HOLD_MS = 1000;
/** Length of the crossfade between the two poses. */
export const FADE_MS = 900;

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
 * One self-hosted still, or a calm two-pose loop: the first pose stays fully
 * opaque underneath and only the second pose fades in and out on top, so the
 * background never shows through. Both images stay mounted and are preloaded.
 * Tap pauses. Reduced motion shows the first frame only.
 * No cleared frame means the fixed-ratio fallback — never a substitute picture.
 */
export function ExerciseDemonstration({ frames, name }: Props) {
  const list = (frames?.frames ?? []).slice(0, 2);
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [showSecond, setShowSecond] = useState(false);
  const animate = list.length > 1 && !reduced && !paused;

  useEffect(() => {
    if (!animate) return;
    const id = window.setInterval(() => setShowSecond((v) => !v), HOLD_MS + FADE_MS);
    return () => window.clearInterval(id);
  }, [animate]);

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

  if (list.length === 1) {
    return (
      <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
        <div className="relative aspect-[4/3] w-full bg-neutral-950">
          <Image
            src={list[0].file}
            alt={frames.alt}
            fill
            sizes="(max-width: 768px) 100vw, 36rem"
            className="object-contain exercise-frame is-base"
            loading="lazy"
          />
        </div>
      </figure>
    );
  }

  const secondVisible = !reduced && showSecond;
  return (
    <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Animation fortsetzen" : "Animation anhalten"}
        className="exercise-sequence relative block aspect-[4/3] w-full cursor-pointer bg-neutral-950"
        data-frames={list.length}
      >
        <Image
          src={list[0].file}
          alt={frames.alt}
          fill
          sizes="(max-width: 768px) 100vw, 36rem"
          className="object-contain exercise-frame is-base"
          loading="eager"
        />
        <Image
          src={list[1].file}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 36rem"
          className={`object-contain exercise-frame is-top${secondVisible ? " is-active" : ""}`}
          loading="eager"
        />
      </button>
    </figure>
  );
}
