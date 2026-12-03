// Read-only production verification. Only this browser's local progress changes.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {loadTypescript} from './load-typescript.mjs';
const base='https://raytechinstitute.com';
const expected=process.env.EXPECTED_REVISION;
assert.ok(expected,'EXPECTED_REVISION is required');
const deployment=await (await fetch(base+'/deployment.json',{cache:'no-store'})).json();
assert.equal(deployment.revision,expected);
const {INITIAL_MCQS,INITIAL_CHAPTERS}=await loadTypescript('src/data/academicResourceSnapshot.ts');
const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
const topics=buildMcqTopics(INITIAL_MCQS,INITIAL_CHAPTERS);
const choices=[
 topics.find(t=>t.classSlug==='11th-class'&&t.subjectSlug==='computer-science'&&t.questions.length>1),
 topics.find(t=>t.questions[0].id.startsWith('dit-cn-ch1-')&&t.questions.length>1),
 topics.find(t=>t.subjectSlug==='mathematics'&&t.questions.length>1),
 topics.find(t=>t.classSlug==='dit-semester-2'&&t.questions.length>1),
];
assert.ok(choices.every(Boolean));
const folder='docs/reviews/mcq-pagination-20261203/live';await fs.mkdir(folder,{recursive:true});
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'msedge'}:{}),headless:true});
const checks=[];
try{for(const [index,topic]of choices.entries()){
 const width=index%2?1366:360,dark=index%2===1;
 const context=await browser.newContext({viewport:{width,height:950}});
 await context.addCookies([{name:'raytech_cookie_consent_v1',value:'rejected',url:base},{name:'raytech_cookie_preferences',value:encodeURIComponent(JSON.stringify({essential:true,analytics:false,functional:false})),url:base}]);
 const page=await context.newPage(),errors=[];let databaseReads=0;
 page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().includes('.supabase.co/rest/v1/'))databaseReads++;});
 const button=name=>page.getByRole('button',{name,exact:true});
 const field=page.locator('.mcq-choice-options');
 async function ready(){await page.locator('.topic-interactive[data-ready="true"]').waitFor({timeout:60000});}
 async function visit(t){const r=await page.goto(base+t.href,{waitUntil:'domcontentloaded',timeout:60000});assert.equal(r.status(),200);await ready();}
 async function reload(){await page.reload({waitUntil:'domcontentloaded'});await ready();}
 await visit(topic);
 await page.waitForFunction(()=>{const b=document.querySelector('.site-header button[aria-label^="Switch to"]');return b&&!b.disabled;});
 const toggle=button(dark?'Switch to dark theme':'Switch to light theme');if(await toggle.count())await toggle.click();
 assert.equal(await page.locator('.topic-question-bank>li').count(),1);
 const wrong=(topic.questions[0].correctIndex+1)%4;
 await field.getByRole('radio').nth(wrong).check();assert.equal(await field.locator('[data-answer-state]').count(),0);
 await button('OK').click();assert.equal(await field.locator('[data-answer-state="incorrect"]').count(),1);assert.equal(await field.locator('[data-answer-state="correct"]').count(),1);
 await button('Next question').click();
 assert.equal(await field.getAttribute('data-question-id'),topic.questions[1].id);
 await field.getByRole('radio').nth(topic.questions[1].correctIndex).check();
 await reload();assert.equal(await field.getAttribute('data-question-id'),topic.questions[1].id);
 assert.equal(await field.getByRole('radio').nth(topic.questions[1].correctIndex).isChecked(),true);assert.equal(await field.locator('[data-answer-state]').count(),0);
 await button('Previous').click();assert.equal(await field.getAttribute('data-question-id'),topic.questions[0].id);
 assert.equal(await field.getByRole('radio').nth(wrong).isChecked(),true);assert.equal(await field.locator('[data-answer-state="incorrect"]').count(),1);assert.equal(await field.getByRole('radio').nth(wrong).isDisabled(),true);
 await button('Next question').click();await button('OK').click();await reload();
 assert.equal(await field.getByRole('radio').nth(topic.questions[1].correctIndex).isChecked(),true);assert.equal(await field.locator('[data-answer-state="correct"]').count(),1);
 await page.locator('.topic-question').scrollIntoViewIfNeeded();await page.screenshot({path:`${folder}/restored-answer-${index}.png`});
 const other=topics.find(t=>t.href!==topic.href);await visit(other);assert.equal(await field.locator('input:checked').count(),0);
 await visit(topic);assert.equal(await field.getAttribute('data-question-id'),topic.questions[1].id);assert.equal(await field.locator('[data-answer-state="correct"]').count(),1);
 if(index===0){
  await button(`Start ${Math.min(10,topic.questions.length)}-question test`).click();
  const radios=field.getByRole('radio');await radios.nth(1).check();
  const id=await field.getAttribute('data-question-id'),order=await field.locator('label').allTextContents();
  await reload();assert.equal(await field.getAttribute('data-question-id'),id);assert.deepEqual(await field.locator('label').allTextContents(),order);assert.equal(await radios.nth(1).isChecked(),true);
  await button('OK').click();await button('Next question').click();await button('Previous').click();
  assert.equal(await field.getAttribute('data-question-id'),id);assert.equal(await radios.nth(1).isChecked(),true);assert.equal(await radios.nth(1).isDisabled(),true);
  await button('Clear saved progress').click();assert.equal(await field.locator('input:checked').count(),0);assert.equal(await field.locator('[data-answer-state]').count(),0);
 }
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);assert.deepEqual(errors,[]);assert.equal(databaseReads,0);
 checks.push({url:topic.href,width,dark,oneQuestion:true,previousPreservesFeedback:true,refreshPreservesAnswers:true,topicReturnPreservesAnswers:true,shuffledTestRestoreAndClear:index===0,pageErrors:errors,databaseReads});
 await context.close();
}
 await fs.writeFile(folder+'/checks.json',JSON.stringify({revision:expected,deployment,checks,published:true},null,2)+'\n');
 console.log(JSON.stringify({revision:expected,scenarios:checks.length,passed:true}));
}finally{await browser.close();}
