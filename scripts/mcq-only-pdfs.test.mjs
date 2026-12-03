import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {questionFingerprint} from './dit-bank-integrity.mjs';
const {banks}=JSON.parse(await fs.readFile('artifacts/mcq-only-20261203/source.json','utf8'));
const manifest=JSON.parse(await fs.readFile('content/mcq-only/pdf-manifest.json','utf8'));
test('all six books and all 44 chapter downloads preserve the exact source questions and answer identities',async()=>{
 assert.equal(manifest.length,6);assert.equal(manifest.reduce((n,b)=>n+b.chapterPdfs.length,0),44);
 for(const source of banks){const b=manifest.find(b=>b.id===source.id);assert.ok(b);const questions=source.modules.flatMap(m=>m.questions);assert.equal(b.questions,questions.length);assert.equal(b.questionSha256,questionFingerprint(questions));
  for(const file of [b,...b.chapterPdfs]){const bytes=await fs.readFile('public'+file.url);assert.equal(bytes.subarray(0,5).toString(),'%PDF-');assert.equal(bytes.length,file.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),file.sha256);assert.ok(file.pages>0,file.url);}
  for(const module of source.modules){const file=b.chapterPdfs.find(c=>c.number===module.number);assert.equal(file.storedChapterNumber,module.storedChapterNumber);assert.equal(file.questions,module.questions.length);assert.equal(new Set(module.printOrder).size,module.questions.length);assert.deepEqual([...module.printOrder].sort(),module.questions.map(q=>q.id).sort());}
 }
});
test('Class 11 keeps 400 current practice questions and 60 retained exercise MCQs without introducing ambiguous keys',()=>{
 const b=manifest.find(b=>b.id==='class11-computer');assert.equal(b.questions,460);assert.equal(b.practiceQuestions,400);assert.equal(b.exerciseQuestions,60);
 const source=banks.find(b=>b.id==='class11-computer');assert.equal(source.modules.flatMap(m=>m.questions).filter(q=>q.exerciseNumber).length,60);
 assert.ok(source.modules.flatMap(m=>m.questions).every(q=>q.options.length===4&&new Set(q.options).size===4&&q.options[q.correctIndex]));
});
test('MCQ print templates have no notes, explanatory answer sections or study-scope introductions',async()=>{
 const printer=await fs.readFile('scripts/print-mcq-only-pdfs.mjs','utf8');assert.doesNotMatch(printer,/q\.explanation|Attempt the questions first|Course alignment|Explained answer key/);
 const data=JSON.parse(await fs.readFile('content/class11-computer-2027/generated.json','utf8'));const old=data.documents.find(d=>d.key==='400-mcq-bank');assert.equal((old.content.match(/Correct answer:/g)||[]).length,400);assert.doesNotMatch(old.content,/Explained answer key|Exam scope|Source: supplied book/);
});
