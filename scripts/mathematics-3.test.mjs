import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import chapter from '../content/related-studies-2027/chapters/mathematics-3.mjs';
const answer=(group,number)=>chapter.exercises.find(q=>q.group===group&&q.number===number).answer;
test('Quadratics includes all retained Exercise 3.1 groups and ten subparts of Exercise 3.2 Q1',()=>{
 assert.deepEqual(chapter.exercises.filter(q=>q.group==='Exercise 3.1').map(q=>q.number),['1','2','3',...['i','ii','iii','iv','v','vi','vii','viii'].map(n=>`4(${n})`)]);
 assert.deepEqual(chapter.exercises.filter(q=>q.group==='Exercise 3.2').map(q=>q.number),['i','ii','iii','iv','v','vi','vii','viii','ix','x'].map(n=>`1(${n})`));
 assert.deepEqual(chapter.reviewedFor,['bise2027']);assert.equal(chapter.practice.length,30);assert.equal(chapter.exerciseMcqs.length,0);
 assert.match(chapter.scope,/questions 2-7 are excluded/);
});
test('Inverse answers retain the supplied restricted and open domains',()=>{
 const text=answer('Exercise 3.1','3');
 for(const term of ['[71,∞)','[5,∞)','(−5,∞)','(−∞,−5)','(−∞,−4)'])assert.ok(text.includes(term));
 assert.equal(3*5**2-2*5+6,71);
 for(const x of [5,6,10])assert.ok(Math.abs((1+Math.sqrt(3*(3*x*x-2*x+6)-17))/3-x)<1e-10);
 assert.match(answer('Exercise 3.2','1(iv)'),/a = b/);assert.match(answer('Exercise 3.2','1(iv)'),/s = 0/);
 assert.match(answer('Exercise 3.2','1(v)'),/no solution/);assert.match(answer('Exercise 3.2','1(ix)'),/extraneous/);
});
test('Original graph resource contains six labelled plots and the source decimal constant',async()=>{
 const svg=await fs.readFile('public/images/related-studies-2027/quadratic-exercise-3-1-q2.svg','utf8');
 assert.match(svg,/8\.3/);assert.match(svg,/25|6\.25/);
 for(const part of ['(i)','(ii)','(iii)','(iv)','(v)','(vi)'])assert.ok(svg.includes(part));
 assert.deepEqual(chapter.diagrams['Exercise 3.1:2'],['quadratic-exercise-3-1-q2.svg']);
 assert.match(answer('Exercise 3.1','2'),/−8\.3/);
});
