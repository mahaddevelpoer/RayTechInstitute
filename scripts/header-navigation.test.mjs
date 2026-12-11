import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {loadTypescript} from './load-typescript.mjs';
const {MAIN_NAVIGATION,MORE_NAVIGATION,activeNavigationKey}=await loadTypescript('src/data/site-navigation.ts');

test('Header destinations stay fixed and use the existing study and board routes',async()=>{
 assert.equal(MAIN_NAVIGATION.length,5);assert.equal(MORE_NAVIGATION.length,7);
 for(const item of [...MAIN_NAVIGATION,...MORE_NAVIGATION]){
  const url=new URL(item.href,'https://raytechinstitute.com');
  assert.equal(url.origin,'https://raytechinstitute.com');
  assert.ok(await fs.stat('src/app'+url.pathname+'page.tsx'),item.href);
 }
 const source=await fs.readFile('src/components/Header.tsx','utf8');
 assert.doesNotMatch(source,/studyNavigation|staticCatalog|academicResourceSnapshot|studentStudySubjects|subjectsByClass|INITIAL_(CLASSES|SUBJECTS|CHAPTERS)/);
});

test('Active sections distinguish notes from practice and respect route boundaries',()=>{
 const cases=[['/','', 'home'],['/index.html','','home'],['/classes/','','study'],['/classes/?ignored','','study'],['/classes/','?resource=notes','study'],['/classes/','?resource=mcqs','practice'],['/classes/a/b/mcqs/chapter-2/topic/','','practice'],['/classes/a/b/notes/chapter-2/','','study'],['/courses/python/','','coding'],['/learn/python/output/','','coding'],['/results-gazettes/first-year-result/','','boards'],['/quizzes/python/','','practice'],['/competition/','','practice'],['/smart-syllabus/a/','','study'],['/learners/','',undefined],['/blogs/','',undefined]];
 for(const [path,search,expected] of cases)assert.equal(activeNavigationKey(path,search),expected,path+search);
});
