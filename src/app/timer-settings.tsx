import { router } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { WorkoutForm } from '@/components/workout-form';
import { useAppStore } from '@/store/app-store';

/** Modal for editing the Timer tab's rounds and times. Changes apply immediately. */
export default function TimerSettingsScreen() {
  const config = useAppStore((s) => s.timerConfig);
  const updateTimerConfig = useAppStore((s) => s.updateTimerConfig);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-4 p-4 pb-12">
      <ThemedText type="muted">
        Changing these resets the timer. Hold + or − to change values faster.
      </ThemedText>
      <WorkoutForm value={config} onChange={updateTimerConfig} />
      <View className="gap-3 pt-2">
        <Button label="Done" icon="check" onPress={() => router.back()} />
        <Button
          label="Save as workout"
          variant="secondary"
          icon="add"
          onPress={() =>
            router.replace({ pathname: '/workout/[id]', params: { id: 'new', fromTimer: '1' } })
          }
        />
      </View>
    </ScrollView>
  );
}
