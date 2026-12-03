import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors, Spacing } from '@/constants/theme';

type TimerControlsProps = {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
};

export function TimerControls({ isRunning, onStart, onPause, onReset }: TimerControlsProps) {
  return (
    <View style={styles.row}>
      <Pressable onPress={onReset} style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView type="backgroundElement" style={styles.button}>
          <ThemedText type="smallBold">Reset</ThemedText>
        </ThemedView>
      </Pressable>
      <Pressable
        onPress={isRunning ? onPause : onStart}
        style={({ pressed }) => pressed && styles.pressed}>
        <View style={[styles.button, { backgroundColor: Colors.accent }]}>
          <ThemedText type="smallBold" style={styles.primaryText}>
            {isRunning ? 'Pause' : 'Start'}
          </ThemedText>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  button: {
    minWidth: 120,
    alignItems: 'center',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.five,
  },
  primaryText: {
    color: '#ffffff',
  },
  pressed: {
    opacity: 0.7,
  },
});
