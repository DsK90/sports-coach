import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BULK_CATALOG_EXERCISES } from "../../prisma/exercise-catalog-bulk";
import { CATALOG_EXERCISES } from "../../prisma/exercise-catalog";
import { ExerciseDemonstration } from "../components/ExerciseDemonstration";
import { clearedFramesForSlug, EXERCISE_IMAGE_MAP } from "./exercise-frames";

const FRAMES_ROOT = path.join(process.cwd(), "public", "exercise-frames");

describe("exercise image map", () => {
  const catalog = [...CATALOG_EXERCISES, ...BULK_CATALOG_EXERCISES];

  it("covers every catalog exercise once", () => {
    assert.equal(EXERCISE_IMAGE_MAP.imagesIncluded, true);
    const slugs = EXERCISE_IMAGE_MAP.exercises.map((entry) => entry.slug);
    assert.equal(slugs.length, catalog.length);
    assert.equal(new Set(slugs).size, slugs.length);
    assert.equal(catalog.length, 369);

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
      assert.ok(row.frames.length === 1 || row.frames.length === 2);
      const cleared = clearedFramesForSlug(row.slug);
      assert.ok(cleared);
      assert.equal(cleared.alt, row.name);
      assert.equal(cleared.frames.length, row.frames.length);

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

    assert.equal(withFrames, 269);

    const onDisk: string[] = [];
    for (const slug of readdirSync(FRAMES_ROOT)) {
      for (const file of readdirSync(path.join(FRAMES_ROOT, slug))) {
        onDisk.push(`/exercise-frames/${slug}/${file}`);
      }
    }
    assert.deepEqual(onDisk.sort(), [...referenced].sort());
  });

  it("renders a fallback, a still, and a two-frame crossfade without credits", () => {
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

    const still = clearedFramesForSlug("plank");
    assert.ok(still);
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
    assert.doesNotMatch(stillMarkup, /exercise-frame-b/);
    assert.doesNotMatch(stillMarkup, /KI-generiert|figcaption|Quelle|CC-BY/);

    const pair = clearedFramesForSlug("push-ups");
    assert.ok(pair);
    assert.equal(pair.frames.length, 2);
    const animated = renderToStaticMarkup(
      React.createElement(ExerciseDemonstration, {
        frames: pair,
        name: "Liegestütze",
      }),
    );
    assert.match(animated, /alt="Liegestütze"/);
    assert.match(animated, /alt=""/);
    assert.match(animated, /loading="lazy"/);
    assert.match(animated, /exercise-frame-b/);
    assert.match(animated, /aspect-\[4\/3\]/);
    assert.equal(animated.match(/<img/g)?.length, 2);
    assert.doesNotMatch(animated, /KI-generiert|figcaption|Quelle|CC-BY|Bild 1:/);
  });
});
