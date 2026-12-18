import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const source = readFileSync(new URL('../src/lib/validator.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 } }).outputText;
const mod = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
test('validator accepts matching rows independent of order when order is not required',()=>{
 const expected=[{id:1,name:'A'},{id:2,name:'B'}];
 assert.equal(mod.validateQueryResult([{id:2,name:'B'},{id:1,name:'A'}],expected).passed,true);
});
test('validator preserves duplicate row counts and NULL values',()=>{
 const expected=[{value:null},{value:'x'},{value:'x'}];
 assert.equal(mod.validateQueryResult([{value:'x'},{value:null},{value:'x'}],expected).passed,true);
 assert.equal(mod.validateQueryResult([{value:'x'},{value:null}],expected).passed,false);
});
test('validator can enforce order and required columns',()=>{
 const expected=[{n:1},{n:2}];
 assert.equal(mod.validateQueryResult([{n:2},{n:1}],expected,{orderSensitive:true}).passed,false);
 assert.equal(mod.validateQueryResult([{x:1},{x:2}],expected,{requiredColumns:['n']}).passed,false);
});
