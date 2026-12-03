import { Text, type TextProps } from 'react-native';

import { cn } from '@/utils/cn';

const typeClasses = {
  default: 'text-base font-medium',
  small: 'text-sm font-medium',
  smallBold: 'text-sm font-bold',
  subtitle: 'text-3xl font-semibold',
  title: 'text-5xl font-semibold',
  code: 'font-mono text-xs',
} as const;

const toneClasses = {
  default: 'text-foreground dark:text-foreground-dark',
  muted: 'text-muted dark:text-muted-dark',
  /** No color class: set the color yourself via className. */
  none: '',
} as const;

export type ThemedTextProps = TextProps & {
  type?: keyof typeof typeClasses;
  tone?: keyof typeof toneClasses;
  className?: string;
};

export function ThemedText({
  type = 'default',
  tone = 'default',
  className,
  ...rest
}: ThemedTextProps) {
  return <Text className={cn(typeClasses[type], toneClasses[tone], className)} {...rest} />;
}
