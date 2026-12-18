# Phase 6 — UI polish & beginner onboarding

## Added
- First-run orientation for new detectives.
- Dedicated guided SQL Training Ground with Level 0 and Level 1.
- Three hands-on exercises: inspect a table, select specific columns, and filter rows with WHERE.
- Result-based exercise checks and gated progression.
- Local persistence for tutorial completion.
- Dashboard training launch card and sidebar entry.
- Responsive visual polish: improved typography, spacing, cards, contrast, and mobile layouts.

## Data safety
- Training uses the existing local Academy SQLite database, separate from each campaign case database.
- Exercises are read-only SELECT queries; no cloud database, API, or backend was introduced.

## Validation
- TypeScript/TSX transpilation: 12 source files, zero syntax diagnostics.
- The three tutorial SQL examples were executed against the training schema with SQLite and returned the expected columns/rows.
- Full npm tests, typecheck, and Next.js production build were not run because dependencies are not installed in this environment.
