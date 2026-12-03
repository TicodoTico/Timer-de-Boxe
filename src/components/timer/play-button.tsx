import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import type { TimerStatus } from '@/hooks/use-boxing-timer';

const LABELS: Record<TimerStatus, string> = {
  idle: 'Start',
  running: 'Pause',
  paused: 'Resume',
  finished: 'Restart',
};

type PlayButtonProps = {
  status: TimerStatus;
  onPress: () => void;
};

export function PlayButton({ status, onPress }: PlayButtonProps) {
  return (
    <View className="items-center gap-2">
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={LABELS[status]}
        className="h-24 w-24 items-center justify-center rounded-full bg-accent active:scale-95 active:opacity-80">
        <View className="h-[84px] w-[84px] items-center justify-center rounded-full border-2 border-black/70">
          <Icon name={status === 'running' ? 'pause' : 'play'} size={38} color={Colors.black} />
        </View>
      </Pressable>
      <ThemedText type="display" className="text-2xl text-accent">
        {LABELS[status]}
      </ThemedText>
    </View>
  );
}
