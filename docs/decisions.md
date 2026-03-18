# Decisions

This file records important project decisions and why they were made.

## 2026-03-15: Use Next.js 14 App Router

Decision:

- Build the app with Next.js 14 and the App Router.

Reason:

- Good fit for a modern React codebase and future expansion if the project later adds server capabilities.

## 2026-03-15: Keep the Demo Fully Client-Side

Decision:

- Store data in localStorage instead of introducing a backend.

Reason:

- Keeps setup simple and allows rapid UI iteration.

Tradeoff:

- No multi-device sync or true persistence beyond the local browser.

## 2026-03-15: Use Typed Domain Models and Zod Validation

Decision:

- Use TypeScript for domain types and Zod for form validation.

Reason:

- Reduces UI bugs and keeps input validation explicit.

## 2026-03-15: Require Tests for New Features

Decision:

- New feature work should include tests, especially UI-triggered behavior.

Reason:

- The project already relies on iterative branch experiments, so regressions need to be contained early.

## 2026-03-15: Explore Export as Branch-Level Experiments

Decision:

- Build export approaches in separate branches rather than mixing all ideas into `main`.

Reason:

- Allows side-by-side comparison of interaction models and technical strategies.

Branches:

- `feature-data-export-v2`
- `feature-data-export-v3`

## 2026-03-16: Prefer V2 as Production Base, V3 as Product Direction

Decision:

- Treat V2 as the stronger operational export base and V3 as the stronger long-term product vision.

Reason:

- V2 performs real file generation.
- V3 introduces workflow concepts like scheduling, history, sharing, and integration framing.

Reference:

- See [code-analysis.md](/Users/pavannelakuditi/agile-projects/expense-tracker-nextjs/code-analysis.md).

## 2026-03-17: Refactor Cloud Export Hub Toward SOLID

Decision:

- Extract cloud export orchestration into a hook and split monolithic UI into focused panels.

Reason:

- The original cloud hub concentrated too many responsibilities in one component.

Resulting commit:

- `dad9a67` `Refactor cloud export hub architecture`

## Decision Logging Rule

When adding new decisions:

- keep entries dated
- state the decision explicitly
- record the reason and the tradeoff
- reference a commit or document when possible
