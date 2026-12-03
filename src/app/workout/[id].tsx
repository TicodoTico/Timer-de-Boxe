import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, TextInput, View } from 'react-native';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { WorkoutForm } from '@/components/workout-form';
import { Colors } from '@/constants/theme';
import { DEFAULT_TIMER_CONFIG } from '@/constants/workouts';
import { useAppStore } from '@/store/app-store';
import type { Workout } from '@/types/workout';
import { confirm } from '@/utils/confirm';
import { createId } from '@/utils/create-id';

/** Create (`/workout/new`) or edit (`/workout/<id>`) a saved workout. */
export default function WorkoutEditorScreen() {
  const { id, fromTimer } = useLocalSearchParams<{ id: string; fromTimer?: string }>();
  const existing = useAppStore((s) => s.workouts.find((w) => w.id === id));
  const timerConfig = useAppStore((s) => s.timerConfig);
  const saveWorkout = useAppStore((s) => s.saveWorkout);
  const deleteWorkout = useAppStore((s) => s.deleteWorkout);
  const loadWorkout = useAppStore((s) => s.loadWorkout);

  const isNew = !existing;
  const [draft, setDraft] = useState<Workout>(() => {
    if (existing) return existing;
    const { workoutId: _, name: __, ...base } = fromTimer ? timerConfig : DEFAULT_TIMER_CONFIG;
    return { ...base, id: createId(), name: '' };
  });

  const save = () => {
    const workout = { ...draft, name: draft.name.trim() || 'My workout' };
    saveWorkout(workout);
    return workout;
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-4 p-4 pb-12">
      <Stack.Screen options={{ title: isNew ? 'New workout' : 'Edit workout' }} />

      <View className="gap-2">
        <ThemedText type="display" className="px-1 text-xl text-muted">
          Name
        </ThemedText>
        <TextInput
          value={draft.name}
          onChangeText={(name) => setDraft((d) => ({ ...d, name }))}
          placeholder="e.g. Morning bag work"
          placeholderTextColor={Colors.muted}
          maxLength={40}
          autoFocus={isNew}
          className="rounded-2xl bg-surface px-4 py-4 text-lg text-foreground"
        />
      </View>

      <WorkoutForm value={draft} onChange={(patch) => setDraft((d) => ({ ...d, ...patch }))} />

      <View className="gap-3 pt-2">
        <Button
          label="Save & start"
          icon="play"
          onPress={() => {
            const workout = save();
            loadWorkout(workout.id);
            router.dismissTo('/');
          }}
        />
        <Button
          label="Save"
          variant="secondary"
          icon="check"
          onPress={() => {
            save();
            router.back();
          }}
        />
        {!isNew ? (
          <Button
            label="Delete workout"
            variant="danger"
            icon="trash"
            onPress={() =>
              confirm('Delete workout?', `"${draft.name}" will be removed.`, 'Delete', () => {
                deleteWorkout(draft.id);
                router.back();
              })
            }
          />
        ) : null}
      </View>
    </ScrollView>
  );
}
