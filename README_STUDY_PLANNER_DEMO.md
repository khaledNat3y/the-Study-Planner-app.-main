# Study Planner – Runnable Architecture Demo

This is a UI/architecture demo. It uses local mock data and React state only.
No API calls, backend URL, login, or token are used in this demo.

## Run the app

```bash
npm install
npx expo install @react-navigation/bottom-tabs
npx expo start
```

Then open the project in Expo Go, Android emulator, iOS simulator, or press `w` for web.

## Rendering flow

```text
index.ts
  └── App.tsx
       └── NavigationContainer
            └── RootNavigator
                 └── MainTabNavigator
                      ├── TasksScreen
                      ├── PlannerScreen
                      ├── CategoriesScreen
                      └── ProgressScreen
```

`App.tsx` does not import every screen. It imports `RootNavigator`.
`RootNavigator` imports `MainTabNavigator`.
`MainTabNavigator` imports the four screens and registers them as tabs.
This import/render chain is how the screens become part of the app.

## Example feature flow: Tasks

```text
TasksScreen
  ├── ScreenContainer       (shared layout)
  ├── AppHeader             (shared component)
  ├── useTasks               (local state / demo data)
  └── TaskCard               (feature component)
```

- `useTasks.ts` owns the local task state and actions.
- `TaskCard.tsx` displays one task.
- `TasksScreen.tsx` arranges the components.
- Tapping a task toggles completed status.
- The Add demo task button inserts a local task.

## Folder responsibilities

- `src/navigation`: app-level navigators.
- `src/features/<feature>/screen`: full screens.
- `src/features/<feature>/components`: UI used only by that feature.
- `src/features/<feature>/hooks`: state and feature logic.
- `src/features/<feature>/service`: reserved for API calls later.
- `src/components/common`: reusable UI components.
- `src/components/layout`: reusable screen layout.

## Important

The app opens directly on the main tabs for learning purposes. Authentication and backend
integration are intentionally skipped. The old project files are retained where possible,
but the active `App.tsx` entry now renders the Study Planner demo.
