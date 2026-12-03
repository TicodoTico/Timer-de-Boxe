import { View, type ViewProps } from 'react-native';

import { cn } from '@/utils/cn';

const surfaceClasses = {
  background: 'bg-background dark:bg-background-dark',
  element: 'bg-element dark:bg-element-dark',
  selected: 'bg-selected dark:bg-selected-dark',
} as const;

export type ThemedViewProps = ViewProps & {
  surface?: keyof typeof surfaceClasses;
  className?: string;
};

export function ThemedView({ surface = 'background', className, ...rest }: ThemedViewProps) {
  return <View className={cn(surfaceClasses[surface], className)} {...rest} />;
}
