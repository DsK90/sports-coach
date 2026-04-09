/** Client identifier for rate limits (forwarded IP or unknown). */
export function getClientKeyFromHeaders(h: Headers): string {
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  const real = h.get("x-real-ip");
  return forwarded ?? real ?? "unknown";
}
