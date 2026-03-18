# Runbook

## Local Setup

Install dependencies:

```bash
npm install
```

Start the app:

```bash
npm run dev
```

Open:

- `http://localhost:3000`

## Standard Validation

Lint:

```bash
npm run lint
```

Test:

```bash
npm run test
```

Production build:

```bash
npm run build
```

## Common Development Flows

### Work on the stable app

```bash
git checkout main
```

### Review export experiments

```bash
git checkout feature-data-export-v2
git checkout feature-data-export-v3
```

### Compare branches

Useful commands:

```bash
git diff --name-status main..feature-data-export-v2
git diff --name-status main..feature-data-export-v3
git log --oneline --decorate --all -n 20
```

## Data Reset

The app stores data in localStorage. To reset the application state:

- clear browser localStorage for the app origin
- or use any app-level clear/reset controls if present on the current branch

## Testing Checklist

- Add one or more expenses
- Verify search/filter/sort behavior
- Verify edit, duplicate, delete flows
- Verify budget and summary calculations
- Verify charts update with filtered data
- Verify page refresh persistence
- Verify export feature behavior on the active branch

## Branch-Specific Notes

### `feature-data-export-v2`

- Focused on local export generation
- Includes CSV, JSON, and PDF export flow

### `feature-data-export-v3`

- Focused on cloud workflow simulation
- Includes templates, history, scheduling, and sharing

## Troubleshooting

### Tests failing after UI refactor

- Check component queries in Testing Library
- Prefer role- or label-based queries over brittle text-only selectors

### Build failing after type changes

- Re-run `npm run build`, not just `npm run test`
- Check `lib/types.ts` and cross-file type drift first

### localStorage issues

- Validate JSON parsing behavior in `lib/storage.ts`
- Clear the affected storage keys and rerun
