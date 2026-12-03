import { Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { cn } from '@/utils/cn';

type TimerControlsProps = {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
};

const buttonBase = 'min-w-[120px] items-center rounded-full px-6 py-4 active:opacity-70';

export function TimerControls({ isRunning, onStart, onPause, onReset }: TimerControlsProps) {
  return (
    <View className="flex-row gap-4">
      <Pressable onPress={onReset} className={cn(buttonBase, 'bg-element dark:bg-element-dark')}>
        <ThemedText type="smallBold">Reset</ThemedText>
      </Pressable>
      <Pressable onPress={isRunning ? onPause : onStart} className={cn(buttonBase, 'bg-accent')}>
        <ThemedText type="smallBold" tone="none" className="text-white">
          {isRunning ? 'Pause' : 'Start'}
        </ThemedText>
      </Pressable>
    </View>
  );
}
