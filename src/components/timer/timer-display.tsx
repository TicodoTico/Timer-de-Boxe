import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors, Fonts, Spacing } from '@/constants/theme';
import type { TimerState } from '@/types/workout';
import { formatTime } from '@/utils/format-time';

const PHASE_LABELS: Record<TimerState['phase'], string> = {
  idle: 'Ready',
  prep: 'Get Ready',
  round: 'Fight',
  rest: 'Rest',
  finished: 'Done',
};

type TimerDisplayProps = {
  state: TimerState;
  totalRounds: number;
};

export function TimerDisplay({ state, totalRounds }: TimerDisplayProps) {
  const color = Colors.phase[state.phase];

  return (
    <View style={styles.container}>
      <ThemedText type="subtitle" style={{ color }}>
        {PHASE_LABELS[state.phase]}
      </ThemedText>
      <ThemedText style={[styles.time, { color }]}>{formatTime(state.remaining)}</ThemedText>
      <ThemedText themeColor="textSecondary">
        Round {state.currentRound} / {totalRounds}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  time: {
    fontSize: 96,
    lineHeight: 104,
    fontWeight: 700,
    fontFamily: Fonts.mono,
    fontVariant: ['tabular-nums'],
  },
});
