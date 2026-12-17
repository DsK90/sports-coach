"use client";

import Image from "next/image";
import { useState } from "react";
import type { ClearedFrames } from "@/lib/exercise-frames";

type Props = {
  frames: ClearedFrames | null;
  name: string;
};

/** Each of the two poses stays fully visible about this long. */
export const HOLD_MS = 1000;
/** Length of the crossfade between the two poses. */
export const FADE_MS = 900;

/**
 * One self-hosted still, or a calm two-pose loop: the first pose stays fully
 * opaque underneath and only the second pose fades in and out on top, so the
 * background never shows through. Both images stay mounted and are preloaded.
 * The loop is a pure CSS animation on the top pose, so it starts fading right
 * away when the image is displayed (no hydration or timer delay).
 * Tap pauses. Reduced motion shows the first frame only.
 * No cleared frame means the fixed-ratio fallback — never a substitute picture.
 */
export function ExerciseDemonstration({ frames, name }: Props) {
  const list = (frames?.frames ?? []).slice(0, 2);
  const [paused, setPaused] = useState(false);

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

  return (
    <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Animation fortsetzen" : "Animation anhalten"}
        className={
          "exercise-sequence relative block aspect-[4/3] w-full cursor-pointer bg-neutral-950" +
          (paused ? " is-paused" : "")
        }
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
          className="object-contain exercise-frame is-top"
          loading="eager"
        />
      </button>
    </figure>
  );
}
