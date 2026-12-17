import fs from "node:fs";
import path from "node:path";
import mapJson from "../../data/exercise-image-map.json";

/**
 * Review map: data/exercise-image-map.json
 *
 * A frame is shown only when imagesIncluded is true, the row is a
 * high-confidence movement match, the file exists under
 * public/exercise-frames/<slug>/, and the license is CC-BY-SA 3.0/4.0,
 * CC-BY 4.0, or CC0. One frame is a still. Two frames are a start/end pair.
 * Anything else stays on the fallback. Photographs from free-exercise-db
 * are not in this map.
 */
export type ExerciseImageConfidence = "high" | "medium" | "low" | "unmapped";

export type ExerciseImageSource = "everkinetic" | "wger";

export const ALLOWED_FRAME_LICENSES = [
  "CC-BY-SA-3.0",
  "CC-BY-SA-4.0",
  "CC-BY-4.0",
  "CC0-1.0",
] as const;

export type AllowedFrameLicense = (typeof ALLOWED_FRAME_LICENSES)[number];

export type ExerciseFrameAttribution = {
  file: string;
  author: string;
  license: AllowedFrameLicense;
  licenseUrl: string;
  sourceUrl: string;
  ai: boolean;
  sha256: string;
};

export type ExerciseImageMapEntry = {
  slug: string;
  name: string;
  source: ExerciseImageSource | null;
  sourceId: string | null;
  confidence: ExerciseImageConfidence;
  frames: ExerciseFrameAttribution[];
};

export type ExerciseImageMapFile = {
  imagesIncluded: boolean;
  exercises: ExerciseImageMapEntry[];
};

export type ClearedFrames = {
  frames: readonly ExerciseFrameAttribution[];
  alt: string;
};

const CONFIDENCE: readonly ExerciseImageConfidence[] = [
  "high",
  "medium",
  "low",
  "unmapped",
];

const SOURCES: readonly ExerciseImageSource[] = ["everkinetic", "wger"];

const SHA256 = /^[a-f0-9]{64}$/;

function isConfidence(value: unknown): value is ExerciseImageConfidence {
  return (
    typeof value === "string" &&
    (CONFIDENCE as readonly string[]).includes(value)
  );
}

function isLicense(value: unknown): value is AllowedFrameLicense {
  return (
    typeof value === "string" &&
    (ALLOWED_FRAME_LICENSES as readonly string[]).includes(value)
  );
}

function isSource(value: unknown): value is ExerciseImageSource {
  return (
    typeof value === "string" &&
    (SOURCES as readonly string[]).includes(value)
  );
}

function httpsUrl(value: unknown, label: string): string {
  if (typeof value !== "string" || !value.startsWith("https://")) {
    throw new Error(`exercise image map: ${label} must be an https URL`);
  }
  return value;
}

function framePath(slug: string, value: unknown): string {
  if (typeof value !== "string") {
    throw new Error(`exercise image map: frame path missing for ${slug}`);
  }
  const expected = new RegExp(
    `^/exercise-frames/${slug}/[01]\\.(png|jpe?g|gif|webp)$`,
  );
  if (!expected.test(value)) {
    throw new Error(`exercise image map: bad frame path ${value}`);
  }
  return value;
}

function parseFrame(
  slug: string,
  value: unknown,
  index: number,
): ExerciseFrameAttribution {
  if (!value || typeof value !== "object") {
    throw new Error(`exercise image map: bad frame ${slug}#${index}`);
  }
  const raw = value as Record<string, unknown>;
  if (typeof raw.author !== "string") {
    throw new Error(`exercise image map: author missing for ${slug}`);
  }
  if (!isLicense(raw.license)) {
    throw new Error(`exercise image map: license not allowed for ${slug}`);
  }
  if (typeof raw.ai !== "boolean") {
    throw new Error(`exercise image map: ai flag missing for ${slug}`);
  }
  if (typeof raw.sha256 !== "string" || !SHA256.test(raw.sha256)) {
    throw new Error(`exercise image map: sha256 missing for ${slug}`);
  }
  return {
    file: framePath(slug, raw.file),
    author: raw.author,
    license: raw.license,
    licenseUrl: httpsUrl(raw.licenseUrl, `${slug} licenseUrl`),
    sourceUrl: httpsUrl(raw.sourceUrl, `${slug} sourceUrl`),
    ai: raw.ai,
    sha256: raw.sha256,
  };
}

function parseMap(value: unknown): ExerciseImageMapFile {
  if (!value || typeof value !== "object") {
    throw new Error("exercise image map: expected an object");
  }
  const raw = value as Record<string, unknown>;
  if (typeof raw.imagesIncluded !== "boolean") {
    throw new Error("exercise image map: imagesIncluded must be boolean");
  }
  if (!Array.isArray(raw.exercises)) {
    throw new Error("exercise image map: exercises missing");
  }
  const exercises = raw.exercises.map((row, index) => {
    if (!row || typeof row !== "object") {
      throw new Error(`exercise image map: bad row ${index}`);
    }
    const item = row as Record<string, unknown>;
    if (typeof item.slug !== "string" || typeof item.name !== "string") {
      throw new Error(`exercise image map: bad slug or name at ${index}`);
    }
    if (!isConfidence(item.confidence)) {
      throw new Error(`exercise image map: bad confidence at ${item.slug}`);
    }
    if (!Array.isArray(item.frames) || item.frames.length > 2) {
      throw new Error(`exercise image map: frames must be 0-2 at ${item.slug}`);
    }
    const frames = item.frames.map((frame, frameIndex) =>
      parseFrame(item.slug as string, frame, frameIndex),
    );
    const source = item.source === null ? null : item.source;
    const sourceId = item.sourceId === null ? null : item.sourceId;
    if (source !== null && !isSource(source)) {
      throw new Error(`exercise image map: bad source at ${item.slug}`);
    }
    if (sourceId !== null && typeof sourceId !== "string") {
      throw new Error(`exercise image map: bad sourceId at ${item.slug}`);
    }
    if (item.confidence === "high") {
      if (!source || !sourceId || frames.length < 1) {
        throw new Error(`exercise image map: high match incomplete at ${item.slug}`);
      }
    } else if (source || sourceId || frames.length > 0) {
      throw new Error(`exercise image map: unmapped row has frames at ${item.slug}`);
    }
    return {
      slug: item.slug,
      name: item.name,
      source,
      sourceId,
      confidence: item.confidence,
      frames,
    };
  });
  return { imagesIncluded: raw.imagesIncluded, exercises };
}

export const EXERCISE_IMAGE_MAP: ExerciseImageMapFile = parseMap(mapJson);

const bySlug = new Map(
  EXERCISE_IMAGE_MAP.exercises.map((entry) => [entry.slug, entry]),
);

function localFrameOnDisk(urlPath: string): boolean {
  const root = path.resolve(process.cwd(), "public");
  const file = path.resolve(root, urlPath.replace(/^\//, ""));
  const relative = path.relative(root, file);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return false;
  if (!relative.startsWith(`exercise-frames${path.sep}`)) return false;
  return fs.existsSync(file);
}

/** Frames the workout UI may render. Null means the tidy fallback. */
export function clearedFramesForSlug(slug: string): ClearedFrames | null {
  if (!EXERCISE_IMAGE_MAP.imagesIncluded) return null;
  const entry = bySlug.get(slug);
  if (!entry) return null;
  if (entry.confidence !== "high" || !entry.source || !entry.sourceId) return null;
  if (entry.frames.length < 1 || entry.frames.length > 2) return null;
  if (!entry.frames.every((frame) => localFrameOnDisk(frame.file))) return null;
  return { frames: entry.frames, alt: entry.name };
}
