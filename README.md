# Expense Tracker (Next.js 14)

A modern personal finance tracker built with Next.js App Router, TypeScript, and Tailwind CSS. The app currently includes expense CRUD, filtering, dashboards, local persistence, and multiple experimental export workflows across branches.

## Project Status

- Stable application base on `main`
- Export experiment branch: `feature-data-export-v2`
- Cloud export experiment branch: `feature-data-export-v3`

## Core Features

- Add, edit, duplicate, and delete expenses
- Date picker, category selection, and description input
- Search, date filtering, category filtering, and sorting
- Summary cards, monthly budget tracking, and charts
- localStorage persistence for app data
- Responsive layout for desktop and mobile
- Test coverage with Vitest and Testing Library

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Recharts
- Zod
- Vitest + React Testing Library

## Documentation Map

- [docs/architecture.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/docs/architecture.md)
- [docs/decisions.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/docs/decisions.md)
- [docs/runbook.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/docs/runbook.md)
- [docs/roadmap.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/docs/roadmap.md)
- [docs/quality-standards.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/docs/quality-standards.md)
- [prompt-log.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/prompt-log.md)
- [code-analysis.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/code-analysis.md)

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Open `http://localhost:3000`

## Validate Quality

```bash
npm run lint
npm run test
npm run build
```

## Quick Feature Check

1. Add several expenses with different categories and dates.
2. Edit, duplicate, and delete an expense.
3. Use search, category, date, and sort controls.
4. Confirm summary cards and charts respond to filters.
5. Refresh the page and confirm local persistence.

## Documentation Maintenance Rule

- Keep `README.md` high-level and operational.
- Put architecture and project memory in `docs/`.
- Log substantive prompts and resulting commits in [prompt-log.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/prompt-log.md).
