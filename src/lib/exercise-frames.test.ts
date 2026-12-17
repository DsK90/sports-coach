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
import {
  ALLOWED_FRAME_LICENSES,
  clearedFramesForSlug,
  EXERCISE_IMAGE_MAP,
} from "./exercise-frames";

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

  it("ships only high-confidence frames with an allowed license and matching bytes", () => {
    const counts = { everkinetic: 0, wger: 0, unmapped: 0 };
    const referenced = new Set<string>();

    for (const row of EXERCISE_IMAGE_MAP.exercises) {
      const blob = JSON.stringify(row);
      assert.doesNotMatch(blob, /free-exercise-db|yuhonas|odbl/i);
      if (row.confidence !== "high") {
        counts.unmapped += 1;
        assert.equal(row.source, null);
        assert.equal(row.sourceId, null);
        assert.equal(row.frames.length, 0);
        assert.equal(clearedFramesForSlug(row.slug), null);
        assert.equal(existsSync(path.join(FRAMES_ROOT, row.slug)), false);
        continue;
      }

      assert.ok(row.source === "everkinetic" || row.source === "wger");
      counts[row.source] += 1;
      assert.ok(row.sourceId);
      assert.ok(row.frames.length === 1 || row.frames.length === 2);
      if (row.source === "everkinetic") assert.equal(row.frames.length, 2);

      const cleared = clearedFramesForSlug(row.slug);
      assert.ok(cleared);
      assert.equal(cleared.alt, row.name);
      assert.equal(cleared.frames.length, row.frames.length);

      row.frames.forEach((frame, index) => {
        assert.ok(
          (ALLOWED_FRAME_LICENSES as readonly string[]).includes(frame.license),
        );
        assert.match(frame.licenseUrl, /^https:\/\/creativecommons\.org\//);
        assert.equal(frame.file, `/exercise-frames/${row.slug}/${index}${path.extname(frame.file)}`);
        if (row.source === "everkinetic") {
          assert.equal(frame.author, "Greg Priday, Frank Paczynski");
          assert.equal(frame.license, "CC-BY-SA-4.0");
          assert.match(
            frame.sourceUrl,
            /^https:\/\/github\.com\/everkinetic\/data\/blob\/master\//,
          );
          assert.equal(frame.ai, false);
        } else {
          assert.equal(
            frame.sourceUrl,
            `https://wger.de/de/exercise/${row.sourceId}/view`,
          );
        }
        const absolute = path.join(process.cwd(), "public", frame.file.slice(1));
        const bytes = readFileSync(absolute);
        assert.equal(createHash("sha256").update(bytes).digest("hex"), frame.sha256);
        if (frame.file.endsWith(".webp")) {
          assert.equal(bytes.subarray(0, 64).includes(Buffer.from("ANIM")), false);
        }
        referenced.add(frame.file);
      });
    }

    assert.deepEqual(counts, { everkinetic: 83, wger: 37, unmapped: 249 });

    const onDisk: string[] = [];
    for (const slug of readdirSync(FRAMES_ROOT)) {
      for (const file of readdirSync(path.join(FRAMES_ROOT, slug))) {
        onDisk.push(`/exercise-frames/${slug}/${file}`);
      }
    }
    assert.deepEqual(onDisk.sort(), [...referenced].sort());
  });

  it("leaves lookalike movements unmapped", () => {
    for (const slug of [
      "flutter-kicks",
      "barbell-hip-thrust",
      "bulk-bb-hip-thrust",
      "bulgarian-split-squat",
      "lying-leg-raises",
      "band-face-pull",
      "bulk-band-face-pull-band",
      "bulk-bb-deadlift-sumo",
      "bulk-cab-oh-tricep-cable",
    ]) {
      assert.equal(clearedFramesForSlug(slug), null, slug);
    }
  });

  it("renders a fallback, a still, and a two-frame crossfade with credits", () => {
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
    assert.match(stillMarkup, /KI-generiert/);
    assert.match(stillMarkup, /CC-BY-SA-4\.0/);
    assert.match(stillMarkup, /https:\/\/wger\.de\/de\/exercise\/1307\/view/);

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
    assert.match(animated, /aspect-\[3\/2\]/);
    assert.equal(animated.match(/<img/g)?.length, 2);
    assert.match(animated, /Greg Priday, Frank Paczynski/);
    assert.match(animated, /Bild 1:/);
    assert.match(animated, /Bild 2:/);
    assert.match(animated, /creativecommons\.org\/licenses\/by-sa\/4\.0/);
    assert.match(animated, /github\.com\/everkinetic\/data\/blob\/master\//);
  });
});
