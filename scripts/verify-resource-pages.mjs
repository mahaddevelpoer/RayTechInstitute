import assert from'node:assert/strict';import fs from'node:fs/promises';import{chromium}from'playwright';import{loadTypescript}from'./load-typescript.mjs';
import {completeTopicAttempt} from './mcq-topic-browser-helpers.mjs';
const {LEARNING_TOPICS,LEARNING_LANGUAGES}=await loadTypescript('src/data/learningCatalog.ts');
const canonicalBase=process.env.NEXT_PUBLIC_SITE_URL||'https://raytechinstitute.web.app';const base=process.env.VERIFY_BASE_URL||canonicalBase;const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL||undefined,headless:true,args:['--renderer-process-limit=1']});
const routes=['/','/courses/','/courses/web-development/','/learn/python/','/classes/','/classes/11th-class/','/classes/11th-class/computer-science/','/classes/11th-class/computer-science/notes/','/classes/11th-class/computer-science/mcqs/','/classes/11th-class/computer-science/past-papers/','/results-gazettes/','/blogs/','/privacy-policy/','/terms-and-conditions/','/about/'];
async function ensureTheme(page,dark){
 // SSR labels describe the initial light state. Wait for the stored preference
 // to hydrate before deciding whether a real toggle click is required.
 await page.waitForFunction(()=>{const button=document.querySelector('.site-header button[aria-label^="Switch to"]');return button&&!button.disabled;});
 const toggle=page.getByRole('button',{name:dark?'Switch to dark theme':'Switch to light theme',exact:true});
 if(await toggle.count())await toggle.click();
 await page.waitForFunction(expected=>document.documentElement.classList.contains('dark')===expected&&getComputedStyle(document.documentElement).getPropertyValue('--bg-main').trim()===(expected?'#151515':'#ffffff'),dark);
}
try{
 const page=await browser.newPage({viewport:{width:1366,height:900}});const errors=[];let publicDatabaseReads=0;page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(r.url().includes('.supabase.co/rest/v1/'))publicDatabaseReads++;});
 await page.goto(base+'/courses/',{waitUntil:'domcontentloaded'});await page.getByRole('button',{name:'Decline Optional',exact:true}).click();await fs.mkdir('artifacts/resource-pages',{recursive:true});
 for(const [width,dark]of[[1366,false],[360,true]]){
  await page.setViewportSize({width,height:900});
  for(const route of routes){
   const response=await page.goto(base+route,{waitUntil:'domcontentloaded'});assert.equal(response.status(),200,route);await page.locator('h1').waitFor();assert.equal(await page.locator('h1').count(),1,route);
   if(route==='/'&&width>=900)await page.locator('dialog.rt-event[open] .rt-close').click();
   await ensureTheme(page,dark);await page.waitForTimeout(route==='/'?800:200);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,`overflow: ${route} at ${width}`);
   const main=page.locator('#main-content').first();assert.ok((await main.innerText()).trim().length>70,route);
   assert.doesNotMatch(await main.innerText(),/SQLSTATE|PostgREST|schema cache|Unhandled server exception|github_pat_|sk-or-v1-/i,route);
   if(dark){const rgb=await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--bg-main').trim());assert.equal(rgb,'#151515');}
   if(['/','/courses/','/classes/11th-class/','/classes/11th-class/computer-science/','/privacy-policy/'].includes(route))await page.screenshot({path:`artifacts/resource-pages/${route.replaceAll('/','_')}-${width}.png`});
  }
 }
 await page.goto(base+'/learn/python/',{waitUntil:'domcontentloaded'});assert.equal(await page.locator('.topic-directory>li').count(),LEARNING_TOPICS.filter(t=>t.languageId==='python').length);
 for(const topic of LEARNING_TOPICS.filter(t=>t.videoIds.length)){
  const language=LEARNING_LANGUAGES.find(l=>l.id===topic.languageId);await page.goto(`${base}/learn/${language.slug}/${topic.slug}/`,{waitUntil:'domcontentloaded'});await page.locator('.lesson-attached-videos').waitFor();assert.equal(await page.locator('.lesson-attached-videos .lesson-video').count(),topic.videoIds.length);
  assert.equal(await page.evaluate(()=>!!(document.querySelector('.lesson-opening').compareDocumentPosition(document.querySelector('.lesson-attached-videos'))&Node.DOCUMENT_POSITION_FOLLOWING)),true);
 }
 await page.setViewportSize({width:1366,height:900});await page.goto(base+'/',{waitUntil:'domcontentloaded'});
 await page.locator('dialog.rt-event[open] .rt-close').click();
 await page.locator('dialog.rt-event').waitFor({state:'hidden'});
 const strip=page.getByRole('navigation',{name:'Class study shortcuts',exact:true});
 assert.doesNotMatch(await page.locator('.site-header').innerText(),/11th|12th|1st year|2nd year/i);
 assert.equal(await strip.locator('.study-strip-group').count(),1);
 const shortcutUrls=await strip.locator('a').evaluateAll(links=>links.map(link=>link.getAttribute('href')));
 assert.equal(new Set(shortcutUrls).size,shortcutUrls.length,'each shortcut has one DOM link');
 assert.equal(await strip.locator('.study-strip-track').evaluate(e=>getComputedStyle(e).animationName),'none');
 await strip.locator('a').last().focus();
 const focused=await page.locator(':focus').boundingBox();const bounds=await strip.boundingBox();assert.ok(focused.x>=bounds.x&&focused.x+focused.width<=bounds.x+bounds.width+1,'keyboard focus remains visible');
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto(base+'/',{waitUntil:'domcontentloaded'});assert.equal(await page.locator('.study-strip-track').evaluate(e=>getComputedStyle(e).animationName),'none');
 const {STATIC_OVERRIDES}=await loadTypescript('src/data/staticOverrides.ts');const ditBank=(STATIC_OVERRIDES.mcqs||[]).filter(q=>q.id.startsWith('dit-cn-ch1-'));
 if(ditBank.length){
  assert.equal(ditBank.length,80);
  const {INITIAL_CHAPTERS}=await loadTypescript('src/data/academicResourceSnapshot.ts');const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
  const topics=buildMcqTopics(ditBank,INITIAL_CHAPTERS);assert.equal(topics.length,8);
  for(const topic of topics){
   await page.goto(base+topic.href,{waitUntil:'domcontentloaded'});assert.equal(await page.locator('.topic-question-bank>li').count(),1);
   assert.equal(await page.locator('.topic-question-bank .bilingual-line[lang="ur"]').first().evaluate(e=>getComputedStyle(e).direction),'rtl');
   assert.equal(await page.evaluate(async()=>{await document.fonts.load('18px "RayTech Urdu"');return document.fonts.check('18px "RayTech Urdu"');}),true);
   if(topic===topics[0])for(const [width,dark]of[[1366,false],[360,true]]){await page.setViewportSize({width,height:900});await ensureTheme(page,dark);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);await page.screenshot({path:`artifacts/resource-pages/dit-quiz-${width}.png`});}
   const result=await completeTopicAttempt(page,topic.questions);assert.equal(result.score,10);
  }
  await page.setViewportSize({width:1366,height:900});console.log('[dit-quiz] All 80 bilingual source questions scored correctly on their eight dedicated topic pages; RTL and desktop/mobile layouts passed.');
  // Use the completed public record, including its upgraded title and PDF,
  // rather than the earlier database revision of this preserved note identity.
  const {INITIAL_NOTES}=await loadTypescript('src/data/staticCatalog.ts');
  const note=INITIAL_NOTES.find(n=>n.id==='dit-cn-chapter-1-basic-terminologies-mcq-notes');assert.ok(note,'Chapter 1 PDF note is published');
  const notesPath='/classes/dit-intermediate/dit-computer-science/notes/';const detailPath=notesPath+note.id+'/';
  await page.goto(base+notesPath,{waitUntil:'domcontentloaded'});await Promise.all([page.waitForURL(base+detailPath),page.waitForResponse(response=>response.request().isNavigationRequest()&&response.request().resourceType()==='document'&&new URL(response.url()).pathname===detailPath&&response.status()===200),page.getByRole('link',{name:note.title,exact:true}).click()]);await page.getByRole('heading',{name:note.title,level:1,exact:true}).waitFor();assert.equal(new URL(page.url()).pathname,detailPath);
  assert.equal(await page.locator('h1').innerText(),note.title);assert.doesNotMatch(await page.locator('body').innerText(),/Unpublished preview|Preview only/i);
  await page.waitForFunction(url=>{const links=document.querySelectorAll('link[rel="canonical"]');return links.length===1&&links[0].href===url;},canonicalBase+detailPath);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),canonicalBase+detailPath);assert.match(await page.locator('meta[name="keywords"]').getAttribute('content'),/Basic Terminologies/);
  const schemas=await page.locator('script[type="application/ld+json"]').allTextContents();assert.ok(schemas.some(text=>JSON.parse(text)['@graph']?.some(item=>item['@type']==='LearningResource'&&item.associatedMedia?.contentUrl===note.pdfUrl)));
  const pdfSource=new URL(note.pdfUrl,canonicalBase);const pdfUrl=pdfSource.origin===new URL(canonicalBase).origin?base+pdfSource.pathname+pdfSource.search:pdfSource.href;
  const pdf=await page.request.get(pdfUrl);assert.equal(pdf.status(),200);assert.match(pdf.headers()['content-type'],/application\/pdf/);assert.ok((await pdf.body()).subarray(0,5).equals(Buffer.from('%PDF-')));
  assert.ok((await(await page.request.get(base+'/sitemap.xml')).text()).includes(canonicalBase+detailPath));console.log('[dit-note] Chapter 1 note, PDF bytes, canonical URL, keywords, LearningResource schema and sitemap passed. No preview label.');
 }
 const officeBank=(STATIC_OVERRIDES.mcqs||[]).filter(q=>q.id.startsWith('dit-ms-office-ch1-'));
 if(officeBank.length){
  assert.equal(officeBank.length,60);assert.ok(officeBank.every(q=>q.chapterNumber===2));
  const {INITIAL_CHAPTERS}=await loadTypescript('src/data/academicResourceSnapshot.ts');const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
  const topics=buildMcqTopics(officeBank,INITIAL_CHAPTERS);assert.equal(topics.length,6);
  for(const topic of topics){assert.equal(topic.questions.length,10);await page.goto(base+topic.href,{waitUntil:'domcontentloaded'});assert.equal((await completeTopicAttempt(page,topic.questions)).score,10);}
  console.log('[office-mcqs] All sixty source questions scored correctly across six dedicated Office topic pages.');

 }
 assert.deepEqual(errors,[]);assert.equal(publicDatabaseReads,0);console.log(`[resource-pages] ${routes.length} routes passed in desktop light and mobile charcoal; Python topic count and published video placement matched the catalog. Study strip motion, pause, keyboard access and reduced motion passed. No public database reads.`);
}finally{await browser.close();}
