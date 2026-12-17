import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  estimateTargetWeightFromPercent,
  getRepsInReserveFromRpe,
} from "../src/lib/rpe.ts";

describe("RPE and percentage-based load helpers", () => {
  it("converts valid RPE values to Reps In Reserve", () => {
    assert.equal(getRepsInReserveFromRpe(10), 0);
    assert.equal(getRepsInReserveFromRpe(8.5), 1.5);
    assert.equal(getRepsInReserveFromRpe(4), null);
    assert.equal(getRepsInReserveFromRpe(11), null);
  });

  it("calculates target weight from 1RM percentage rounded to step", () => {
    assert.equal(estimateTargetWeightFromPercent(120, 75), 90);
    assert.equal(estimateTargetWeightFromPercent(100, 77), 77.5);
    assert.equal(estimateTargetWeightFromPercent(0, 75), 0);
  });
});
