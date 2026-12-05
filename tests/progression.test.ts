import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { estimateOneRepMaxEpley, suggestNextWeight } from "../src/lib/progression.ts";

describe("progressive overload helpers", () => {
  it("estimates 1RM using Epley formula", () => {
    assert.equal(estimateOneRepMaxEpley(100, 1), 100);
    assert.equal(estimateOneRepMaxEpley(100, 10), 133.33);
    assert.equal(estimateOneRepMaxEpley(0, 8), 0);
  });

  it("suggests weight progression when target reps are met", () => {
    assert.equal(suggestNextWeight(80, 10, 10), 82.5);
    assert.equal(suggestNextWeight(80, 12, 10, 5), 85);
    assert.equal(suggestNextWeight(80, 7, 10), 80);
  });
});
