"use client";

import { useMusicStore } from "@/lib/music/music-store";

export function MusicPlaylist() {
  const { tracks, currentIndex, playAt } = useMusicStore();

  if (tracks.length === 0) {
    return (
      <p className="text-xs text-neutral-500">
        Keine Tracks geladen. Wähle lokale Musikdateien aus.
      </p>
    );
  }

  return (
    <ul className="space-y-1 max-h-48 overflow-y-auto pr-1">
      {tracks.map((t, idx) => (
        <li key={t.id}>
          <button
            type="button"
            onClick={() => void playAt(idx)}
            className={`w-full rounded-lg px-2.5 py-2 text-left text-xs ${
              idx === currentIndex
                ? "bg-emerald-950/40 border border-emerald-700/50"
                : "bg-neutral-900/40 border border-neutral-800"
            }`}
          >
            <span className="block truncate text-neutral-200">{t.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
