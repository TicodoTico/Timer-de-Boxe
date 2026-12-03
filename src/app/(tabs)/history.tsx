import { FlatList, Pressable, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useAppStore } from '@/store/app-store';
import type { WorkoutSession } from '@/types/workout';
import { cn } from '@/utils/cn';
import { confirm } from '@/utils/confirm';
import { formatDuration } from '@/utils/format-time';

function formatDate(iso: string) {
  const d = new Date(iso);
  const date = d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  const time = d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  return `${date} · ${time}`;
}

function SummaryStat({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <View className="flex-1 items-center rounded-2xl bg-surface py-3">
      <ThemedText
        type="display"
        numberOfLines={1}
        adjustsFontSizeToFit
        className={cn('px-2 text-4xl', className)}>
        {value}
      </ThemedText>
      <ThemedText type="display" className="text-base text-muted">
        {label}
      </ThemedText>
    </View>
  );
}

function SessionRow({ session }: { session: WorkoutSession }) {
  const deleteSession = useAppStore((s) => s.deleteSession);
  return (
    <Pressable
      onLongPress={() =>
        confirm('Delete session?', 'This removes it from your history.', 'Delete', () =>
          deleteSession(session.id)
        )
      }
      className="flex-row items-center gap-3 rounded-2xl bg-surface p-4 active:opacity-70">
      <View
        className={cn(
          'h-12 w-12 items-center justify-center rounded-full',
          session.completed ? 'bg-success' : 'bg-raised'
        )}>
        <Icon
          name={session.completed ? 'check' : 'timer'}
          size={22}
          color={session.completed ? Colors.black : Colors.muted}
        />
      </View>
      <View className="flex-1">
        <ThemedText type="display" numberOfLines={1} className="text-2xl">
          {session.name}
        </ThemedText>
        <ThemedText type="muted">{formatDate(session.startedAt)}</ThemedText>
      </View>
      <View className="items-end">
        <ThemedText type="display" className="text-2xl">
          {session.roundsCompleted}/{session.totalRounds} rds
        </ThemedText>
        <ThemedText
          type="display"
          className={cn('text-base', session.completed ? 'text-success' : 'text-danger')}>
          {session.completed ? 'Completed' : 'Stopped'} · {formatDuration(session.duration)}
        </ThemedText>
      </View>
    </Pressable>
  );
}

export default function HistoryScreen() {
  const history = useAppStore((s) => s.history);
  const totalRounds = history.reduce((sum, h) => sum + h.roundsCompleted, 0);
  const totalTime = history.reduce((sum, h) => sum + h.duration, 0);

  return (
    <FlatList
      className="flex-1 bg-background"
      contentContainerClassName="gap-3 p-4 pb-12"
      data={history}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <SessionRow session={item} />}
      ListHeaderComponent={
        <View className="flex-row gap-3 pb-2">
          <SummaryStat label="Sessions" value={String(history.length)} className="text-accent" />
          <SummaryStat label="Rounds" value={String(totalRounds)} className="text-info" />
          <SummaryStat label="Time" value={formatDuration(totalTime)} className="text-success" />
        </View>
      }
      ListEmptyComponent={
        <View className="items-center gap-2 py-16">
          <Icon name="history" size={44} color={Colors.muted} />
          <ThemedText type="display" className="text-3xl text-muted">
            No sessions yet
          </ThemedText>
          <ThemedText type="muted" className="text-center">
            Finish a workout, or reset after starting a round, and it shows up here.
          </ThemedText>
        </View>
      }
      ListFooterComponent={
        history.length > 0 ? (
          <ThemedText type="muted" className="pt-2 text-center">
            Long-press a session to delete it
          </ThemedText>
        ) : undefined
      }
    />
  );
}
