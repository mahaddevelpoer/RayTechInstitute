import test from 'node:test';
import assert from 'node:assert/strict';
import chapter from '../content/related-studies-2027/chapters/physics-3.mjs';
test('Circular Motion preserves every retained exercise label without applying an example cut to other question groups',()=>{
 const groups={short:[1,2,4,5,7,9],crq:[1,3,4,7,9,10],long:[1,2,3,4,5,6,7],numerical:[1,2,4,6,7,8,9]};
 for(const [group,numbers]of Object.entries(groups))assert.deepEqual(chapter.exercises.filter(q=>q.group===group).map(q=>q.number),numbers.map(n=>`3.${n}`));
 assert.deepEqual(chapter.exerciseMcqs.map(q=>q[0]),[1,2,3,4,5,7,10].map(n=>`3.${n}`));
 for(const q of chapter.exercises)assert.ok(!chapter.excluded[q.group].includes(q.number));
 assert.equal(chapter.practice.length,30);assert.deepEqual(chapter.reviewedFor,['bise2027']);
 assert.match(chapter.scope,/not certified for PBTE DIT/);
});
test('Retained numerical answers satisfy the intended physical models and source rounding',()=>{
 const close=(value,expected,tolerance=1e-9)=>assert.ok(Math.abs(value-expected)<=tolerance,`${value} versus ${expected}`);
 close(2.5/3.8e8,6.578947368421053e-9,1e-20);
 close((108/3.6)/(.60/2),100);close(100/(2*Math.PI),15.915494309189533);
 const bottomSpeed=Math.sqrt((35.6-.5*9.8)*.5/.5);close(.5*bottomSpeed**2/.5+.5*9.8,35.6);close(bottomSpeed,5.54,.01);
 close((2/5)*200*(.60/2)**2,7.2);close(Math.sqrt(3.986e14/6.60e6)/1000,7.77,.01);
 close(20*.5**2,5);close(10/2,5);
 close(2*Math.PI*Math.sqrt(6.4e6/9.8)/60,84.6,.1);
 assert.match(chapter.exercises.find(q=>q.group==='numerical'&&q.number==='3.6').answer,/uniform solid sphere/);
 assert.match(chapter.exercises.find(q=>q.group==='long'&&q.number==='3.4').answer,/not launch time/);
});
test('Derivation qualifications distinguish tangential acceleration, apparent weight and axial momentum',()=>{
 const answer=(group,number)=>chapter.exercises.find(q=>q.group===group&&q.number===number).answer;
 assert.match(answer('long','3.7'),/tangential acceleration/);assert.match(answer('long','3.7'),/α = 0.*nonzero a_c/);
 assert.match(answer('long','3.2'),/axis component/);assert.match(answer('crq','3.4'),/actual gravitational field.*not zero/);
 assert.match(answer('long','3.6'),/not the creation of a new gravitational field/);
 assert.ok(chapter.practice.every(q=>!/(gyroscope|flywheel)/i.test(q.join(' '))));
});
