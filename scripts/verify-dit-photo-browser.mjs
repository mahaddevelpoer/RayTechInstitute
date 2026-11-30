import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {build} from 'esbuild';
import {chromium} from 'playwright';
const notes=JSON.parse(await fs.readFile('content/dit/photo-sources-20261130/notes.json','utf8'));
const dir='artifacts/dit-photo-review-20261130/browser';
await fs.mkdir(dir,{recursive:true});
const bundle=await build({stdin:{contents:`import React from 'react';import{createRoot}from'react-dom/client';import{NotesClientView}from'./src/components/educational/NotesClientView';import{PdfDetailClientView}from'./src/components/educational/PdfDetailClientView';import notes from'./content/dit/photo-sources-20261130/notes.json';const note=notes.find(n=>location.pathname.endsWith('/'+n.id+'/'));const subject=location.pathname.split('/')[3];createRoot(document.getElementById('root')).render(note?<PdfDetailClientView backHref={'/classes/dit-intermediate/'+subject+'/notes/'} backLabel="All notes" eyebrow="Textbook source pages" title={note.title} description={note.description} content={note.content} pdfUrl={note.pdfUrl} metadata={[note.chapterTitle,'Prepared 30 November 2026']} lastUpdated={note.lastUpdated}/>:<NotesClientView classSlug="dit-intermediate" subjectSlug={subject}/>);`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,jsx:'automatic',format:'iife',platform:'browser',write:false,alias:{'next/link':path.resolve('src/components/StaticLink.tsx')},define:{'process.env.NODE_ENV':'"production"'}});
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
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'msedge'}:{}),headless:true});
const checks=[];
try{for(const width of [360,1366])for(const theme of ['light','dark']){
 const page=await browser.newPage({viewport:{width,height:960},colorScheme:theme});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(theme=>document.addEventListener('DOMContentLoaded',()=>document.documentElement.classList.toggle('dark',theme==='dark')),theme);
 for(const subject of ['dit-ict','dit-python']){
  await page.goto(`${base}/classes/dit-intermediate/${subject}/notes/`);
  for(const note of notes.filter(n=>n.subjectSlug===subject))await page.getByText(note.title,{exact:true}).waitFor();
 }
 for(const note of notes){
  await page.goto(`${base}/classes/dit-intermediate/${note.subjectSlug}/notes/${note.id}/`);
  await page.getByRole('heading',{level:1}).waitFor();assert.equal(await page.locator('h1').count(),1);
  assert.equal(await page.locator('.markdown-article table').count(),2);
  const text=await page.locator('body').innerText();assert.ok(text.includes('Textbook exercises'));assert.ok(text.includes('Page-by-page reading'));
  if(note.id==='dit-python-chapter-1-textbook-pages'){assert.ok(text.includes('pages 35-39 are missing'));assert.ok(text.includes('book page 11 is out of focus'));}
  if(note.id==='dit-python-chapter-2-textbook-pages')assert.ok(text.includes('book page 46 is out of focus in both supplied copies'));
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false);
  if(width===360&&theme==='light'&&note.chapterNumber===1)await page.screenshot({path:`${dir}/${note.id}.png`});
 }
 assert.deepEqual(errors,[]);checks.push({width,theme,sourceResources:9,notesDirectories:true,pageTables:true,missingAndBlurredWarnings:true,noOverflow:true,noPageErrors:true});
 await page.close();
}}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
await fs.writeFile(dir+'/checks.json',JSON.stringify({scope:'Local component/browser preview; not a production deployment',checks},null,2)+'\n');
console.log(JSON.stringify(checks));
