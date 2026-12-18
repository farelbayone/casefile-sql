import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import initSqlJs from 'sql.js';
import { fileURLToPath } from 'node:url';

const source = readFileSync(new URL('../src/lib/generator.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const mod = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

test('generator is deterministic for a fixed seed and difficulty', () => {
  const a = mod.generateCase('daily-seed-2026-12-18', 'HARD');
  const b = mod.generateCase('daily-seed-2026-12-18', 'HARD');
  assert.equal(a.id, b.id);
  assert.equal(a.seed, b.seed);
  assert.equal(a.suspect, b.suspect);
  assert.equal(a.solution, b.solution);
});

test('different seeds create different datasets and case identifiers', () => {
  const a = mod.generateCase('random-seed-alpha', 'MEDIUM');
  const b = mod.generateCase('random-seed-beta', 'MEDIUM');
  assert.notEqual(a.id, b.id);
  assert.notEqual(a.seed, b.seed);
  assert.match(a.seed, /CREATE TABLE personnel/);
  assert.match(a.seed, /CREATE TABLE access_events/);
  assert.match(a.solution, /JOIN access_events/);
});

test('all difficulty settings map to the expected campaign labels', () => {
  assert.equal(mod.generateCase('x1', 'EASY').difficulty, 'ROOKIE');
  assert.equal(mod.generateCase('x2', 'MEDIUM').difficulty, 'INTERMEDIATE');
  assert.equal(mod.generateCase('x3', 'HARD').difficulty, 'ADVANCED');
  assert.equal(mod.generateCase('x4', 'EXPERT').difficulty, 'EXPERT');
});

test('daily seed is stable for the same local date', () => {
  const date = new Date(2026, 11, 18, 12, 0, 0);
  assert.equal(mod.dailySeed(date), mod.dailySeed(new Date(2026, 11, 18, 22, 0, 0)));
  assert.notEqual(mod.dailySeed(date), mod.dailySeed(new Date(2026, 11, 19, 0, 1, 0)));
});

test('generated SQLite datasets execute and the solution exposes the generated target', async () => {
  const SQL = await initSqlJs({ locateFile: file => fileURLToPath(new URL(`../node_modules/sql.js/dist/${file}`, import.meta.url)) });
  for (let i = 0; i < 20; i++) {
    const generated = mod.generateCase(`sql-execution-${i}`, ['EASY', 'MEDIUM', 'HARD', 'EXPERT'][i % 4]);
    const db = new SQL.Database();
    try {
      db.run(generated.seed);
      const output = db.exec(generated.solution);
      assert.ok(output.length > 0, `generated case ${i} returns a result set`);
      assert.equal(output[0].values.length, 1, `generated case ${i} returns exactly one target row`);
      assert.ok(JSON.stringify(output[0].values).toLowerCase().includes(generated.suspect.toLowerCase()));
    } finally { db.close(); }
  }
});
