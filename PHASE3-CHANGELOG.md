# Phase 3 changelog — v2.2.0

## Implemented

1. **Free-position evidence map** — board cards use persisted `x`/`y` coordinates, can be dragged on desktop, and SVG relationship connectors are drawn from the saved card centers.
2. **Campaign consequence summary** — campaign overview reflects supported, thin-evidence, and false-lead outcomes.
3. **Safer accusation flow** — a wrong suspect is recorded as a false lead but does not close the case or unlock the next chapter; the player can retry. A correct accusation earns the supported ending only when at least two evidence items are verified and a verified suspect node is connected to a verified clue node.
4. **Timed challenge recovery** — remaining seconds are stored in sessionStorage, pause while leaving the SQL Workbench, resume when returning, and restore after refresh in the same tab session.
5. **Timer isolation** — switching to a standard campaign case clears the generated/daily timer.
6. **Documentation/version** — package version bumped to 2.2.0 and README updated.

## Validation performed

- TypeScript/TSX transpile syntax check: PASS for `DetectiveApp.tsx`, `storage.ts`, and `generator.ts` using the globally installed TypeScript compiler API.
- `node --test tests/*.test.mjs`: BLOCKED. The project dependencies are not installed in this environment (`sql.js` and local `typescript` package cannot be resolved).
- `npm run typecheck`: NOT RUN; project dependencies are not installed.
- `npm run build`: NOT RUN; project dependencies are not installed.
- Browser interaction and Vercel deployment: NOT RUN.

No production-build or browser-test success is claimed.
