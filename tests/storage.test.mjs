import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const source = readFileSync(new URL('../src/lib/storage.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const mod = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

test('version 2 progress migrates to version 3 with safe defaults', () => {
  const migrated = mod.validateState({ version: 2, score: 20, profile: { name: 'Detective' }, clues: [] });
  assert.equal(migrated.version, 3);
  assert.equal(migrated.score, 20);
  assert.deepEqual(migrated.generatedCases, []);
  assert.deepEqual(migrated.dailyClaims, []);
});

test('invalid generated case records and invalid board links are rejected', () => {
  const safe = mod.validateState({ version: 3, generatedCases: [{ id: 'not-generated', seed: 'x', suspect: 'x' }], links: [{ id: 'x', caseId: 'c', from: 'same', to: 'same' }] });
  assert.equal(safe.generatedCases.length, 0);
  assert.equal(safe.links.length, 0);
});

test('XP claims cannot be awarded twice', () => {
  const once = mod.awardOnce(mod.initialState, 'case:alpha', 100);
  const twice = mod.awardOnce(once, 'case:alpha', 100);
  assert.equal(once.score, 100);
  assert.equal(twice.score, 100);
  assert.equal(twice.xpClaims.length, 1);
});

test('daily streak increments only on consecutive local calendar days', () => {
  const dayOne = new Date(2026, 11, 17, 23, 30);
  const dayTwo = new Date(2026, 11, 18, 8, 0);
  const dayFour = new Date(2026, 11, 20, 8, 0);
  const first = mod.updateStreak(mod.initialState, dayOne);
  const second = mod.updateStreak(first, dayTwo);
  const fourth = mod.updateStreak(second, dayFour);
  assert.equal(first.streak.days, 1);
  assert.equal(second.streak.days, 2);
  assert.equal(fourth.streak.days, 1);
});
