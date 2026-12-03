/** Formats a number of seconds as `M:SS` (e.g. 185 -> "3:05"). */
export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/** Total length of a workout in seconds, including prep and rest periods. */
export function getWorkoutDuration(workout: {
  rounds: number;
  roundDuration: number;
  restDuration: number;
  prepDuration: number;
}): number {
  const { rounds, roundDuration, restDuration, prepDuration } = workout;
  return prepDuration + rounds * roundDuration + Math.max(0, rounds - 1) * restDuration;
}
