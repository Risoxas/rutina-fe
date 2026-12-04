const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function countWorkoutsInWindow(
  workoutDates: readonly Date[],
  referenceDate: Date,
  windowDays: number
): number {
  if (windowDays <= 0) return 0;
  const endMs = referenceDate.getTime();
  const startMs = endMs - windowDays * MS_PER_DAY;
  return workoutDates.filter((d) => {
    const ms = d.getTime();
    return ms >= startMs && ms <= endMs;
  }).length;
}

export function calculateWeeklyAdherencePercent(
  completedSessions: number,
  targetSessionsPerWeek: number
): number {
  if (targetSessionsPerWeek <= 0 || completedSessions <= 0) return 0;
  return Math.min(100, Math.round((completedSessions / targetSessionsPerWeek) * 100));
}
