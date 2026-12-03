import type { WorkoutConfig } from '@/types/workout';

export type SegmentPhase = 'prep' | 'round' | 'rest';

export type Segment = {
  phase: SegmentPhase;
  /** Round number this segment belongs to (for rest: the round just finished). */
  round: number;
  /** Seconds. */
  duration: number;
};

/** Expands a config into the ordered list of timed segments: prep, round 1, rest, round 2, ... */
export function buildSchedule(config: WorkoutConfig): Segment[] {
  const segments: Segment[] = [];
  if (config.prepDuration > 0) {
    segments.push({ phase: 'prep', round: 1, duration: config.prepDuration });
  }
  for (let round = 1; round <= config.rounds; round++) {
    segments.push({ phase: 'round', round, duration: config.roundDuration });
    if (round < config.rounds && config.restDuration > 0) {
      segments.push({ phase: 'rest', round, duration: config.restDuration });
    }
  }
  return segments;
}
