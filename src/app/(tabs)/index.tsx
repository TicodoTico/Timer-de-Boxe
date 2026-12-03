import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { TimerControls } from '@/components/timer/timer-controls';
import { TimerDisplay } from '@/components/timer/timer-display';
import { DEFAULT_WORKOUT } from '@/constants/workouts';
import { useBoxingTimer } from '@/hooks/use-boxing-timer';

export default function TimerScreen() {
  // TODO: read the selected workout from the store instead of the default preset.
  const workout = DEFAULT_WORKOUT;
  const { state, start, pause, reset } = useBoxingTimer(workout);

  return (
    <ThemedView className="flex-1 items-center justify-center gap-8 p-6">
      <ThemedText type="smallBold" tone="muted">
        {workout.name}
      </ThemedText>
      <TimerDisplay state={state} totalRounds={workout.rounds} />
      <TimerControls isRunning={state.isRunning} onStart={start} onPause={pause} onReset={reset} />
    </ThemedView>
  );
}
