/** A configurable boxing round-timer workout. All durations are in seconds. */
export type Workout = {
  id: string;
  name: string;
  rounds: number;
  roundDuration: number;
  restDuration: number;
  /** Countdown before the first round starts. */
  prepDuration: number;
  /** Seconds before the end of a round to sound the warning (e.g. the 10-second clapper). */
  warningTime: number;
};

/** The phase the timer is currently in. */
export type TimerPhase = 'idle' | 'prep' | 'round' | 'rest' | 'finished';

export type TimerState = {
  phase: TimerPhase;
  currentRound: number;
  /** Seconds remaining in the current phase. */
  remaining: number;
  isRunning: boolean;
};

/** A completed (or abandoned) session, stored for the History tab. */
export type WorkoutSession = {
  id: string;
  workoutId: string;
  workoutName: string;
  startedAt: string; // ISO timestamp
  roundsCompleted: number;
  totalRounds: number;
  /** Total active time in seconds. */
  duration: number;
};
