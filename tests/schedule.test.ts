import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getDayCompletionProgress, groupExercisesByDay } from "../src/lib/schedule.ts";

describe("routine day schedule helpers", () => {
  it("groups exercises by weekday and UNASSIGNED", () => {
    const grouped = groupExercisesByDay([
      { id: "e1", day: "MONDAY" as const },
      { id: "e2", day: "MONDAY" as const },
      { id: "e3", day: null },
    ]);
    assert.equal(grouped["MONDAY"].length, 2);
    assert.equal(grouped["UNASSIGNED"].length, 1);
  });

  it("calculates daily completion progress percentage", () => {
    assert.deepEqual(getDayCompletionProgress([], new Set()), {
      completed: 0,
      total: 0,
      percent: 0,
    });

    assert.deepEqual(
      getDayCompletionProgress(
        [{ id: "e1" }, { id: "e2" }, { id: "e3" }],
        new Set(["e1", "e3"])
      ),
      {
        completed: 2,
        total: 3,
        percent: 67,
      }
    );
  });
});
