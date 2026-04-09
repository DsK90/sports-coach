"use client";

import { useCallback, useRef } from "react";

export function useWorkoutCues() {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) ctxRef.current = new AudioContext();
    return ctxRef.current;
  }, []);

  const unlock = useCallback(async () => {
    const ctx = getCtx();
    if (ctx?.state === "suspended") await ctx.resume();
  }, [getCtx]);

  const beep = useCallback(
    (freq: number, durMs = 0.12, gain = 0.08) => {
      const ctx = getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      amp.gain.value = gain;
      osc.connect(amp);
      amp.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + durMs);
    },
    [getCtx],
  );

  const startSignal = useCallback(() => beep(520, 0.16, 0.09), [beep]);
  const restEndSignal = useCallback(() => {
    beep(660, 0.09, 0.07);
    setTimeout(() => beep(880, 0.12, 0.08), 120);
  }, [beep]);

  return { unlock, startSignal, restEndSignal };
}
