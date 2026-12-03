import type { AppSettings, TimerConfig, Workout } from '@/types/workout';

/** Workouts created on first launch. Users can edit or delete them. */
export const PRESET_WORKOUTS: Workout[] = [
  {
    id: 'preset-pro',
    name: 'Pro Fight',
    rounds: 12,
    prepDuration: 10,
    roundDuration: 180,
    restDuration: 60,
    warningTime: 10,
  },
  {
    id: 'preset-amateur',
    name: 'Amateur Bout',
    rounds: 3,
    prepDuration: 10,
    roundDuration: 180,
    restDuration: 60,
    warningTime: 10,
  },
  {
    id: 'preset-heavy-bag',
    name: 'Heavy Bag HIIT',
    rounds: 6,
    prepDuration: 10,
    roundDuration: 120,
    restDuration: 30,
    warningTime: 10,
  },
  {
    id: 'preset-sparring',
    name: 'Sparring',
    rounds: 5,
    prepDuration: 15,
    roundDuration: 120,
    restDuration: 60,
    warningTime: 10,
  },
];

export const DEFAULT_TIMER_CONFIG: TimerConfig = {
  workoutId: null,
  name: 'Timer',
  rounds: 3,
  prepDuration: 10,
  roundDuration: 180,
  restDuration: 60,
  warningTime: 10,
};

export const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  vibrationEnabled: true,
  keepScreenAwake: true,
};

/** Limits and step sizes for the +/- steppers (seconds, except rounds). */
export const CONFIG_LIMITS = {
  rounds: { min: 1, max: 50, step: 1 },
  prepDuration: { min: 0, max: 120, step: 5 },
  roundDuration: { min: 15, max: 1800, step: 15 },
  restDuration: { min: 0, max: 600, step: 15 },
  warningTime: { min: 0, max: 60, step: 5 },
} as const;
