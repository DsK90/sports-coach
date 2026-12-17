import fs from "node:fs";
import path from "node:path";
import mapJson from "../../data/exercise-image-map.json";

/**
 * Review map: data/exercise-image-map.json
 * Photographs from free-exercise-db are not shown. The Unlicense on that
 * repository does not grant commercial rights in the scraped images.
 * A frame pair is returned only when imagesIncluded is true, the row is a
 * high-confidence match, and both files exist under public/exercise-frames.
 */
export type ExerciseImageConfidence = "high" | "medium" | "low" | "unmapped";

export type ExerciseImageMapEntry = {
  slug: string;
  name: string;
  sourceId: string | null;
  confidence: ExerciseImageConfidence;
  frame0: string | null;
  frame1: string | null;
};

export type ExerciseImageMapFile = {
  imagesIncluded: boolean;
  source: {
    name: string;
    url: string;
    dataLicense: string;
    imagesDecision: string;
  };
  exercises: ExerciseImageMapEntry[];
};

export type ClearedFrames = {
  urls: readonly [string, string];
  alt: string;
};

const CONFIDENCE: readonly ExerciseImageConfidence[] = [
  "high",
  "medium",
  "low",
  "unmapped",
];

const LOCAL_FRAME = /^\/exercise-frames\/[a-z0-9-]+\/[01]\.jpg$/;

function isConfidence(value: unknown): value is ExerciseImageConfidence {
  return (
    typeof value === "string" &&
    (CONFIDENCE as readonly string[]).includes(value)
  );
}

function nullableString(value: unknown): string | null {
  if (value === null) return null;
  if (typeof value === "string") return value;
  throw new Error("exercise image map: expected string or null");
}

function parseMap(value: unknown): ExerciseImageMapFile {
  if (!value || typeof value !== "object") {
    throw new Error("exercise image map: expected an object");
  }
  const raw = value as Record<string, unknown>;
  if (typeof raw.imagesIncluded !== "boolean") {
    throw new Error("exercise image map: imagesIncluded must be boolean");
  }
  const sourceRaw = raw.source;
  if (!sourceRaw || typeof sourceRaw !== "object") {
    throw new Error("exercise image map: source missing");
  }
  const source = sourceRaw as Record<string, unknown>;
  for (const key of ["name", "url", "dataLicense", "imagesDecision"] as const) {
    if (typeof source[key] !== "string" || source[key].trim().length === 0) {
      throw new Error(`exercise image map: source.${key} missing`);
    }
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
    return {
      slug: item.slug,
      name: item.name,
      sourceId: nullableString(item.sourceId),
      confidence: item.confidence,
      frame0: nullableString(item.frame0),
      frame1: nullableString(item.frame1),
    };
  });
  return {
    imagesIncluded: raw.imagesIncluded,
    source: {
      name: source.name as string,
      url: source.url as string,
      dataLicense: source.dataLicense as string,
      imagesDecision: source.imagesDecision as string,
    },
    exercises,
  };
}

export const EXERCISE_IMAGE_MAP: ExerciseImageMapFile = parseMap(mapJson);

const bySlug = new Map(
  EXERCISE_IMAGE_MAP.exercises.map((entry) => [entry.slug, entry]),
);

function localFrameOnDisk(urlPath: string): boolean {
  if (!LOCAL_FRAME.test(urlPath)) return false;
  const root = path.resolve(process.cwd(), "public");
  const file = path.resolve(root, urlPath.replace(/^\//, ""));
  const relative = path.relative(root, file);
  if (relative.startsWith("..") || path.isAbsolute(relative)) return false;
  return fs.existsSync(file);
}

/** Frames the workout UI may render. Null means the tidy fallback. */
export function clearedFramesForSlug(slug: string): ClearedFrames | null {
  if (!EXERCISE_IMAGE_MAP.imagesIncluded) return null;
  const entry = bySlug.get(slug);
  if (!entry) return null;
  if (entry.confidence !== "high" || !entry.sourceId) return null;
  if (!entry.frame0 || !entry.frame1) return null;
  if (!localFrameOnDisk(entry.frame0) || !localFrameOnDisk(entry.frame1)) {
    return null;
  }
  return {
    urls: [entry.frame0, entry.frame1],
    alt: entry.name,
  };
}
