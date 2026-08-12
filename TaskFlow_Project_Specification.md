# TaskFlow — Mobile Task Manager

## 1. Project Overview

Build a mobile task-management application called **TaskFlow** using React Native and Expo.

TaskFlow should be inspired by the simplicity, organization, and clean information hierarchy of Notion, but it must have its own original UI, branding, component design, and user experience.

This is a learning project for a developer who already understands JavaScript/React but is relatively new to React Native and mobile development.

The project will initially be **local-first**. Do not add Firebase, authentication, cloud synchronization, collaboration, or other backend features in the MVP.

The goal is to create a polished, functional mobile task manager that can later be expanded into a larger application.

---

## 2. Primary Goals

- Learn React Native development through a real project.
- Learn Expo and Expo Router.
- Build reusable mobile UI components.
- Practice TypeScript.
- Learn local persistent storage with SQLite.
- Learn application state management with Zustand.
- Create clean separation between UI, state, database, and business logic.
- Produce a visually polished MVP suitable for a portfolio.

---

## 3. Required Technology Stack

Use the following stack unless there is a strong technical reason to change something. If a dependency has changed or is incompatible with the current Expo SDK, use the current officially supported equivalent and explain the change.

### Core

- React Native
- Expo
- TypeScript
- Expo Router

### Styling

- NativeWind
- Tailwind-style utility classes where practical

### State

- Zustand

### Local Persistence

- Expo SQLite

### Useful Expo packages

Use official Expo packages when appropriate for:

- Date/time handling
- Haptics
- Icons
- Notifications
- Safe areas
- System UI

Do not install unnecessary packages.

---

## 4. Development Principles

Follow these principles throughout the project:

1. Use TypeScript.
2. Avoid `any` unless absolutely necessary.
3. Keep components small and reusable.
4. Keep business logic out of UI components.
5. Keep SQL/database queries out of UI components.
6. Separate database operations from Zustand stores.
7. Prefer simple solutions over premature abstractions.
8. Avoid unnecessary dependencies.
9. Use accessible labels and touch targets.
10. Make the UI responsive to different mobile screen sizes.
11. Handle loading, empty, success, and error states.
12. Never silently ignore errors.
13. Do not rewrite working parts of the project unnecessarily.
14. Do not build future features before they are requested.
15. Before adding a dependency, explain why it is needed.

---

# 5. MVP Features

## 5.1 Home Dashboard

The Home screen should show:

- Greeting/header
- Today's task count
- Number of completed tasks
- Remaining tasks
- Today's task list
- Upcoming tasks
- Quick Add Task button
- Simple progress indicator

The dashboard should feel useful immediately after opening the app.

---

## 5.2 Tasks

Users must be able to:

- Create a task
- View tasks
- Edit a task
- Delete a task
- Mark a task as complete
- Mark a completed task as incomplete
- Set a priority
- Set a due date
- Add a description
- Assign a task to a project
- Search tasks
- Filter tasks
- Sort tasks

### Task fields

```ts
type Task = {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  dueDate?: string;
  projectId?: string;
  createdAt: string;
  updatedAt: string;
};
```

Use ISO date strings or another consistent storage format.

---

## 5.3 Projects

Users must be able to:

- Create projects
- Edit projects
- Delete projects
- View project details
- Assign tasks to projects
- See the number of completed/total tasks
- See project progress

### Project fields

```ts
type Project = {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  createdAt: string;
  updatedAt: string;
};
```

---

## 5.4 Task Categories / Views

Provide simple built-in views:

- Inbox
- Today
- Upcoming
- Completed
- Projects

Do not create separate duplicate task data for these views. They should be filtered views of the same task data.

---

## 5.5 Search

Allow users to search tasks by:

- Title
- Description

Search should update smoothly and show a useful empty state when no results are found.

---

## 5.6 Filtering

Allow filtering by:

- Completion status
- Priority
- Project
- Due date

Keep the filter UI simple and mobile-friendly.

---

## 5.7 Sorting

Support useful sorting options such as:

- Due date
- Priority
- Created date
- Alphabetical

---

## 5.8 Settings

Create a basic Settings screen containing:

- Theme selection
- App information
- Data/storage information
- Reset local data option

Do not add account settings because authentication is not part of the MVP.

---

# 6. UI / UX Requirements

## Design Direction

The app should feel:

- Minimal
- Modern
- Premium
- Calm
- Productive
- Clean
- Mobile-first

Take inspiration from Notion, Things, Todoist, Linear, and similar productivity applications, but do NOT directly copy their branding, layouts, logos, or proprietary visual identity.

Create an original TaskFlow visual identity.

---

## Color System

Create a centralized theme system.

Support:

### Light mode

- Light background
- Dark text
- Subtle borders
- Neutral surfaces
- One restrained accent color

### Dark mode

- Dark background
- Light text
- Darker surfaces
- Subtle borders
- Same accent color system

Do not hardcode colors throughout individual components.

---

## Typography

Create a consistent typography scale:

- Display
- Heading
- Subheading
- Body
- Caption
- Label

Use system fonts unless a custom font is explicitly requested later.

---

## Spacing

Use a consistent spacing scale.

Avoid random values throughout the application.

---

## Components

Create reusable components such as:

- `ScreenContainer`
- `Header`
- `TaskItem`
- `TaskCard`
- `ProjectCard`
- `PriorityBadge`
- `EmptyState`
- `SearchBar`
- `FilterButton`
- `SortMenu`
- `ProgressBar`
- `FloatingActionButton`
- `BottomSheet`
- `ConfirmDialog`
- `LoadingState`
- `ErrorState`

Only create a component when it has a clear purpose. Avoid excessive abstraction.

---

# 7. Navigation

Use Expo Router.

Recommended structure:

```text
app/
├── _layout.tsx
├── (tabs)/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── tasks.tsx
│   ├── projects.tsx
│   └── settings.tsx
│
├── task/
│   ├── new.tsx
│   └── [id].tsx
│
└── project/
    ├── new.tsx
    └── [id].tsx
```

The main bottom navigation should contain:

- Home
- Tasks
- Projects
- Settings

Use appropriate icons.

---

# 8. Recommended Folder Structure

Use a clean structure similar to:

```text
taskflow/
│
├── app/
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── tasks.tsx
│   │   ├── projects.tsx
│   │   └── settings.tsx
│   │
│   ├── task/
│   │   ├── new.tsx
│   │   └── [id].tsx
│   │
│   └── project/
│       ├── new.tsx
│       └── [id].tsx
│
├── components/
│   ├── common/
│   ├── tasks/
│   ├── projects/
│   └── layout/
│
├── database/
│   ├── database.ts
│   ├── migrations.ts
│   └── queries.ts
│
├── stores/
│   ├── taskStore.ts
│   ├── projectStore.ts
│   └── settingsStore.ts
│
├── types/
│   ├── task.ts
│   ├── project.ts
│   └── settings.ts
│
├── constants/
│   ├── theme.ts
│   └── categories.ts
│
├── utils/
│   ├── dates.ts
│   ├── taskHelpers.ts
│   └── validation.ts
│
├── assets/
│
└── package.json
```

Adjust the exact structure if Expo's current conventions make a better organization necessary, but preserve separation of concerns.

---

# 9. SQLite Database

Use Expo SQLite for persistent local data.

Initial tables:

## tasks

```sql
CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  completed INTEGER NOT NULL DEFAULT 0,
  priority TEXT NOT NULL DEFAULT 'medium',
  dueDate TEXT,
  projectId TEXT,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
```

## projects

```sql
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  createdAt TEXT NOT NULL,
  updatedAt TEXT NOT NULL
);
```

Add indexes only when justified.

Use migrations so future schema changes can be handled safely.

---

# 10. Data Flow

Use this general architecture:

```text
Screen
  ↓
Reusable UI Components
  ↓
Zustand Store
  ↓
Database Service / Queries
  ↓
Expo SQLite
```

Do not allow screens to execute raw SQL.

Example:

```text
Task Screen
    ↓
taskStore.createTask()
    ↓
queries.insertTask()
    ↓
SQLite
```

---

# 11. Zustand

Use Zustand for application/UI state.

Zustand should manage things such as:

- Current task state
- Current project state
- Search query
- Filters
- Sorting
- UI preferences
- Loading/error state where appropriate

SQLite remains the persistent source of truth.

Do not use Zustand as a replacement for the database.

---

# 12. CRUD Requirements

Implement complete CRUD operations.

### Tasks

- Create
- Read
- Update
- Delete
- Toggle completion

### Projects

- Create
- Read
- Update
- Delete

When deleting a project, do not accidentally delete its tasks.

Define and implement a clear behavior for tasks belonging to a deleted project, such as moving them to Inbox/unassigned.

---

# 13. Validation

Validate user input.

Examples:

### Task

- Title cannot be empty.
- Title should have a reasonable maximum length.
- Description can be optional.
- Priority must be one of the allowed values.

### Project

- Name cannot be empty.
- Name should have a reasonable maximum length.

Show friendly validation messages.

---

# 14. Empty States

Every major list should have a useful empty state.

Examples:

### No tasks

> No tasks yet  
> Create your first task to get started.

### No projects

> No projects yet  
> Create a project to organize your tasks.

### No search results

> Nothing found  
> Try a different search term.

Avoid blank screens.

---

# 15. Error Handling

Handle:

- Database initialization failure
- Database query failure
- Invalid input
- Navigation errors where applicable
- Unexpected application errors

Show user-friendly error messages.

Do not expose raw stack traces to users.

Log useful debugging information during development.

---

# 16. Accessibility

Use:

- Accessible labels
- Appropriate touch target sizes
- Sufficient text contrast
- Semantic accessibility roles where appropriate
- Screen-reader-friendly buttons

Do not rely solely on icons to communicate important actions.

---

# 17. Performance

For the MVP:

- Use `FlatList` for task/project lists.
- Avoid unnecessary re-renders.
- Use stable keys.
- Keep database queries efficient.
- Avoid loading all data repeatedly.
- Debounce search if necessary.
- Do not prematurely optimize.

---

# 18. Animations

Use subtle animations where they improve UX.

Examples:

- Task completion
- Screen transitions
- FAB interaction
- Modal/bottom-sheet appearance
- Progress updates

Animations should be fast and subtle.

Do not add animations everywhere.

---

# 19. Notifications

Notifications are NOT required in the initial MVP.

Design the architecture so reminders can be added later.

Do not install notification packages unless this feature is explicitly requested.

---

# 20. Future Features — DO NOT IMPLEMENT YET

Keep these in mind for future versions but do not build them now:

- Firebase Authentication
- Firebase Firestore
- Cloud synchronization
- Multi-device synchronization
- User accounts
- Collaboration
- Shared projects
- Real-time editing
- AI task assistant
- Calendar integration
- Push notifications
- Recurring tasks
- Subtasks
- Attachments
- Markdown editor
- Web version
- Desktop version

The current goal is a polished local mobile MVP.

---

# 21. Development Workflow

Do NOT generate the entire application in one step.

Build the project incrementally.

## Phase 1 — Project Foundation

Implement:

- Expo project
- TypeScript
- Expo Router
- NativeWind
- Basic theme system
- Bottom tab navigation
- Placeholder screens

Required screens:

- Home
- Tasks
- Projects
- Settings

After completing Phase 1:

1. Run the app.
2. Verify Android builds successfully.
3. Verify all navigation works.
4. Explain the files created.
5. Explain important architectural decisions.
6. STOP.

Do not continue until explicitly instructed.

---

## Phase 2 — UI System

Implement:

- Theme
- Typography
- Spacing
- Buttons
- Cards
- Task item
- Project card
- Empty states
- Header
- Search bar
- FAB

Use mock data.

Do not connect SQLite yet.

After completion:

- Run the app.
- Verify UI.
- STOP.

---

## Phase 3 — Task Management

Implement:

- Create task screen
- Edit task screen
- Task details
- Delete task
- Complete/uncomplete
- Priority
- Due date
- Project assignment

Initially use temporary state only if necessary.

Then prepare the code for persistence.

STOP after testing.

---

## Phase 4 — SQLite

Implement:

- Database initialization
- Migrations
- Tasks table
- Projects table
- Query layer
- CRUD operations

Connect the existing UI to SQLite.

Verify that:

1. A task can be created.
2. The app can be closed.
3. The app can reopen.
4. The task still exists.

STOP after verification.

---

## Phase 5 — Zustand

Add Zustand.

Implement:

- Task store
- Project store
- Settings store if required

Maintain the architecture:

```text
UI
↓
Zustand
↓
Database layer
↓
SQLite
```

STOP after testing.

---

## Phase 6 — Search, Filters & Sorting

Implement:

- Search
- Priority filtering
- Completion filtering
- Project filtering
- Due-date filtering
- Sorting

Do not duplicate task records.

STOP after testing.

---

## Phase 7 — Polish

Add:

- Loading states
- Error states
- Empty states
- Dark mode
- Animations
- Haptics where appropriate
- Accessibility improvements
- Performance improvements

STOP after testing.

---

# 22. Testing Checklist

Before considering the MVP complete, verify:

### Tasks

- [ ] Create task
- [ ] Edit task
- [ ] Delete task
- [ ] Complete task
- [ ] Uncomplete task
- [ ] Set priority
- [ ] Set due date
- [ ] Assign project
- [ ] Search
- [ ] Filter
- [ ] Sort

### Projects

- [ ] Create project
- [ ] Edit project
- [ ] Delete project
- [ ] View project
- [ ] See project progress
- [ ] Tasks remain safe when project is deleted

### Persistence

- [ ] Data survives app restart
- [ ] Database initializes correctly
- [ ] Migration system works

### UI

- [ ] Light mode
- [ ] Dark mode
- [ ] Empty states
- [ ] Error states
- [ ] Loading states
- [ ] Responsive layouts
- [ ] Accessibility

### Navigation

- [ ] Home
- [ ] Tasks
- [ ] Projects
- [ ] Settings
- [ ] Create task
- [ ] Task details
- [ ] Create project
- [ ] Project details

---

# 23. Git Workflow

Use Git throughout development.

Create commits after each stable milestone.

Recommended commit names:

```text
chore: initialize expo project
feat: add app navigation
feat: add initial design system
feat: add task UI
feat: add project UI
feat: add sqlite database
feat: add task crud
feat: add project crud
feat: add zustand stores
feat: add search and filters
feat: add dark mode
fix: resolve task persistence issue
```

Do not make one giant commit after the entire application is complete.

---

# 24. AI Coding Rules

You are an AI coding agent working inside this repository.

Before modifying code:

1. Inspect the existing project.
2. Understand the current architecture.
3. Reuse existing components where possible.
4. Do not overwrite working functionality unnecessarily.
5. Check installed package versions before adding dependencies.

When implementing a feature:

1. Explain the plan briefly.
2. Make the smallest reasonable set of changes.
3. Run relevant checks/tests.
4. Report what changed.
5. Report any remaining issues.
6. Wait for the next instruction when the current phase is complete.

If something is ambiguous, make the simplest reasonable assumption and state it.

Do not continuously expand the scope.

---

# 25. Important Learning Rule

The developer is using AI-assisted/vibe coding but wants to understand the project.

Whenever introducing an important concept, briefly explain:

- What it does
- Why it is needed
- Where it lives in the project
- How the data flows

Especially explain:

- Expo Router
- React Native components
- NativeWind
- Zustand
- SQLite
- Database migrations
- Repository/query layer
- TypeScript types

Do not write long tutorials unless requested.

---

# 26. Definition of Done

The MVP is complete when:

- The app runs successfully on Android.
- Users can create, edit, delete, and complete tasks.
- Users can create and manage projects.
- Tasks persist through app restarts.
- Search/filter/sort work.
- Light/dark themes work.
- Navigation works.
- The UI looks polished and consistent.
- Code is organized and typed.
- No obvious runtime errors remain.

---

# 27. First Task

Start ONLY with **Phase 1 — Project Foundation**.

Do not implement tasks, projects, SQLite, Firebase, authentication, notifications, or advanced UI functionality yet.

First inspect the existing repository.

If a React Native/Expo project does not exist, create the project using the current recommended Expo setup.

Then:

1. Configure TypeScript.
2. Configure Expo Router.
3. Configure NativeWind using the current official setup.
4. Create the folder structure.
5. Create the bottom tab navigation.
6. Create placeholder screens.
7. Create the initial theme structure.
8. Verify the application runs.

After Phase 1 is complete, stop and report:

- What was created
- Files changed
- Dependencies installed
- How to run the app
- How to test it
- Any warnings or issues

**Do not proceed to Phase 2 without explicit approval.**
