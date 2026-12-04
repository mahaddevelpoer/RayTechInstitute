// Local component QA. Does not write to a database or deploy a site.
import fs from 'node:fs/promises';
import http from 'node:http';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {build} from 'esbuild';
import {chromium} from 'playwright';
import {loadTypescript} from './load-typescript.mjs';
const data=JSON.parse(await fs.readFile('content/related-studies-2027/generated.json','utf8'));
const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
const questions=data.mcqs.filter(q=>q.classSlug==='11th-class'&&((q.subjectSlug==='statistics'&&q.chapterNumber===1)||(['physics','mathematics','english'].includes(q.subjectSlug)&&q.chapterNumber===3)));
const topics=buildMcqTopics(questions,data.chapters);assert.equal(topics.length,15);
const folder='artifacts/class11-batch-20261204/component-practice';await fs.mkdir(folder,{recursive:true});
const bundle=await build({stdin:{contents:`import React from 'react';import{createRoot}from'react-dom/client';import{TopicMCQPractice}from'./src/components/educational/TopicMCQPractice';const topics=${JSON.stringify(topics)};const topic=topics.find(t=>t.href===location.pathname);createRoot(document.getElementById('root')).render(<main className="mcq-topic-page"><h1>{topic.title}</h1><TopicMCQPractice questions={topic.questions}/></main>);`,resolveDir:process.cwd(),loader:'tsx'},bundle:true,jsx:'automatic',format:'iife',platform:'browser',write:false,define:{'process.env.NODE_ENV':'"production"'}});
execFileSync(process.execPath,['node_modules/tailwindcss/lib/cli.js','-i','src/app/globals.css','-o',folder+'/styles.css'],{stdio:'pipe'});
const css=await fs.readFile(folder+'/styles.css');
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 if(url.pathname==='/app.js'){res.setHeader('content-type','text/javascript');res.end(bundle.outputFiles[0].text);return;}
 if(url.pathname==='/styles.css'){res.setHeader('content-type','text/css');res.end(css);return;}
 res.setHeader('content-type','text/html');res.end(`<!doctype html><html class="${url.searchParams.has('dark')?'dark':''}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/styles.css"><div id="root"></div><script src="/app.js"></script></html>`);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'msedge'}:{}),headless:true});const checks=[];
try{for(const width of [360,1366])for(const dark of [false,true]){
 const context=await browser.newContext({viewport:{width,height:950}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const topic of topics){
  await page.goto(base+topic.href+(dark?'?dark=1':''));await page.locator('.topic-interactive[data-ready="true"]').waitFor();
  const choices=page.locator('.mcq-choice-options');const button=name=>page.getByRole('button',{name,exact:true});
  assert.equal(await page.locator('.topic-question-bank>li').count(),1);
  const wrong=(topic.questions[0].correctIndex+1)%4;await choices.getByRole('radio').nth(wrong).check();
  assert.equal(await choices.locator('[data-answer-state]').count(),0);await button('OK').click();
  assert.equal(await choices.locator('[data-answer-state="incorrect"]').count(),1);assert.equal(await choices.locator('[data-answer-state="correct"]').count(),1);
  await button('Next question').click();await choices.getByRole('radio').nth(topic.questions[1].correctIndex).check();
  await button('Previous').click();assert.equal(await choices.getByRole('radio').nth(wrong).isChecked(),true);assert.equal(await choices.locator('[data-answer-state="incorrect"]').count(),1);
  await button('Next question').click();await page.reload();await page.locator('.topic-interactive[data-ready="true"]').waitFor();
  assert.equal(await choices.getAttribute('data-question-id'),topic.questions[1].id);assert.equal(await choices.getByRole('radio').nth(topic.questions[1].correctIndex).isChecked(),true);
  await button('OK').click();assert.equal(await choices.locator('[data-answer-state="correct"]').count(),1);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  checks.push({width,dark,topic:topic.title,questions:topic.questions.length,selection:true,okFeedback:true,previousRestore:true,reloadRestore:true,noOverflow:true});
 }
 assert.deepEqual(errors,[]);await context.close();
}}finally{await browser.close();await new Promise(resolve=>server.close(resolve));}
await fs.writeFile(folder+'/checks.json',JSON.stringify({scope:'Actual shared component with all 15 new topic banks; local, not a production-route check',checks},null,2)+'\n');
console.log(JSON.stringify({topicScenarios:checks.length,allPassed:true}));
