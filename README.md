# To-Do Proof of Concept

A small React to-do application built as a school proof-of-concept project. The app focuses on a clean core task flow with simple architecture, test coverage, and local persistence.

## Features

- Add a task with inline validation
- Trim extra spaces before saving
- Submit with the button or the Enter key
- Show newest tasks first
- Mark tasks complete or incomplete
- Delete tasks immediately
- Show an empty state when there are no tasks
- Show a summary line with total and completed counts
- Persist tasks in browser `localStorage`
- Recover gracefully if stored data is invalid

## Tech Stack

- React
- TypeScript
- Vite
- Vitest
- React Testing Library

## Project Structure

- `src/App.tsx` wires the app together
- `src/components/TaskComposer.tsx` handles task entry UI
- `src/components/TaskList.tsx` renders the task list and task actions
- `src/tasks/taskState.ts` contains core task behavior
- `src/tasks/taskStorage.ts` handles local persistence

## Run Locally

```bash
npm install
npm run dev
```

Then open the local Vite URL in your browser.

## Test

```bash
npm test
```

## Build

```bash
npm run build
```

## Development Process

This project was planned and built in stages:

1. Define the scope as a small proof-of-concept to-do app
2. Write a PRD and break the work into implementation slices
3. Build the app with a TDD workflow
4. Refine the architecture by separating UI, task logic, and storage

## Demo Summary

The app lets a user create tasks, track completion, delete tasks, and keep their list saved locally after refresh. The goal was to build something small, reliable, and easy to explain.
