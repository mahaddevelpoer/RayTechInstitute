import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {loadTypescript} from './load-typescript.mjs';
const hash=value=>createHash('sha256').update(value).digest('hex');
const dir='artifacts/dit-book-wording-20261130';
const before=JSON.parse(await fs.readFile(dir+'/catalog-before.json','utf8'));
const banks=JSON.parse(await fs.readFile('content/dit/book-answers/generated.json','utf8'));
const catalog=await loadTypescript('src/data/staticCatalog.ts');
const expected=new Set(banks.map(b=>b.noteId));
// Hosting optimization changes the displayed size of this source resource only.
expected.add('dit-python-chapter-2-textbook-pages');
const changed=[];const counts={};
for(const [key,rows] of Object.entries(before)){
 const after=catalog[key];counts[key]=after.length;assert.equal(after.length,rows.length);
 for(const row of rows){
  const current=after.find(r=>r.id===row.id);assert.ok(current,`Lost ${row.id}`);
  if(hash(JSON.stringify(current))!==row.sha256){
   assert.equal(key,'INITIAL_NOTES');assert.ok(expected.has(row.id),`Unexpected change: ${row.id}`);changed.push(row.id);
  }
 }
}
assert.equal(changed.length,10);
const images=new Map(banks.flatMap(b=>[
 ...b.rows.flatMap(r=>r.references),
 ...b.mcqs.flatMap(q=>[...q.references,q.keyReference]),
 ...b.longAnswers.flatMap(a=>a.sections.flatMap(s=>s.references)),
].map(ref=>[ref.image,ref.imageSha256])));
for(const [name,sha] of images){
 const file=path.join('C:/Users/HP/Downloads/Video/Upgrades/ict ch-1/Images',name);
 assert.equal(hash(await fs.readFile(file)),sha,`Original image changed: ${name}`);
}
if(process.argv.includes('--staged'))for(const bank of banks){
 const bytes=execFileSync('git',['show',':public'+bank.pdfUrl]);
 assert.equal(hash(bytes),bank.pdfSha256,`Staged PDF bytes changed: ${bank.key}`);
}
const receipt={scope:'Compare against catalog captured before this local batch',changedNotes:changed,counts,
 originalAnswerPhotoFilesChecked:images.size,originalAnswerPhotosUnchanged:true,unrelatedCatalogRowsUnchanged:true,
 ...(process.argv.includes('--staged')?{stagedPdfByteChecks:9}:{}),productionWrites:0};
await fs.writeFile(dir+'/catalog-integrity.json',JSON.stringify(receipt,null,2)+'\n');
console.log(JSON.stringify(receipt));
