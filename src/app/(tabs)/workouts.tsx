import { FlatList, StyleSheet } from 'react-native';

import { ThemedView } from '@/components/themed-view';
import { WorkoutCard } from '@/components/workouts/workout-card';
import { Spacing } from '@/constants/theme';
import { PRESET_WORKOUTS } from '@/constants/workouts';

export default function WorkoutsScreen() {
  // TODO: merge in user-created workouts and add a "New workout" action.
  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={PRESET_WORKOUTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WorkoutCard workout={item} />}
        contentContainerStyle={styles.list}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
});
