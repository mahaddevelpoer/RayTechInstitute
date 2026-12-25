// Verify direct academic navigation against the real static export.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
import {loadTypescript} from './load-typescript.mjs';
const catalog=await loadTypescript('src/data/academicResourceSnapshot.ts');
const {studentSubjects,studentSubjectChapters}=await loadTypescript('src/utils/student-subjects.ts');
const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
const {LEARNING_LANGUAGES}=await loadTypescript('src/data/learningCatalog.ts');
const choice=studentSubjects(catalog.INITIAL_SUBJECTS).find(s=>s.bookId==='computer-networking');assert.ok(choice);
const numbers=studentSubjectChapters(choice,catalog.INITIAL_CHAPTERS);
const topics=buildMcqTopics(catalog.INITIAL_MCQS.filter(q=>q.classSlug===choice.classSlug&&q.subjectSlug===choice.subjectSlug&&numbers.includes(q.chapterNumber)),catalog.INITIAL_CHAPTERS);
const base=process.env.ACADEMIC_VERIFY_URL||'http://127.0.0.1:4192';
const server=process.env.ACADEMIC_VERIFY_URL?null:spawn(process.execPath,['scripts/preview-static.mjs'],{env:{...process.env,PORT:'4192'},stdio:'ignore'});
let browser;
try{
 let ready=false;for(let attempt=0;attempt<40;attempt++){try{if((await fetch(base+'/classes/')).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}assert.ok(ready);
 browser=await chromium.launch({...(process.platform==='win32'?{channel:'msedge'}:{}),headless:true});
 const page=await browser.newPage();const errors=[];let reads=0;page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().includes('.supabase.co/rest/v1/'))reads++;});
 await page.context().addCookies([{name:'raytech_cookie_consent_v1',value:'rejected',url:base}]);
 await fs.mkdir('artifacts/academic-cards',{recursive:true});
 for(const[width,dark]of[[360,false],[360,true],[1366,false],[1366,true]]){
  await page.setViewportSize({width,height:950});await page.goto(base+'/classes/',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>{const b=document.querySelector('.site-header button[aria-label^="Switch to"]');return b&&!b.disabled;});
  const toggle=page.getByRole('button',{name:dark?'Switch to dark theme':'Switch to light theme',exact:true});if(await toggle.count())await toggle.click();
  await page.waitForFunction(v=>document.documentElement.classList.contains('dark')===v,dark);
  assert.equal(await page.locator('.study-card-hit').count(),0);assert.equal(await page.locator('.class-course-directory nav a').count(),LEARNING_LANGUAGES.filter(l=>l.state==='published').length);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await page.screenshot({path:`artifacts/academic-cards/directory-${width}-${dark?'dark':'light'}.png`});
  await page.locator(`.class-subject-shortcuts a[href="${choice.href}"]`).click();await page.getByRole('heading',{name:choice.title,level:1,exact:true}).waitFor();
  assert.equal(await page.locator(`.breadcrumb a[href="/classes/${choice.classSlug}/"]`).count(),1);
  await page.locator(`a.subject-resource-item[href="${choice.notesHref}"]`).click();await page.waitForURL(base+choice.notesHref);await page.locator('.study-note-list h2 a').first().waitFor();assert.ok(await page.locator('.study-note-list h2 a').count());
  const note=page.locator('.study-note-list h2 a').first();const notePath=await note.getAttribute('href');assert.ok((await page.request.get(base+notePath,{timeout:120000})).ok());
  await page.goto(base+choice.mcqsHref,{waitUntil:'domcontentloaded'});assert.equal(await page.locator('.topic-link-list a').count(),topics.length);
  await page.locator(`.topic-link-list a[href="${topics[0].href}"]`).click();page.once('dialog',dialog=>dialog.accept());await page.getByRole('button',{name:'Clear saved progress',exact:true}).click();await page.getByRole('button',{name:/Start .*question test/}).click();await page.locator('.topic-test-options input').first().waitFor();assert.equal(await page.locator('.topic-test-options input').count(),4);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('.topic-interactive[data-ready="true"][data-mode="test"]').waitFor();assert.equal(await page.locator('.topic-test-options input').count(),4);assert.equal(new URL(page.url()).pathname,topics[0].href);assert.equal(await page.locator('h1').count(),1);
 }
 assert.deepEqual(errors,[]);assert.equal(reads,0);console.log('[academic-navigation] Direct class/book/resource links, real topic URLs, refresh, four responsive/theme combinations and no public database reads passed.');
}finally{await browser?.close();server?.kill();}
