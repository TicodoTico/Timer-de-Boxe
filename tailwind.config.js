const { platformSelect } = require('nativewind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  // Every file that uses className must be matched here, or its classes won't be generated.
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // 'class' (not the default 'media') avoids a NativeWind 4 web crash. Native still follows the
  // system scheme; on web the root layout toggles the `dark` class on <html>.
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light value is DEFAULT, dark value is `-dark`: use e.g. `bg-background dark:bg-background-dark`.
        background: { DEFAULT: '#ffffff', dark: '#000000' },
        element: { DEFAULT: '#F0F0F3', dark: '#212225' },
        selected: { DEFAULT: '#E0E1E6', dark: '#2E3135' },
        foreground: { DEFAULT: '#000000', dark: '#ffffff' },
        muted: { DEFAULT: '#60646C', dark: '#B0B4BA' },
        accent: '#E5383B',
        // Timer phase colors (same in light and dark mode).
        phase: {
          idle: '#60646C',
          prep: '#F4A261',
          round: '#2A9D8F',
          rest: '#E5383B',
          finished: '#3C87F7',
        },
      },
      fontFamily: {
        mono: platformSelect({
          ios: 'ui-monospace',
          android: 'monospace',
          default: 'monospace',
        }),
      },
    },
  },
  plugins: [],
};
