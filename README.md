# Boxing Timer

A boxing round timer built with Expo (SDK 58), TypeScript, and Expo Router.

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
├── constants/                # Theme, preset workouts, default settings
├── hooks/                    # useBoxingTimer, theme hooks
├── store/                    # App state (to be added)
├── types/                    # Workout, TimerState, AppSettings …
└── utils/                    # formatTime, getWorkoutDuration
```
