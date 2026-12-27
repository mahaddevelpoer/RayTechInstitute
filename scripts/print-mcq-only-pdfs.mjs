// Preserve browser Urdu shaping used by the established bilingual PDF pipeline.
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import {questionFingerprint} from './dit-bank-integrity.mjs';
const {banks}=JSON.parse(await fs.readFile('artifacts/mcq-only-20261203/source.json','utf8'));
const dir=path.resolve('artifacts/mcq-only-20261203');
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Place fathatan before its alif carrier in print runs to retain that carrier in Chrome PDF text extraction.
// The source question strings and answer identities stay unchanged.
const lines=v=>String(v).replace(/\u0627\u064b/g,'\u064b\u0627').split('\n').map(t=>`<span class="text-line" dir="auto"${/[\u0600-\u06ff]/.test(t)?' lang="ur"':''}>${esc(t)}</span>`).join('');
const font=pathToFileURL(path.resolve('public/fonts/noto-naskh-arabic/NotoNaskhArabic.ttf')).href;
const manifest=[];
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'msedge'}:{}),headless:true});
const selected=process.env.MCQ_PDF_BANKS?.split(',');
try{for(const bank of banks){if(selected&&!selected.includes(bank.id))continue;
 async function print(modules,url){
  const title=(bank.classSlug==='11th-class'?'11th Class':'DIT')+' '+bank.title;
  const html=`<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(title)} MCQs</title><style>
   @font-face{font-family:Urdu;src:url('${font}')}@page{size:A4;margin:15mm 16mm 17mm}*{box-sizing:border-box}body{margin:0;color:#111827;font:10pt/1.45 Arial,Urdu,sans-serif}h1{font-size:15pt;line-height:1.3;margin:0 0 12pt}h2{font-size:13pt;line-height:1.3;margin:0 0 10pt}h3{font-size:10pt;margin:10pt 0 6pt;color:#374151}.chapter+.chapter{break-before:page}.question{break-inside:avoid;margin:0 0 11pt}.prompt{display:flex;gap:5pt;font-weight:700;margin-bottom:4pt}.wording{flex:1;min-width:0}.text-line{display:block}[lang=ur]{font-family:Arial,'Segoe UI',sans-serif;font-feature-settings:"liga" 0,"clig" 0,"rlig" 0;font-size:11pt;line-height:1.7}.option{display:grid;grid-template-columns:15pt 1fr;gap:3pt;margin:2pt 0 0 12pt}h1,h2,h3{break-after:avoid}.answer{font-weight:700;margin:5pt 0 0 12pt}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:9pt/1.4 Consolas,monospace;margin:5pt 0}.watermark{position:fixed;z-index:-1;top:44%;left:8%;transform:rotate(-38deg);color:#f1f3f5;font-size:34pt;font-weight:bold;white-space:nowrap}[dir=auto]{unicode-bidi:plaintext}.number{font-weight:700;margin-right:5pt}
  </style><body><div class="watermark">raytechinstitute.com</div>${modules.map(m=>{let topic='';const questions=m.printOrder.map(id=>m.questions.find(q=>q.id===id));return `<section class="chapter"><h1>${esc(title)} MCQs</h1><h2>Chapter ${m.number}: ${esc(m.title)}</h2>${questions.map((q,i)=>{let heading='';const group=q.topic+(q.id.startsWith('dit-print-')?' · Printed exercise':q.id.startsWith('dit-concept-')?' · Concept practice':q.id.startsWith('dit-guide-')?' · Guide practice':'');if(group!==topic){topic=group;heading=`<h3>${esc(topic)}</h3>`;}return heading+`<article class="question" data-question-id="${esc(q.id)}"><div class="prompt"><span class="number">${q.exerciseNumber?'Exercise Q'+q.exerciseNumber:'Q'+(i-m.exerciseQuestions+1)}.</span><span class="wording">${lines(q.question)}</span></div>${q.codeSnippet?`<pre>${esc(q.codeSnippet)}</pre>`:''}${q.options.map((o,j)=>`<div class="option"><span>${'ABCD'[j]})</span> <span>${lines(o)}</span></div>`).join('')}<div class="answer">Correct answer: ${'ABCD'[q.correctIndex]}</div></article>`;}).join('')}</section>`;}).join('')}</body></html>`;
  const key=path.basename(url,'.pdf');const htmlFile=path.join(dir,key+'.html');await fs.writeFile(htmlFile,html);
  const page=await browser.newPage();await page.goto(pathToFileURL(htmlFile).href,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);
  const count=modules.reduce((n,m)=>n+m.questions.length,0);if(await page.locator('.question').count()!==count)throw Error('Wrong print count');
  const oversized=await page.locator('.question').evaluateAll(rows=>rows.filter(r=>r.getBoundingClientRect().height>940).map(r=>r.dataset.questionId));if(oversized.length)throw Error('Question too tall for A4: '+oversized.join(','));
  const file=path.resolve('public'+url);await fs.mkdir(path.dirname(file),{recursive:true});
  await page.pdf({path:file,preferCSSPageSize:true,printBackground:true,tagged:true,outline:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="width:100%;font:8px Arial;color:#475569;padding:0 16mm;display:flex;justify-content:space-between"><span>raytechinstitute.com</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>'});await page.close();
  const bytes=await fs.readFile(file);return {url,questions:count,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};
 }
 const chapterPdfs=[];for(const module of bank.modules){chapterPdfs.push({...await print([module],module.url),number:module.number,storedChapterNumber:module.storedChapterNumber,title:module.title,exerciseQuestions:module.exerciseQuestions,practiceQuestions:module.practiceQuestions});}
 const combined=await print(bank.modules,bank.url);
 manifest.push({id:bank.id,title:bank.title,classSlug:bank.classSlug,subjectSlug:bank.subjectSlug,...(bank.bookId?{bookId:bank.bookId}:{}),...combined,chapters:bank.modules.length,exerciseQuestions:bank.modules.reduce((n,m)=>n+m.exerciseQuestions,0),practiceQuestions:bank.modules.reduce((n,m)=>n+m.practiceQuestions,0),questionSha256:bank.questionSha256,snapshotDate:'2026-12-03',chapterPdfs});
 console.log(`${bank.id}: ${combined.questions} questions, ${chapterPdfs.length} chapter PDFs and combined bank.`);
}}finally{await browser.close();}
await fs.mkdir('content/mcq-only',{recursive:true});
if(selected){const previous=JSON.parse(await fs.readFile('content/mcq-only/pdf-manifest.json','utf8'));for(const bank of previous)if(!manifest.some(b=>b.id===bank.id))manifest.push(bank);manifest.sort((a,b)=>banks.findIndex(r=>r.id===a.id)-banks.findIndex(r=>r.id===b.id));}
await fs.writeFile('content/mcq-only/pdf-manifest.json',JSON.stringify(manifest,null,2)+'\n');
await fs.writeFile('content/dit/study-banks.generated.json',JSON.stringify(manifest.filter(b=>b.classSlug==='dit-intermediate').map(({classSlug,subjectSlug,bookId,...b})=>b),null,2)+'\n');
