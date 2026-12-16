const MS_PER_DAY = 24 * 60 * 60 * 1000;

function toUtcDayKey(date: Date): number {
  return Math.floor(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / MS_PER_DAY
  );
}

export function calculateCurrentStreakDays(
  workoutDates: readonly Date[],
  referenceDate: Date = new Date()
): number {
  if (workoutDates.length === 0) return 0;

  const activeDays = new Set(workoutDates.map(toUtcDayKey));
  const todayKey = toUtcDayKey(referenceDate);

  let cursor = activeDays.has(todayKey)
    ? todayKey
    : activeDays.has(todayKey - 1)
      ? todayKey - 1
      : null;

  if (cursor === null) return 0;

  let streak = 0;
  while (activeDays.has(cursor)) {
    streak += 1;
    cursor -= 1;
  }
  return streak;
}
