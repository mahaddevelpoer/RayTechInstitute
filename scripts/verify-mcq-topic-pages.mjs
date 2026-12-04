import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {loadTypescript} from './load-typescript.mjs';
import {completeTopicAttempt} from './mcq-topic-browser-helpers.mjs';
const base=process.env.VERIFY_BASE_URL||'http://localhost:4187';
const {INITIAL_MCQS,INITIAL_CHAPTERS}=await loadTypescript('src/data/academicResourceSnapshot.ts');
const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
const topics=buildMcqTopics(INITIAL_MCQS,INITIAL_CHAPTERS);
const folder='artifacts/topic-mcq-redesign-20261202';await fs.mkdir(folder,{recursive:true});
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'msedge'}:{}),headless:true});
const checks=[];
try{for(const width of [360,1366])for(const dark of [false,true]){
 const context=await browser.newContext({viewport:{width,height:950}});
 await context.addCookies([{name:'raytech_cookie_consent_v1',value:'rejected',url:base},{name:'raytech_cookie_preferences',value:encodeURIComponent(JSON.stringify({essential:true,analytics:false,functional:false})),url:base}]);
 const page=await context.newPage();const errors=[];let dbReads=0,sandboxLoads=0;
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().includes('.supabase.co/rest/v1/'))dbReads++;if(new URL(r.url()).pathname==='/learning-wasm-frame.html')sandboxLoads++;});
 async function visit(path){const r=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:120000});assert.equal(r.status(),200,path);await page.locator('h1').waitFor();await page.waitForFunction(()=>{const b=document.querySelector('.site-header button[aria-label^="Switch to"]');return b&&!b.disabled;},null,{timeout:60000});const toggle=page.getByRole('button',{name:dark?'Switch to dark theme':'Switch to light theme',exact:true});if(await toggle.count())await toggle.click();await page.waitForFunction(v=>document.documentElement.classList.contains('dark')===v,dark);assert.equal(await page.locator('h1').count(),1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,path+' overflow');}
 await visit('/classes/');assert.equal(await page.locator('.study-card-hit').count(),0);assert.ok(await page.locator('.class-direct-directory a[href="/classes/dit-intermediate/"]').count());
 for(const kind of ['Notes','MCQs']){if(width===360)await page.getByRole('button',{name:'Toggle menu',exact:true}).click();await page.getByRole('button',{name:kind,exact:true}).click();for(const book of ['computer-networking','ms-office'])await page.locator(`.site-header a[href="/classes/dit-intermediate/dit-computer-science/${kind.toLowerCase()}/books/${book}/"]`).waitFor({state:'visible'});for(const subject of ['dit-ict','dit-python','dit-operating-systems'])await page.locator(`.site-header a[href="/classes/dit-intermediate/${subject}/${kind.toLowerCase()}/"]`).waitFor({state:'visible'});await page.screenshot({path:`${folder}/menu-${kind.toLowerCase()}-${width}-${dark?'dark':'light'}.png`});await page.keyboard.press('Escape');}
 await page.screenshot({path:`${folder}/classes-${width}-${dark?'dark':'light'}.png`});
 await visit('/classes/dit-intermediate/');assert.equal(await page.locator('a[data-dit-note]').count(),0);assert.equal(await page.locator('.subject-directory-item').count(),5);
 await visit('/classes/dit-intermediate/dit-ict/');assert.equal(await page.locator('.study-chapter-hit').count(),0);assert.equal(await page.locator('.subject-resource-item[href$="/mcqs/"]').count(),1);
 await visit('/classes/dit-intermediate/dit-ict/mcqs/');assert.equal(await page.locator('.topic-link-list a').count(),topics.filter(t=>t.subjectSlug==='dit-ict').length);assert.equal(await page.locator('.mcq-topic-grid').count(),0);
 await page.getByLabel('Find a topic',{exact:true}).fill('Internet');assert.ok(await page.locator('.topic-link-list a').count());await page.getByLabel('Find a topic',{exact:true}).fill('');
 await page.screenshot({path:`${folder}/topics-${width}-${dark?'dark':'light'}.png`});
 const topic=topics.find(t=>t.subjectSlug==='dit-ict'&&t.chapterNumber===7);
 await page.locator(`.topic-link-list a[href="${topic.href}"]`).click();await page.getByRole('button',{name:/Start .*question test/}).waitFor();
 assert.equal(new URL(page.url()).pathname,topic.href);await page.reload({waitUntil:'domcontentloaded'});await page.locator('.topic-interactive[data-ready="true"]').waitFor();await page.locator('.topic-question-bank>li').first().waitFor();await page.locator('aside[aria-label="Cookie and Privacy Consent"]').waitFor({state:'hidden'});
 assert.equal(await page.locator('.topic-question-bank>li').count(),1);assert.equal(await page.locator('.book-answers,.study-chapter-card,.mcq-topic-picker').count(),0);
 const first=page.locator('.topic-question-bank>li').first();const wrong=(topic.questions[0].correctIndex+1)%4;
 assert.equal(await first.getByRole('button',{name:'OK',exact:true}).isDisabled(),true);
 await first.getByRole('radio').nth(wrong).check();assert.equal(await first.locator('[data-answer-state]').count(),0);
 await first.getByRole('button',{name:'OK',exact:true}).press('Enter');
 await first.locator('[data-answer-state="incorrect"]').waitFor();assert.equal(await first.locator('[data-answer-state="correct"]').count(),1);
 assert.equal(await first.getByRole('radio').nth(wrong).isDisabled(),true);
 assert.equal(await first.locator('[data-answer-state="correct"]').evaluate(el=>getComputedStyle(el).backgroundColor),dark?'rgb(6, 47, 34)':'rgb(236, 253, 245)');
 assert.equal(await first.locator('[data-answer-state="incorrect"]').evaluate(el=>getComputedStyle(el).backgroundColor),dark?'rgb(69, 10, 10)':'rgb(254, 242, 242)');
 await first.scrollIntoViewIfNeeded();await page.screenshot({path:`${folder}/wrong-feedback-${width}-${dark?'dark':'light'}.png`});
 await page.getByRole('button',{name:'Next question',exact:true}).click();
 const second=page.locator('.topic-question-bank>li');assert.equal(await second.count(),1);
 await second.getByRole('radio').nth(topic.questions[1].correctIndex).check();
 await page.reload({waitUntil:'domcontentloaded'});await page.locator('.topic-interactive[data-ready="true"]').waitFor();
 assert.equal(await page.locator('.mcq-choice-options').getAttribute('data-question-id'),topic.questions[1].id);
 assert.equal(await second.getByRole('radio').nth(topic.questions[1].correctIndex).isChecked(),true);
 assert.equal(await second.locator('[data-answer-state]').count(),0,'Unconfirmed selections restore without revealing correctness');
 await page.getByRole('button',{name:'Previous',exact:true}).click();
 assert.equal(await first.getByRole('radio').nth(wrong).isChecked(),true);assert.equal(await first.locator('[data-answer-state="incorrect"]').count(),1);assert.equal(await first.locator('[data-answer-state="correct"]').count(),1);
 await page.getByRole('button',{name:'Next question',exact:true}).click();
 await second.getByRole('button',{name:'OK',exact:true}).click();assert.equal(await second.locator('[data-answer-state="correct"]').count(),1);assert.equal(await second.locator('[data-answer-state="incorrect"]').count(),0);
 await page.reload({waitUntil:'domcontentloaded'});await page.locator('.topic-interactive[data-ready="true"]').waitFor();
 assert.equal(await second.locator('[data-answer-state="correct"]').count(),1);assert.equal(await second.getByRole('radio').nth(topic.questions[1].correctIndex).isChecked(),true);
 await page.screenshot({path:`${folder}/bank-${width}-${dark?'dark':'light'}.png`});
 const result=await completeTopicAttempt(page,topic.questions,{verifyRestore:true});assert.equal(result.count,10);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'test result overflow');
 await page.screenshot({path:`${folder}/result-${width}-${dark?'dark':'light'}.png`});
 const nextLink=page.getByRole('link',{name:/^Next topic:/});const nextHref=await nextLink.getAttribute('href');const nextTopic=topics.find(t=>t.href===nextHref);assert.ok(nextTopic);await nextLink.click();await page.waitForURL(base+nextHref);await page.locator('.topic-question-bank>li').first().waitFor();assert.equal(await page.locator('.topic-question-bank>li').count(),1);assert.equal(await page.getByRole('heading',{name:/Your result:/}).count(),0);await page.goBack({waitUntil:'domcontentloaded'});await page.waitForURL(base+topic.href);
 await page.goBack({waitUntil:'domcontentloaded'});await page.locator('.topic-link-list a').first().waitFor();assert.equal(new URL(page.url()).pathname,'/classes/dit-intermediate/dit-ict/mcqs/');
 const small=topics.find(t=>t.subjectSlug==='dit-operating-systems'&&t.questions.length<10);await visit(small.href);assert.ok(await page.getByRole('button',{name:`Start ${small.questions.length}-question test`,exact:true}).count());
 const smallResult=await completeTopicAttempt(page,small.questions);assert.equal(smallResult.count,small.questions.length);
 const newTopics=topics.filter(t=>t.classSlug==='11th-class'&&t.questions.some(q=>/^related-bise2027-(physics|mathematics|english)-ch3-practice-|^related-bise2027-statistics-ch1-practice-/.test(q.id)));
 assert.equal(newTopics.length,15);const pictured=new Set();
 for(const bank of newTopics){
  await visit(bank.href);await page.locator('.topic-interactive[data-ready="true"]').waitFor();
  const choices=page.locator('.mcq-choice-options');assert.equal(await page.locator('.topic-question-bank>li').count(),1);
  const wrong=(bank.questions[0].correctIndex+1)%4;
  await choices.getByRole('radio').nth(wrong).check();assert.equal(await choices.locator('[data-answer-state]').count(),0);
  await page.getByRole('button',{name:'OK',exact:true}).click();
  assert.equal(await choices.locator('[data-answer-state="incorrect"]').count(),1);assert.equal(await choices.locator('[data-answer-state="correct"]').count(),1);
  await page.getByRole('button',{name:'Next question',exact:true}).click();
  await choices.getByRole('radio').nth(bank.questions[1].correctIndex).check();
  await page.getByRole('button',{name:'Previous question',exact:true}).click();
  assert.equal(await choices.getByRole('radio').nth(wrong).isChecked(),true);assert.equal(await choices.locator('[data-answer-state="incorrect"]').count(),1);
  await page.getByRole('button',{name:'Next question',exact:true}).click();await page.reload({waitUntil:'domcontentloaded'});
  await page.locator('.topic-interactive[data-ready="true"]').waitFor();assert.equal(await choices.getAttribute('data-question-id'),bank.questions[1].id);
  assert.equal(await choices.getByRole('radio').nth(bank.questions[1].correctIndex).isChecked(),true);
  await page.getByRole('button',{name:'OK',exact:true}).click();assert.equal(await choices.locator('[data-answer-state="correct"]').count(),1);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,bank.href);
  if(!pictured.has(bank.subjectSlug)){pictured.add(bank.subjectSlug);await page.screenshot({path:`${folder}/new-subtopic-${bank.subjectSlug}-${width}-${dark?'dark':'light'}.png`});}
 }
 assert.equal(sandboxLoads,0,'MCQ browsing must not preload the closed Python execution frame');
 if(width===360&&!dark){await page.getByRole('button',{name:'Open Python Compiler',exact:true}).click();const compiler=page.getByRole('dialog',{name:'RayTech Python compiler',exact:true});await compiler.getByLabel('Python Code Input',{exact:true}).fill('print(2 + 3)');await compiler.getByRole('button',{name:'Run Code',exact:true}).click();await page.waitForFunction(()=>document.querySelector('[role="dialog"] pre')?.textContent?.trim()==='5',null,{timeout:90000});await page.getByRole('button',{name:'Minimize Python compiler',exact:true}).click();assert.equal(await page.locator('iframe[title="Isolated Python execution sandbox"]').count(),1);assert.equal(sandboxLoads,1);}
 assert.deepEqual(errors,[]);assert.equal(dbReads,0);
 checks.push({width,dark,topicUrl:topic.href,questionBank:true,directRefresh:true,browserBack:true,topicStateIsolated:true,oneQuestionAtATime:true,previousRestoresSelectionAndFeedback:true,refreshRestoresUnconfirmedAndConfirmedAnswers:true,newSubtopicsVerified:newTopics.length,topicScore:result,smallerBank:smallResult,flatDirectories:true,overflow:false,pageErrors:errors,databaseReads:dbReads});
 await context.close();
}
 const plain=await browser.newContext({javaScriptEnabled:false,viewport:{width:360,height:950}});const page=await plain.newPage();
 const topic=topics.find(t=>t.subjectSlug==='dit-ict');const response=await page.goto(base+topic.href,{waitUntil:'domcontentloaded',timeout:120000});assert.equal(response.status(),200);
 assert.equal(await page.locator('.topic-interactive').isVisible(),false);assert.equal(await page.locator('.topic-question-bank:visible>li').count(),topic.questions.length);await page.locator('.topic-answer summary').first().focus();await page.locator('.topic-answer summary').first().press('Enter');assert.equal(await page.locator('.topic-answer').first().getAttribute('open'),'');
 const missing=await page.request.get(base+'/classes/dit-intermediate/dit-ict/mcqs/chapter-999/no-such-topic/',{timeout:120000});assert.equal(missing.status(),404);await plain.close();
 await fs.writeFile(folder+'/browser-checks.json',JSON.stringify({checks,topicPages:topics.length,bankWorksWithoutJavaScript:true,invalidTopicStatus:404},null,2)+'\n');console.log(JSON.stringify({scenarios:checks.length,topicPages:topics.length,bankWorksWithoutJavaScript:true,allPassed:true}));}finally{await browser.close();}
