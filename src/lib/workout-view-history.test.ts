import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  exerciseIndexFromSearch,
  isExerciseEntry,
  urlWithExercise,
  withExerciseMarker,
} from "./workout-view-history";

describe("workout view history", () => {
  it("reads a valid exercise index from the query", () => {
    assert.equal(exerciseIndexFromSearch("?exercise=2", 6), 2);
    assert.equal(exerciseIndexFromSearch("", 6), null);
    assert.equal(exerciseIndexFromSearch("?exercise=9", 6), null);
    assert.equal(exerciseIndexFromSearch("?exercise=x", 6), null);
  });

  it("adds and removes the exercise query without touching other params", () => {
    assert.equal(urlWithExercise("/workout/session/a", "", "", 1), "/workout/session/a?exercise=1");
    assert.equal(urlWithExercise("/workout/session/a", "?exercise=1&x=2", "", null), "/workout/session/a?x=2");
  });

  it("marks history entries while keeping Next.js router state", () => {
    const marked = withExerciseMarker({ __NA: true }, true);
    assert.equal(marked.__NA, true);
    assert.equal(isExerciseEntry(marked), true);
    assert.equal(isExerciseEntry(withExerciseMarker(marked, false)), false);
    assert.equal(isExerciseEntry(null), false);
  });
});
