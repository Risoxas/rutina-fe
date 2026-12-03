export type WeekDay =
  | "MONDAY"
  | "TUESDAY"
  | "WEDNESDAY"
  | "THURSDAY"
  | "FRIDAY"
  | "SATURDAY"
  | "SUNDAY";

export interface ScheduledExerciseItem {
  id: string;
  day?: WeekDay | null;
}

export function groupExercisesByDay<T extends ScheduledExerciseItem>(
  exercises: readonly T[]
): Record<string, T[]> {
  const grouped: Record<string, T[]> = {};
  for (const item of exercises) {
    const key = item.day ?? "UNASSIGNED";
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(item);
  }
  return grouped;
}

export function getDayCompletionProgress(
  dayExercises: readonly { id: string }[],
  completedIds: ReadonlySet<string>
): { completed: number; total: number; percent: number } {
  const total = dayExercises.length;
  if (total === 0) return { completed: 0, total: 0, percent: 0 };
  const completed = dayExercises.filter((ex) => completedIds.has(ex.id)).length;
  return {
    completed,
    total,
    percent: Math.round((completed / total) * 100),
  };
}
