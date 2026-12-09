const DEFAULT_PLATES_KG = [25, 20, 15, 10, 5, 2.5, 1.25] as const;

export interface PlateLoadResult {
  perSide: number[];
  achievableWeight: number;
  remainder: number;
}

export function calculateBarbellPlates(
  targetWeightKg: number,
  barWeightKg = 20,
  availablePlates: readonly number[] = DEFAULT_PLATES_KG
): PlateLoadResult {
  if (targetWeightKg <= barWeightKg || targetWeightKg <= 0) {
    return { perSide: [], achievableWeight: barWeightKg, remainder: 0 };
  }

  const sortedPlates = [...availablePlates].filter((p) => p > 0).sort((a, b) => b - a);
  let remainingPerSide = (targetWeightKg - barWeightKg) / 2;
  const perSide: number[] = [];

  for (const plate of sortedPlates) {
    while (remainingPerSide + 1e-9 >= plate) {
      perSide.push(plate);
      remainingPerSide = Number((remainingPerSide - plate).toFixed(4));
    }
  }

  const loadedPerSide = perSide.reduce((sum, p) => sum + p, 0);
  const achievableWeight = Number((barWeightKg + loadedPerSide * 2).toFixed(2));
  const remainder = Number((targetWeightKg - achievableWeight).toFixed(2));

  return { perSide, achievableWeight, remainder };
}
