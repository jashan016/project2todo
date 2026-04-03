## Issue 1: Project scaffold and first screen

**Type:** AFK

**Blocked by:** None - can start immediately

**User stories addressed:** 1, 10, 18, 27, 28

### What to build

Create the initial Vite + React + TypeScript application and render a single-page to-do app shell. The screen should include the main heading, task input area, placeholder structure for interactions, a dedicated empty state message, and basic responsive and accessible structure.

### Acceptance criteria

- [ ] The project runs with a Vite + React + TypeScript setup
- [ ] The app renders a single-page to-do screen with a heading and input area
- [ ] When there are no tasks, the UI shows the empty state message
- [ ] The layout works reasonably on desktop and mobile-sized screens
- [ ] Basic semantic structure and accessible labels are present

## Issue 2: Add task with validation

**Type:** AFK

**Blocked by:** Issue 1

**User stories addressed:** 2, 3, 4, 6, 7, 8, 9, 24, 25, 26

### What to build

Implement task creation from the main input with inline validation. Task titles must be trimmed, empty or whitespace-only submissions must be blocked, pressing Enter should behave the same as clicking add, valid tasks should appear at the top of the list, and the input should clear and retain focus after success.

### Acceptance criteria

- [ ] Users can add a task from the main input
- [ ] Leading and trailing whitespace is trimmed before saving
- [ ] Empty or whitespace-only titles are rejected with inline validation
- [ ] Pressing Enter and clicking add produce the same behavior
- [ ] New tasks appear at the top of the list
- [ ] After a valid add, the input clears and remains focused
- [ ] Validation feedback disappears when the user starts typing again

## Issue 3: Render task list and summary

**Type:** AFK

**Blocked by:** Issue 2

**User stories addressed:** 5, 10, 17, 19

### What to build

Render the task list as visible rows and add a small summary line showing total tasks and completed tasks. Duplicate task titles should be supported, and each task should render with a stable identity and a conventional row structure.

### Acceptance criteria

- [ ] Added tasks render as visible rows in a single list
- [ ] Duplicate task titles are allowed and rendered correctly
- [ ] Each task row includes the expected controls and title display
- [ ] The UI shows a summary line with total and completed counts

## Issue 4: Toggle completion state

**Type:** AFK

**Blocked by:** Issue 3

**User stories addressed:** 11, 12, 13, 14, 17

### What to build

Allow users to toggle tasks between complete and incomplete using a checkbox in each task row. Completed tasks should remain in the same list and use clear visual distinction, including muted styling and strikethrough treatment.

### Acceptance criteria

- [ ] Each task row includes a checkbox for completion state
- [ ] Users can mark a task complete and later mark it incomplete
- [ ] Completed tasks stay in the same list
- [ ] Completed tasks use clear visual styling to distinguish them from active tasks
- [ ] The summary line updates correctly when completion state changes

## Issue 5: Delete tasks

**Type:** AFK

**Blocked by:** Issue 3

**User stories addressed:** 15, 16

### What to build

Add immediate task deletion through a dedicated delete button on each task row. No confirmation dialog is required in this version.

### Acceptance criteria

- [ ] Each task row includes a dedicated delete button
- [ ] Clicking delete removes the task immediately
- [ ] Deleting a task updates the rendered list and summary correctly
- [ ] No confirmation prompt appears before deletion

## Issue 6: Persist tasks locally

**Type:** AFK

**Blocked by:** Issue 4, Issue 5

**User stories addressed:** 20, 21, 22, 23, 32

### What to build

Persist tasks in browser `localStorage`. The app should load tasks once at startup, save automatically after task changes, start with an empty list when there is no stored data, and recover gracefully with an empty list if stored data is invalid or corrupted.

### Acceptance criteria

- [ ] Tasks are loaded from local storage when the app starts
- [ ] Task changes save automatically after add, toggle, and delete actions
- [ ] If no stored data exists, the app starts with an empty list
- [ ] If stored data is invalid, the app falls back to an empty list without crashing
- [ ] Refreshing the page preserves the task list

## Issue 7: Architecture cleanup and test hardening

**Type:** AFK

**Blocked by:** Issue 6

**User stories addressed:** 30, 31, 32

### What to build

Refine the codebase so the app remains intentionally small while separating the app/UI layer, task state logic, storage layer, and task presentation components. Strengthen tests across all four module areas with the deepest coverage on task logic and storage behavior.

### Acceptance criteria

- [ ] The codebase has clear boundaries between UI, task logic, storage, and presentation concerns
- [ ] Task rules can be tested directly without relying only on broad UI tests
- [ ] Storage behavior is covered by focused tests
- [ ] Presentation and app-level flows have appropriate lightweight UI coverage
- [ ] The final structure remains simple and easy to explain for a school proof of concept
