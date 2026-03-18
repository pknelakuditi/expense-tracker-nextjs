# Architecture

## Purpose

This application is a client-side personal expense tracker built on Next.js App Router. It prioritizes fast local interaction, strong UI feedback, and local-first data management without requiring a backend.

## High-Level Structure

- `app/`
  - Route entrypoints and global styles
- `components/`
  - UI components and feature-specific presentation
- `hooks/`
  - Stateful orchestration and reusable client logic
- `lib/`
  - Domain types, validation, storage helpers, and formatting utilities
- `tests/`
  - Unit and component tests

## Main Runtime Flow

1. `app/page.tsx` composes the main experience.
2. `hooks/useExpenses.ts` loads and persists expenses and budget from localStorage.
3. Presentation components render forms, filters, charts, summaries, and list management controls.
4. Utility modules in `lib/` provide formatting, validation, and storage helpers.

## Domain Model

Primary entity:

- `Expense`
  - `id`
  - `date`
  - `amount`
  - `category`
  - `description`
  - `createdAt`
  - `updatedAt`

Supporting domains:

- filter state
- sort state
- monthly budget state

## State Ownership

- Page-level state:
  - currently edited expense
- Hook-owned state:
  - expenses collection
  - filters
  - summary data
  - budget
  - loading and storage errors

## Persistence Strategy

Primary persistence is localStorage:

- expenses
- monthly budget

There is no backend or server persistence in the current project.

## Quality Boundaries

- Type safety through TypeScript
- Input validation through Zod
- Behavior verification through Vitest and Testing Library
- Styling through Tailwind utility classes

## Known Architectural Constraints

- The app is entirely client-side.
- localStorage is the only persistence mechanism.
- Large datasets may eventually require pagination, virtualization, or server-backed export jobs.
