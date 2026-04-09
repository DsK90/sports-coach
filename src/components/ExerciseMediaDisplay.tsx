"use client";

import { useEffect, useState } from "react";
import type { ExerciseMedia } from "@prisma/client";
import { rewriteCatalogMediaUrl } from "@/lib/exercise-media";

type MediaProps = Pick<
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

type Props = {
  media: MediaProps;
  /**
   * Wenn `false`: nur Haupt-Credit (`attributionText`) und Link-Zeile — keine strukturierten
   * Zusatzzeilen (Autor, Quelle, Lizenz, Nutzungshinweis). Standard: alle gesetzten optionalen Felder anzeigen.
   */
  showOptionalAttributionFields?: boolean;
};

/**
 * Rendert nur Medien, die exerciseMediaMayDisplay erfüllen — Aufrufer sollte vorher filtern.
 */
export function ExerciseMediaDisplay({
  media,
  showOptionalAttributionFields = true,
}: Props) {
  const fallbackSvg = rewriteCatalogMediaUrl("/catalog/exercises/exercise-placeholder.svg");
  const [imgSrc, setImgSrc] = useState(media.url);

  useEffect(() => {
    setImgSrc(media.url);
  }, [media.url]);

  if (media.kind === "VIDEO_LINK") {
    return (
      <div className="rounded-xl border border-neutral-800 overflow-hidden bg-neutral-900/50">
        <p className="text-xs text-neutral-500 px-3 py-2">
          Video:{" "}
          <a
            href={media.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 underline break-all"
          >
            {media.url}
          </a>
        </p>
        <ExerciseMediaAttribution
          media={media}
          showOptionalAttributionFields={showOptionalAttributionFields}
        />
      </div>
    );
  }

  return (
    <figure className="rounded-xl border border-neutral-800 overflow-hidden bg-neutral-900/50">
      {/* eslint-disable-next-line @next/next/no-img-element -- externe Lizenz-URLs, keine next/image-Domain-Liste */}
      <img
        src={imgSrc}
        alt={media.alt ?? ""}
        className="w-full h-auto max-h-56 object-contain bg-neutral-950"
        onError={() => {
          if (imgSrc !== fallbackSvg) {
            setImgSrc(fallbackSvg);
          }
        }}
      />
      <ExerciseMediaAttribution
        media={media}
        showOptionalAttributionFields={showOptionalAttributionFields}
      />
    </figure>
  );
}

/** Credit-Zeile für Katalog-Medien (z. B. unter Bild oder im Detail-Modal). */
export function ExerciseMediaAttribution({
  media,
  embedded = false,
  showOptionalAttributionFields = true,
}: {
  media: Pick<
    ExerciseMedia,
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
  /** Ohne eigene Rahmenlinie/Padding — z. B. im Modal unter einer Section-Überschrift. */
  embedded?: boolean;
  /** @see ExerciseMediaDisplay — strukturierte Zusatzinfos ein-/ausblenden */
  showOptionalAttributionFields?: boolean;
}) {
  const boxClass = embedded
    ? "text-[11px] leading-snug text-neutral-500 py-1"
    : "text-[11px] leading-snug text-neutral-500 px-3 py-2 border-t border-neutral-800";

  /** Kein Namensnennungs-Zwang — Quelle und/oder Credit-Text, je nach Herkunft (KI: siehe exercise-media.ts). */
  if (media.license === "CLEARED_NO_ATTRIBUTION_NEEDED") {
    const src = media.attributionSource?.trim();
    const txt = media.attributionText?.trim();
    if (!src && !txt) return null;
    return (
      <div className={boxClass}>
        {media.origin === "AI_GENERATED" ? (
          <p className="text-neutral-500 mb-1">Herkunft: KI-generiert</p>
        ) : null}
        {src ? (
          <p className={`text-neutral-400 m-0 ${txt ? "mb-1" : ""}`}>
            <span className="text-neutral-500">Quelle: </span>
            {src}
          </p>
        ) : null}
        {txt ? <p className="text-neutral-400 m-0">{txt}</p> : null}
      </div>
    );
  }

  const showExtras = showOptionalAttributionFields;
  return (
    <div className={boxClass}>
      {showExtras && media.origin === "AI_GENERATED" ? (
        <p className="text-neutral-500 mb-1">Herkunft: KI-generiert</p>
      ) : null}
      {showExtras && media.attributionAuthor?.trim() ? (
        <p className="text-neutral-400 mb-1">
          <span className="text-neutral-500">Fotograf / Autor: </span>
          {media.attributionAuthor.trim()}
        </p>
      ) : null}
      {showExtras && media.attributionSource?.trim() ? (
        <p className="text-neutral-400 mb-1">
          <span className="text-neutral-500">Quelle: </span>
          {media.attributionSource.trim()}
        </p>
      ) : null}
      {showExtras && media.attributionLicenseType?.trim() ? (
        <p className="text-neutral-400 mb-1">
          <span className="text-neutral-500">Lizenz: </span>
          {media.attributionLicenseType.trim()}
        </p>
      ) : null}
      {showExtras && media.attributionUsageHint?.trim() ? (
        <p className="text-neutral-400/95 mb-1 italic">
          <span className="text-neutral-500 not-italic">Nutzungshinweis: </span>
          {media.attributionUsageHint.trim()}
        </p>
      ) : null}
      {media.attributionText?.trim() ? (
        <p className="text-neutral-400 m-0">{media.attributionText.trim()}</p>
      ) : null}
      {media.attributionOriginalUrl || media.attributionUrl ? (
        <p className="mt-1.5 mb-0 flex flex-wrap gap-x-3 gap-y-1">
          {media.attributionOriginalUrl ? (
            <a
              href={media.attributionOriginalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-500/90 underline"
            >
              Original
            </a>
          ) : null}
          {media.attributionUrl ? (
            <a
              href={media.attributionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-500/90 underline"
            >
              Quelle/Lizenz
            </a>
          ) : null}
        </p>
      ) : null}
    </div>
  );
}
