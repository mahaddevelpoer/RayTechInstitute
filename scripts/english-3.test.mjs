import test from 'node:test';
import assert from 'node:assert/strict';
import chapter from '../content/related-studies-2027/chapters/english-3.mjs';
test('Bird unit covers all source exercise groups, including every phrase and writing task',()=>{
 const counts={'Pre-reading':5,'While-reading':4,'Reading and Critical Thinking A':10,'Reading and Critical Thinking C':2,'Reading and Critical Thinking D':2,'Reading and Critical Thinking E':2,'Reading and Critical Thinking F':2,'Reading and Critical Thinking G':2,'Reading and Critical Thinking H':2,'Vocabulary and Grammar A':1,'Vocabulary and Grammar B':1,'Vocabulary and Grammar C':3,'Vocabulary and Grammar D':4,'Vocabulary and Grammar G':6,'Vocabulary and Grammar H':6,'Oral Communication':2,'Writing Skills':2};
 for(const [group,count]of Object.entries(counts))assert.equal(chapter.exercises.filter(e=>e.group===group).length,count,group);
 assert.equal(chapter.exercises.length,56);assert.equal(chapter.exerciseMcqs.length,18);assert.equal(chapter.practice.length,30);
 for(const sample of chapter.writingSamples){const count=sample.text.split(/\s+/).length;assert.ok(count>=sample.min&&count<=sample.max);}
 assert.deepEqual(chapter.reviewedFor,['bise2027']);assert.deepEqual(chapter.bookPages,[25,41]);
});
test('Ambiguous source items are explained and independent scoring does not reproduce their unsupported keys',()=>{
 for(const id of ['Grammar E1','Grammar E3','Grammar E4'])assert.match(chapter.exerciseMcqs.find(q=>q[0]===id)[2],/Review required/);
 assert.match(chapter.exerciseMcqs.find(q=>q[0]==='Grammar E4')[3],/not part of this poem/);
 assert.ok(chapter.notes.includes('1830'));assert.match(chapter.references.join(' '),/emilydickinsonmuseum/);
 assert.match(chapter.notes,/Softness is not uniquely human/);
 assert.ok(chapter.practice.every(q=>new Set([q[1],...q[2]]).size===4));
 const compounds=chapter.exercises.find(e=>e.group==='Vocabulary and Grammar G'&&e.number==='2');assert.match(compounds.answer,/both adverbial/);
 const roleplay=chapter.exercises.find(e=>e.group==='Oral Communication'&&e.number==='B');assert.match(roleplay.answer,/not historical/);
});
