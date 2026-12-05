export function estimateOneRepMaxEpley(weight: number, reps: number): number {
  if (weight <= 0 || reps <= 0) return 0;
  if (reps === 1) return Number(weight.toFixed(2));
  return Number((weight * (1 + reps / 30)).toFixed(2));
}

export function suggestNextWeight(
  currentWeight: number,
  completedReps: number,
  targetReps: number,
  incrementKg = 2.5
): number {
  if (currentWeight <= 0) return 0;
  if (completedReps >= targetReps && targetReps > 0 && incrementKg > 0) {
    return Number((currentWeight + incrementKg).toFixed(2));
  }
  return Number(currentWeight.toFixed(2));
}
