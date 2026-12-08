import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { formatDurationSeconds, getRecommendedRestSeconds } from "../src/lib/timer.ts";

describe("rest timer and duration helpers", () => {
  it("formats seconds into MM:SS and H:MM:SS", () => {
    assert.equal(formatDurationSeconds(0), "00:00");
    assert.equal(formatDurationSeconds(95), "01:35");
    assert.equal(formatDurationSeconds(3661), "1:01:01");
    assert.equal(formatDurationSeconds(-10), "00:00");
  });

  it("returns recommended rest intervals by training goal", () => {
    assert.equal(getRecommendedRestSeconds("strength"), 180);
    assert.equal(getRecommendedRestSeconds("hypertrophy"), 90);
    assert.equal(getRecommendedRestSeconds("endurance"), 45);
  });
});
