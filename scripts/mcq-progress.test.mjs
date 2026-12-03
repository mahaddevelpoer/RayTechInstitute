import test from 'node:test';
import assert from 'node:assert/strict';
import {loadTypescript} from './load-typescript.mjs';
const {emptyTopicProgress,encodeTopicProgress,restoreTopicProgress,seededTopicAttempt,mcqProgressKey,MCQ_PROGRESS_TTL}=await loadTypescript('src/utils/mcq-progress.ts');
const questions=Array.from({length:12},(_,i)=>({id:`question-${i}`,classSlug:'grade',subjectSlug:'subject',chapterNumber:1,question:`Question ${i}`,options:['Alpha','Beta','Gamma','Delta'],correctIndex:i%4,explanation:'Source explanation.'}));
test('device progress preserves a shuffled attempt and confirmed answers without storing question content',()=>{
 const p=emptyTopicProgress();p.mode='test';p.test={position:2,seed:1234,answers:{},confirmed:{}};
 const attempt=seededTopicAttempt(questions,p.test.seed);
 for(const q of attempt.slice(0,2)){p.test.answers[q.id]=q.correctIndex;p.test.confirmed[q.id]=true;}
 p.test.answers[attempt[2].id]=1;
 const raw=encodeTopicProgress(p,questions,1000),restored=restoreTopicProgress(raw,questions,1001);
 assert.deepEqual(restored,p);assert.deepEqual(seededTopicAttempt(questions,restored.test.seed),attempt);
 assert.equal(attempt.length,10);assert.equal(new Set(attempt.map(q=>q.id)).size,10);
 for(const q of attempt)assert.equal(q.options[q.correctIndex],questions.find(source=>source.id===q.id).options[questions.find(source=>source.id===q.id).correctIndex]);
 assert.ok(!raw.includes('Source explanation.'));assert.ok(!raw.includes('Alpha'));
 assert.notEqual(mcqProgressKey(questions),mcqProgressKey([{...questions[0],id:'other-topic'}]));
});
test('expired, corrupt, changed-source and future-dated records reset safely',()=>{
 const p=emptyTopicProgress();p.bank.answers[questions[0].id]=2;
 const raw=encodeTopicProgress(p,questions,1000);
 for(const [value,source,now]of[[raw,questions,1000+MCQ_PROGRESS_TTL],['{bad',questions,1001],[null,questions,1001],[raw,[{...questions[0],options:['Changed','B','C','D']}],1001],[raw,questions,999]])assert.deepEqual(restoreTopicProgress(value,source,now),emptyTopicProgress());
});
test('restoration validates indices, confirmation state, position and completed results',()=>{
 const p=emptyTopicProgress();p.mode='bank-result';p.bank={position:999,answers:{[questions[0].id]:9,[questions[1].id]:1,unknown:0},confirmed:{[questions[0].id]:true,[questions[1].id]:true,[questions[2].id]:true}};
 const restored=restoreTopicProgress(encodeTopicProgress(p,questions,1000),questions,1001);
 assert.equal(restored.mode,'bank');assert.equal(restored.bank.position,11);
 assert.deepEqual(restored.bank.answers,{[questions[1].id]:1});assert.deepEqual(restored.bank.confirmed,{[questions[1].id]:true});
 p.mode='test-result';p.test={seed:-1,position:0,answers:{},confirmed:{}};
 assert.equal(restoreTopicProgress(encodeTopicProgress(p,questions,1000),questions,1001).mode,'bank');
});
