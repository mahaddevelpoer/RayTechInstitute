import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
import {transform} from 'esbuild';
import assert from 'node:assert/strict';
async function evaluate(source){const code=(await transform(source,{loader:'ts',format:'cjs'})).code;const context={module:{exports:{}}};vm.runInNewContext(code,context);return context.module.exports;}
const before=await evaluate(execFileSync('git',['show',(process.argv[2]||'HEAD')+':src/data/academicResourceSnapshot.ts'],{encoding:'utf8',maxBuffer:50*1024*1024}));
const after=await evaluate(await fs.readFile('src/data/academicResourceSnapshot.ts','utf8'));
const reviewed=JSON.parse(await fs.readFile('content/related-studies-2027/generated.json','utf8'));
const collections={INITIAL_CLASSES:'classes',INITIAL_SUBJECTS:'subjects',INITIAL_CHAPTERS:'chapters',INITIAL_NOTES:'notes',INITIAL_MCQS:'mcqs',INITIAL_PAST_PAPERS:'papers',INITIAL_GAZETTES:'gazettes'};
const checks={};
for(const [key,source] of Object.entries(collections)){
 const incoming=new Map((reviewed[source]||[]).map(r=>[r.id,r]));const current=new Map(after[key].map(r=>[r.id,r]));const previous=new Map(before[key].map(r=>[r.id,r]));
 for(const old of before[key]){assert.ok(current.has(old.id),`Removed existing ${key}: ${old.id}`);if(!incoming.has(old.id))assert.equal(JSON.stringify(current.get(old.id)),JSON.stringify(old),`Changed unrelated ${key}: ${old.id}`);}
 for(const row of after[key])if(!previous.has(row.id))assert.ok(incoming.has(row.id),`Unexpected new ${key}: ${row.id}`);
 checks[key]={before:before[key].length,after:after[key].length,additions:after[key].filter(r=>!previous.has(r.id)).length};
}
await fs.mkdir('artifacts/related-studies-authoring-20261129',{recursive:true});await fs.writeFile('artifacts/related-studies-authoring-20261129/snapshot-checks.json',JSON.stringify(checks,null,2)+'\n');console.log(JSON.stringify(checks));
