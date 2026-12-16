import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { calculateCurrentStreakDays } from "../src/lib/streak.ts";

describe("workout streak helpers", () => {
  it("counts consecutive active days including today or yesterday", () => {
    const ref = new Date("2026-12-15T18:00:00Z");
    assert.equal(
      calculateCurrentStreakDays(
        [
          new Date("2026-12-15T10:00:00Z"),
          new Date("2026-12-15T17:00:00Z"),
          new Date("2026-12-14T12:00:00Z"),
          new Date("2026-12-13T12:00:00Z"),
          new Date("2026-12-10T12:00:00Z"),
        ],
        ref
      ),
      3
    );

    // Still active if last workout was yesterday
    assert.equal(
      calculateCurrentStreakDays(
        [new Date("2026-12-14T12:00:00Z"), new Date("2026-12-13T12:00:00Z")],
        ref
      ),
      2
    );
  });

  it("returns 0 when no workouts occurred today or yesterday", () => {
    const ref = new Date("2026-12-15T18:00:00Z");
    assert.equal(calculateCurrentStreakDays([], ref), 0);
    assert.equal(calculateCurrentStreakDays([new Date("2026-12-12T12:00:00Z")], ref), 0);
  });
});
