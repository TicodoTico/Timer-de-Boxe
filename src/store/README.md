# store

App-wide state lives here (selected workout, custom workouts, session history, settings).

Suggested files once persistence is added:

- `workouts-store.ts` – custom workouts + currently selected workout
- `history-store.ts` – completed `WorkoutSession`s
- `settings-store.ts` – `AppSettings`
