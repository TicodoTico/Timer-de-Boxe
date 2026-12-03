import { View } from 'react-native';

import { Stepper } from '@/components/stepper';
import { ThemedText } from '@/components/themed-text';
import { CONFIG_LIMITS } from '@/constants/workouts';
import type { WorkoutConfig } from '@/types/workout';
import { formatDuration, formatTime, getWorkoutDuration } from '@/utils/format-time';

type WorkoutFormProps = {
  value: WorkoutConfig;
  onChange: (patch: Partial<WorkoutConfig>) => void;
};

/** Steppers for rounds and the prepare / round / break / warning times. */
export function WorkoutForm({ value, onChange }: WorkoutFormProps) {
  return (
    <View className="gap-3">
      <Stepper
        label="Rounds"
        value={value.rounds}
        onChange={(rounds) => onChange({ rounds })}
        {...CONFIG_LIMITS.rounds}
      />
      <Stepper
        label="Prepare"
        value={value.prepDuration}
        onChange={(prepDuration) => onChange({ prepDuration })}
        format={formatTime}
        {...CONFIG_LIMITS.prepDuration}
      />
      <Stepper
        label="Round time"
        value={value.roundDuration}
        onChange={(roundDuration) => onChange({ roundDuration })}
        format={formatTime}
        {...CONFIG_LIMITS.roundDuration}
      />
      <Stepper
        label="Break"
        value={value.restDuration}
        onChange={(restDuration) => onChange({ restDuration })}
        format={formatTime}
        {...CONFIG_LIMITS.restDuration}
      />
      <Stepper
        label="Warning"
        value={value.warningTime}
        onChange={(warningTime) => onChange({ warningTime })}
        format={(v) => (v === 0 ? 'OFF' : `${v}s`)}
        {...CONFIG_LIMITS.warningTime}
      />
      <ThemedText type="muted" className="px-1">
        Warning plays a clapper this many seconds before each round ends. Total workout:{' '}
        <ThemedText className="text-sm font-bold text-foreground">
          {formatDuration(getWorkoutDuration(value))}
        </ThemedText>
      </ThemedText>
    </View>
  );
}
