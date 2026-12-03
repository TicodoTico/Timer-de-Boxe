import { Link, router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useAppStore } from '@/store/app-store';
import type { Workout } from '@/types/workout';
import { cn } from '@/utils/cn';
import { formatDuration, formatTime, getWorkoutDuration } from '@/utils/format-time';

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <ThemedText type="display" className="text-2xl text-foreground">
        {value}
      </ThemedText>
      <ThemedText type="display" className="text-sm text-muted">
        {label}
      </ThemedText>
    </View>
  );
}

export function WorkoutCard({ workout, active }: { workout: Workout; active: boolean }) {
  const loadWorkout = useAppStore((s) => s.loadWorkout);

  return (
    <Link href={{ pathname: '/workout/[id]', params: { id: workout.id } }} asChild>
      <Pressable
        className={cn(
          'flex-row items-center gap-3 rounded-3xl border-2 bg-surface p-4 active:opacity-70',
          active ? 'border-accent' : 'border-transparent'
        )}>
        <View className="flex-1 gap-2">
          <View className="flex-row items-center gap-2">
            <ThemedText type="display" numberOfLines={1} className="shrink text-3xl">
              {workout.name}
            </ThemedText>
            {active ? (
              <View className="rounded-full bg-accent px-2 py-0.5">
                <ThemedText type="display" className="text-sm text-black">
                  On timer
                </ThemedText>
              </View>
            ) : null}
          </View>
          <View className="flex-row gap-5">
            <Stat label="Rounds" value={String(workout.rounds)} />
            <Stat label="Round" value={formatTime(workout.roundDuration)} />
            <Stat label="Break" value={formatTime(workout.restDuration)} />
            <Stat label="Total" value={formatDuration(getWorkoutDuration(workout))} />
          </View>
        </View>
        <Pressable
          onPress={() => {
            loadWorkout(workout.id);
            router.navigate('/');
          }}
          accessibilityLabel={`Start ${workout.name}`}
          className="h-14 w-14 items-center justify-center rounded-full bg-accent active:opacity-70">
          <Icon name="play" size={24} color={Colors.black} />
        </Pressable>
      </Pressable>
    </Link>
  );
}
