import { Link, router } from 'expo-router';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { useEffect } from 'react';
import { Platform, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { NextPanel, PhasePanel } from '@/components/timer/phase-panel';
import { PlayButton } from '@/components/timer/play-button';
import { Colors } from '@/constants/theme';
import { useBoxingTimer, type SessionResult } from '@/hooks/use-boxing-timer';
import { useTimerFeedback } from '@/hooks/use-timer-feedback';
import { useAppStore } from '@/store/app-store';
import { createId } from '@/utils/create-id';
import { formatTime } from '@/utils/format-time';

export default function TimerScreen() {
  const insets = useSafeAreaInsets();
  const config = useAppStore((s) => s.timerConfig);
  const keepAwake = useAppStore((s) => s.settings.keepScreenAwake);
  const addSession = useAppStore((s) => s.addSession);
  const { playCue } = useTimerFeedback();

  const saveSession = (result: SessionResult) =>
    addSession({
      id: createId(),
      name: config.name,
      startedAt: result.startedAt.toISOString(),
      completed: result.completed,
      roundsCompleted: result.roundsCompleted,
      totalRounds: result.totalRounds,
      roundDuration: config.roundDuration,
      duration: Math.round(result.duration),
    });

  const timer = useBoxingTimer(config, { onCue: playCue, onSessionEnd: saveSession });
  const { status } = timer;

  useEffect(() => {
    // Phones only: the web wake-lock API can reject in ways expo-keep-awake doesn't surface.
    if (status !== 'running' || !keepAwake || Platform.OS === 'web') return;
    activateKeepAwakeAsync('timer').catch(() => {});
    return () => {
      deactivateKeepAwake('timer').catch(() => {});
    };
  }, [status, keepAwake]);

  const onPlay = () => (status === 'running' ? timer.pause() : timer.start());
  const roundNumber = status === 'finished' ? config.rounds : timer.segment.round;

  return (
    <ThemedView className="flex-1">
      {/* Header */}
      <View style={{ paddingTop: insets.top }} className="flex-row items-center px-4 pb-3">
        <Link href="/timer-settings" asChild>
          <Pressable
            accessibilityLabel="Timer settings"
            className="h-12 w-12 items-center justify-center active:opacity-60">
            <Icon name="settings" size={28} color={Colors.accent} />
          </Pressable>
        </Link>
        <View className="flex-1 items-center">
          <ThemedText type="display" className="text-4xl text-accent">
            Timer
          </ThemedText>
          <ThemedText type="display" className="text-2xl text-accent/80">
            {formatTime(Math.ceil(timer.totalRemainingMs / 1000))}
          </ThemedText>
          {config.workoutId ? (
            <ThemedText type="muted" numberOfLines={1}>
              {config.name}
            </ThemedText>
          ) : null}
        </View>
        <Pressable
          onPress={timer.reset}
          accessibilityLabel="Reset timer"
          className="h-12 w-12 items-center justify-center rounded-full border-2 border-accent active:opacity-60">
          <Icon name="reset" size={22} color={Colors.accent} />
        </Pressable>
      </View>

      <PhasePanel
        status={status}
        segment={timer.segment}
        remainingMs={timer.remainingMs}
        onPressIdle={() => router.push('/timer-settings')}
      />
      <NextPanel status={status} next={timer.nextSegment} />

      {/* Controls */}
      <View className="flex-row items-center justify-between px-4 py-5">
        <View className="w-28 items-center">
          <ThemedText type="display" className="text-6xl text-info">
            {timer.roundsLeft}
          </ThemedText>
          <ThemedText type="display" className="text-center text-lg text-foreground">
            Rounds left
          </ThemedText>
        </View>
        <PlayButton status={status} onPress={onPlay} />
        <View className="w-28 items-center">
          <ThemedText type="display" className="text-6xl text-accent">
            {roundNumber}/{config.rounds}
          </ThemedText>
          <ThemedText type="display" className="text-center text-lg text-foreground">
            Round
          </ThemedText>
        </View>
      </View>
    </ThemedView>
  );
}
