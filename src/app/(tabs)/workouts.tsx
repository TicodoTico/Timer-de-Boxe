import { FlatList } from 'react-native';

import { ThemedView } from '@/components/themed-view';
import { WorkoutCard } from '@/components/workouts/workout-card';
import { PRESET_WORKOUTS } from '@/constants/workouts';

export default function WorkoutsScreen() {
  // TODO: merge in user-created workouts and add a "New workout" action.
  return (
    <ThemedView className="flex-1">
      <FlatList
        data={PRESET_WORKOUTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <WorkoutCard workout={item} />}
        contentContainerClassName="gap-4 p-4"
      />
    </ThemedView>
  );
}
