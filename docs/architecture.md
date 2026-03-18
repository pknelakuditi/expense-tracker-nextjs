# Architecture

## Purpose

This application is a client-side personal expense tracker built on Next.js App Router. It prioritizes fast local interaction, strong UI feedback, and iterative export experiments without requiring a backend.

## High-Level Structure

- `app/`
  - Route entrypoints and global styles
- `components/`
  - UI components and feature-specific presentation
- `hooks/`
  - Stateful orchestration and reusable client logic
- `lib/`
  - Domain types, validation, storage helpers, formatting, and export logic
- `tests/`
  - Unit and component tests

## Main Runtime Flow

1. `app/page.tsx` composes the main experience.
2. `hooks/useExpenses.ts` loads and persists expenses and budget from localStorage.
3. Presentation components render forms, filters, charts, summaries, and export surfaces.
4. Utility modules in `lib/` provide formatting, validation, storage, and export helpers.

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
- export workflow state on export experiment branches

## State Ownership

- Page-level state:
  - currently edited expense
  - export hub visibility
- Hook-owned state:
  - expenses collection
  - filters
  - summary data
  - budget
  - loading and storage errors
- Export-specific state:
  - branch-dependent and isolated in export components/hooks

## Persistence Strategy

Primary persistence is localStorage:

- expenses
- monthly budget
- cloud export history and schedule on `feature-data-export-v3`

There is no backend or server persistence in the current project.

## Export Architecture

The repository contains branch-level export experiments:

- `feature-data-export-v2`
  - local export engine
  - preview filtering
  - CSV, JSON, PDF generation
- `feature-data-export-v3`
  - cloud workflow simulation
  - templates, sharing, scheduling, history

See [code-analysis.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/code-analysis.md) for the detailed comparison.

## Quality Boundaries

- Type safety through TypeScript
- Input validation through Zod
- Behavior verification through Vitest and Testing Library
- Styling through Tailwind utility classes

## Known Architectural Constraints

- The app is entirely client-side.
- localStorage is the only persistence mechanism.
- Export features are branch experiments, not yet unified into one final architecture.
- Large datasets may eventually require pagination, virtualization, or server-backed export jobs.
