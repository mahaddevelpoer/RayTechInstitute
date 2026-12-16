import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {loadTypescript} from './load-typescript.mjs';
const hash=x=>createHash('sha256').update(x).digest('hex');
const banks=JSON.parse(await fs.readFile('content/dit/book-answers/generated.json','utf8'));
const manifest=JSON.parse(await fs.readFile('content/dit/photo-sources-20261130/manifest.json','utf8'));
const {withDitBookAnswers}=await loadTypescript('src/data/ditBookAnswers.ts');

test('404 printed MCQs retain source keys, declared gaps and review flags without replacing quiz scores',async()=>{
 assert.equal(banks.reduce((n,b)=>n+b.mcqs.length,0),404);
 for(const bank of banks){
  assert.equal(bank.mcqSourceSha256,hash((await fs.readFile(`content/dit/book-answers/mcqs/${bank.key}.mjs`,'utf8')).replace(/\r\n/g,'\n')));
  const source=(await import(`../content/dit/book-answers/mcqs/${bank.key}.mjs`)).default;
  assert.equal(bank.mcqs.length,source.questions.length);
  for(const q of bank.mcqs){
   const original=source.questions.find(row=>row[0]===q.number);
   assert.equal(q.question,original[2]);assert.deepEqual(q.options,original[3]);
   assert.equal(q.printedKey,source.printedKey[q.number-1]);
   assert.equal(q.reviewRequired,source.keyIssues.includes(q.number));
   assert.equal(q.textSha256,hash(JSON.stringify({question:q.question,options:q.options,printedKey:q.printedKey})));
   assert.equal(q.correctOptionIndex,undefined);
   for(const ref of [...q.references,q.keyReference]){
    const image=manifest.images.find(i=>i.file===ref.image);
    assert.ok(image?.selected);assert.equal(image.sha256,ref.imageSha256);
    assert.equal(image.book,bank.book);assert.equal(image.chapter,bank.chapter);assert.equal(image.page,ref.printedPage);
    const doc=manifest.documents.find(d=>d.book===bank.book&&d.chapter===bank.chapter);
    assert.equal(doc.pages[ref.pdfPage-1],ref.printedPage);
   }
   assert.ok(bank.content.includes(`### Book MCQ ${q.number}. ${q.question}`));
  }
 }
 const python=banks.find(b=>b.key==='python-2');
 assert.deepEqual(python.missingMcqNumbers,[3]);assert.equal(python.mcqs.find(q=>q.number===3),undefined);
 for(const [key,n,letter] of [['ict-1',11,'c'],['ict-4',16,'b'],['ict-7',30,'b'],['python-1',40,'b']]){
  const q=banks.find(b=>b.key===key).mcqs.find(q=>q.number===n);
  assert.equal(q.printedKey,letter);assert.equal(q.reviewRequired,true);
 }
});

test('fifty-four ICT and Python long-answer mappings retain source passages and disclose partial coverage',async()=>{
 assert.equal(banks.reduce((n,b)=>n+b.longAnswers.length,0),54);
 for(const bank of banks){
  if(bank.longAnswers.length)assert.equal(bank.longSourceSha256,hash((await fs.readFile(`content/dit/book-answers/long/${bank.key}.mjs`,'utf8')).replace(/\r\n/g,'\n')));
  for(const a of bank.longAnswers){
   assert.ok(['mapped-source','partial-source'].includes(a.coverage));
   for(const note of a.notes)assert.ok(bank.content.includes(note));
   assert.ok(bank.examination.some(e=>e.number===a.number&&e.question===a.question));
   assert.ok(a.sections.length);
   for(const s of a.sections){
    assert.equal(hash(s.text),s.textSha256);assert.ok(bank.content.includes('> '+s.text));
    assert.ok(s.references.length);
    for(const ref of s.references){
     const image=manifest.images.find(i=>i.file===ref.image);
     assert.equal(image.sha256,ref.imageSha256);assert.equal(image.page,ref.printedPage);
     assert.equal(image.book,bank.book);assert.equal(image.chapter,bank.chapter);
    }
    if(s.id.startsWith('short:'))assert.equal(s.text,bank.rows.find(r=>r.number===Number(s.id.slice(6))).text);
   }
  }
 }
 const second=banks.find(b=>b.key==='ict-2');
 assert.deepEqual(second.longAnswers.map(a=>a.number),[1,2,3,4,5,6,7,8,9,10]);
 assert.equal(second.longAnswers.find(a=>a.number===7).coverage,'partial-source');
 assert.ok(second.content.split('## Textbook short questions')[0].includes('including 1 with partial source coverage'));
 assert.ok(second.content.includes('See Long Q7 in the preceding section. Its source coverage is partial.'));
 assert.ok(second.content.includes('See Long Q9 in the preceding section.'));
 assert.equal(second.content.includes('Full answer passage remains under source review.'),false);
 assert.match(second.longAnswers.find(a=>a.number===7).notes.join(' '),/does not explicitly explain their difference/);
 assert.equal(banks.flatMap(b=>b.longAnswers).filter(a=>a.coverage==='partial-source').length,2);
 for(const id of ['psu','power-c13']){
  const section=second.longAnswers.find(a=>a.number===10).sections.find(s=>s.id===id);
  assert.deepEqual(section.references.map(r=>r.printedPage),id==='psu'?[43,44]:[40,41]);
 }
 const third=banks.find(b=>b.key==='ict-3');
 assert.deepEqual(third.longAnswers.map(a=>a.number),[1,2,3,4,5,6]);
 assert.equal(third.pending,5);
 assert.equal(third.rows.find(r=>r.number===18).text,null);
 assert.deepEqual(third.longAnswers.find(a=>a.number===6).sections.find(s=>s.id==='whiteboard').references.map(r=>r.printedPage),[60]);
 assert.deepEqual(third.longAnswers.find(a=>a.number===5).sections.find(s=>s.id==='impact').references.map(r=>r.printedPage),[58]);
 assert.ok(third.longAnswers.find(a=>a.number===5).notes.some(n=>n.includes('not reconstructed')));
 const fourth=banks.find(b=>b.key==='ict-4');
 assert.deepEqual(fourth.longAnswers.map(a=>a.number),[1,2,3,4,5,6]);
 assert.equal(fourth.pending,6);
 assert.deepEqual(fourth.longAnswers.find(a=>a.number===6).sections.filter(s=>s.id.startsWith('cloud-')).flatMap(s=>s.references.map(r=>r.printedPage)),[74,74,74,75,75]);
 assert.equal(fourth.rows.find(r=>r.number===22).text,null);
 assert.equal(banks.find(b=>b.key==='ict-6').longAnswers.find(a=>a.number===3).coverage,'partial-source');
 assert.equal(banks.find(b=>b.key==='ict-7').longAnswers.length,10);
 const fifth=banks.find(b=>b.key==='ict-5');
 assert.deepEqual(fifth.longAnswers.map(a=>a.number),[1,2,3,4,5,6,7,8,9,10]);
 assert.equal(fifth.rows.find(r=>r.number===22).text,null);assert.equal(fifth.pending,1);
 assert.equal(fifth.longAnswers.find(a=>a.number===3).sections.length,12);
 const maintenance=fifth.longAnswers.find(a=>a.number===10);
 assert.equal(maintenance.sections.filter(s=>s.id.startsWith('utility-')).length,14);
 assert.equal(maintenance.sections.filter(s=>s.id.startsWith('maintenance-')).length,8);
 assert.deepEqual(maintenance.sections.find(s=>s.id==='utility-antivirus').references.map(r=>r.printedPage),[99,100]);
});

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
   if(row.text===null){
    assert.ok(row.revision.parts.length);
    for(const part of row.revision.parts){
     assert.equal(hash(part.text),part.textSha256);
     assert.ok(bank.content.includes('> '+part.text));
     assert.deepEqual(part.references.map(r=>r.printedPage),part.pages);
    }
   }
   for(const r of [...row.references,...(row.revision?.parts.flatMap(p=>p.references)??[])]){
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


test('both visible Python examination questions have complete readable passage mappings while missing Chapter 1 stays unresolved',()=>{
 const first=banks.find(b=>b.key==='python-1'),second=banks.find(b=>b.key==='python-2');
 assert.deepEqual(first.missingPages,[35,36,37,38,39]);assert.equal(first.examination.length,0);assert.equal(first.longAnswers.length,0);
 assert.deepEqual(second.examination.map(q=>q.number),[1,2]);assert.deepEqual(second.longAnswers.map(q=>q.number),[1,2]);
 assert.ok(second.longAnswers.every(a=>a.coverage==='mapped-source'));assert.equal(second.reviewedOn,'2026-12-04');
 const verify=second.longAnswers[1].sections.find(s=>s.id==='verify');assert.deepEqual(verify.references.map(r=>r.printedPage),[41,42]);
 assert.ok(second.longAnswers[0].sections.some(s=>s.id==='short:3'&&s.notes.some(n=>n.includes('CPython'))));
 assert.ok(second.longAnswers[1].notes.some(n=>n.includes('browser compiler')));
 assert.equal(second.longAnswers.flatMap(a=>a.sections.flatMap(s=>s.references)).some(r=>r.printedPage===46),false);
 assert.ok(!second.content.includes('Full answer passage remains under source review.'));
});
