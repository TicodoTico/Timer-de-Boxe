import { Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import type { TimerStatus } from '@/hooks/use-boxing-timer';
import { cn } from '@/utils/cn';
import { formatTime } from '@/utils/format-time';
import type { Segment, SegmentPhase } from '@/utils/timer-schedule';

// Full class names (no string interpolation) so Tailwind can find them.
const PANEL_BG: Record<SegmentPhase | 'finished', string> = {
  prep: 'bg-phase-prep',
  round: 'bg-phase-round',
  rest: 'bg-phase-rest',
  finished: 'bg-phase-finished',
};

export function segmentLabel(segment: Segment): string {
  if (segment.phase === 'prep') return 'Prepare';
  if (segment.phase === 'rest') return 'Break';
  return `Round ${segment.round}`;
}

type PhasePanelProps = {
  status: TimerStatus;
  segment: Segment;
  remainingMs: number;
  /** Tapping the panel while idle opens the timer settings. */
  onPressIdle: () => void;
};

/** The big colored panel with the current phase and countdown. */
export function PhasePanel({ status, segment, remainingMs, onPressIdle }: PhasePanelProps) {
  const finished = status === 'finished';
  const label = finished ? 'Done!' : segmentLabel(segment);
  const seconds = Math.ceil(remainingMs / 1000);
  const editable = status === 'idle' || finished;

  return (
    <Pressable
      disabled={!editable}
      onPress={onPressIdle}
      className={cn(
        'flex-1 items-center justify-center px-2',
        PANEL_BG[finished ? 'finished' : segment.phase]
      )}>
      <ThemedText type="display" className="text-7xl text-black">
        {label}
      </ThemedText>
      <ThemedText
        type="display"
        numberOfLines={1}
        adjustsFontSizeToFit
        className={cn(
          'text-[190px] leading-[200px] text-black',
          status === 'paused' && 'opacity-50'
        )}>
        {formatTime(seconds)}
      </ThemedText>
      <View className="h-6">
        {status === 'paused' ? (
          <ThemedText type="display" className="text-2xl text-black/70">
            Paused
          </ThemedText>
        ) : editable ? (
          <ThemedText type="display" className="text-xl text-black/60">
            Tap to edit times
          </ThemedText>
        ) : null}
      </View>
    </Pressable>
  );
}

type NextPanelProps = {
  status: TimerStatus;
  next: Segment | undefined;
};

/** Strip under the main panel showing what comes next. */
export function NextPanel({ status, next }: NextPanelProps) {
  if (status === 'finished' || !next) {
    return (
      <View className="items-center bg-raised py-4">
        <ThemedText type="display" className="text-xl text-muted">
          {status === 'finished' ? 'Workout complete' : 'Next'}
        </ThemedText>
        <ThemedText type="display" className="text-5xl text-foreground">
          {status === 'finished' ? 'Great work' : 'Finish'}
        </ThemedText>
      </View>
    );
  }
  return (
    <View className={cn('items-center py-4', PANEL_BG[next.phase])}>
      <ThemedText type="display" className="text-xl text-black/70">
        Next · {segmentLabel(next)}
      </ThemedText>
      <ThemedText type="display" className="text-5xl text-black">
        {formatTime(next.duration)}
      </ThemedText>
    </View>
  );
}
