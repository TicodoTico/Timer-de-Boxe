import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { Workout } from '@/types/workout';
import { formatTime, getWorkoutDuration } from '@/utils/format-time';

export function WorkoutCard({ workout }: { workout: Workout }) {
  return (
    <Link href={{ pathname: '/workout/[id]', params: { id: workout.id } }} asChild>
      <Pressable className="gap-1 rounded-2xl bg-element p-4 active:opacity-70 dark:bg-element-dark">
        <ThemedText type="smallBold">{workout.name}</ThemedText>
        <ThemedText type="small" tone="muted">
          {workout.rounds} × {formatTime(workout.roundDuration)} rounds ·{' '}
          {formatTime(workout.restDuration)} rest · {formatTime(getWorkoutDuration(workout))} total
        </ThemedText>
      </Pressable>
    </Link>
  );
}
