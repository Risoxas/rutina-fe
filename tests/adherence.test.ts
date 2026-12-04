import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  calculateWeeklyAdherencePercent,
  countWorkoutsInWindow,
} from "../src/lib/adherence.ts";

describe("trainee adherence helpers", () => {
  it("counts workouts inside a trailing day window", () => {
    const ref = new Date("2026-12-03T12:00:00Z");
    const dates = [
      new Date("2026-12-03T10:00:00Z"),
      new Date("2026-11-28T09:00:00Z"),
      new Date("2026-11-20T09:00:00Z"),
    ];
    assert.equal(countWorkoutsInWindow(dates, ref, 7), 2);
    assert.equal(countWorkoutsInWindow(dates, ref, 0), 0);
  });

  it("calculates weekly adherence percent capped at 100", () => {
    assert.equal(calculateWeeklyAdherencePercent(0, 4), 0);
    assert.equal(calculateWeeklyAdherencePercent(3, 4), 75);
    assert.equal(calculateWeeklyAdherencePercent(5, 4), 100);
  });
});
