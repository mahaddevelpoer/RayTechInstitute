import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {loadTypescript} from './load-typescript.mjs';
import physics from '../content/related-studies-2027/chapters/physics-1.mjs';
import physics2 from '../content/related-studies-2027/chapters/physics-2.mjs';
import maths from '../content/related-studies-2027/chapters/mathematics-1.mjs';
import maths2 from '../content/related-studies-2027/chapters/mathematics-2.mjs';
import english from '../content/related-studies-2027/chapters/english-1.mjs';
import english2 from '../content/related-studies-2027/chapters/english-2.mjs';
import physicsPaper from '../content/related-studies-2027/papers/multan-physics-2026-g1.mjs';
import mathsPaper from '../content/related-studies-2027/papers/multan-mathematics-2026-g1.mjs';
const data=JSON.parse(await fs.readFile('content/related-studies-2027/generated.json','utf8'));
test('Physics solutions follow the actual retained exercise identifiers',()=>{
 const expected={short:['1.2','1.6','1.7','1.8'],crq:['1.2','1.4','1.10','1.12'],long:['1.1','1.2','1.3(a)','1.4','1.5'],numerical:['1.3','1.4','1.5','1.6','1.7']};
 for(const [group,numbers] of Object.entries(expected))assert.deepEqual(physics.exercises.filter(q=>q.group===group).map(q=>q.number),numbers);
 assert.deepEqual(physics.exerciseMcqs.map(q=>q[0]),['1.1','1.5','1.6','1.7','1.8','1.9','1.10','1.11','1.12','1.13','1.15']);
});
test('Maths keeps surviving BISE exercises and the different DIT selection',()=>{
 for(const [group,count] of [['Exercise 1.1',9],['Exercise 1.2',12],['Exercise 1.3',8],['Exercise 1.4',9],['Exercise 1.5',1]])assert.equal(maths.exercises.filter(q=>q.group===group).length,count);
 assert.ok(maths.exercises.filter(q=>q.courses.includes('dit')).every(q=>['Exercise 1.1','Exercise 1.2','Exercise 1.3'].includes(q.group)));
 assert.match(maths.exercises.find(q=>q.group==='Exercise 1.5').prompt,/eight/);
 assert.match(maths.notes,/roots-of-unity material/);
 assert.ok(!maths.ditNotes.includes('## BISE extension'));
});
test('Notes and exercises are separate resources and all answer keys are valid',()=>{
 for(const chapter of data.chapters){
  const notes=data.notes.filter(n=>n.classSlug===chapter.classSlug&&n.subjectSlug===chapter.subjectSlug&&n.chapterNumber===chapter.chapterNumber);
  assert.equal(notes.filter(n=>n.resourceKind==='notes').length,1);assert.equal(notes.filter(n=>n.resourceKind==='exercises').length,1);
  for(const n of notes)assert.match(n.content,/Choose your study section/);
 }
 assert.equal(new Set(data.mcqs.map(q=>q.id)).size,data.mcqs.length);
 for(const q of data.mcqs){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.correctIndex>=0&&q.correctIndex<4);assert.ok(q.explanation.length>30);}
 const physicsKey=data.mcqs.find(q=>q.question.includes('correctly reported area'));assert.equal(physicsKey.options[physicsKey.correctIndex],'267 cm²');assert.equal(Math.round(18.3*14.60),267);
 const total=3.197+0.068+13.9+3.28;assert.ok(Math.abs(total-20.445)<1e-10);assert.equal(total.toFixed(1),'20.4');
 const volume=Math.PI*1.22**2*5.35/4;assert.equal(volume.toFixed(1),'6.3');assert.match(physics.exercises.find(q=>q.group==='numerical'&&q.number==='1.5').answer,/6\.3 ± 0\.1/);
});
test('All generated documents have matching reviewed PDF bytes',async()=>{
 const manifest=JSON.parse(await fs.readFile('content/related-studies-2027/pdf-manifest.json','utf8'));
 for(const document of data.documents){const saved=manifest[document.key];assert.ok(saved);assert.equal(saved.contentSha256,document.contentSha256);const bytes=await fs.readFile('public/documents/related-studies-2027/'+document.key+'.pdf');assert.equal(bytes.length,saved.bytes);assert.equal(createHash('sha256').update(bytes).digest('hex'),saved.sha256);}
});
test('Historical papers retain identity, complete numbering and source caveats',()=>{
 for(const [paper,count,parts] of [[physicsPaper,17,43],[mathsPaper,20,47]]){
  assert.equal(paper.board,'BISE Multan');assert.equal(paper.year,2026);
  assert.deepEqual(paper.objective.map(q=>q[0]),Array.from({length:count},(_,i)=>i+1));
  const written=paper.sections.flatMap(s=>s.answers);assert.equal(written.length,parts);assert.equal(new Set(written.map(a=>a.number)).size,parts);
  const record=data.papers.find(p=>p.id===paper.id);assert.equal(record.resourceKind,'study-guide');assert.match(record.content,/not an official board marking scheme/);assert.ok(record.content.includes(paper.original));assert.match(record.content,/historical|Historical/);
 }
 assert.match(mathsPaper.sections.flatMap(s=>s.answers).find(a=>a.number==='3(vii)').answer,/conditional/);
 assert.match(mathsPaper.sections.flatMap(s=>s.answers).find(a=>a.number==='7(a)').answer,/no universal n/);
 assert.equal(Math.round(50*.5),25);assert.ok(Math.abs(Math.sqrt(2*6.67e-11*2e24/4e6)-8167.0068)<.01);
 assert.ok(Math.abs(500/(4*Math.PI*1e8)-3.978873577e-7)<1e-15);
});
test('English exercises preserve all numbered groups and writing word limits',()=>{
 for(const [group,count] of [['Reading and Critical Thinking A',8],['Reading and Critical Thinking B',10],['Vocabulary and Grammar A',5],['Vocabulary and Grammar B',10],['Vocabulary and Grammar C',5],['Vocabulary and Grammar D',5],['Vocabulary and Grammar E',10],['Oral Communication A',1],['Writing Skills',2]])assert.equal(english.exercises.filter(e=>e.group===group).length,count,group);
 assert.equal(english.exerciseMcqs.length,10);assert.deepEqual(english.reviewedFor,['bise2027']);
 for(const sample of english.writingSamples){const count=sample.text.split(/\s+/).filter(Boolean).length;assert.ok(count>=sample.min&&count<=sample.max,`${sample.label}: ${count} words`);}
 const output=data.notes.find(n=>n.id==='related-bise2027-english-ch1-exercises');assert.ok(output);assert.ok(!output.content.includes('undefined question'));assert.match(output.content,/valid|grammatical/);
});
test('Force and Motion excludes the deleted questions but keeps the one-dimensional part',()=>{
 const expected={short:['2.1','2.2','2.3','2.4','2.5','2.6','2.8'],crq:['2.1','2.2','2.5'],long:['2.1','2.2','2.4','2.5','2.6','2.8 (one dimension)'],numerical:['2.1','2.2','2.3','2.5','2.6','2.7','2.8','2.9']};
 for(const [group,numbers] of Object.entries(expected))assert.deepEqual(physics2.exercises.filter(e=>e.group===group).map(e=>e.number),numbers);
 assert.deepEqual(physics2.exerciseMcqs.map(q=>q[0]),['2.1','2.2','2.3','2.4','2.5','2.6','2.7','2.9']);
 assert.equal(156.8+19.6*8-4.9*8**2,0);assert.equal(800*.75/2,300);
 const answer=physics2.exercises.find(e=>e.group==='numerical'&&e.number==='2.5').answer;
 assert.match(answer,/10\.2 m/);assert.match(answer,/40\.8 m/);assert.match(answer,/opposite order/);
});
test('Functions chapter preserves both prescribed selections and explains invalid printed claims',()=>{
 assert.equal(maths2.exercises.filter(e=>e.group==='Exercise 2.1').length,10);
 assert.deepEqual(maths2.exercises.filter(e=>e.group==='Exercise 2.2').map(e=>e.number),['1','2','3']);
 const dit=data.notes.find(n=>n.id==='related-dit-mathematics-ch2-exercises');assert.ok(dit);assert.match(dit.content,/questions 1 and 2/);assert.ok(!dit.content.includes('Exercise 2.2 question 3'));
 assert.match(maths2.exercises.find(e=>e.group==='Exercise 2.1'&&e.number==='8').answer,/not valid as printed/);
 assert.match(maths2.exercises.find(e=>e.group==='Exercise 2.1'&&e.number==='9').answer,/not bijective/);
 assert.equal(40-10*1.5**2,17.5);assert.equal(40-10*1.7**2,11.100000000000001);
 for(const names of Object.values(maths2.diagrams))for(const name of names)assert.ok(name.endsWith('.svg'));
});
test('Youth unit covers the exercise groups and retains grammar qualifications and Urdu translation',async()=>{
 const counts={'Reading and Critical Thinking A':8,'Reading and Critical Thinking C':5,'Vocabulary and Grammar A':1,'Vocabulary and Grammar B':1,'Vocabulary and Grammar D':1,'Vocabulary and Grammar E':1,'Vocabulary and Grammar F':1,'Vocabulary and Grammar G':8,'Oral Communication':3,'Writing Skills':2};
 for(const [group,count] of Object.entries(counts))assert.equal(english2.exercises.filter(e=>e.group===group).length,count,group);
 assert.equal(english2.exerciseMcqs.length,15);assert.equal(english2.practice.length,25);
 assert.match(english2.exercises.find(e=>e.group==='Vocabulary and Grammar D').answer,/Non-finite/);
 assert.match(english2.exercises.find(e=>e.group==='Vocabulary and Grammar F').answer,/independence.*before event 1/);
 assert.match(english2.exercises.find(e=>e.group==='Writing Skills'&&e.number==='B').answer,/اپنے ساتھ انصاف/);
 for(const sample of english2.writingSamples){const length=sample.text.split(/\s+/).length;assert.ok(length>=sample.min&&length<=sample.max);}
 const {noteStructuredData}=await loadTypescript('src/utils/study-resource-seo.ts');
 for(const kind of ['notes','exercises']){const note=data.notes.find(n=>n.id===`related-bise2027-english-ch2-${kind}`);const schema=noteStructuredData(note,'Class 11','English','https://raytechinstitute.com/test/',[]);assert.deepEqual(schema['@graph'][0].inLanguage,kind==='exercises'?['en','ur']:['en']);}
});
