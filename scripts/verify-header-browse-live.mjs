// Read-only live verification. Only this browser's local theme/progress can change.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base='https://raytechinstitute.com',expected=process.env.EXPECTED_REVISION;
assert.ok(expected,'EXPECTED_REVISION is required');
const deployment=await(await fetch(base+'/deployment.json?header-release='+Date.now(),{cache:'no-store'})).json();
assert.equal(deployment.revision,expected,'The custom domain must serve the reviewed application');
const folder='docs/reviews/header-browse-20261213/live';await fs.mkdir(folder,{recursive:true});
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'chrome'}:{}),headless:true,args:['--disable-quic']});const checks=[];
try{for(const width of [390,1366])for(const dark of [false,true]){
 const context=await browser.newContext({viewport:{width,height:950},colorScheme:dark?'dark':'light'});
 await context.addCookies([{name:'raytech_cookie_consent_v1',value:'rejected',url:base},{name:'raytech_cookie_preferences',value:encodeURIComponent(JSON.stringify({essential:true,analytics:false,functional:false})),url:base}]);
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 const header=page.locator('.site-header'),menu=header.getByRole('button',{name:'Toggle menu',exact:true});
 async function visit(path){const response=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:90000});assert.equal(response.status(),200,path);await page.waitForFunction(()=>{const button=document.querySelector('.site-header button[aria-label^="Switch to"]');return button&&!button.disabled;},null,{timeout:60000});}
 await visit('/?header-check='+Date.now());assert.equal((await header.boundingBox()).height,77);
 await menu.click();await header.getByLabel('Class or semester',{exact:true}).selectOption('dit-intermediate');
 assert.equal(await header.locator('.rt-study-shortcut').count(),4);assert.equal((await header.boundingBox()).height,77);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
 const panel=await header.locator('.rt-menu-panel').boundingBox();assert.ok(panel.y+panel.height<=950);
 await page.screenshot({path:`${folder}/browse-${width}-${dark?'dark':'light'}.png`});
 await header.locator('.rt-study-shortcut').filter({hasText:'Notes & PDFs'}).click();
 await page.waitForURL(url=>url.pathname==='/classes/'&&url.searchParams.get('class')==='dit-intermediate'&&url.searchParams.get('resource')==='notes');
 await page.waitForFunction(()=>document.querySelector('.study-finder select[name="class"]')?.value==='dit-intermediate');
 assert.equal(await page.locator('.study-finder select[name="resource"]').inputValue(),'notes');
 await menu.click();assert.equal(await header.getByLabel('Class or semester',{exact:true}).inputValue(),'dit-intermediate');
 await header.locator('.rt-study-shortcut').filter({hasText:'MCQ practice'}).click();
 await page.waitForURL(url=>url.searchParams.get('resource')==='mcqs');
 await page.waitForFunction(()=>document.querySelector('.rt-main-nav a[href*="resource=mcqs"]')?.getAttribute('aria-current')==='page');
 await menu.click();await header.getByRole('tab',{name:'Search',exact:true}).click();
 const search=header.getByLabel('What are you studying?',{exact:true});await search.fill('DIT ICT');await search.press('Enter');
 await page.waitForURL(url=>url.pathname==='/classes/'&&url.searchParams.get('q')==='DIT ICT');
 await page.locator('.study-result').first().waitFor();
 await menu.click();await page.keyboard.press('Escape');assert.equal(await header.locator('.rt-menu-panel').count(),0);assert.equal(await menu.evaluate(el=>el===document.activeElement),true);
 for(const [route,key] of [['/courses/','coding'],['/results-gazettes/','boards']]){
  await visit(route);const active=header.locator('.rt-main-nav a[aria-current="page"]');assert.equal(await active.getAttribute('href'),key==='coding'?'/courses/':'/results-gazettes/');
 }
 assert.deepEqual(errors,[]);checks.push({width,dark,revision:expected,fixedHeader:true,browseShortcuts:true,classContext:true,notesFilter:true,mcqFilter:true,search:true,escapeFocusRestore:true,codingAndBoardRoutes:true,pageErrors:errors});
 await context.close();
}}finally{await browser.close();}
await fs.writeFile(folder+'/checks.json',JSON.stringify({checkedAt:new Date().toISOString(),base,deploymentRevision:expected,checks},null,2)+'\n');
console.log(JSON.stringify({liveScenarios:checks.length,allPassed:true,revision:expected}));
