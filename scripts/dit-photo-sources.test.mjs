import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {loadTypescript} from './load-typescript.mjs';
import {assertIctBookGuide} from './dit-book-test-helpers.mjs';
const notes=JSON.parse(await fs.readFile('content/dit/photo-sources-20261130/notes.json','utf8'));
const manifest=JSON.parse(await fs.readFile('content/dit/photo-sources-20261130/manifest.json','utf8'));
test('photo source resources preserve page identity, printed exercises and known gaps',()=>{
 assert.equal(notes.length,9);assert.equal(new Set(notes.map(n=>n.id)).size,9);
 for(const n of notes){
  const d=manifest.documents.find(d=>n.id===`dit-${d.book}-chapter-${d.chapter}-textbook-pages`);
  assert.ok(d);assert.equal(n.chapterNumber,d.chapter);assert.equal(n.classSlug,'dit-intermediate');
  assert.equal(n.subjectSlug,`dit-${d.book==='ict'?'ict':'python'}`);
  assert.match(n.content,/not a newly authored textbook or an official PBTE publication/);
  assert.match(n.content,/Raw machine-extracted text/);
  const pageLinks=[...n.content.matchAll(/Read book page (\d+)/g)].map(m=>Number(m[1]));
  assert.deepEqual(pageLinks,d.pages);
  for(const m of n.content.matchAll(/#page=(\d+)/g))assert.ok(Number(m[1])>=1&&Number(m[1])<=d.count);
 }
 const p1=notes.find(n=>n.id==='dit-python-chapter-1-textbook-pages');
 assert.match(p1.content,/pages 35-39 are missing/);assert.match(p1.content,/book page 11 is out of focus/);
 assert.match(notes.find(n=>n.id==='dit-python-chapter-2-textbook-pages').content,/book page 46 is out of focus in both supplied copies/);
});
test('public downloads match reviewed PDFs and snapshots include all nine source resources',async()=>{
 const catalog=await loadTypescript('src/data/staticCatalog.ts');
 for(const n of notes){
  assert.equal(catalog.INITIAL_NOTES.find(row=>row.id===n.id)?.content,n.content);
  const d=manifest.documents.find(d=>n.pdfUrl.endsWith('/'+d.file));
  const bytes=await fs.readFile('public'+n.pdfUrl);assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
  assert.equal(createHash('sha256').update(bytes).digest('hex'),d.sha256);
 }
 for(let chapter=1;chapter<=7;chapter++){
  const pack=JSON.parse(await fs.readFile(`content/dit/ict-chapter-${chapter}.generated.json`,'utf8'));
  assertIctBookGuide(catalog.INITIAL_NOTES.find(row=>row.subjectSlug==='dit-ict'&&row.chapterNumber===chapter),pack);
 }
 const snapshot=await loadTypescript('src/data/academicResourceSnapshot.ts');
 assert.equal(snapshot.INITIAL_NOTES.filter(n=>notes.some(s=>s.id===n.id)).length,9);
});
