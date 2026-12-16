// Real Header component preview and browser QA. No database writes or deployment.
import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
import {build} from 'esbuild';
import {chromium} from 'playwright';
const root=process.cwd(),folder=path.resolve('artifacts/header-design-20261211');await fs.mkdir(folder,{recursive:true});await fs.rm(folder+'/checks.json',{force:true});
const forward=s=>s.replaceAll('\\','/');
async function previewBundle(sourceRoot){
 const at=s=>JSON.stringify(forward(path.join(sourceRoot,s)));
 return build({stdin:{contents:`import React from 'react';import{createRoot}from'react-dom/client';import{Header}from${at('src/components/Header.tsx')};import{ThemeProvider}from${at('src/hooks/useTheme.tsx')};import{Hero}from${at('src/components/Hero.tsx')};import{StudyFinder}from${at('src/components/educational/StudyFinder.tsx')};createRoot(document.getElementById('root')).render(<ThemeProvider><Header autoHide={false}/><main id="main-content" tabIndex={-1}>{location.pathname==='/classes/'?<><h1>Study resources</h1><StudyFinder/></>:<Hero/>}</main></ThemeProvider>);`,resolveDir:sourceRoot,loader:'tsx'},bundle:true,write:false,jsx:'automatic',platform:'browser',define:{'process.env':'{}','process.env.NODE_ENV':'"production"'},alias:{'next/link':path.join(sourceRoot,'src/components/StaticLink.tsx')}});
}
async function footprint(sourceRoot){
 const result=await build({entryPoints:[path.join(sourceRoot,'src/components/Header.tsx')],absWorkingDir:sourceRoot,bundle:true,write:false,minify:true,format:'esm',platform:'browser',metafile:true,external:['react','next/link','lucide-react','framer-motion']});
 const inputs=Object.keys(result.metafile.inputs);return {bytes:result.outputFiles[0].contents.length,gzipBytes:gzipSync(result.outputFiles[0].contents).length,catalogueInputs:inputs.filter(p=>/studyNavigation|staticCatalog|academicResourceSnapshot|student-subjects/.test(p))};
}
const baselineRoot=process.env.HEADER_BASELINE_ROOT||(process.platform==='win32'?'D:/raytech-dit-completion/topic-pages-20261202':'');
const current=await footprint(root);assert.deepEqual(current.catalogueInputs,[]);
const baseline=baselineRoot&&await fs.stat(baselineRoot).catch(()=>null)?await footprint(baselineRoot):null;
const bundle=await previewBundle(root);
execFileSync(process.execPath,['node_modules/tailwindcss/lib/cli.js','-i','src/app/globals.css','-o',folder+'/base.css'],{stdio:'pipe'});
const baseCss=await fs.readFile(folder+'/base.css','utf8');
const sharedCss=(await Promise.all(['src/app/catalog.css','src/app/home.css'].map(f=>fs.readFile(f,'utf8')))).join('\n');
const currentCss=baseCss+'\n'+sharedCss+'\n'+await fs.readFile('src/app/header.css','utf8');
let oldBundle=null,baselineCss='';
if(baseline){
 oldBundle=await previewBundle(baselineRoot);
 execFileSync(process.execPath,['node_modules/tailwindcss/lib/cli.js','-i','src/app/globals.css','-o',folder+'/baseline.css'],{cwd:baselineRoot,stdio:'pipe'});
 baselineCss=await fs.readFile(folder+'/baseline.css','utf8');
}
const server=http.createServer(async(req,res)=>{try{
 const url=new URL(req.url,'http://localhost'),old=url.searchParams.has('baseline');
 if(url.pathname==='/app.js'){res.setHeader('Content-Type','text/javascript');res.end((old?oldBundle:bundle).outputFiles[0].contents);return;}
 if(url.pathname==='/style.css'){res.setHeader('Content-Type','text/css');res.end(old?baselineCss+'\n'+sharedCss:currentCss);return;}
 if(/^\/(assets|fonts)\//.test(url.pathname)){
  const file=path.resolve('public','.'+url.pathname);assert.ok(file.startsWith(path.resolve('public')+path.sep));
  res.setHeader('Content-Type',file.endsWith('.webp')?'image/webp':file.endsWith('.jpg')?'image/jpeg':file.endsWith('.svg')?'image/svg+xml':'application/octet-stream');res.end(await fs.readFile(file));return;
 }
 res.setHeader('Content-Type','text/html');res.end(`<!doctype html><html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/style.css${old?'?baseline=1':''}"><div id="root"></div><script src="/app.js${old?'?baseline=1':''}"></script></html>`);
}catch{res.statusCode=404;res.end('Not found');}});
await new Promise(resolve=>server.listen(process.env.HEADER_PREVIEW_PORT?Number(process.env.HEADER_PREVIEW_PORT):0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({...(process.platform==='win32'?{channel:process.env.HEADER_BROWSER||'chrome'}:{}),headless:true});const checks=[];
try{
 if(baseline){const page=await browser.newPage({viewport:{width:1366,height:900}});await page.goto(base+'/?baseline=1');await page.locator('.site-header img').evaluate(img=>img.decode());await page.locator('.site-header').screenshot({path:folder+'/before-desktop.png'});await page.close();}
 for(const [width,height] of [[320,900],[360,900],[390,900],[768,900],[1100,900],[1366,900],[1920,900],[640,360]])for(const dark of [false,true]){
  const context=await browser.newContext({viewport:{width,height},colorScheme:dark?'dark':'light'});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/');await page.waitForFunction(()=>{const b=document.querySelector('.site-header button[aria-label^="Switch to"]');return b&&!b.disabled;});
  await page.locator('.site-header img').evaluate(img=>img.decode());
  const header=page.locator('.site-header'),menu=page.getByRole('button',{name:'Toggle menu',exact:true});
  const closed=await header.boundingBox();assert.equal(closed.height,77);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  assert.equal(await page.locator('.rt-main-nav a:visible').count(),width>=1100?5:0);
  if(width>=1100){const tops=await page.locator('.rt-main-nav a').evaluateAll(items=>items.map(i=>i.getBoundingClientRect().top));assert.equal(new Set(tops).size,1);}
  assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('dark')),dark);
  await menu.click();await header.getByLabel('Class or semester',{exact:true}).waitFor();assert.equal(await header.getByLabel('Class or semester',{exact:true}).evaluate(i=>i.contains(document.activeElement)&&document.activeElement.getAttribute('aria-pressed')==='true'),true);
  await header.getByLabel('Class or semester',{exact:true}).locator('[data-value="dit-intermediate"]').click();
  assert.equal(await header.locator('.rt-study-shortcut').count(),4);
  const direct=header.getByRole('link',{name:'Notes & PDFs Read and revise',exact:true});
  const directUrl=new URL(await direct.getAttribute('href'),base);assert.equal(directUrl.searchParams.get('class'),'dit-intermediate');assert.equal(directUrl.searchParams.get('resource'),'notes');
  assert.equal((await header.boundingBox()).height,closed.height);
  const panel=await page.locator('.rt-menu-panel').boundingBox();assert.ok(panel.x>=0&&panel.y+panel.height<=height-8);
  assert.equal(await page.locator('.rt-more-nav>a').count(),0);
  assert.equal(await page.getByRole('navigation',{name:'Main Navigation',exact:true}).getByRole('link',{name:'Home',exact:true}).getAttribute('aria-current'),'page');
  for(const item of await header.locator('a:visible,button:visible,input:visible,select:visible').all()){const box=await item.boundingBox();assert.ok(box.height>=47.9,'Small header touch target');}
  if((width===1366||width===390)){await page.screenshot({path:`${folder}/menu-${width}-${dark?'dark':'light'}.png`});}
  await page.keyboard.press('Escape');assert.equal(await page.locator('.rt-menu-panel').count(),0);assert.equal(await menu.evaluate(b=>b===document.activeElement),true);
  if(width===1366||width===390)await header.screenshot({path:`${folder}/header-${width}-${dark?'dark':'light'}.png`});
  await page.keyboard.press('Enter');await header.getByLabel('Class or semester',{exact:true}).waitFor();
  await page.locator('main').click({position:{x:5,y:120},force:true});assert.equal(await page.locator('.rt-menu-panel').count(),0);
  await menu.click();await header.getByRole('tab',{name:'More',exact:true}).click();assert.equal(await header.locator('.rt-more-nav>a').count(),7);
  await header.getByRole('tab',{name:'Search',exact:true}).click();await header.getByLabel('What are you studying?',{exact:true}).fill('DIT ICT');
  await Promise.all([page.waitForURL(url=>url.pathname==='/classes/'&&url.searchParams.get('q')==='DIT ICT'),header.getByLabel('What are you studying?',{exact:true}).press('Enter')]);
  await page.getByRole('heading',{name:'Find your class, subject or topic',exact:true}).waitFor();
  await page.waitForFunction(()=>document.querySelector('.rt-main-nav a[href="/classes/"]')?.getAttribute('aria-current')==='page');
  assert.ok(await page.locator('.study-result').count());
  const theme=page.getByRole('button',{name:dark?'Switch to light theme':'Switch to dark theme',exact:true});await theme.click();assert.equal(await page.evaluate(()=>document.documentElement.classList.contains('dark')),!dark);
  await page.reload();await page.waitForFunction(()=>{const b=document.querySelector('.site-header button[aria-label^="Switch to"]');return b&&!b.disabled;});await page.waitForFunction(d=>document.documentElement.classList.contains('dark')===d,!dark);
  assert.deepEqual(errors,[]);checks.push({width,height,dark,headerHeight:closed.height,primaryLinks:5,secondaryLinks:7,overflow:false,menuWithinViewport:true,escapeFocusRestore:true,outsideDismiss:true,classResourceShortcuts:true,searchSubmitted:true,themePersistence:true,pageErrors:errors});await context.close();
 }
 const page=await browser.newPage({viewport:{width:1366,height:900}});await page.goto(base+'/');
 await page.getByRole('button',{name:'Toggle menu',exact:true}).click();await page.getByLabel('Class or semester',{exact:true}).locator('[data-value="11th-class"]').click();
 await page.locator('.rt-study-shortcut').filter({hasText:'MCQ practice'}).click();
 await page.waitForURL(url=>url.pathname==='/classes/'&&url.searchParams.get('class')==='11th-class'&&url.searchParams.get('resource')==='mcqs');
 await page.waitForFunction(()=>document.querySelector('.rt-main-nav a[href*="resource=mcqs"]')?.getAttribute('aria-current')==='page');
 assert.equal(await page.locator('.study-finder [aria-label="Class or program"] [aria-pressed=true]').getAttribute('data-value'),'11th-class');assert.equal(await page.locator('.study-finder [aria-label="Resource type"] [aria-pressed=true]').getAttribute('data-value'),'mcqs');
 await page.getByRole('button',{name:'Toggle menu',exact:true}).click();assert.equal(await page.getByLabel('Class or semester',{exact:true}).locator('[aria-pressed=true]').getAttribute('data-value'),'11th-class');await page.keyboard.press('Escape');
 await page.goto(base+'/');await page.getByRole('button',{name:'Search study resources',exact:true}).click();await page.setViewportSize({width:360,height:900});await page.keyboard.press('Escape');assert.equal(await page.getByRole('button',{name:'Toggle menu',exact:true}).evaluate(b=>b===document.activeElement),true);
 await page.emulateMedia({reducedMotion:'reduce'});assert.ok(await page.locator('.site-header').evaluate(el=>parseFloat(getComputedStyle(el).transitionDuration)<=0.0001));await page.close();
}finally{await browser.close();if(!process.argv.includes('--serve'))await new Promise(resolve=>server.close(resolve));}
const report={checkedAt:new Date().toISOString(),scope:'Actual Header, Hero and StudyFinder components in a local preview; not published',baseline,current,scenarios:checks.length,checks};
await fs.writeFile(folder+'/checks.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({scenarios:checks.length,allPassed:true,baseline,current,preview:process.argv.includes('--serve')?base:null}));
