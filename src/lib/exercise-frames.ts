import fs from "node:fs";
import path from "node:path";
import mapJson from "../../data/exercise-image-map.json";
import pairsJson from "../../data/exercise-loop-pairs.json";

/**
 * Review map: data/exercise-image-map.json
 *
 * Every frame is our own illustration under public/exercise-frames/<slug>/.
 * A frame is shown only when imagesIncluded is true and the file exists.
 * One frame is a still. Two to seven frames are a pose sequence that the
 * UI plays as a ping-pong crossfade. An exercise without frames stays on
 * the fallback.
 */
export type ExerciseFrame = {
  file: string;
  sha256: string;
};

export type ExerciseImageMapEntry = {
  slug: string;
  name: string;
  frames: ExerciseFrame[];
};

export type ExerciseImageMapFile = {
  imagesIncluded: boolean;
  exercises: ExerciseImageMapEntry[];
};

export type ClearedFrames = {
  frames: readonly ExerciseFrame[];
  alt: string;
};

const SHA256 = /^[a-f0-9]{64}$/;

function framePath(slug: string, value: unknown, index: number): string {
  if (typeof value !== "string") {
    throw new Error(`exercise image map: frame path missing for ${slug}`);
  }
  const expected = new RegExp(`^/exercise-frames/${slug}/${index}\\.webp$`);
  if (!expected.test(value)) {
    throw new Error(`exercise image map: bad frame path ${value}`);
  }
  return value;
}

function parseFrame(slug: string, value: unknown, index: number): ExerciseFrame {
  if (!value || typeof value !== "object") {
    throw new Error(`exercise image map: bad frame ${slug}#${index}`);
  }
  const raw = value as Record<string, unknown>;
  if (typeof raw.sha256 !== "string" || !SHA256.test(raw.sha256)) {
    throw new Error(`exercise image map: sha256 missing for ${slug}`);
  }
  return { file: framePath(slug, raw.file, index), sha256: raw.sha256 };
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
    if (!Array.isArray(item.frames) || item.frames.length > 7) {
      throw new Error(`exercise image map: frames must be 0-7 at ${item.slug}`);
    }
    const frames = item.frames.map((frame, frameIndex) =>
      parseFrame(item.slug as string, frame, frameIndex),
    );
    return { slug: item.slug, name: item.name, frames };
  });
  return { imagesIncluded: raw.imagesIncluded, exercises };
}

export const EXERCISE_IMAGE_MAP: ExerciseImageMapFile = parseMap(mapJson);

/**
 * Two-pose loops: for each animated exercise the pair of existing frames
 * (start/end of the movement) whose figure is most consistent. null = show a still.
 */
const LOOP_PAIRS = pairsJson as unknown as Record<string, [number, number] | null>;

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
  if (entry.frames.length < 1 || entry.frames.length > 7) return null;
  if (!entry.frames.every((frame) => localFrameOnDisk(frame.file))) return null;
  if (entry.frames.length < 2) return { frames: entry.frames, alt: entry.name };
  const pair = LOOP_PAIRS[slug];
  if (!pair) return { frames: entry.frames.slice(0, 1), alt: entry.name };
  const [a, b] = pair;
  if (!entry.frames[a] || !entry.frames[b] || a === b) {
    return { frames: entry.frames.slice(0, 1), alt: entry.name };
  }
  return { frames: [entry.frames[a], entry.frames[b]], alt: entry.name };
}
