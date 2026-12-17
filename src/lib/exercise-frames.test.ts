import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { BULK_CATALOG_EXERCISES } from "../../prisma/exercise-catalog-bulk";
import { CATALOG_EXERCISES } from "../../prisma/exercise-catalog";
import { ExerciseDemonstration } from "../components/ExerciseDemonstration";
import { clearedFramesForSlug, EXERCISE_IMAGE_MAP } from "./exercise-frames";

describe("exercise image map", () => {
  const catalog = [...CATALOG_EXERCISES, ...BULK_CATALOG_EXERCISES];

  it("covers every catalog exercise once and ships no image", () => {
    assert.equal(EXERCISE_IMAGE_MAP.imagesIncluded, false);
    assert.equal(EXERCISE_IMAGE_MAP.source.dataLicense, "Unlicense");
    assert.match(EXERCISE_IMAGE_MAP.source.imagesDecision, /scraped/i);
    assert.match(EXERCISE_IMAGE_MAP.source.imagesDecision, /commercial/i);

    const slugs = EXERCISE_IMAGE_MAP.exercises.map((entry) => entry.slug);
    assert.equal(slugs.length, catalog.length);
    assert.equal(new Set(slugs).size, slugs.length);

    const bySlug = new Map(
      EXERCISE_IMAGE_MAP.exercises.map((entry) => [entry.slug, entry]),
    );
    for (const exercise of catalog) {
      const row = bySlug.get(exercise.slug);
      assert.ok(row, exercise.slug);
      assert.equal(row.name, exercise.name);
      assert.equal(row.sourceId, null);
      assert.equal(row.confidence, "unmapped");
      assert.equal(row.frame0, null);
      assert.equal(row.frame1, null);
      assert.equal(clearedFramesForSlug(exercise.slug), null);
    }
  });

  it("does not keep a self-hosted frame directory", () => {
    const framesDir = path.join(process.cwd(), "public", "exercise-frames");
    assert.equal(existsSync(framesDir), false);
  });

  it("renders a stable fallback and a lazy two-frame crossfade", () => {
    const fallback = renderToStaticMarkup(
      React.createElement(ExerciseDemonstration, {
        frames: null,
        name: "Liegestütze",
      }),
    );
    assert.match(fallback, /Keine Abbildung/);
    assert.match(fallback, /Liegestütze/);
    assert.match(fallback, /aspect-\[3\/2\]/);
    assert.doesNotMatch(fallback, /<img/i);
    assert.doesNotMatch(fallback, /free-exercise-db|yuhonas/i);

    const animated = renderToStaticMarkup(
      React.createElement(ExerciseDemonstration, {
        frames: {
          urls: ["/exercise-frames/push-ups/0.jpg", "/exercise-frames/push-ups/1.jpg"],
          alt: "Liegestütze",
        },
        name: "Liegestütze",
      }),
    );
    assert.match(animated, /alt="Liegestütze"/);
    assert.match(animated, /alt=""/);
    assert.match(animated, /loading="lazy"/);
    assert.match(animated, /exercise-frame-b/);
    assert.match(animated, /aspect-\[3\/2\]/);
    assert.equal(animated.match(/<img/g)?.length, 2);
  });
});
