import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {loadTypescript} from './load-typescript.mjs';
const hash=x=>createHash('sha256').update(x).digest('hex');
const banks=JSON.parse(await fs.readFile('content/dit/book-answers/generated.json','utf8'));
const manifest=JSON.parse(await fs.readFile('content/dit/photo-sources-20261130/manifest.json','utf8'));
const {withDitBookAnswers}=await loadTypescript('src/data/ditBookAnswers.ts');

test('255 complete quotations are pinned to reviewed images and missing wording stays pending',async()=>{
 assert.equal(banks.length,9);assert.equal(banks.reduce((n,b)=>n+b.ready,0),255);
 assert.equal(banks.reduce((n,b)=>n+b.pending,0),19);
 for(const bank of banks){
  assert.equal(bank.bankSha256,hash((await fs.readFile(`content/dit/book-answers/${bank.key}.mjs`,'utf8')).replace(/\r\n/g,'\n')));
  assert.equal(bank.ready,bank.rows.filter(r=>r.text!==null).length);
  assert.equal(bank.pending,bank.rows.filter(r=>r.text===null).length);
  for(const row of bank.rows){
   assert.equal(row.status,row.text===null?'needs-complete-source':'visually-transcribed');
   if(row.text===null){assert.equal(row.textSha256,undefined);assert.ok(row.notes.length);}
   else {assert.equal(hash(row.text),row.textSha256);assert.ok(bank.content.includes('> '+row.text));}
   for(const r of row.references){
    const image=manifest.images.find(p=>p.file===r.image);
    assert.ok(image.selected);assert.equal(image.page,r.printedPage);assert.equal(image.sha256,r.imageSha256);
    assert.equal(image.book,bank.book);assert.equal(image.chapter,bank.chapter);
    const doc=manifest.documents.find(d=>d.book===bank.book&&d.chapter===bank.chapter);
    assert.equal(doc.pages[r.pdfPage-1],r.printedPage);assert.ok(r.url.endsWith('#page='+r.pdfPage));
   }
  }
  const bytes=await fs.readFile('public'+bank.pdfUrl);
  assert.equal(bytes.subarray(0,5).toString(),'%PDF-');assert.equal(bytes.length,bank.pdfBytes);assert.equal(hash(bytes),bank.pdfSha256);
 }
 assert.deepEqual(banks.find(b=>b.key==='python-1').missingPages,[35,36,37,38,39]);
 assert.deepEqual(banks.find(b=>b.key==='python-2').rows.find(r=>r.number===30).references.map(r=>r.printedPage),[76,77]);
});

test('catalog gives all nine existing guides source answers first and preserves separate original practice',async()=>{
 const catalog=await loadTypescript('src/data/staticCatalog.ts');
 const snapshot=await loadTypescript('src/data/academicResourceSnapshot.ts');
 for(const bank of banks){
  const note=catalog.INITIAL_NOTES.find(n=>n.id===bank.noteId);
  assert.ok(note);assert.ok(note.content.startsWith(bank.content));
  assert.equal(note.pdfUrl,bank.pdfUrl);assert.equal(note.actionButtonUrl,bank.pdfUrl);
  assert.match(note.content,/not word-for-word textbook quotations/);
  assert.ok(note.content.includes('Download the original explanatory study guide'));
  assert.ok(note.content.indexOf('## Textbook short questions')<note.content.indexOf('## RayTech explanations'));
  assert.equal(withDitBookAnswers(note),note);
  const indexed=snapshot.INITIAL_NOTES.find(n=>n.id===note.id);
  assert.ok(indexed);assert.equal(indexed.pdfUrl,note.pdfUrl);assert.equal(indexed.lastUpdated,note.lastUpdated);
 }
 const source=catalog.INITIAL_NOTES.find(n=>n.id==='dit-ict-chapter-1-textbook-pages');
 assert.equal(withDitBookAnswers(source),source);
 for(const note of [{id:'x',classSlug:'11th-class',subjectSlug:'dit-ict',chapterNumber:1},{id:'y',classSlug:'dit-intermediate',subjectSlug:'dit-os',chapterNumber:1},{id:'z',classSlug:'dit-intermediate',subjectSlug:'dit-python',chapterNumber:3}])assert.equal(withDitBookAnswers(note),note);
});
