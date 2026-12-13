import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {loadTypescript} from './load-typescript.mjs';
const {MAIN_NAVIGATION,MORE_NAVIGATION,QUICK_STUDY_LEVELS,studyShortcutHref,activeNavigationKey}=await loadTypescript('src/data/site-navigation.ts');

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

test('Bounded browse shortcuts preserve the selected class and actual resource filters',async()=>{
 assert.equal(QUICK_STUDY_LEVELS.length,4);
 const navigation=JSON.parse(await fs.readFile('src/data/studyNavigation.json','utf8'));
 for(const level of QUICK_STUDY_LEVELS){
  assert.ok(navigation.classes.some(c=>c.slug===level.slug));
  assert.equal(studyShortcutHref(level.slug,'class'),`/classes/${level.slug}/`);
  for(const resource of ['notes','mcqs','papers']){
   const url=new URL(studyShortcutHref(level.slug,resource),'https://raytechinstitute.com');
   assert.equal(url.pathname,'/classes/');assert.equal(url.searchParams.get('class'),level.slug);assert.equal(url.searchParams.get('resource'),resource);assert.equal(url.hash,'#find-resources');
  }
 }
 assert.equal(studyShortcutHref('unrecognised','class'),'/classes/');
 assert.equal(new URL(studyShortcutHref('//evil.test','notes'),'https://raytechinstitute.com').searchParams.has('class'),false);
});
