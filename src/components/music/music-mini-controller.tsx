"use client";

import { useMusicStore } from "@/lib/music/music-store";

type Props = {
  onOpen?: () => void;
};

export function MusicMiniController({ onOpen }: Props) {
  const { currentTrack, isPlaying, togglePlay, next, previous, tracks } = useMusicStore();

  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900/50 px-3 py-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] text-neutral-500">Musik</p>
          <p className="text-xs text-neutral-200 truncate">
            {currentTrack ? currentTrack.name : tracks.length ? "Track wählen" : "Keine Tracks"}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => void previous()}
            className="rounded-md border border-neutral-700 px-2 py-1 text-xs"
            title="Vorheriger Track"
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() => void togglePlay()}
            className="rounded-md bg-emerald-600 hover:bg-emerald-500 px-3 py-1 text-xs font-medium"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => void next()}
            className="rounded-md border border-neutral-700 px-2 py-1 text-xs"
            title="Nächster Track"
          >
            Next
          </button>
          {onOpen ? (
            <button
              type="button"
              onClick={onOpen}
              className="rounded-md border border-neutral-700 px-2 py-1 text-xs"
              title="Musik öffnen"
            >
              Open
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
