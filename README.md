# CaseFile SQL: Query Detective — Ultimate Edition

A local-first SQL learning platform wrapped in a digital-forensics investigation game. Query fictional relational datasets, pin evidence, connect findings, learn SQL in a separate sandbox, and track your detective career.

**Built by Farel Bayone Meijabar** · [GitHub](https://github.com/farelbayone)

## Technology and privacy

- Next.js App Router, React, TypeScript and Tailwind CSS.
- CodeMirror SQL editor and Lucide icons.
- sql.js / SQLite compiled to WebAssembly. Case and academy databases execute in the browser.
- Version 3 localStorage progress with migration from the previous v1/v2 keys; JSON export/import.
- No Supabase, Firebase, PostgreSQL, MySQL server, MongoDB, paid AI API, authentication service, or required environment variables.
- Core gameplay and learning require no backend. Google Fonts may be requested by the existing theme stylesheet; remove the font import if fully local font loading is required.

This is a learning game using fictional sample records, not a production forensic product. The browser database is intentionally read-only to the query editor. A determined user controls their own browser and local storage; this is not a security boundary for sensitive data.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`postinstall` copies `sql.js/dist/sql-wasm.wasm` into `public/sql-wasm.wasm`. If install lifecycle scripts were disabled, run `node scripts/copy-wasm.mjs` before starting or building.

## Validate and build

```bash
npm test
npm run typecheck
npm run build
npm start
```

The tests cover the ten authored case seeds/solutions, generated case determinism, generated SQL datasets and target discovery, versioned storage migration, import-shape validation, and duplicate XP prevention. Run the production build locally before deploying; build success is not implied by the source ZIP.

## Gameplay

1. Open **Case campaign** and choose an unlocked authored dossier.
2. Read the briefing and objective.
3. Open **SQL workbench**, inspect Schema Explorer, and write a SELECT query.
4. Execute the query. Pin result rows as clues or suspect findings.
5. Open **Investigation board** to annotate, classify, drag/reorder cards, and connect findings. Connector lines are rendered from the saved relationships; zoom controls are available and the mobile board uses a horizontal scroll canvas.
6. Choose a suspect from pinned suspect findings and validate the final accusation.
7. A correct accusation with at least two verified evidence items and a relationship receives the supported ending; a correct but incomplete accusation receives a partial-evidence ending; an incorrect accusation closes the file as a false lead.
8. XP claims are keyed to unique case and lesson IDs to prevent repeat reward farming.

## Procedural and daily cases

The campaign includes a procedural generator with Easy, Medium, Hard, and Expert settings. Each generated case receives a seeded fictional personnel/access-events SQLite dataset. The generated answer is discovered by querying the generated tables; the generator test suite executes generated solution queries against SQLite and verifies the unique target row. Generated case definitions are retained locally for replay.

The daily challenge uses a deterministic local-calendar-date seed, so a given browser-local date produces the same case. Daily reward claims are stored locally. The daily challenge is a single-player local challenge, not a globally synchronized event.

## Learning and tools

- **SQL Academy:** 20 modules and an isolated local practice database.
- **Performance Lab:** local measured query execution, side-by-side query timing, `EXPLAIN QUERY PLAN`, and an index experiment on an isolated temporary copy. Small datasets and device variability mean timings are not reliable benchmark claims.
- **Offline Mentor:** deterministic rule-based guidance based on query text and last execution result; it is not a generative AI.
- **Forensic Timeline:** chronological display of timestamp-like values in the latest query result. It does not infer missing timestamps.
- **Career:** local XP, ranks, case/lesson metrics, and milestone achievements.
- **Timed investigations:** countdown starts for generated challenges and stops when leaving the workbench or completing an accusation. It is not a background timer.
- **Command palette:** `Ctrl + K` / `Cmd + K`.

## Progress and backups

Progress is stored in the current browser profile under `casefile-sql-v3`. Existing `casefile-sql-v1` and `casefile-sql-v2` data are migrated with safe defaults when loaded. Use **Profile & settings → Export progress** to download a JSON backup. Import validates the app marker, version, major data shapes, generated seed statement types, and board relationships. Clearing browser storage removes local progress; keep a backup if needed.

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. In Vercel choose **Add New → Project** and import the repository.
3. Use the Next.js preset, install command `npm install`, build command `npm run build`.
4. Do not add environment variables; none are required.
5. Deploy and verify `/sql-wasm.wasm` is served successfully in the browser Network panel.

The `postinstall` script copies the WebAssembly asset into `public/`, so Vercel's install lifecycle must run. If your build environment disables lifecycle scripts, enable them or ensure the WASM copy script runs before `next build`.

## GitHub upload

```bash
git init
git add .
git commit -m "Release CaseFile SQL Ultimate Edition"
git branch -M main
git remote add origin https://github.com/farelbayone/casefile-sql-query-detective.git
git push -u origin main
```

Do not commit `node_modules`, `.next`, or personal progress exports. The `.gitignore` covers common Next.js artifacts.

## Implemented in this update

- Seeded procedural case generation and replay archive.
- Deterministic daily challenge seed and local daily reward claim.
- Case accusation selector based on pinned suspect-result fields.
- Three outcome classes: supported accusation, correct suspect with insufficient evidence, and false accusation.
- Unique XP awards and local streak update on case closure.
- Investigation relationship lines, zoom controls, evidence-card drag reordering, and mobile horizontal canvas.
- Version 3 progress schema, migration defaults, generated-case seed validation, and relationship reference validation.
- Side-by-side query execution timings and isolated index experiment.
- Automated tests for generator determinism, SQL solvability, storage migration, and XP idempotency.

## Remaining limitations

- Story outcomes are evaluated per case; there is not yet a multi-chapter narrative with long-lived story variables that alter later authored chapters.
- The investigation board supports drag-to-reorder rather than arbitrary freeform node positioning, and its SVG connector placement is a grid-based visual approximation.
- Daily challenge and streak data are local to the browser and timezone; there is no server-backed global schedule or leaderboard.
- The timer stops when leaving the SQL workbench; it does not persist remaining time or resume after a page refresh.
- Timeline filtering by suspect/location and automatic suspicious-gap scoring are not yet implemented.
- The offline mentor is a finite deterministic rule set, not a conversational AI.
- Sound effects and configurable sound themes are not implemented.
- Production build and browser-level responsive testing must be run in an environment where npm dependencies can be installed.

## Credits

**Built by Farel Bayone Meijabar**  
[github.com/farelbayone](https://github.com/farelbayone)


## Phase 3 improvements (v2.2.0)

- Investigation Board now uses saved free-position coordinates for evidence cards. Drag cards on the desktop canvas to arrange the evidence map; relationship lines follow the saved coordinates.
- Campaign overview now summarizes investigation consequences from recorded case outcomes.
- Incorrect accusations are recorded as false leads without permanently closing the dossier, allowing the player to inspect evidence and retry. A correct accusation is evaluated as supported only when verified evidence is connected from a verified suspect item to a verified clue.
- Timed generated/daily investigations preserve their remaining seconds in the current browser session and pause when navigating away from the SQL workbench. Returning to the challenge resumes the remaining time; refreshing the page restores the saved challenge when its generated case is present in local progress.
- Selecting a standard campaign dossier clears any active generated-case timer.

The application remains local-first. Timer restoration uses sessionStorage and therefore applies to the same browser tab session; it is not synchronized across devices or browsers.

---

## Phase 4 — Advanced Experience & Quality Upgrade (v2.3.0)

The Advanced Toolkit is available from the left navigation. It remains entirely local-first: there is no Supabase, Neon, Firebase, remote database, paid API, or required backend.

### Advanced Toolkit

- **ERD Visualizer:** reads real SQLite table, column, primary-key, and foreign-key metadata from the active case. Case schemas declare foreign keys so the visualizer can show actual relationships.
- **Case Report:** printable investigation report with query log, pinned evidence, outcome, and developer signature. Use your browser's Print dialog and choose **Save as PDF**.
- **Challenge Validator:** a local hidden-test SQL task. It checks result values, required columns and order, row order, NULLs, and duplicate rows rather than comparing SQL text.
- **Replay:** inspect recorded query history and pinned evidence; replay loads a query into the editor but does not execute it automatically.
- **Certificates:** printable local achievement certificate unlocked after all 10 campaign cases or all 20 Academy lessons. This is not an accredited qualification.
- **Personal SQL Sandbox:** independent SQLite database for `CREATE TABLE`, `INSERT`, `UPDATE`, `DELETE`, `SELECT`, and `WITH`. It is separate from campaign data and is saved locally up to 2 MB. Use Reset Sandbox to clear it.
- **Investigation Journal:** searchable local notes linked to the active case and optionally to a pinned evidence item.
- **SQL Snippets:** categorized, bookmarkable query snippets that can be inserted into the SQL editor.
- **Session Recovery:** automatically saves the active case, page, SQL query, and recent history locally and attempts to restore a recent snapshot after reload.
- **Language:** English / Bahasa Indonesia preference for the Advanced Toolkit. Translation of all older campaign and Academy screens is still pending.

### Local data locations

- Campaign progress: versioned `localStorage` key used by the existing app.
- Advanced journal/snippets/language: `casefile-advanced-v1`.
- Personal sandbox database export: `casefile-personal-sandbox-v1` (maximum 2 MB).
- Investigation recovery snapshot: `casefile-investigation-recovery`.

For the full implementation and verification notes, see `PHASE4-CHANGELOG.md` and `VALIDATION-REPORT.md`.


## Phase 5 completion updates

The forensic timeline now supports keyword and date-range filters plus ascending/descending sorting. Optional sound cues are generated locally and remain off by default. The interface language preference is stored locally; navigation and major page headings/descriptions support English and Bahasa Indonesia, while some legacy lesson, case, and toolkit copy remains English. Campaign outcomes now show distinct evidence-led, cautious, and reassessment response routes. Timed investigations pause cleanly when leaving the workbench and can be resumed manually.


## Phase 6 — UI polish & beginner training

- Added a dedicated Training / Tutorial workspace available from the sidebar and dashboard.
- First-time welcome orientation now directs new players to Level 0 training.
- Level 0 teaches database tables, rows, columns, `SELECT`, `FROM`, and selecting specific columns.
- Level 1 introduces `WHERE` with a guided filter exercise.
- Each exercise runs against the local Academy SQLite database and checks the returned result before allowing progression.
- Training completion is remembered in browser localStorage (`casefile-training-complete`).
- Added responsive training cards, progress indicator, exercise states, readable typography, spacing, and mobile layout refinements.
- Campaign data remains isolated; no cloud database or backend has been added.


## Phase 7 — Design polish & release flow (v2.6.0)

Lapisan desain `src/app/polish.css`, watermark **Farel Bayone Meijabar**, perbaikan typecheck (`@types/sql.js`) dan `package-lock.json`. Panduan lengkap dari `npm install` sampai `git push`: lihat [`GITHUB-FLOW.md`](./GITHUB-FLOW.md).
