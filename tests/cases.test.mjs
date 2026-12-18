import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import initSqlJs from "sql.js";

const source = readFileSync(new URL("../src/lib/cases.ts", import.meta.url), "utf8");
const seeds = [...source.matchAll(/seed:`([\s\S]*?)`/g)].map((x) => x[1]);
const solutions = [...source.matchAll(/solution:"([^\"]+)"/g)].map((x) => x[1]);
const suspects = [...source.matchAll(/suspect:"([^\"]+)"/g)].map((x) => x[1]);

test("all ten case datasets and solution queries execute and return evidence", async () => {
  const wasmPath = fileURLToPath(
    new URL("../node_modules/sql.js/dist/sql-wasm.wasm", import.meta.url)
  );
  const wasmBinary = readFileSync(wasmPath);
  const SQL = await initSqlJs({ wasmBinary });

  assert.equal(seeds.length, 10);
  assert.equal(solutions.length, 10);
  assert.equal(suspects.length, 10);

  for (let i = 0; i < 10; i++) {
    const db = new SQL.Database();
    try {
      db.run(seeds[i]);
      const out = db.exec(solutions[i]);
      assert.ok(out.length > 0, `case ${i + 1} solution returns a result set`);
      assert.ok(out[0].values.length > 0, `case ${i + 1} has evidence`);
      assert.ok(
        JSON.stringify(out[0].values).toLowerCase().includes(suspects[i].toLowerCase()),
        `case ${i + 1} solution exposes its configured target`
      );
    } finally {
      db.close();
    }
  }
});

test("each case has a distinct id and seed SQL is not empty", () => {
  const ids = [...source.matchAll(/id:"([^"]+)"/g)].map((x) => x[1]);
  assert.equal(ids.length, 10);
  assert.equal(new Set(ids).size, 10);
  assert.ok(seeds.every((s) => s.includes("CREATE TABLE")));
});

test("WASM copy script targets public/sql-wasm.wasm", () => {
  const script = readFileSync(new URL("../scripts/copy-wasm.mjs", import.meta.url), "utf8");
  assert.match(script, /sql-wasm\.wasm/);
  assert.match(script, /public/);
});