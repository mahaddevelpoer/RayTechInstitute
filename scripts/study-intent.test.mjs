import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {loadTypescript} from './load-typescript.mjs';
const {studyIntent,findStudyResults}=await loadTypescript('src/utils/study-intent.ts');
const {studentStudySubjects}=await loadTypescript('src/utils/student-subjects.ts');
const {directory}=JSON.parse(await fs.readFile('src/data/studyNavigation.json','utf8'));
const subjects=studentStudySubjects(directory);
const find=q=>findStudyResults(subjects,q,'',studyIntent(q).resource);
test('year aliases, bilingual searches and resource types',()=>{
 for(const [q,slug,kind] of [
 ['1st year computer notes','computer-science','notes'],
 ['11th class maths','mathematics','all'],
 ['class 11 computer past papers','computer-science','papers'],
 ['11th physics numericals','physics','notes'],
 ['کمپیوٹر','computer-science','all'],
 ['ICS part 1','computer-science','all']]){
  assert.equal(studyIntent(q).resource,kind);
  assert.ok(find(q).some(x=>x.classSlug==='11th-class'&&x.slug===slug),q);
 }
 assert.ok(!find('12th class physics').some(x=>x.classSlug==='11th-class'));
});
test('book placement and chapter numbers stay distinct',()=>{
 const ict={id:'test',classSlug:'dit-intermediate',title:'ICT',grade:1,program:'DIT',classTitle:'D.I.T',chapters:[1,10].map(n=>({number:n,label:'Chapter '+n+': test',title:'test',notes:1,mcqs:n===10?0:2,topics:[]})),notes:2,mcqs:2,papers:0};
 assert.equal(findStudyResults([ict],'ICT chapter 1 MCQs','','mcqs').length,1);
 assert.equal(findStudyResults([ict],'ICT chapter 10 MCQs','','mcqs').length,0);
 assert.equal(findStudyResults([ict],'DIT ke notes','','notes').length,1);
 assert.equal(findStudyResults([ict],'DIT ke notes','11th-class','notes').length,0);
});