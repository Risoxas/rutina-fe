export type TrainingGoal = "strength" | "hypertrophy" | "endurance";

export function formatDurationSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  if (hours > 0) {
    return `${hours}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}

export function getRecommendedRestSeconds(goal: TrainingGoal): number {
  switch (goal) {
    case "strength":
      return 180;
    case "hypertrophy":
      return 90;
    case "endurance":
      return 45;
  }
}
