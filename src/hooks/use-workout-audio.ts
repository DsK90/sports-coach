"use client";

import { useCallback, useRef } from "react";

/**
 * Uses Web Audio API for short beeps/countdown. Call `unlock` from a click/touch
 * handler so mobile browsers allow playback.
 */
export function useWorkoutAudio() {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      ctxRef.current = new AudioContext();
    }
    return ctxRef.current;
  }, []);

  const unlock = useCallback(async () => {
    const ctx = getCtx();
    if (ctx?.state === "suspended") await ctx.resume();
  }, [getCtx]);

  const beep = useCallback(
    (freq: number, durMs = 0.12) => {
      const ctx = getCtx();
      if (!ctx) return;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      g.gain.value = 0.08;
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + durMs);
    },
    [getCtx],
  );

  const countdownTick = useCallback(() => beep(880, 0.08), [beep]);
  const startSignal = useCallback(() => beep(520, 0.18), [beep]);
  const restEndSignal = useCallback(() => {
    beep(660, 0.1);
    setTimeout(() => beep(880, 0.12), 120);
  }, [beep]);

  return { unlock, countdownTick, startSignal, restEndSignal };
}
