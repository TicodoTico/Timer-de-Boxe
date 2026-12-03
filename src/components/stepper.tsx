import { useEffect, useRef } from 'react';
import { Pressable, View } from 'react-native';

import { Icon } from '@/components/icon';
import { ThemedText } from '@/components/themed-text';
import { cn } from '@/utils/cn';

type StepperProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  format?: (value: number) => string;
};

/** A labelled value with -/+ buttons. Hold a button to change the value quickly. */
export function Stepper({ label, value, onChange, min, max, step, format = String }: StepperProps) {
  const valueRef = useRef(value);
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    valueRef.current = value;
    onChangeRef.current = onChange;
  });

  const bump = (direction: 1 | -1) => {
    const next = Math.min(max, Math.max(min, valueRef.current + direction * step));
    if (next !== valueRef.current) {
      valueRef.current = next;
      onChangeRef.current(next);
    }
  };

  return (
    <View className="flex-row items-center rounded-2xl bg-surface px-4 py-3">
      <ThemedText type="display" className="flex-1 text-xl text-muted">
        {label}
      </ThemedText>
      <RepeatButton
        icon="remove"
        label={`Decrease ${label}`}
        disabled={value <= min}
        onStep={() => bump(-1)}
      />
      <ThemedText type="display" className="w-24 text-center text-4xl text-foreground">
        {format(value)}
      </ThemedText>
      <RepeatButton
        icon="add"
        label={`Increase ${label}`}
        disabled={value >= max}
        onStep={() => bump(1)}
      />
    </View>
  );
}

function RepeatButton({
  icon,
  label,
  disabled,
  onStep,
}: {
  icon: 'add' | 'remove';
  label: string;
  disabled: boolean;
  onStep: () => void;
}) {
  const repeat = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const stop = () => clearInterval(repeat.current);

  useEffect(() => stop, []);

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      // Tap = one step. Hold = step repeatedly until released.
      onPress={onStep}
      delayLongPress={350}
      onLongPress={() => {
        onStep();
        stop();
        repeat.current = setInterval(onStep, 90);
      }}
      onPressOut={stop}
      className={cn(
        'h-11 w-11 items-center justify-center rounded-full bg-raised active:opacity-60',
        disabled && 'opacity-30'
      )}>
      <Icon name={icon} size={20} />
    </Pressable>
  );
}
