/** Timer settings shared by the Timer tab and saved workouts. All durations are in seconds. */
export type WorkoutConfig = {
  rounds: number;
  /** Countdown before the first round. 0 = no prepare phase. */
  prepDuration: number;
  roundDuration: number;
  /** Break between rounds. 0 = no break. */
  restDuration: number;
  /** Seconds before the end of a round to play the warning clapper. 0 = off. */
  warningTime: number;
};

/** A named workout saved on the Workouts tab. */
export type Workout = WorkoutConfig & {
  id: string;
  name: string;
};

/** What the Timer tab is currently set to. */
export type TimerConfig = WorkoutConfig & {
  /** Set when the config was loaded from a saved workout. */
  workoutId: string | null;
  name: string;
};

/** A finished or stopped session, shown on the History tab. */
export type WorkoutSession = {
  id: string;
  name: string;
  startedAt: string; // ISO timestamp
  completed: boolean;
  roundsCompleted: number;
  totalRounds: number;
  roundDuration: number;
  /** Active time in seconds (pauses excluded). */
  duration: number;
};

export type AppSettings = {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  /** Prevent the screen from sleeping while the timer runs. */
  keepScreenAwake: boolean;
};
