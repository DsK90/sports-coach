import type { MusicTrack } from "@/lib/music/music-types";

export function isProbablyAudioFile(file: File): boolean {
  if (file.type.startsWith("audio/")) return true;
  const n = file.name.toLowerCase();
  return (
    n.endsWith(".mp3") ||
    n.endsWith(".m4a") ||
    n.endsWith(".aac") ||
    n.endsWith(".wav") ||
    n.endsWith(".ogg") ||
    n.endsWith(".flac")
  );
}

export function fileDedupeKey(file: Pick<File, "name" | "size" | "lastModified">): string {
  return `${file.name}__${file.size}__${file.lastModified}`;
}

export function trackDedupeKey(track: Pick<MusicTrack, "name" | "size" | "lastModified">): string {
  return `${track.name}__${track.size}__${track.lastModified}`;
}

export function createTrackFromFile(file: File): MusicTrack {
  return {
    id: crypto.randomUUID(),
    name: file.name,
    size: file.size,
    type: file.type,
    lastModified: file.lastModified,
    url: URL.createObjectURL(file),
  };
}

export function supportsDirectoryUpload(): boolean {
  if (typeof document === "undefined") return false;
  const input = document.createElement("input") as HTMLInputElement & {
    webkitdirectory?: boolean;
  };
  return "webkitdirectory" in input;
}
