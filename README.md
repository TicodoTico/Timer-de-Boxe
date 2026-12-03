# Boxing Timer

A boxing round timer built with Expo (SDK 58), TypeScript, Expo Router, and NativeWind (Tailwind CSS).

## Features

- **Timer**: prepare → round → break → … countdown with big, color-coded phases. Set rounds, prepare, round, break and warning times (gear icon or tap the panel).
- **Bells**: bell when a round starts, triple bell when a round or the workout ends, clapper for the end-of-round warning. Plays even with the silent switch on.
- **Workouts**: create, name, edit and delete your own workouts; ▶ loads one onto the timer.
- **History**: every finished workout (and any workout reset after a round started) is saved with rounds and active time.
- **Settings**: sound, vibration, keep screen on, clear history.

All data is stored on the device.

## Getting started

```bash
npm install
npx expo start
```

## Project structure

```
src/
├── app/                      # Expo Router routes (every file is a screen)
│   ├── _layout.tsx           # Root stack, fonts, audio mode
│   ├── (tabs)/               # Timer, Workouts, History, Settings
│   ├── timer-settings.tsx    # Modal: edit the timer's rounds and times
│   └── workout/[id].tsx      # Create (`new`) or edit a workout
├── components/               # UI (timer panels, stepper, workout form, buttons, icons)
├── constants/                # Preset workouts, limits, JS color values for navigation
├── hooks/                    # useBoxingTimer (engine), useTimerFeedback (sounds/haptics)
├── store/app-store.ts        # zustand store persisted with AsyncStorage
├── types/                    # Workout, TimerConfig, WorkoutSession, AppSettings
├── utils/                    # timer schedule, time formatting, cn(), ids, confirm dialog
└── global.css                # Tailwind entry point
assets/sounds/                # Bell, triple bell, clapper (generated, original)
```

Styling uses Tailwind classes via NativeWind; see `AGENTS.md` for the conventions.
