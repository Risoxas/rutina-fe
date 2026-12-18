export interface TraineeRosterItem {
  id: string;
  name?: string | null;
  email: string;
  lastWorkoutAt?: Date | null;
}

export function filterTraineesByQuery<T extends TraineeRosterItem>(
  trainees: readonly T[],
  query: string
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...trainees];
  return trainees.filter(
    (t) =>
      (t.name ?? "").toLowerCase().includes(q) ||
      t.email.toLowerCase().includes(q)
  );
}

export function sortTraineesByLastWorkout<T extends TraineeRosterItem>(
  trainees: readonly T[]
): T[] {
  return [...trainees].sort((a, b) => {
    const aMs = a.lastWorkoutAt ? a.lastWorkoutAt.getTime() : -1;
    const bMs = b.lastWorkoutAt ? b.lastWorkoutAt.getTime() : -1;
    return bMs - aMs;
  });
}
