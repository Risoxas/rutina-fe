import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { calculateBarbellPlates } from "../src/lib/plates.ts";

describe("barbell plate calculator helpers", () => {
  it("computes greedy per-side plates for standard weights", () => {
    assert.deepEqual(calculateBarbellPlates(100), {
      perSide: [25, 15],
      achievableWeight: 100,
      remainder: 0,
    });

    assert.deepEqual(calculateBarbellPlates(67.5), {
      perSide: [20, 2.5, 1.25],
      achievableWeight: 67.5,
      remainder: 0,
    });
  });

  it("handles bar-only or unachievable micro-weights gracefully", () => {
    assert.deepEqual(calculateBarbellPlates(15), {
      perSide: [],
      achievableWeight: 20,
      remainder: 0,
    });

    assert.deepEqual(calculateBarbellPlates(21), {
      perSide: [],
      achievableWeight: 20,
      remainder: 1,
    });
  });
});
