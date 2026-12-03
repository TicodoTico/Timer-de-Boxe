import type { WorkoutConfig } from '@/types/workout';

/** Formats seconds as `MM:SS` (e.g. 185 -> "03:05"). Minutes keep counting past 59. */
export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

/** Human-readable duration (e.g. 45 -> "45s", 754 -> "12m 34s", 3720 -> "1h 2m"). */
export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return s > 0 ? `${m}m ${s}s` : `${m}m`;
  return `${s}s`;
}

/** Total length of a workout in seconds, including prepare and rest periods. */
export function getWorkoutDuration(config: WorkoutConfig): number {
  const { rounds, roundDuration, restDuration, prepDuration } = config;
  return prepDuration + rounds * roundDuration + Math.max(0, rounds - 1) * restDuration;
}
