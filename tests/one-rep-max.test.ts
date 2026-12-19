import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateTrainingLoad, estimateOneRepMax } from "../src/lib/one-rep-max.ts";

describe("one-rep-max helpers", () => {
  it("estimates 1RM using Epley and Brzycki formulas", () => {
    assert.equal(estimateOneRepMax(100, 1), 100);
    assert.equal(estimateOneRepMax(100, 5, "epley"), 116.7);
    assert.equal(estimateOneRepMax(100, 5, "brzycki"), 112.5);
    assert.equal(estimateOneRepMax(0, 5), 0);
    assert.equal(estimateOneRepMax(100, 0), 0);
  });

  it("calculates training load rounded to the nearest increment", () => {
    assert.equal(calculateTrainingLoad(120, 80), 95);
    assert.equal(calculateTrainingLoad(100, 75, 5), 75);
    assert.equal(calculateTrainingLoad(0, 80), 0);
    assert.equal(calculateTrainingLoad(120, -10), 0);
  });
});
