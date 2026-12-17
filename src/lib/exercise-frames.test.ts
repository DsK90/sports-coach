import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BULK_CATALOG_EXERCISES } from "../../prisma/exercise-catalog-bulk";
import { CATALOG_EXERCISES } from "../../prisma/exercise-catalog";
import { ExerciseDemonstration, FADE_MS, HOLD_MS } from "../components/ExerciseDemonstration";
import { clearedFramesForSlug, EXERCISE_IMAGE_MAP } from "./exercise-frames";
import loopPairs from "../../data/exercise-loop-pairs.json";

const FRAMES_ROOT = path.join(process.cwd(), "public", "exercise-frames");

describe("exercise image map", () => {
  const catalog = [...CATALOG_EXERCISES, ...BULK_CATALOG_EXERCISES];

  it("covers every catalog exercise once", () => {
    assert.equal(EXERCISE_IMAGE_MAP.imagesIncluded, true);
    const slugs = EXERCISE_IMAGE_MAP.exercises.map((entry) => entry.slug);
    assert.equal(slugs.length, catalog.length);
    assert.equal(new Set(slugs).size, slugs.length);
    assert.equal(catalog.length, 363);

    const bySlug = new Map(
      EXERCISE_IMAGE_MAP.exercises.map((entry) => [entry.slug, entry]),
    );
    for (const exercise of catalog) {
      const row = bySlug.get(exercise.slug);
      assert.ok(row, exercise.slug);
      assert.equal(row.name, exercise.name);
    }
  });

  it("ships only our own webp frames with matching bytes", () => {
    const referenced = new Set<string>();
    let withFrames = 0;

    for (const row of EXERCISE_IMAGE_MAP.exercises) {
      const blob = JSON.stringify(row);
      assert.doesNotMatch(blob, /everkinetic|wger|free-exercise-db|yuhonas|license|author/i);
      if (row.frames.length === 0) {
        assert.equal(clearedFramesForSlug(row.slug), null);
        assert.equal(existsSync(path.join(FRAMES_ROOT, row.slug)), false);
        continue;
      }
      withFrames += 1;
      assert.ok(row.frames.length >= 1 && row.frames.length <= 7);
      const cleared = clearedFramesForSlug(row.slug);
      assert.ok(cleared);
      assert.equal(cleared.alt, row.name);
      const pair = (loopPairs as Record<string, unknown>)[row.slug];
      assert.equal(cleared.frames.length, row.frames.length >= 2 && pair !== null ? 2 : 1);
      for (const f of cleared.frames) assert.ok(row.frames.some((r) => r.file === f.file));

      row.frames.forEach((frame, index) => {
        assert.equal(frame.file, `/exercise-frames/${row.slug}/${index}.webp`);
        const absolute = path.join(process.cwd(), "public", frame.file.slice(1));
        const bytes = readFileSync(absolute);
        assert.equal(createHash("sha256").update(bytes).digest("hex"), frame.sha256);
        assert.equal(bytes.subarray(0, 64).includes(Buffer.from("ANIM")), false);
        assert.ok(bytes.length < 200_000, frame.file);
        referenced.add(frame.file);
      });
    }

    assert.equal(withFrames, 283);

    const onDisk: string[] = [];
    for (const slug of readdirSync(FRAMES_ROOT)) {
      for (const file of readdirSync(path.join(FRAMES_ROOT, slug))) {
        onDisk.push(`/exercise-frames/${slug}/${file}`);
      }
    }
    assert.deepEqual(onDisk.sort(), [...referenced].sort());
  });

  it("uses at most two poses per exercise", () => {
    for (const row of EXERCISE_IMAGE_MAP.exercises) {
      const cleared = clearedFramesForSlug(row.slug);
      if (cleared) assert.ok(cleared.frames.length <= 2, row.slug);
    }
    assert.equal(HOLD_MS, 1000);
    assert.equal(FADE_MS, 900);
  });

  it("renders a fallback, a still, and a pose-sequence crossfade without credits", () => {
    const fallback = renderToStaticMarkup(
      React.createElement(ExerciseDemonstration, {
        frames: null,
        name: "Liegestütze",
      }),
    );
    assert.match(fallback, /Keine Abbildung/);
    assert.match(fallback, /Liegestütze/);
    assert.match(fallback, /aspect-\[4\/3\]/);
    assert.doesNotMatch(fallback, /<img/i);
    assert.doesNotMatch(fallback, /free-exercise-db|yuhonas/i);

    const plank = clearedFramesForSlug("plank");
    assert.ok(plank);
    // Every illustrated exercise now has two poses; exercise the still path with one frame.
    const still = { ...plank, frames: plank.frames.slice(0, 1) };
    assert.equal(still.frames.length, 1);
    const stillMarkup = renderToStaticMarkup(
      React.createElement(ExerciseDemonstration, {
        frames: still,
        name: "Plank",
      }),
    );
    assert.equal(stillMarkup.match(/<img/g)?.length, 1);
    assert.match(stillMarkup, /alt="Plank"/);
    assert.match(stillMarkup, /loading="lazy"/);
    assert.doesNotMatch(stillMarkup, /<button/);
    assert.doesNotMatch(stillMarkup, /KI-generiert|figcaption|Quelle|CC-BY/);

    const seq = clearedFramesForSlug("push-ups");
    assert.ok(seq);
    assert.equal(seq.frames.length, 2);
    const animated = renderToStaticMarkup(
      React.createElement(ExerciseDemonstration, {
        frames: seq,
        name: "Liegestütze",
      }),
    );
    assert.match(animated, /alt="Liegestütze"/);
    assert.equal(animated.match(/alt=""/g)?.length, 1);
    assert.match(animated, /loading="eager"/);
    assert.equal(animated.match(/is-active/g)?.length ?? 0, 0);
    assert.match(animated, /data-frames="2"/);
    assert.match(animated, /is-base/);
    assert.match(animated, /is-top/);
    assert.match(animated, /aria-pressed="false"/);
    assert.match(animated, /aspect-\[4\/3\]/);
    assert.equal(animated.match(/<img/g)?.length, 2);
    assert.doesNotMatch(animated, /KI-generiert|figcaption|Quelle|CC-BY|Bild 1:/);
  });
});
