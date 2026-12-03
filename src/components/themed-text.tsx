import { Text, type TextProps } from 'react-native';

import { cn } from '@/utils/cn';

const typeClasses = {
  default: 'text-base text-foreground',
  muted: 'text-sm text-muted',
  /** Condensed uppercase display font: headings, labels, big numbers. */
  display: 'font-display text-2xl tracking-wide text-foreground',
} as const;

export type ThemedTextProps = TextProps & {
  type?: keyof typeof typeClasses;
  className?: string;
};

/** Text with the app's default styles. Override anything (size, color) via className. */
export function ThemedText({ type = 'default', className, ...rest }: ThemedTextProps) {
  return <Text className={cn(typeClasses[type], className)} {...rest} />;
}
