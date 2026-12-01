import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  calculateLeanMassKg,
  calculateWeightDelta,
  summarizeBodyCompositionProgress,
} from "../src/lib/body-composition.ts";

describe("body composition progress helpers", () => {
  it("computes weight delta and lean mass in kg", () => {
    assert.equal(calculateWeightDelta(80.5, 78.2), -2.3);
    assert.equal(calculateLeanMassKg({ weight: 80, bodyFat: 20 }), 64);
    assert.equal(calculateLeanMassKg({ weight: 80, bodyFat: null }), null);
  });

  it("summarizes multi-entry body composition progress", () => {
    assert.deepEqual(summarizeBodyCompositionProgress([]), {
      count: 0,
      latestWeight: null,
      weightDelta: null,
    });

    assert.deepEqual(
      summarizeBodyCompositionProgress([
        { weight: 82.0, bodyFat: 22 },
        { weight: 80.5, bodyFat: 20.5 },
        { weight: 79.1, bodyFat: 19 },
      ]),
      {
        count: 3,
        latestWeight: 79.1,
        weightDelta: -2.9,
      }
    );
  });
});
