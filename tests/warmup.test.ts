import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { generateWarmupSets } from "../src/lib/warmup.ts";

describe("warmup set generator helpers", () => {
  it("generates progressive warmup sets rounded to nearest 2.5kg", () => {
    assert.deepEqual(generateWarmupSets(100), [
      { percentage: 40, weightKg: 40, reps: 8 },
      { percentage: 60, weightKg: 60, reps: 5 },
      { percentage: 80, weightKg: 80, reps: 3 },
    ]);

    assert.deepEqual(generateWarmupSets(65), [
      { percentage: 40, weightKg: 25, reps: 8 },
      { percentage: 60, weightKg: 40, reps: 5 },
      { percentage: 80, weightKg: 52.5, reps: 3 },
    ]);
  });

  it("returns empty list when working weight does not exceed bar weight", () => {
    assert.deepEqual(generateWarmupSets(20), []);
    assert.deepEqual(generateWarmupSets(15), []);
  });
});
