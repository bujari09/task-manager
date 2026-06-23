# Task Manager

A simple React Native (Expo + TypeScript) mobile app to manage a small list of
personal tasks. Built as a technical task.

## Features

- **Task list** with title, description and status
- **Add task** with basic input validation (title is required, max length)
- **Mark as completed / not completed** from the list or the details screen
- **Delete task** (with a confirmation dialog)
- **Task details** screen showing description and created date
- **Empty states** when there are no tasks or no matching results
- **Fetch from a public API**: import sample tasks from
  [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos)
- **Search** tasks by title _(bonus)_
- **Filter** by status: All / Active / Completed _(bonus)_
- **Local persistence** with AsyncStorage – tasks survive app restarts _(bonus)_
- **Navigation** between screens with React Navigation _(bonus)_

## Tech stack

- Expo (managed workflow)
- React Native + TypeScript
- React Navigation (native stack)
- React Context + hooks for state management
- AsyncStorage for local persistence

## Project structure

```
src/
  api/         # public API calls (fetch sample tasks)
  components/  # reusable UI components (Button, Input, TaskItem, ...)
  context/     # TaskContext – global task state and actions
  navigation/  # navigator setup and route types
  screens/     # TaskList, AddTask, TaskDetails
  storage/     # AsyncStorage wrapper
  theme/       # colors, spacing, radius
  types/       # shared TypeScript types
  utils/       # id and date helpers
App.tsx        # app entry: providers + navigator
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.13+ (LTS recommended)
- The [Expo Go](https://expo.dev/go) app on your phone, or an
  Android emulator / iOS simulator

### Install

```bash
npm install
```

### Run

```bash
npm start
```

Then:

- **Phone:** scan the QR code with **Expo Go** (Android) or the Camera app (iOS).
  Make sure the phone and computer are on the same Wi‑Fi network.
- **Android emulator:** press `a` in the terminal (Android Studio required).
- **iOS simulator:** press `i` (macOS + Xcode required).

## How the API is used

On an empty list, the **"Import sample tasks (API)"** button fetches a few todos
from JSONPlaceholder, maps them to the app's `Task` shape, and adds them to the
list. From there they behave like any other task (toggle, delete, persist).

## Type checking

```bash
npx tsc --noEmit
```
