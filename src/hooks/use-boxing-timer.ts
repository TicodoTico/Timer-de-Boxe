import { useState } from 'react';

import type { TimerState, Workout } from '@/types/workout';

const initialState = (workout: Workout): TimerState => ({
  phase: 'idle',
  currentRound: 1,
  remaining: workout.prepDuration,
  isRunning: false,
});

/**
 * Drives the round/rest countdown for a workout.
 *
 * TODO: implement the tick loop (prep -> round -> rest -> ... -> finished),
 * warning/bell sounds, and haptics.
 */
export function useBoxingTimer(workout: Workout) {
  const [state, setState] = useState<TimerState>(() => initialState(workout));

  const start = () => setState((s) => ({ ...s, isRunning: true }));
  const pause = () => setState((s) => ({ ...s, isRunning: false }));
  const reset = () => setState(initialState(workout));

  return { state, start, pause, reset };
}
