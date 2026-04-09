import type { ExerciseMedia } from "@prisma/client";

/**
 * Regeln: siehe docs/MEDIA-ATTRIBUTION.md
 * — Lizenz unklar → Bild wird nicht verwendet (nicht anzeigen).
 * — Attribution erforderlich → attributionText muss gespeichert sein, sonst keine Anzeige.
 * — KI (`AI_GENERATED`) + ohne Namensnennungspflicht → mindestens Quelle oder Credit-Text (Nachvollziehbarkeit).
 */
export function exerciseMediaMayDisplay(m: Pick<
  ExerciseMedia,
  "license" | "attributionText" | "origin" | "attributionSource"
>): boolean {
  if (m.license === "UNCLEAR_DO_NOT_USE") return false;
  if (m.license === "CLEARED_ATTRIBUTION_REQUIRED") {
    return !!(m.attributionText && m.attributionText.trim().length > 0);
  }
  if (m.license === "CLEARED_NO_ATTRIBUTION_NEEDED" && m.origin === "AI_GENERATED") {
    const trace =
      (m.attributionText?.trim().length ?? 0) > 0 ||
      (m.attributionSource?.trim().length ?? 0) > 0;
    return trace;
  }
  return true;
}

export function pickFirstDisplayableMedia(
  media: ExerciseMedia[] | undefined,
): ExerciseMedia | null {
  if (!media?.length) return null;
  const sorted = [...media].sort((a, b) => a.sortOrder - b.sortOrder);
  for (const item of sorted) {
    if (exerciseMediaMayDisplay(item)) return item;
  }
  return null;
}

/** Nur RSC→Client-sichere Felder (keine `Date`, keine internen Spalten wie `id` / `exerciseId`). */
/**
 * Liefert Katalog-SVGs über eine Route mit garantiertem `image/svg+xml` — vermeidet
 * kaputte `<img>` bei Proxy/nosniff, wenn `/public/catalog` mit falschem MIME ausgeliefert wird.
 */
export function rewriteCatalogMediaUrl(url: string): string {
  if (url.startsWith("/catalog/")) {
    return `/api/catalog-media/${url.slice("/catalog/".length)}`;
  }
  return url;
}

export type ClientExerciseMediaDisplay = Pick<
  ExerciseMedia,
  | "kind"
  | "url"
  | "alt"
  | "license"
  | "origin"
  | "attributionText"
  | "attributionAuthor"
  | "attributionSource"
  | "attributionLicenseType"
  | "attributionUsageHint"
  | "attributionOriginalUrl"
  | "attributionUrl"
>;

export function toClientExerciseMedia(
  m: ExerciseMedia | null | undefined,
): ClientExerciseMediaDisplay | null {
  if (!m) return null;
  return {
    kind: m.kind,
    url: rewriteCatalogMediaUrl(m.url),
    alt: m.alt,
    license: m.license,
    origin: m.origin,
    attributionText: m.attributionText,
    attributionAuthor: m.attributionAuthor,
    attributionSource: m.attributionSource,
    attributionLicenseType: m.attributionLicenseType,
    attributionUsageHint: m.attributionUsageHint,
    attributionOriginalUrl: m.attributionOriginalUrl,
    attributionUrl: m.attributionUrl,
  };
}

/**
 * Katalog-Medien für die zentrale Credits-Seite: nur Einträge mit Namensnennung
 * (`CLEARED_ATTRIBUTION_REQUIRED`), die in der App überhaupt angezeigt werden dürfen.
 */
export function exerciseMediaForCreditsRollup(m: ExerciseMedia): boolean {
  return (
    exerciseMediaMayDisplay(m) && m.license === "CLEARED_ATTRIBUTION_REQUIRED"
  );
}

export type { MediaLicense, MediaOrigin } from "@prisma/client";
