import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  filterExercisesByMuscle,
  groupExercisesByMuscle,
  searchExercises,
} from "../src/lib/exercises.ts";

const SAMPLE = [
  { id: "1", name: "Bench Press", description: "Barbell chest press", muscles: ["Chest", "Triceps"] },
  { id: "2", name: "Barbell Squat", description: "Compound leg movement", muscles: ["Quads", "Glutes"] },
  { id: "3", name: "Plank", description: null, muscles: [] },
];

describe("exercise filtering and grouping helpers", () => {
  it("filters exercises by muscle group case-insensitively", () => {
    const chest = filterExercisesByMuscle(SAMPLE, "chest");
    assert.deepEqual(
      chest.map((e) => e.id),
      ["1"]
    );
    assert.equal(filterExercisesByMuscle(SAMPLE, "").length, 3);
  });

  it("searches exercises by name or description", () => {
    assert.deepEqual(
      searchExercises(SAMPLE, "leg").map((e) => e.id),
      ["2"]
    );
    assert.deepEqual(
      searchExercises(SAMPLE, "plank").map((e) => e.id),
      ["3"]
    );
  });

  it("groups exercises by muscle and falls back to Other", () => {
    const grouped = groupExercisesByMuscle(SAMPLE);
    assert.equal(grouped["Chest"].length, 1);
    assert.equal(grouped["Triceps"].length, 1);
    assert.equal(grouped["Other"].length, 1);
  });
});
