export type OneRepMaxFormula = "epley" | "brzycki";

/**
 * Estimates one-rep maximum (1RM) from lifted weight and completed reps.
 * Returns 0 when weight or reps are non-positive.
 */
export function estimateOneRepMax(
  weight: number,
  reps: number,
  formula: OneRepMaxFormula = "epley",
): number {
  if (!Number.isFinite(weight) || !Number.isFinite(reps) || weight <= 0 || reps <= 0) {
    return 0;
  }
  if (reps === 1) {
    return Math.round(weight * 10) / 10;
  }

  const raw =
    formula === "brzycki"
      ? weight * (36 / Math.max(1, 37 - reps))
      : weight * (1 + reps / 30);

  return Math.round(raw * 10) / 10;
}

/**
 * Calculates the target working weight for a given percentage of 1RM,
 * rounded to the nearest load increment (default 2.5).
 */
export function calculateTrainingLoad(
  oneRepMax: number,
  percentage: number,
  increment = 2.5,
): number {
  if (
    !Number.isFinite(oneRepMax) ||
    !Number.isFinite(percentage) ||
    !Number.isFinite(increment) ||
    oneRepMax <= 0 ||
    percentage <= 0 ||
    increment <= 0
  ) {
    return 0;
  }

  const target = oneRepMax * (percentage / 100);
  return Math.round(target / increment) * increment;
}
