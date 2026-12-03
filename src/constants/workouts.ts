import type { Workout } from '@/types/workout';

/** Built-in presets shown on the Workouts tab. */
export const PRESET_WORKOUTS: Workout[] = [
  {
    id: 'pro',
    name: 'Pro Fight',
    rounds: 12,
    roundDuration: 180,
    restDuration: 60,
    prepDuration: 10,
    warningTime: 10,
  },
  {
    id: 'amateur',
    name: 'Amateur Bout',
    rounds: 3,
    roundDuration: 180,
    restDuration: 60,
    prepDuration: 10,
    warningTime: 10,
  },
  {
    id: 'heavy-bag',
    name: 'Heavy Bag HIIT',
    rounds: 6,
    roundDuration: 120,
    restDuration: 30,
    prepDuration: 10,
    warningTime: 10,
  },
  {
    id: 'sparring',
    name: 'Sparring',
    rounds: 5,
    roundDuration: 120,
    restDuration: 60,
    prepDuration: 15,
    warningTime: 10,
  },
];

export const DEFAULT_WORKOUT = PRESET_WORKOUTS[1];
