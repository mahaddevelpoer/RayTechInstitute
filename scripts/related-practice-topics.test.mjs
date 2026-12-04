import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {loadTypescript} from './load-typescript.mjs';
const data=JSON.parse(await fs.readFile('content/related-studies-2027/generated.json','utf8'));
const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
const selected=data.mcqs.filter(q=>q.classSlug==='11th-class'&&((q.subjectSlug==='statistics'&&q.chapterNumber===1)||(['physics','mathematics','english'].includes(q.subjectSlug)&&q.chapterNumber===3)));
const topics=buildMcqTopics(selected,data.chapters);
test('The new chapter banks expose fifteen actual subtopic pages without losing or repeating questions',()=>{
 assert.equal(selected.length,120);assert.equal(topics.length,15);
 assert.equal(new Set(topics.map(t=>t.href)).size,15);
 const ids=topics.flatMap(t=>t.questions.map(q=>q.id));assert.equal(ids.length,120);assert.equal(new Set(ids).size,120);
 for(const [subject,count] of [['physics',4],['mathematics',4],['english',3],['statistics',4]]){
  const banks=topics.filter(t=>t.subjectSlug===subject);assert.equal(banks.length,count);
  assert.equal(banks.reduce((n,t)=>n+t.questions.length,0),30);
  for(const bank of banks){assert.ok(bank.questions.length>=4);assert.doesNotMatch(bank.title,/independent practice/);}
 }
 const inverse=topics.find(t=>t.title==='Inverse functions and restricted domains');
 assert.ok(inverse.questions.some(q=>q.options[q.correctIndex]==='71'));
 assert.ok(topics.find(t=>t.title==='Summation, products and factorials').questions.some(q=>q.options[q.correctIndex]==='38'));
});
