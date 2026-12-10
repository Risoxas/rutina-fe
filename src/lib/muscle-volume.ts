import { calculateSetVolume } from "./workout.ts";

export interface MuscleSetEntry {
  reps: number;
  weight: number;
  muscles: readonly string[];
}

export function calculateVolumeByMuscle(
  entries: readonly MuscleSetEntry[]
): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const entry of entries) {
    const vol = calculateSetVolume({ reps: entry.reps, weight: entry.weight });
    if (vol <= 0) continue;
    const muscles = entry.muscles.length > 0 ? entry.muscles : ["Other"];
    for (const muscle of muscles) {
      totals[muscle] = Number(((totals[muscle] ?? 0) + vol).toFixed(2));
    }
  }
  return totals;
}

export function getTopTrainedMuscles(
  entries: readonly MuscleSetEntry[],
  limit = 3
): { muscle: string; volume: number }[] {
  if (limit <= 0) return [];
  const totals = calculateVolumeByMuscle(entries);
  return Object.entries(totals)
    .map(([muscle, volume]) => ({ muscle, volume }))
    .sort((a, b) => b.volume - a.volume)
    .slice(0, limit);
}
