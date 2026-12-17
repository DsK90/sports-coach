import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PRIVATE_PREFIXES = [
  "/dashboard",
  "/workout",
  "/progress",
  "/history",
  "/programs",
  "/profile",
  "/settings",
  "/credits",
  "/workspace",
  "/onboarding",
  "/api/",
  "/verify-email",
  "/reset-password",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: PRIVATE_PREFIXES,
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
