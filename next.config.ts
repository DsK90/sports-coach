import { withSentryConfig } from "@sentry/nextjs";
import type { NextConfig } from "next";

function buildSecurityHeaders(): { key: string; value: string }[] {
  const h: { key: string; value: string }[] = [
    { key: "X-DNS-Prefetch-Control", value: "on" },
    { key: "X-Frame-Options", value: "SAMEORIGIN" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=()",
    },
    {
      key: "Content-Security-Policy",
      value: [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://umami.showbk.com",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: https: blob:",
        // Lokaler Musik-Player nutzt object URLs (blob:) für <audio>
        "media-src 'self' blob: data:",
        "font-src 'self' data:",
        "connect-src 'self' https: wss: ws:",
        "frame-ancestors 'self'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join("; "),
    },
  ];
  if (process.env.ENABLE_HSTS === "true") {
    h.push({
      key: "Strict-Transport-Security",
      value: "max-age=31536000; includeSubDomains",
    });
  }
  return h;
}

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: buildSecurityHeaders(),
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  silent: true,
  telemetry: false,
  sourcemaps: {
    disable: true,
  },
});
