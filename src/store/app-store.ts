import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { DEFAULT_SETTINGS, DEFAULT_TIMER_CONFIG, PRESET_WORKOUTS } from '@/constants/workouts';
import type {
  AppSettings,
  TimerConfig,
  Workout,
  WorkoutConfig,
  WorkoutSession,
} from '@/types/workout';

type AppState = {
  timerConfig: TimerConfig;
  workouts: Workout[];
  history: WorkoutSession[];
  settings: AppSettings;

  /** Edit the Timer tab's settings directly (detaches it from any loaded workout). */
  updateTimerConfig: (patch: Partial<WorkoutConfig>) => void;
  /** Copy a saved workout onto the Timer tab. */
  loadWorkout: (id: string) => void;
  /** Add a new workout or replace an existing one with the same id. */
  saveWorkout: (workout: Workout) => void;
  deleteWorkout: (id: string) => void;

  addSession: (session: WorkoutSession) => void;
  deleteSession: (id: string) => void;
  clearHistory: () => void;

  updateSettings: (patch: Partial<AppSettings>) => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      timerConfig: DEFAULT_TIMER_CONFIG,
      workouts: PRESET_WORKOUTS,
      history: [],
      settings: DEFAULT_SETTINGS,

      updateTimerConfig: (patch) =>
        set((s) => ({
          timerConfig: { ...s.timerConfig, ...patch, workoutId: null, name: 'Timer' },
        })),

      loadWorkout: (id) => {
        const workout = get().workouts.find((w) => w.id === id);
        if (!workout) return;
        const { id: workoutId, ...config } = workout;
        set({ timerConfig: { ...config, workoutId } });
      },

      saveWorkout: (workout) =>
        set((s) => {
          const exists = s.workouts.some((w) => w.id === workout.id);
          return {
            workouts: exists
              ? s.workouts.map((w) => (w.id === workout.id ? workout : w))
              : [...s.workouts, workout],
          };
        }),

      deleteWorkout: (id) =>
        set((s) => ({
          workouts: s.workouts.filter((w) => w.id !== id),
          timerConfig:
            s.timerConfig.workoutId === id
              ? { ...s.timerConfig, workoutId: null, name: 'Timer' }
              : s.timerConfig,
        })),

      addSession: (session) => set((s) => ({ history: [session, ...s.history] })),
      deleteSession: (id) => set((s) => ({ history: s.history.filter((h) => h.id !== id) })),
      clearHistory: () => set({ history: [] }),

      updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
    }),
    {
      name: 'boxing-timer-store',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ timerConfig, workouts, history, settings }) => ({
        timerConfig,
        workouts,
        history,
        settings,
      }),
    }
  )
);
