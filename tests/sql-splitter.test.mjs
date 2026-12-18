import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const source=readFileSync(new URL('../src/lib/sql.ts',import.meta.url),'utf8');
const js=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ES2022}}).outputText;
const mod=await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
test('SQL splitter keeps semicolons inside string literals',()=>{
 assert.deepEqual(mod.splitSqlStatements("INSERT INTO notes VALUES ('one; two'); SELECT * FROM notes;"),["INSERT INTO notes VALUES ('one; two')","SELECT * FROM notes"]);
});
test('SQL splitter respects quoted identifiers and comments',()=>{
 assert.deepEqual(mod.splitSqlStatements('CREATE TABLE "a;b"(id INTEGER); -- divider\nSELECT * FROM "a;b";'),['CREATE TABLE "a;b"(id INTEGER)','-- divider\nSELECT * FROM "a;b"']);
});
test('SQL splitter rejects unclosed quotes',()=>assert.throws(()=>mod.splitSqlStatements("SELECT 'unfinished"),/Unclosed SQL/));
test('sandbox statement allowlist blocks administrative and external database commands',()=>{
 assert.equal(mod.isAllowedSandboxStatement('CREATE TABLE t(id INTEGER)'),true);
 assert.equal(mod.isAllowedSandboxStatement('UPDATE t SET id=2'),true);
 assert.equal(mod.isAllowedSandboxStatement('ATTACH DATABASE \'x\' AS x'),false);
 assert.equal(mod.isAllowedSandboxStatement('PRAGMA foreign_keys=ON'),false);
 assert.equal(mod.isAllowedSandboxStatement('DROP TABLE t'),false);
});
