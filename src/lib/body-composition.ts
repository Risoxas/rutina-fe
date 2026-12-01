export interface BodyCompositionEntry {
  weight: number;
  bodyFat?: number | null;
  muscleMass?: number | null;
}

export function calculateWeightDelta(
  previousWeight: number,
  currentWeight: number
): number {
  return Number((currentWeight - previousWeight).toFixed(2));
}

export function calculateLeanMassKg(entry: BodyCompositionEntry): number | null {
  if (entry.bodyFat === null || entry.bodyFat === undefined) return null;
  if (entry.bodyFat < 0 || entry.bodyFat >= 100 || entry.weight <= 0) return null;
  return Number((entry.weight * (1 - entry.bodyFat / 100)).toFixed(2));
}

export function summarizeBodyCompositionProgress(
  entries: readonly BodyCompositionEntry[]
): { count: number; latestWeight: number | null; weightDelta: number | null } {
  if (entries.length === 0) {
    return { count: 0, latestWeight: null, weightDelta: null };
  }
  const first = entries[0];
  const latest = entries[entries.length - 1];
  return {
    count: entries.length,
    latestWeight: latest.weight,
    weightDelta: calculateWeightDelta(first.weight, latest.weight),
  };
}
