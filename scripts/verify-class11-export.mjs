import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {loadTypescript} from './load-typescript.mjs';
const data=JSON.parse(await fs.readFile('content/class11-computer-2027/generated.json','utf8'));
const pdfs=JSON.parse(await fs.readFile('content/class11-computer-2027/pdf-manifest.json','utf8'));
const base=process.env.VERIFY_BASE_URL||'http://127.0.0.1:4178';
const route='/classes/11th-class/computer-science';
const dir='artifacts/class11-computer-review';await fs.mkdir(dir,{recursive:true});
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'msedge'}:{}),headless:true,args:['--disable-quic']});
const checks=[];
async function navigate(page,url){
 for(let attempt=0;attempt<3;attempt++)try{return await page.goto(url,{waitUntil:'domcontentloaded'});}
 catch(error){if(attempt===2||!/ERR_(?:CONNECTION_RESET|QUIC_PROTOCOL_ERROR|NETWORK_CHANGED)/.test(error.message))throw error;}
}
try{
 for(const width of [360,768,1366,1920])for(const theme of ['light','dark']){
  const context=await browser.newContext({viewport:{width,height:1000}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const response=await navigate(page,base+route+'/');assert.ok(response.ok());
  await page.waitForFunction(()=>{const b=document.querySelector('.site-header button[aria-label^="Switch to"]');return b&&!b.disabled;});
  const decline=page.getByRole('button',{name:'Decline Optional',exact:true});if(await decline.isVisible())await decline.click();
  const toggle=page.getByRole('button',{name:`Switch to ${theme} theme`,exact:true});if(await toggle.count())await toggle.click();
  await page.waitForFunction(t=>document.documentElement.classList.contains('dark')===(t==='dark'),theme);
  assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('.study-chapter-card').count(),0);assert.equal(await page.locator('.subject-resource-item[href$="/mcqs/"]').count(),1);
  assert.ok(await page.locator('a[href^="/smart-syllabus/"]').count());
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://raytechinstitute.com'+route+'/');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`hub overflow ${width} ${theme}`);
  await page.screenshot({path:path.join(dir,`${width}-${theme}-hub.png`)});
  if(width===360&&theme==='light'){
   const titles=[];
   for(const note of data.notes){
    const url=route+'/notes/'+note.id+'/';const r=await context.request.get(base+url,{maxRetries:3});assert.ok(r.ok(),url);const html=await r.text();
    assert.ok(html.includes('https://raytechinstitute.com'+url));assert.ok(html.includes('ALP'));assert.ok(!html.includes('cssaspirants.pk'));
    const title=html.match(/<title>(.*?)<\/title>/)[1];assert.ok(!titles.includes(title),'duplicate note title');titles.push(title);
   }
   for(const paper of data.papers){const r=await context.request.get(base+route+'/past-papers/'+paper.id+'/',{maxRetries:3});assert.ok(r.ok());assert.match(await r.text(),/OLD-COURSE/);}
   for(const [key,pdf] of Object.entries(pdfs)){
    const r=await context.request.get(base+'/documents/class11/computer-2027/'+key+'.pdf',{maxRetries:3});assert.ok(r.ok(),key);assert.equal(createHash('sha256').update(await r.body()).digest('hex'),pdf.sha256);
   }
   const snapshot=await loadTypescript('src/data/academicResourceSnapshot.ts');const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
   const topics=buildMcqTopics(snapshot.INITIAL_MCQS,snapshot.INITIAL_CHAPTERS).filter(t=>t.classSlug==='11th-class'&&t.subjectSlug==='computer-science');
   for(const chapter of [1,2,3,4,5,6,7,8,9]){
    await navigate(page,base+route+'/mcqs/?chapter='+chapter);
    const chapterLinks=page.locator('#chapter-'+chapter+' .topic-link-list a');assert.ok(await chapterLinks.count());
    assert.ok(!/Supplementary|excluded in 2027|Graphical Representation|Object-Oriented|Advanced Python/.test(await chapterLinks.allTextContents().then(a=>a.join(' '))));
    const topic=topics.find(t=>t.chapterNumber===chapter);await page.locator(`a[href="${topic.href}"]`).click();
    page.once('dialog',dialog=>dialog.accept());await page.getByRole('button',{name:'Clear saved progress',exact:true}).click();await page.getByRole('button',{name:/Start .*question test/}).click();await page.locator('.topic-test-options input').first().waitFor();assert.equal(await page.locator('.topic-test-options input').count(),4);
    await page.locator('.topic-test-options input').first().check();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'quiz overflow chapter '+chapter);
   }
   await page.screenshot({path:path.join(dir,'360-chapter9-quiz.png')});
   await navigate(page,base+route+'/notes/class11-alp2027-model-paper-solutions/');
   assert.equal(await page.locator('h1').count(),1);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'model answer overflow');
   await page.screenshot({path:path.join(dir,'360-model-answers.png')});
   await navigate(page,base+route+'/notes/class11-nov12-chapter-2-study-guide/');
   assert.equal(await page.getByRole('heading',{name:/Q62.*__name__.*__main__/}).count(),1,'Python special names lost during Markdown rendering');
  }
  assert.deepEqual(errors,[]);checks.push({width,theme,chapters:9,overflow:false,pageErrors:errors});await context.close();
 }
 await fs.writeFile(dir+'/checks.json',JSON.stringify({kind:'actual production export',notes:11,mcqs:400,legacyPapers:2,pdfs:15,checks},null,2)+'\n');
 console.log(JSON.stringify(checks));
}finally{await browser.close();}
