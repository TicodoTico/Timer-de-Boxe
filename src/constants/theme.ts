import { DarkTheme, type Theme } from 'expo-router';

/**
 * Color values for APIs that need plain JS colors instead of className
 * (navigation options, SymbolView tintColor, Switch trackColor, placeholderTextColor).
 *
 * Component styling uses Tailwind classes; keep these in sync with tailwind.config.js.
 */
export const Colors = {
  background: '#141416',
  surface: '#1F1F23',
  raised: '#2A2A2F',
  foreground: '#F5F5F5',
  muted: '#9B9BA4',
  accent: '#FACC15',
  black: '#000000',
} as const;

export const DISPLAY_FONT = 'BebasNeue_400Regular';

export const NavigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: Colors.accent,
    background: Colors.background,
    card: Colors.background,
    text: Colors.foreground,
    border: Colors.surface,
  },
};
