export type RepeatMode = "off" | "one" | "all";

export type MusicTrack = {
  id: string;
  name: string;
  size: number;
  type: string;
  lastModified: number;
  url: string;
  durationSec?: number;
};

export type MusicImportResult = {
  added: number;
  skipped: number;
  rejected: number;
};
