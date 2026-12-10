import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  calculateVolumeByMuscle,
  getTopTrainedMuscles,
} from "../src/lib/muscle-volume.ts";

describe("muscle volume distribution helpers", () => {
  it("aggregates workout volume per muscle group", () => {
    const totals = calculateVolumeByMuscle([
      { reps: 8, weight: 80, muscles: ["Chest", "Triceps"] },
      { reps: 10, weight: 50, muscles: ["Chest"] },
      { reps: 12, weight: 40, muscles: [] },
    ]);
    assert.deepEqual(totals, {
      Chest: 1140,
      Triceps: 640,
      Other: 480,
    });
  });

  it("returns top trained muscles sorted by descending volume", () => {
    const top = getTopTrainedMuscles(
      [
        { reps: 8, weight: 80, muscles: ["Chest", "Triceps"] },
        { reps: 10, weight: 100, muscles: ["Quads"] },
        { reps: 10, weight: 20, muscles: ["Biceps"] },
      ],
      2
    );
    assert.deepEqual(top, [
      { muscle: "Quads", volume: 1000 },
      { muscle: "Chest", volume: 640 },
    ]);
  });
});
