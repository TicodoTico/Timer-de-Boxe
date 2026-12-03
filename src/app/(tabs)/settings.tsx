import { ScrollView, Switch, View } from 'react-native';

import { Button } from '@/components/button';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useTimerFeedback } from '@/hooks/use-timer-feedback';
import { useAppStore } from '@/store/app-store';
import type { AppSettings } from '@/types/workout';
import { confirm } from '@/utils/confirm';

function SettingRow({
  label,
  description,
  setting,
}: {
  label: string;
  description: string;
  setting: keyof AppSettings;
}) {
  const value = useAppStore((s) => s.settings[setting]);
  const updateSettings = useAppStore((s) => s.updateSettings);
  return (
    <View className="flex-row items-center gap-3 rounded-2xl bg-surface p-4">
      <View className="flex-1">
        <ThemedText type="display" className="text-2xl">
          {label}
        </ThemedText>
        <ThemedText type="muted">{description}</ThemedText>
      </View>
      <Switch
        value={value}
        onValueChange={(v) => updateSettings({ [setting]: v })}
        trackColor={{ true: Colors.accent, false: Colors.raised }}
        thumbColor={Colors.foreground}
      />
    </View>
  );
}

export default function SettingsScreen() {
  const historyCount = useAppStore((s) => s.history.length);
  const clearHistory = useAppStore((s) => s.clearHistory);
  const { testBell } = useTimerFeedback();

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-3 p-4 pb-12">
      <SettingRow
        label="Sounds"
        description="Bell at the start and end of each round, clapper for the warning."
        setting="soundEnabled"
      />
      <SettingRow label="Vibration" description="Vibrate on each round change." setting="vibrationEnabled" />
      <SettingRow
        label="Keep screen on"
        description="Stop the phone from sleeping while the timer runs."
        setting="keepScreenAwake"
      />
      <Button label="Test bell" variant="secondary" icon="sound" onPress={testBell} className="mt-2" />
      <Button
        label={`Clear history (${historyCount})`}
        variant="danger"
        icon="trash"
        onPress={() =>
          confirm('Clear history?', 'All saved sessions will be deleted.', 'Clear', clearHistory)
        }
      />
    </ScrollView>
  );
}
