/**
 * Color values for APIs that need plain JS colors instead of className
 * (navigation options like tabBarActiveTintColor, SymbolView tintColor, etc.).
 *
 * Component styling uses Tailwind classes; keep these values in sync with
 * `theme.extend.colors` in tailwind.config.js.
 */
export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
  accent: '#E5383B',
} as const;
