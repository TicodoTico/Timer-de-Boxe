# Boxing Timer

A boxing round timer built with Expo (SDK 58), TypeScript, Expo Router, and NativeWind (Tailwind CSS).

## Getting started

```bash
npm install
npx expo start
```

## Project structure

```
src/
├── app/                      # Expo Router routes (every file is a screen)
│   ├── _layout.tsx           # Root Stack + theme provider
│   ├── (tabs)/
│   │   ├── _layout.tsx       # Bottom tab navigator
│   │   ├── index.tsx         # Timer tab
│   │   ├── workouts.tsx      # Workout presets tab
│   │   ├── history.tsx       # Session history tab
│   │   └── settings.tsx      # Settings tab
│   └── workout/[id].tsx      # Workout detail (pushed over the tabs)
├── components/
│   ├── timer/                # TimerDisplay, TimerControls
│   ├── workouts/             # WorkoutCard
│   └── …                     # Shared themed/UI components
├── constants/                # Preset workouts, default settings, JS color values for navigation
├── hooks/                    # useBoxingTimer, theme hooks
├── store/                    # App state (to be added)
├── types/                    # Workout, TimerState, AppSettings …
├── utils/                    # cn (class merging), formatTime, getWorkoutDuration
└── global.css                # Tailwind entry point
```

Styling uses Tailwind classes via NativeWind; theme colors are in `tailwind.config.js`.
See `AGENTS.md` for the styling conventions.
