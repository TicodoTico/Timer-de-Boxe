import { Link } from 'expo-router';
import { FlatList, Pressable } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { WorkoutCard } from '@/components/workouts/workout-card';
import { Colors } from '@/constants/theme';
import { useAppStore } from '@/store/app-store';

export default function WorkoutsScreen() {
  const workouts = useAppStore((s) => s.workouts);
  const activeId = useAppStore((s) => s.timerConfig.workoutId);

  return (
    <FlatList
      className="flex-1 bg-background"
      contentContainerClassName="gap-3 p-4 pb-12"
      data={workouts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <WorkoutCard workout={item} active={item.id === activeId} />}
      ListHeaderComponent={
        <Link href={{ pathname: '/workout/[id]', params: { id: 'new' } }} asChild>
          <Pressable className="flex-row items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-accent/60 py-5 active:opacity-70">
            <Icon name="add" size={22} color={Colors.accent} />
            <ThemedText type="display" className="text-2xl text-accent">
              New workout
            </ThemedText>
          </Pressable>
        </Link>
      }
      ListFooterComponent={
        <ThemedText type="muted" className="pt-2 text-center">
          Tap a workout to edit it · ▶ to load it on the timer
        </ThemedText>
      }
    />
  );
}
