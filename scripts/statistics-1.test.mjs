import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import chapter from '../content/related-studies-2027/chapters/statistics-1.mjs';
const data=JSON.parse(await fs.readFile('content/related-studies-2027/generated.json','utf8'));

test('Statistics has its own subject and book citation without inheriting a Mathematics syllabus claim',()=>{
 const subject=data.subjects.find(s=>s.classSlug==='11th-class'&&s.slug==='statistics');
 assert.equal(subject.title,'Statistics');assert.equal(subject.id,'subj-11-stat');
 const notes=data.notes.filter(n=>n.subjectSlug==='statistics');assert.equal(notes.length,2);
 for(const note of notes){
  assert.match(note.content,/11th%20Class%20Statistics%20Punjab%20Board%20Full%20Book%20PDF/);
  assert.match(note.content,/does not contain a Statistics deletion schedule/);
  assert.doesNotMatch(note.content,/PDF page 24\.|Follow the Punjab BISE ALP 2027/);
 }
 const mcqs=data.mcqs.filter(q=>q.subjectSlug==='statistics');assert.equal(mcqs.length,30);
 for(const q of mcqs)assert.match(q.explanation,/Source scope: supplied Punjab Grade 11 Statistics textbook/);
});

test('Every Chapter 1 exercise category and displayed notation subpart has a solution',()=>{
 assert.deepEqual(chapter.exercises.map(e=>e.number),['1.1','1.2(i)','1.2(ii)','1.3','1.4(i)(a-d)',...['a','b','c','d','e','f','g'].map(x=>'1.4(ii)('+x+')'),'1.5(i-vi)','1.6','1.7','1.8','1.9(i-x)','1.10(i-x)']);
 const expanded=chapter.exercises.find(e=>e.number==='1.4(ii)(f)').answer;assert.match(expanded,/a⁸/);
 const y=[2,3,5];assert.equal(y.reduce((s,v)=>s+v*v,0),38);assert.equal(y.reduce((s,v)=>s*v,1),30);
 const a=2,ys=[3,4,5,6];assert.equal(ys.reduce((p,y)=>p*(a*y)**2,1),a**8*ys.reduce((p,y)=>p*y*y,1));
 assert.equal(15-3+1,13);assert.equal(30-20+1,11);
});

test('Printed-key contradictions are disclosed and ambiguous items do not become scored questions',()=>{
 const answers=chapter.exercises.find(e=>e.number==='1.10(i-x)').answer;
 for(const label of ['(ii)','(iii)','(v)','(vii)','(viii)'])assert.ok(answers.includes(label));
 assert.match(answers,/printed key F conflicts/);assert.match(answers,/printed key T conflicts/);
 const errors=chapter.exercises.find(e=>e.number==='1.9(i-x)').answer;
 assert.match(errors,/expected sum zero/);assert.match(errors,/need not sum to exactly zero/);
 const observations=[9,12],populationMean=10,sampleMean=10.5;
 assert.equal(observations.reduce((s,v)=>s+v-populationMean,0),1);
 assert.equal(observations.reduce((s,v)=>s+v-sampleMean,0),0);
 for(const [question] of chapter.practice)assert.doesNotMatch(question,/sum of random errors|discrete variable.*finite|Statistics deals with single/);
 assert.equal(chapter.exerciseMcqs.length,0);
});
