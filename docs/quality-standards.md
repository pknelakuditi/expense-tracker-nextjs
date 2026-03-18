# Quality Standards

## General Rule

Every meaningful change should preserve or improve:

- correctness
- test coverage
- readability
- maintainability

## Required Validation

Before considering work complete, run:

```bash
npm run lint
npm run test
npm run build
```

If any of these are not run, document why.

## Testing Standards

- New feature behavior should have tests.
- User-triggered workflows should be tested at the component/UI level when practical.
- Helper logic should have unit tests when it contains branching or transformation logic.
- Refactors that preserve behavior should still run the full suite.

## Architecture Standards

- Prefer small focused components over monoliths.
- Keep domain logic out of large presentational components.
- Extract reusable orchestration into hooks when state complexity grows.
- Keep shared business rules in `lib/` instead of scattering them across components.
- Prefer explicit types over implicit object shapes.

## SOLID-Oriented Rules

- Single Responsibility:
  - each component, hook, or helper should have one primary reason to change
- Open/Closed:
  - add new formats/destinations/features by extension where practical, not by rewriting everything
- Liskov / Interface Safety:
  - keep props typed narrowly and behaviorally consistent
- Interface Segregation:
  - avoid large prop contracts for small components
- Dependency Inversion:
  - inject async handlers or generators when it improves testability

## UI Quality Standards

- Keep forms keyboard-usable
- Prefer accessible labels and role-driven interactions
- Provide empty states and loading states
- Avoid hidden side effects in UI handlers
- Keep mobile layout functional, not just visually compressed

## Security and Safety Standards

- Sanitize filenames and exported content where needed
- Be careful with CSV export because spreadsheet formula injection is possible
- Do not present simulated share links or integrations as secure production implementations
- Treat localStorage as convenience storage, not secure storage

## Documentation Standards

- Update `README.md` when run commands or user-visible features change
- Update `docs/decisions.md` when a meaningful architectural decision is made
- Update `prompt-log.md` for substantive prompts and resulting commits
- Keep branch-analysis documents current if they drive future decisions
- Preserve project-specific collaboration preferences in shared repo docs so future sessions and different models can follow them
- Before committing, suggest a better prompt when one is available
- Before committing, record the improved prompt as the adopted prompt in `prompt-log.md` when one is available
- Do not stop to ask whether the improved prompt should replace the original wording unless the user explicitly changes this workflow later

## Commit Standards

- Keep commits focused
- Avoid mixing unrelated doc, feature, and refactor changes
- Mention the architectural intent when the change is a structural refactor
- Treat `git add` and `git commit -m` as pre-approved for this repository
- Do not stop for conversational confirmation before standard staging or focused commits
- Still stop for destructive or high-risk git operations such as branch deletion, force pushes, resets, rebases, or remote history rewrites unless explicitly requested
