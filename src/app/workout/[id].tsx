import { Stack, useLocalSearchParams } from 'expo-router';

import { ScreenPlaceholder } from '@/components/screen-placeholder';
import { PRESET_WORKOUTS } from '@/constants/workouts';
import { formatTime } from '@/utils/format-time';

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const workout = PRESET_WORKOUTS.find((w) => w.id === id);

  if (!workout) {
    return <ScreenPlaceholder title="Not found" description={`No workout with id "${id}".`} />;
  }

  // TODO: editable fields + "Use this workout" button that sets it as the active timer workout.
  return (
    <>
      <Stack.Screen options={{ title: workout.name }} />
      <ScreenPlaceholder
        title={workout.name}
        description={`${workout.rounds} rounds · ${formatTime(workout.roundDuration)} work · ${formatTime(workout.restDuration)} rest · ${workout.warningTime}s warning`}
      />
    </>
  );
}
