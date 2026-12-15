export interface WarmupSet {
  percentage: number;
  weightKg: number;
  reps: number;
}

function roundToNearest2Point5(value: number): number {
  return Math.round(value / 2.5) * 2.5;
}

export function generateWarmupSets(
  workingWeightKg: number,
  barWeightKg = 20
): WarmupSet[] {
  if (workingWeightKg <= barWeightKg) return [];

  const stages: { percentage: number; reps: number }[] = [
    { percentage: 40, reps: 8 },
    { percentage: 60, reps: 5 },
    { percentage: 80, reps: 3 },
  ];

  return stages.map(({ percentage, reps }) => {
    const raw = (workingWeightKg * percentage) / 100;
    const weightKg = Math.max(barWeightKg, roundToNearest2Point5(raw));
    return { percentage, weightKg, reps };
  });
}
