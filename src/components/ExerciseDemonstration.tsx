"use client";

import Image from "next/image";
import type { ClearedFrames, ExerciseFrameAttribution } from "@/lib/exercise-frames";

type Props = {
  frames: ClearedFrames | null;
  name: string;
};

function FrameCredit({
  frame,
  index,
  total,
}: {
  frame: ExerciseFrameAttribution;
  index: number;
  total: number;
}) {
  return (
    <span>
      {total > 1 ? `Bild ${index + 1}: ` : null}
      {frame.ai ? "KI-generiert. " : null}
      {frame.author ? `${frame.author}. ` : null}
      <a
        href={frame.licenseUrl}
        rel="license noopener noreferrer"
        target="_blank"
        className="underline decoration-neutral-700 underline-offset-2 hover:text-neutral-300"
      >
        {frame.license}
      </a>
      {" · "}
      <a
        href={frame.sourceUrl}
        rel="noopener noreferrer"
        target="_blank"
        className="underline decoration-neutral-700 underline-offset-2 hover:text-neutral-300"
      >
        Quelle
      </a>
    </span>
  );
}

/**
 * One self-hosted still, or a start/end pair that crossfades.
 * No cleared frame means the fixed-ratio fallback — never a substitute picture.
 */
export function ExerciseDemonstration({ frames, name }: Props) {
  if (!frames || frames.frames.length === 0) {
    return (
      <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
        <div className="flex aspect-[3/2] w-full flex-col items-center justify-center bg-neutral-950 px-6 text-center">
          <p className="text-sm text-neutral-400">Keine Abbildung</p>
          <p className="mt-1 text-xs text-neutral-500">{name}</p>
        </div>
      </figure>
    );
  }

  const [first, second] = frames.frames;
  return (
    <figure className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
      <div className="relative aspect-[3/2] w-full bg-neutral-950">
        <Image
          src={first.file}
          alt={frames.alt}
          fill
          sizes="(max-width: 768px) 100vw, 36rem"
          className="object-contain"
          loading="lazy"
        />
        {second ? (
          <Image
            src={second.file}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 36rem"
            className="object-contain exercise-frame-b"
            loading="lazy"
          />
        ) : null}
      </div>
      <figcaption className="border-t border-neutral-800 px-3 py-2 text-[11px] leading-relaxed text-neutral-500">
        {frames.frames.map((frame, index) => (
          <span key={frame.file}>
            {index > 0 ? " · " : null}
            <FrameCredit frame={frame} index={index} total={frames.frames.length} />
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
