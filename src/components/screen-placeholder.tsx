import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

type ScreenPlaceholderProps = {
  title: string;
  description: string;
  children?: React.ReactNode;
};

/** Temporary scaffold used by screens until their real UI is built. */
export function ScreenPlaceholder({ title, description, children }: ScreenPlaceholderProps) {
  return (
    <ThemedView className="flex-1 items-center justify-center gap-4 p-6">
      <ThemedText type="subtitle">{title}</ThemedText>
      <ThemedText tone="muted" className="text-center">
        {description}
      </ThemedText>
      {children}
    </ThemedView>
  );
}
