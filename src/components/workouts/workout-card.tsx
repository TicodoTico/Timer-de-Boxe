import { Link } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import type { Workout } from '@/types/workout';
import { formatTime, getWorkoutDuration } from '@/utils/format-time';

export function WorkoutCard({ workout }: { workout: Workout }) {
  return (
    <Link href={{ pathname: '/workout/[id]', params: { id: workout.id } }} asChild>
      <Pressable style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText type="smallBold">{workout.name}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {workout.rounds} × {formatTime(workout.roundDuration)} rounds ·{' '}
            {formatTime(workout.restDuration)} rest · {formatTime(getWorkoutDuration(workout))}{' '}
            total
          </ThemedText>
        </ThemedView>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.one,
  },
  pressed: {
    opacity: 0.7,
  },
});
