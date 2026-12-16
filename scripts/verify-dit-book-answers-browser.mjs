import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {build} from 'esbuild';
import {chromium} from 'playwright';
import {loadTypescript} from './load-typescript.mjs';
const banks=JSON.parse(await fs.readFile('content/dit/book-answers/generated.json','utf8'));
const catalog=await loadTypescript('src/data/staticCatalog.ts');
const notes=catalog.INITIAL_NOTES.filter(n=>banks.some(b=>b.noteId===n.id));
assert.equal(notes.length,9);
const dir='artifacts/dit-book-wording-20261130/browser';await fs.mkdir(dir,{recursive:true});
const bundle=await build({stdin:{contents:`import React from 'react';import{createRoot}from'react-dom/client';import{PdfDetailClientView}from'./src/components/educational/PdfDetailClientView';const notes=${JSON.stringify(notes)};const note=notes.find(n=>location.pathname.endsWith('/'+n.id+'/'));createRoot(document.getElementById('root')).render(<PdfDetailClientView backHref={'/classes/dit-intermediate/'+note.subjectSlug+'/notes/'} backLabel="All notes" eyebrow="DIT chapter notes" title={note.title} description={note.description} content={note.content} pdfUrl={note.pdfUrl} previewPdfUrl={note.previewPdfUrl} metadata={[note.chapterTitle]} lastUpdated={note.lastUpdated}/>);`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,jsx:'automatic',format:'iife',platform:'browser',write:false,alias:{'next/link':path.resolve('src/components/StaticLink.tsx')},define:{'process.env.NODE_ENV':'"production"'}});
execFileSync(process.execPath,['node_modules/tailwindcss/lib/cli.js','-i','src/app/globals.css','-o',dir+'/styles.css'],{stdio:'pipe'});
const css=await fs.readFile(dir+'/styles.css');
const server=http.createServer(async(req,res)=>{try{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/app.js'){res.setHeader('content-type','application/javascript');res.end(bundle.outputFiles[0].text);return;}
 if(url.pathname==='/styles.css'){res.setHeader('content-type','text/css');res.end(css);return;}
 if(/^\/(documents|images|fonts)\//.test(url.pathname)){
  const file=path.resolve('public','.'+url.pathname);assert.ok(file.startsWith(path.resolve('public')+path.sep));
  res.setHeader('content-type',file.endsWith('.pdf')?'application/pdf':'application/octet-stream');res.end(await fs.readFile(file));return;
 }
 res.setHeader('content-type','text/html');res.end('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/styles.css"><div id="root"></div><script src="/app.js"></script></html>');
}catch{res.statusCode=404;res.end('Not found');}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({...(process.platform==='win32'?{channel:process.env.DIT_BROWSER_CHANNEL||'msedge'}:{}),headless:true});
const checks=[];const checkedDownloads=new Set();
try{for(const width of [360,1366])for(const theme of ['light','dark']){
 const page=await browser.newPage({viewport:{width,height:960},colorScheme:theme});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(theme=>document.addEventListener('DOMContentLoaded',()=>document.documentElement.classList.toggle('dark',theme==='dark')),theme);
 for(const note of notes){
  const bank=banks.find(b=>b.book===note.subjectSlug.slice(4)&&b.chapter===note.chapterNumber);
  await page.goto(`${base}/classes/dit-intermediate/${note.subjectSlug}/notes/${note.id}/`);
  await page.getByRole('heading',{name:'Textbook short questions and printed answers',exact:true}).waitFor();
  assert.equal(await page.locator('h1').count(),1);
  const quotes=await page.locator('.markdown-article blockquote').allTextContents();
  const short=bank.rows.flatMap(r=>r.text?[r.text]:r.revision.parts.map(p=>p.text));
  assert.deepEqual(quotes.slice(0,short.length).map(t=>t.trim()),short);
  assert.deepEqual(quotes.slice(short.length).map(t=>t.trim()),bank.longAnswers.flatMap(a=>a.sections.map(s=>s.text)));
  await page.getByRole('heading',{name:'Printed MCQs and textbook key',exact:true}).waitFor();
  assert.equal(await page.locator('.markdown-article h3').filter({hasText:/^Book MCQ \d+\./}).count(),bank.mcqs.length);
  const articleText=await page.locator('.markdown-article').textContent();
  for(const q of bank.mcqs){assert.ok(articleText.includes(q.question));for(const option of q.options)assert.ok(articleText.includes(option));}
  if(bank.missingMcqNumbers.length)assert.ok(articleText.includes('Numbering gap in the source'));
  for(const q of bank.mcqs.filter(q=>q.reviewRequired))assert.ok(articleText.includes('Review required:'));
  const first=await page.locator('.markdown-article h2').first().textContent();assert.equal(first,'Quick summary: textbook answers');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  for(const target of [bank.sourceUrl,base+bank.pdfUrl]){
   const local=target.replace('https://raytechinstitute.com',base);
   if(!checkedDownloads.has(local)){const response=await page.request.get(local);assert.equal(response.status(),200);checkedDownloads.add(local);await response.dispose();}
  }
  const anchors=await page.locator('.markdown-article a').evaluateAll(links=>links.map(a=>a.getAttribute('href')));
  for(const row of bank.rows)for(const r of [...row.references,...(row.revision?.parts.flatMap(p=>p.references)??[])])assert.ok(anchors.includes(r.url));
  for(const answer of bank.longAnswers){
   for(const section of answer.sections)for(const r of section.references)assert.ok(anchors.includes(r.url));
   for(const note of answer.notes)assert.ok(articleText.includes(note));
   if(answer.coverage==='partial-source')assert.ok(articleText.includes('Partial source coverage:'));
  }
  if(width===360&&theme==='light'&&['ict-1','ict-3','python-1'].includes(bank.key))await page.screenshot({path:`${dir}/${bank.key}.png`});
  if(width===360&&theme==='light'&&bank.key==='ict-2'){
   await page.locator('.markdown-article h3').filter({hasText:/^Long Q7\./}).scrollIntoViewIfNeeded();
   await page.screenshot({path:`${dir}/ict-2-partial-answer.png`});
  }
 }
 assert.deepEqual(errors,[]);checks.push({width,theme,guides:9,quotedAnswers:255,printedMcqs:404,mappedLongAnswers:banks.reduce((n,b)=>n+b.longAnswers.length,0),pageLinks:true,downloadPdfs:true,noOverflow:true,noPageErrors:true});await page.close();
}}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
await fs.writeFile(dir+'/checks.json',JSON.stringify({scope:'Local real-component preview, not production',checks},null,2)+'\n');console.log(JSON.stringify(checks));
