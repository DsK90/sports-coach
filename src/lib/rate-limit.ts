/**
 * Auth rate limits: Upstash Redis when UPSTASH_* env is set (multi-instance safe),
 * otherwise in-memory (single Node process only).
 */
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

type Ok = { ok: true } | { ok: false; retryAfterMs: number };

type Bucket = { count: number; resetAt: number };

const memory = new Map<string, Bucket>();

const HOUR_MS = 60 * 60 * 1000;
const MIN_MS = 60 * 1000;

function memoryRateLimit(key: string, max: number, windowMs: number): Ok {
  const now = Date.now();
  const b = memory.get(key);
  if (!b || now > b.resetAt) {
    memory.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true };
  }
  if (b.count >= max) {
    return { ok: false, retryAfterMs: Math.max(0, b.resetAt - now) };
  }
  b.count += 1;
  return { ok: true };
}

const useUpstash = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN,
);

let warnedInMemoryProd = false;

function warnInMemoryIfProd() {
  if (process.env.NODE_ENV === "production" && !useUpstash && !warnedInMemoryProd) {
    warnedInMemoryProd = true;
    console.warn(
      "[rate-limit] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN not set — using in-memory buckets (not safe across multiple instances).",
    );
  }
}

const redis = useUpstash ? Redis.fromEnv() : null;

function makeLimiter(
  max: number,
  window: "1 h" | "1 m",
  prefix: string,
) {
  if (!redis) return null;
  return new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(max, window),
    prefix,
  });
}

const limitRegister = makeLimiter(5, "1 h", "rl_reg");
const limitResend = makeLimiter(5, "1 h", "rl_resend");
const limitForgot = makeLimiter(10, "1 h", "rl_forgot");

/** CSV-Export: pro Nutzer */
const limitExport = makeLimiter(30, "1 h", "rl_export");
/** Equipment-Datei ausliefern: pro Nutzer (hohe Obergrenze) */
const limitEqFile = makeLimiter(300, "1 m", "rl_eqfile");
/** Equipment-Upload: pro Nutzer */
const limitEqUpload = makeLimiter(25, "1 h", "rl_equpload");

export type AuthRateLimitKind = "register" | "resendVerify" | "forgot";

export async function checkAuthRateLimit(
  kind: AuthRateLimitKind,
  ipKey: string,
): Promise<Ok> {
  warnInMemoryIfProd();
  const memKey = `${kind}:${ipKey}`;

  if (!useUpstash) {
    if (kind === "register") return memoryRateLimit(memKey, 5, HOUR_MS);
    if (kind === "resendVerify") return memoryRateLimit(memKey, 5, HOUR_MS);
    return memoryRateLimit(memKey, 10, HOUR_MS);
  }

  const limiter =
    kind === "register" ? limitRegister! : kind === "resendVerify" ? limitResend! : limitForgot!;
  const { success, reset } = await limiter.limit(ipKey);
  if (success) return { ok: true };
  return { ok: false, retryAfterMs: Math.max(0, reset - Date.now()) };
}

export type SensitiveApiKind = "exportCsv" | "equipmentFile" | "equipmentUpload";

/**
 * Rate limits für authentische Nutzeraktionen (Export, Uploads, Dateiauslieferung).
 * `identityKey` typischerweise userId, bei equipmentFile optional `userId:ip`.
 */
export async function checkSensitiveApiRateLimit(
  kind: SensitiveApiKind,
  identityKey: string,
): Promise<Ok> {
  warnInMemoryIfProd();
  const memKey = `${kind}:${identityKey}`;

  if (!useUpstash) {
    if (kind === "exportCsv") return memoryRateLimit(memKey, 30, HOUR_MS);
    if (kind === "equipmentFile") return memoryRateLimit(memKey, 300, MIN_MS);
    return memoryRateLimit(memKey, 25, HOUR_MS);
  }

  const limiter =
    kind === "exportCsv"
      ? limitExport!
      : kind === "equipmentFile"
        ? limitEqFile!
        : limitEqUpload!;
  const { success, reset } = await limiter.limit(identityKey);
  if (success) return { ok: true };
  return { ok: false, retryAfterMs: Math.max(0, reset - Date.now()) };
}

/** @deprecated use checkAuthRateLimit — kept for tests */
export function rateLimit(key: string, max: number, windowMs: number): Ok {
  return memoryRateLimit(key, max, windowMs);
}
