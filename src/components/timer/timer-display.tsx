import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { TimerPhase, TimerState } from '@/types/workout';
import { cn } from '@/utils/cn';
import { formatTime } from '@/utils/format-time';

const PHASE_LABELS: Record<TimerPhase, string> = {
  idle: 'Ready',
  prep: 'Get Ready',
  round: 'Fight',
  rest: 'Rest',
  finished: 'Done',
};

// Full class names (not built with string interpolation) so Tailwind can find them.
const PHASE_TEXT: Record<TimerPhase, string> = {
  idle: 'text-phase-idle',
  prep: 'text-phase-prep',
  round: 'text-phase-round',
  rest: 'text-phase-rest',
  finished: 'text-phase-finished',
};

type TimerDisplayProps = {
  state: TimerState;
  totalRounds: number;
};

export function TimerDisplay({ state, totalRounds }: TimerDisplayProps) {
  const color = PHASE_TEXT[state.phase];

  return (
    <View className="items-center gap-2">
      <ThemedText type="subtitle" tone="none" className={color}>
        {PHASE_LABELS[state.phase]}
      </ThemedText>
      <ThemedText tone="none" className={cn('font-mono text-8xl font-bold tabular-nums', color)}>
        {formatTime(state.remaining)}
      </ThemedText>
      <ThemedText tone="muted">
        Round {state.currentRound} / {totalRounds}
      </ThemedText>
    </View>
  );
}
