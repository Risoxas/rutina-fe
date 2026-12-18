import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  filterTraineesByQuery,
  sortTraineesByLastWorkout,
} from "../src/lib/roster.ts";

describe("trainee roster helpers", () => {
  const trainees = [
    { id: "1", name: "Ana Lopez", email: "ana@gym.app", lastWorkoutAt: new Date("2026-12-15T10:00:00Z") },
    { id: "2", name: null, email: "carlos@gym.app", lastWorkoutAt: null },
    { id: "3", name: "Luis Perez", email: "luis@gym.app", lastWorkoutAt: new Date("2026-12-17T10:00:00Z") },
  ];

  it("filters trainees by name or email case-insensitively", () => {
    assert.deepEqual(
      filterTraineesByQuery(trainees, "ANA").map((t) => t.id),
      ["1"]
    );
    assert.deepEqual(
      filterTraineesByQuery(trainees, "carlos").map((t) => t.id),
      ["2"]
    );
    assert.equal(filterTraineesByQuery(trainees, "").length, 3);
  });

  it("sorts trainees by most recent workout with null dates last", () => {
    assert.deepEqual(
      sortTraineesByLastWorkout(trainees).map((t) => t.id),
      ["3", "1", "2"]
    );
  });
});
