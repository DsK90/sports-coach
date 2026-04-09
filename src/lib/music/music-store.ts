"use client";

import {
  createElement,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { MusicImportResult, MusicTrack, RepeatMode } from "@/lib/music/music-types";
import {
  createTrackFromFile,
  fileDedupeKey,
  isProbablyAudioFile,
  trackDedupeKey,
} from "@/lib/music/music-utils";

const STORAGE_KEY = "sports-coach.music.settings.v1";

type MusicStoreValue = {
  tracks: MusicTrack[];
  currentIndex: number;
  currentTrack: MusicTrack | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  shuffle: boolean;
  repeat: RepeatMode;
  lastImportMessage: string | null;
  error: string | null;
  importFiles: (files: File[]) => MusicImportResult;
  clearPlaylist: () => void;
  play: () => Promise<void>;
  pause: () => void;
  togglePlay: () => Promise<void>;
  next: () => Promise<void>;
  previous: () => Promise<void>;
  playAt: (index: number) => Promise<void>;
  seek: (seconds: number) => void;
  setVolume: (value: number) => void;
  setShuffle: (value: boolean) => void;
  setRepeat: (mode: RepeatMode) => void;
};

const MusicStoreContext = createContext<MusicStoreValue | null>(null);

function randomNextIndex(total: number, current: number): number {
  if (total <= 1) return current;
  let idx = current;
  while (idx === current) {
    idx = Math.floor(Math.random() * total);
  }
  return idx;
}

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>("off");
  const [lastImportMessage, setLastImportMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const autoplayRef = useRef(false);

  const currentTrack = tracks[currentIndex] ?? null;

  useEffect(() => {
    const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as {
        volume?: number;
        shuffle?: boolean;
        repeat?: RepeatMode;
      };
      if (typeof parsed.volume === "number") setVolumeState(Math.min(1, Math.max(0, parsed.volume)));
      if (typeof parsed.shuffle === "boolean") setShuffle(parsed.shuffle);
      if (parsed.repeat === "off" || parsed.repeat === "one" || parsed.repeat === "all") {
        setRepeat(parsed.repeat);
      }
    } catch {
      // ignore malformed local settings
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ volume, shuffle, repeat }),
    );
  }, [volume, shuffle, repeat]);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audio.volume = volume;
    audioRef.current = audio;

    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onError = () => setError("Track konnte nicht abgespielt werden.");
    const onEnded = async () => {
      if (repeat === "one") {
        audio.currentTime = 0;
        try {
          await audio.play();
        } catch {
          setIsPlaying(false);
        }
        return;
      }
      if (tracks.length === 0) {
        setIsPlaying(false);
        return;
      }
      let nextIndex = -1;
      if (shuffle) nextIndex = randomNextIndex(tracks.length, currentIndex);
      else if (currentIndex + 1 < tracks.length) nextIndex = currentIndex + 1;
      else if (repeat === "all") nextIndex = 0;

      if (nextIndex < 0) {
        setIsPlaying(false);
        return;
      }
      autoplayRef.current = true;
      setCurrentIndex(nextIndex);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onDuration);
    audio.addEventListener("durationchange", onDuration);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onDuration);
      audio.removeEventListener("durationchange", onDuration);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, [currentIndex, repeat, shuffle, tracks.length, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!currentTrack) {
      audio.pause();
      audio.removeAttribute("src");
      setCurrentTime(0);
      setDuration(0);
      setIsPlaying(false);
      return;
    }
    if (audio.src !== currentTrack.url) {
      audio.src = currentTrack.url;
      audio.currentTime = 0;
      setCurrentTime(0);
      setDuration(0);
    }
    if (isPlaying || autoplayRef.current) {
      void audio.play().catch(() => {
        setIsPlaying(false);
        setError("Autoplay blockiert. Bitte einmal auf Play tippen.");
      });
      autoplayRef.current = false;
    } else {
      audio.pause();
    }
  }, [currentTrack, isPlaying]);

  useEffect(() => {
    return () => {
      for (const t of tracks) URL.revokeObjectURL(t.url);
    };
  }, [tracks]);

  const importFiles = useCallback((files: File[]): MusicImportResult => {
    if (!files.length) return { added: 0, skipped: 0, rejected: 0 };
    setError(null);
    const existing = new Set(tracks.map((t) => trackDedupeKey(t)));
    const next: MusicTrack[] = [];
    let skipped = 0;
    let rejected = 0;
    for (const file of files) {
      if (!isProbablyAudioFile(file)) {
        rejected++;
        continue;
      }
      const key = fileDedupeKey(file);
      if (existing.has(key)) {
        skipped++;
        continue;
      }
      existing.add(key);
      next.push(createTrackFromFile(file));
    }
    if (next.length > 0) {
      setTracks((prev) => [...prev, ...next]);
      setLastImportMessage(`${next.length} Track(s) hinzugefügt`);
      if (tracks.length === 0) setCurrentIndex(0);
    } else {
      setLastImportMessage("Keine neuen Tracks hinzugefügt");
    }
    return { added: next.length, skipped, rejected };
  }, [tracks]);

  const clearPlaylist = useCallback(() => {
    for (const t of tracks) URL.revokeObjectURL(t.url);
    setTracks([]);
    setCurrentIndex(0);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    setError(null);
  }, [tracks]);

  const play = useCallback(async () => {
    if (!tracks.length) return;
    setIsPlaying(true);
    setError(null);
    autoplayRef.current = true;
    const a = audioRef.current;
    if (!a) return;
    try {
      await a.play();
    } catch {
      setIsPlaying(false);
      setError("Play blockiert. Bitte erneut tippen.");
    }
  }, [tracks.length]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    audioRef.current?.pause();
  }, []);

  const togglePlay = useCallback(async () => {
    if (isPlaying) pause();
    else await play();
  }, [isPlaying, pause, play]);

  const playAt = useCallback(async (index: number) => {
    if (index < 0 || index >= tracks.length) return;
    setCurrentIndex(index);
    setIsPlaying(true);
    autoplayRef.current = true;
  }, [tracks.length]);

  const next = useCallback(async () => {
    if (!tracks.length) return;
    const idx = shuffle
      ? randomNextIndex(tracks.length, currentIndex)
      : (currentIndex + 1) % tracks.length;
    await playAt(idx);
  }, [currentIndex, playAt, shuffle, tracks.length]);

  const previous = useCallback(async () => {
    if (!tracks.length) return;
    const audio = audioRef.current;
    if (audio && audio.currentTime > 5) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    const idx = currentIndex - 1 < 0 ? tracks.length - 1 : currentIndex - 1;
    await playAt(idx);
  }, [currentIndex, playAt, tracks.length]);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.min(Math.max(seconds, 0), Number.isFinite(audio.duration) ? audio.duration : seconds);
    setCurrentTime(audio.currentTime || 0);
  }, []);

  const setVolume = useCallback((value: number) => {
    const v = Math.min(Math.max(value, 0), 1);
    setVolumeState(v);
  }, []);

  const value = useMemo<MusicStoreValue>(() => ({
    tracks,
    currentIndex,
    currentTrack,
    isPlaying,
    volume,
    currentTime,
    duration,
    shuffle,
    repeat,
    lastImportMessage,
    error,
    importFiles,
    clearPlaylist,
    play,
    pause,
    togglePlay,
    next,
    previous,
    playAt,
    seek,
    setVolume,
    setShuffle,
    setRepeat,
  }), [
    tracks,
    currentIndex,
    currentTrack,
    isPlaying,
    volume,
    currentTime,
    duration,
    shuffle,
    repeat,
    lastImportMessage,
    error,
    importFiles,
    clearPlaylist,
    play,
    pause,
    togglePlay,
    next,
    previous,
    playAt,
    seek,
    setVolume,
  ]);

  return createElement(MusicStoreContext.Provider, { value }, children);
}

export function useMusicStore() {
  const ctx = useContext(MusicStoreContext);
  if (!ctx) throw new Error("useMusicStore must be used inside MusicProvider");
  return ctx;
}
