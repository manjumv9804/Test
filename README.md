# Todo App

# Todo App Test main main Test1 main
# Todo App Test main main Test1 Test2111

A clean, responsive todo list application for tracking daily tasks. Add tasks, set
priorities, mark them complete, edit or delete them, and filter the list — all with
data persisted locally in your browser.

## Features

- Add, edit, and delete tasks
- Mark tasks as complete / active
- Assign a priority (Low, Medium, High) to each task
- Filter tasks by All / Active / Completed
- Bulk actions: mark all complete, mark all active, clear completed
- Data persists across page reloads via `localStorage`
- Fully responsive, accessible UI built with Tailwind CSS

## Project Structure

```
project/
├── index.html              # App entry HTML (Vite root)
├── src/
│   ├── main.tsx             # React entry point
│   ├── App.tsx              # Top-level app layout and state wiring
│   ├── components/
│   │   ├── TodoInput.tsx    # New-task input + priority picker
│   │   ├── TodoItem.tsx     # Single task row (toggle/edit/delete/priority)
│   │   ├── TodoList.tsx     # Renders the filtered list / empty state
│   │   └── FilterBar.tsx    # All/Active/Completed filters + clear completed
│   ├── hooks/
│   │   └── useTodos.ts      # Todo state + localStorage persistence
│   ├── types/
│   │   └── todo.ts          # Shared Todo/TodoFilter/TodoPriority types
│   └── styles/
│       └── index.css        # Tailwind entry point + base styles
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── tsconfig*.json
```

## Setup & Running

Dependencies are installed automatically by the platform. To run manually:

```bash
npm install
npm run dev
```

This starts the Vite dev server with hot module reloading.

### Build for production

```bash
npm run build
```

Compiled output is written to `dist/`. Preview the production build with:

```bash
npm run preview
```

## High-Level Design

- **State & persistence:** The `useTodos` hook owns the list of todos in React
  state and mirrors it to `localStorage` on every change, so tasks survive page
  reloads without any backend. No database or server was requested, so this app
  is entirely client-side.
- **Component composition:** `App.tsx` composes `TodoInput` (create), `FilterBar`
  (filter/bulk actions), and `TodoList` → `TodoItem` (display/edit/toggle/delete).
  Each component is presentational and receives callbacks/data as props.
- **Styling:** Tailwind CSS utility classes only, with a soft purple/slate theme,
  responsive breakpoints (`sm:`, `md:`), and hover/focus states throughout.

## Usage

1. Type a task in the input field, optionally choose a priority, and click **Add**.
2. Click the circular checkbox to mark a task complete.
3. Use the pencil icon to edit a task's title inline, or the trash icon to delete it.
4. Change a task's priority at any time from the dropdown under its title.
5. Use the filter tabs (All / Active / Completed) to narrow the list.
6. Use "Clear completed" or the "Mark all complete / active" links for bulk actions.
