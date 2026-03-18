# Expense Tracker (Next.js 14)

A modern, responsive expense tracking app built with Next.js App Router, TypeScript, and Tailwind CSS.

## Features

- Add, edit, and delete expenses
- Date picker, category and description support
- Validation for user input
- Search and filter by category/date range
- Dashboard summary cards
- Charts for category and monthly spending patterns
- localStorage persistence
- CSV export
- Loading and error states
- Test coverage with Vitest + Testing Library

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Recharts
- Zod
- Vitest + React Testing Library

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

Run lint:

```bash
npm run lint
```

Run tests:

```bash
npm run test
```

Run production build:

```bash
npm run build
```

## How to Test Features

1. Add new expenses from the form.
2. Edit an expense via the `Edit` button.
3. Delete an expense via the `Delete` button.
4. Use search/category/date filters.
5. Review summary cards and charts updating from filters.
6. Export filtered results via `Export CSV`.
7. Refresh page and confirm localStorage persistence.
