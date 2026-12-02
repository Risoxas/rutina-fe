export interface ExerciseFilterItem {
  id: string;
  name: string;
  description?: string | null;
  muscles?: readonly string[];
}

export function filterExercisesByMuscle<T extends ExerciseFilterItem>(
  exercises: readonly T[],
  muscle: string
): T[] {
  const target = muscle.trim().toLowerCase();
  if (!target) return [...exercises];
  return exercises.filter((ex) =>
    (ex.muscles ?? []).some((m) => m.toLowerCase() === target)
  );
}

export function searchExercises<T extends ExerciseFilterItem>(
  exercises: readonly T[],
  query: string
): T[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...exercises];
  return exercises.filter(
    (ex) =>
      ex.name.toLowerCase().includes(q) ||
      (ex.description ?? "").toLowerCase().includes(q)
  );
}

export function groupExercisesByMuscle<T extends ExerciseFilterItem>(
  exercises: readonly T[]
): Record<string, T[]> {
  const grouped: Record<string, T[]> = {};
  for (const ex of exercises) {
    const muscles = ex.muscles && ex.muscles.length > 0 ? ex.muscles : ["Other"];
    for (const muscle of muscles) {
      if (!grouped[muscle]) grouped[muscle] = [];
      grouped[muscle].push(ex);
    }
  }
  return grouped;
}
