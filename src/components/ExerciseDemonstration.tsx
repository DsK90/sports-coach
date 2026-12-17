"use client";

import Image from "next/image";
import type { ClearedFrames } from "@/lib/exercise-frames";

type Props = {
  frames: ClearedFrames | null;
  name: string;
};

/**
 * Two self-hosted frames crossfade when a high-confidence, on-disk pair exists.
 * Otherwise a fixed-ratio fallback — never a substitute photograph.
 */
export function ExerciseDemonstration({ frames, name }: Props) {
  if (!frames) {
    return (
      <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
        <div className="flex aspect-[3/2] w-full flex-col items-center justify-center bg-neutral-950 px-6 text-center">
          <p className="text-sm text-neutral-400">Keine Abbildung</p>
          <p className="mt-1 text-xs text-neutral-500">{name}</p>
        </div>
      </figure>
    );
  }

  const [first, second] = frames.urls;
  return (
    <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
      <div className="relative aspect-[3/2] w-full bg-neutral-950">
        <Image
          src={first}
          alt={frames.alt}
          fill
          sizes="(max-width: 768px) 100vw, 36rem"
          className="object-contain"
          loading="lazy"
        />
        <Image
          src={second}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 36rem"
          className="object-contain exercise-frame-b"
          loading="lazy"
        />
      </div>
    </figure>
  );
}
