/** @type {import('tailwindcss').Config} */
module.exports = {
  // Every file that uses className must be matched here, or its classes won't be generated.
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  // The app is dark-only. 'class' (not 'media') also avoids a NativeWind 4 web crash.
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: '#141416',
        surface: '#1F1F23',
        raised: '#2A2A2F',
        foreground: '#F5F5F5',
        muted: '#9B9BA4',
        accent: '#FACC15',
        info: '#38BDF8',
        success: '#4ADE80',
        danger: '#F87171',
        // Timer phase panels.
        phase: {
          prep: '#FACC15',
          round: '#4ADE80',
          rest: '#F87171',
          finished: '#38BDF8',
        },
      },
      fontFamily: {
        // Condensed display font for headings and timer digits (loaded in src/app/_layout.tsx).
        display: ['BebasNeue_400Regular'],
      },
    },
  },
  plugins: [],
};
