"use client";

import { MusicPicker } from "@/components/music/music-picker";
import { MusicPlaylist } from "@/components/music/music-playlist";
import { useMusicStore } from "@/lib/music/music-store";
import type { RepeatMode } from "@/lib/music/music-types";

function fmt(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const REPEAT_LABEL: Record<RepeatMode, string> = {
  off: "Repeat: Off",
  one: "Repeat: One",
  all: "Repeat: All",
};

export function MusicPlayer({ onCollapse }: { onCollapse?: () => void }) {
  const {
    tracks,
    currentTrack,
    currentTime,
    duration,
    volume,
    shuffle,
    repeat,
    isPlaying,
    error,
    lastImportMessage,
    importFiles,
    play,
    pause,
    next,
    previous,
    seek,
    setVolume,
    setShuffle,
    setRepeat,
    clearPlaylist,
  } = useMusicStore();

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-3 space-y-3">
      {onCollapse ? (
        <div className="flex items-center justify-between gap-2 -mt-0.5">
          <p className="text-[11px] font-medium text-neutral-500 uppercase tracking-wide">
            Musik
          </p>
          <button
            type="button"
            onClick={onCollapse}
            className="text-xs rounded-lg border border-neutral-600 px-2.5 py-1 text-neutral-300 hover:bg-neutral-800/80"
          >
            Einklappen
          </button>
        </div>
      ) : null}
      <MusicPicker onImportFiles={importFiles} />

      {error ? <p className="text-xs text-rose-300">{error}</p> : null}
      {lastImportMessage ? <p className="text-xs text-neutral-500">{lastImportMessage}</p> : null}

      <div className="rounded-xl border border-neutral-800 bg-neutral-950/50 p-3 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11px] text-neutral-500">Aktueller Track</p>
            <p className="text-sm text-neutral-200 truncate">{currentTrack?.name ?? "—"}</p>
          </div>
          <button
            type="button"
            onClick={clearPlaylist}
            className="text-xs text-neutral-500 hover:text-neutral-300"
            disabled={tracks.length === 0}
          >
            Playlist leeren
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void previous()}
            className="rounded-lg border border-neutral-700 px-2.5 py-2 text-xs"
          >
            Prev
          </button>
          {isPlaying ? (
            <button
              type="button"
              onClick={pause}
              className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-medium"
            >
              Pause
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void play()}
              className="rounded-lg bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-xs font-medium"
            >
              Play
            </button>
          )}
          <button
            type="button"
            onClick={() => void next()}
            className="rounded-lg border border-neutral-700 px-2.5 py-2 text-xs"
          >
            Next
          </button>
          <button
            type="button"
            onClick={() => setShuffle(!shuffle)}
            className={`rounded-lg px-2.5 py-2 text-xs border ${
              shuffle ? "border-emerald-600 text-emerald-300" : "border-neutral-700"
            }`}
          >
            Shuffle
          </button>
          <button
            type="button"
            onClick={() => setRepeat(repeat === "off" ? "all" : repeat === "all" ? "one" : "off")}
            className="rounded-lg border border-neutral-700 px-2.5 py-2 text-xs"
          >
            {REPEAT_LABEL[repeat]}
          </button>
        </div>

        <div className="space-y-1">
          <input
            type="range"
            min={0}
            max={Math.max(1, duration)}
            step={1}
            value={Math.min(currentTime, Math.max(1, duration))}
            onChange={(e) => seek(Number(e.target.value))}
            className="w-full"
          />
          <p className="text-[11px] text-neutral-500">
            {fmt(currentTime)} / {fmt(duration)}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-[11px] text-neutral-500">Lautstärke</p>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <MusicPlaylist />
    </div>
  );
}
