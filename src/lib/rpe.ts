export function getRepsInReserveFromRpe(rpe: number): number | null {
  if (rpe < 5 || rpe > 10) return null;
  return Number((10 - rpe).toFixed(1));
}

export function estimateTargetWeightFromPercent(
  oneRepMaxKg: number,
  percentOfMax: number,
  roundStepKg = 2.5
): number {
  if (oneRepMaxKg <= 0 || percentOfMax <= 0 || roundStepKg <= 0) return 0;
  const raw = (oneRepMaxKg * percentOfMax) / 100;
  return Number((Math.round(raw / roundStepKg) * roundStepKg).toFixed(2));
}
