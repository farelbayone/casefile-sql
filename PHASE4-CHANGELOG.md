# Phase 4 — Advanced Experience & Quality Upgrade

Version: 2.3.0

## Local-first guarantee

No Supabase, Neon, Firebase, PostgreSQL, MySQL, MongoDB, remote API, or mandatory backend was added. Campaign and Academy databases continue to use browser-side sql.js/WASM. The personal sandbox is a separate sql.js database instance persisted as a size-limited localStorage export.

## Implemented

- Database Relationship Visualizer reads `sqlite_master`, `PRAGMA table_info`, and `PRAGMA foreign_key_list` from the active campaign database. Case schemas now declare foreign-key relationships so the ERD has real metadata rather than invented links. Zoom and responsive horizontal scrolling are included.
- Printable Detective Case Report includes recorded query history, pinned evidence, case outcome, and developer signature. Browser Print → Save as PDF is used; no PDF service/API is required.
- Advanced SQL Challenge Validator runs the player's query against a local challenge database and compares actual rows with hidden expected rows. It checks required columns, column order, row order, NULL values, and duplicate row counts without displaying the reference query.
- Query Replay replays recorded queries into the SQL editor (execution remains manual) and displays evidence discoveries.
- Detective Certificate print view is gated until all 10 campaign cases or all 20 Academy lessons are complete. It is a local, non-accredited achievement certificate.
- Personal SQL Sandbox supports CREATE TABLE, INSERT, UPDATE, DELETE, SELECT, and WITH. It is isolated from campaign databases and persists an exported sql.js database locally up to 2 MB. Administrative SQL and attachment commands are blocked.
- Investigation Journal supports searchable notes linked to the current case and optionally to pinned evidence.
- SQL Snippet Library supports categories, bookmarks, deletion, and insertion into the SQL editor.
- Session Recovery automatically saves the active case, page, query, and recent history to localStorage and restores a valid recent snapshot after reload. The existing timed-challenge session recovery remains separate.
- Language preference (English / Bahasa Indonesia) is stored locally and translates the Advanced Toolkit's main heading/intro. Legacy screens are not fully translated yet.
- Added safe SQL statement splitting for quoted semicolons and comments.

## Validation performed

- 11 local unit tests passed (storage, query result validator, SQL statement splitter).
- All 10 campaign SQL seed scripts executed successfully using Python's built-in SQLite engine.
- All 10 campaign solution queries executed successfully using Python's built-in SQLite engine.
- All 10 campaign schemas exposed declared foreign-key metadata (24 relationships across the embedded case definitions).
- TypeScript/TSX transpilation syntax check: 12 files, zero syntax diagnostics.

## Not verified in this environment

- Full `npm test` could not complete because `sql.js` is not installed in this environment; two SQL.js-dependent test files could not load. Seven tests from storage and validator/splitter suites passed in an earlier run; after adding splitter tests, the focused suite passed 10/10.
- `npm install --offline` failed because the npm cache did not contain the required packages and network package retrieval was unavailable.
- Full TypeScript typecheck, Next.js production build, browser E2E, actual sql.js WASM runtime, PDF print rendering, and Vercel deployment were not run.
- The bilingual setting currently translates only the Advanced Toolkit heading and introduction, not every legacy screen.
- The certificate is a local achievement certificate, not an accredited credential.
- Numeric accuracy is not recorded by the existing game engine; reports show the actual outcome category rather than inventing an accuracy percentage.

## Phase 5 — Completion pass (December 2026)

- Expanded the forensic timeline with keyword/person/endpoint filtering, date-range filters, chronological/reverse sorting, and a visible filtered-event count.
- Added optional locally generated interface sound cues for query success/failure, evidence pinning, relationship creation, and accusation feedback. Sound is off by default and uses the browser Web Audio API; no audio assets or network calls are used.
- Added a persistent English/Bahasa Indonesia preference in Profile & Settings. Navigation and the major page headings/descriptions now have Indonesian labels where translations are defined; several detailed legacy labels, lesson text, case narratives, and some Advanced Toolkit content remain English.
- Made campaign outcome routes more explicit: supported evidence, thin-evidence closures, and false leads produce distinct task-force response narratives. Existing case-unlock progression remains sequential.
- Fixed timed challenge navigation so leaving the workbench pauses the timer and clears the active session marker; the remaining time can be resumed manually on return without an old marker unexpectedly restarting after a later refresh.
- Kept the investigation board's free-position drag/drop layout and existing local-only SQLite architecture; no hosted database or backend was added.
