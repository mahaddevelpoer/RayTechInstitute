import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import React from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import Markdown from 'react-markdown';
import gfm from 'remark-gfm';
import {chromium} from 'playwright';
const root='content/related-studies-2027',output='public/documents/related-studies-2027',qa='artifacts/related-studies-authoring-20261129/preview';
const data=JSON.parse(await fs.readFile(root+'/generated.json','utf8'));
await fs.mkdir(output,{recursive:true});await fs.mkdir(qa,{recursive:true});
const font=(await fs.readFile('public/fonts/noto-naskh-arabic/NotoNaskhArabic.ttf')).toString('base64');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const browser=await chromium.launch({...(process.platform==='win32'?{channel:'msedge'}:{}),headless:true});
const selectedArg=process.argv.find(arg=>arg.startsWith('--only='));
const selected=new Set(selectedArg?selectedArg.slice(7).split(','):[]);
for(const key of selected)if(!data.documents.some(d=>d.key===key))throw Error('Unknown document: '+key);
const manifest={};
const previous=JSON.parse(await fs.readFile(root+'/pdf-manifest.json','utf8').catch(()=>'{}'));
const rendererSource=await fs.readFile(fileURLToPath(import.meta.url),'utf8');
const hash=value=>createHash('sha256').update(value).digest('hex');
try{for(const document of data.documents){
 if(selected.size&&!selected.has(document.key)){if(!previous[document.key])throw Error('Unprinted document outside selection: '+document.key);manifest[document.key]=previous[document.key];continue;}
 const images=[...document.content.matchAll(/\/images\/related-studies-2027\/[A-Za-z0-9-]+\.svg/g)].map(m=>m[0]);
 const imageHashes=await Promise.all(images.map(async url=>hash(await fs.readFile('public'+url))));
 const rendererSha256=hash(rendererSource+font+JSON.stringify(imageHashes));
 const old=previous[document.key],existing=await fs.readFile(path.join(output,document.key+'.pdf')).catch(()=>null);
 if(old&&old.contentSha256===document.contentSha256&&old.rendererSha256===rendererSha256&&existing&&hash(existing)===old.sha256){manifest[document.key]=old;console.log(document.key,'cached');continue;}
 const rendered=renderToStaticMarkup(React.createElement(Markdown,{remarkPlugins:[gfm],components:{p:({children})=>React.createElement('p',{dir:'auto'},children)}},document.content)).replace(/src="(\/images\/related-studies-2027\/[^"<>]+)"/g,(_,src)=>`src="${pathToFileURL(path.resolve('public'+src)).href}"`).replace(/href="(\/[^"<>]*)"/g,(_,href)=>`href="https://raytechinstitute.com${href}"`);
 const preparedOn=document.reviewedOn?new Date(document.reviewedOn+'T00:00:00Z').toLocaleDateString('en-GB',{timeZone:'UTC',day:'numeric',month:'long',year:'numeric'}):'29 November 2026';
 const html=`<!doctype html><html lang="en"><meta charset="utf-8"><title>${esc(document.title)}</title><style>@font-face{font-family:Urdu;src:url(data:font/ttf;base64,${font})}@page{size:A4;margin:16mm 15mm 19mm}*{box-sizing:border-box}body{font:10.5pt/1.55 Arial,Urdu,sans-serif;color:#152d42}h1{font-size:23pt;line-height:1.2;border-bottom:3px solid #087f72;padding-bottom:5mm}h2{font-size:16pt;border-bottom:1px solid #b8cbd1;margin-top:8mm}h3{font-size:12pt;margin-top:6mm}h1,h2,h3{break-after:avoid}h3+p{break-after:avoid}p{orphans:3;widows:3}a{color:#086e66;overflow-wrap:anywhere}table{width:100%;border-collapse:collapse;font-size:9pt}th,td{border:1px solid #b1c3cc;padding:2mm;text-align:left;overflow-wrap:anywhere}thead{display:table-header-group}tr{break-inside:avoid}li{break-inside:avoid}img{max-width:100%;height:auto;break-inside:avoid}p:dir(rtl){font-family:Urdu,Arial,sans-serif;font-size:13pt;line-height:1.9}strong{color:#0f2940}.brand{color:#087f72;letter-spacing:1px;font-size:10pt}.credit{color:#4a6270;font-size:9pt}.watermark{position:fixed;top:45%;left:9%;transform:rotate(-28deg);font:bold 42pt Arial;opacity:.035;z-index:-1}</style><body><div class="watermark">raytechinstitute.com</div><p class="brand">RAYTECH INSTITUTE | ${document.course==='dit'?'PBTE DIT MATHEMATICS-I':'PUNJAB GRADE 11'}</p><h1>${esc(document.title)}</h1><p class="credit">Prepared ${preparedOn} | ${document.kind==='exercises'?'Solved textbook exercises':document.kind==='past-paper'?'Past-paper study companion':'Chapter study notes'} | Original study answers</p>${rendered}</body></html>`;
 const input=path.resolve(qa,document.key+'.html');await fs.writeFile(input,html);
 const page=await browser.newPage();await page.goto(pathToFileURL(input).href);await page.evaluate(()=>document.fonts.ready);
 await page.pdf({path:path.join(output,document.key+'.pdf'),preferCSSPageSize:true,printBackground:true,tagged:true,outline:true,displayHeaderFooter:true,headerTemplate:'<span></span>',footerTemplate:'<div style="font:8px Arial;width:100%;text-align:center;color:#425466">raytechinstitute.com | Original study edition | <span class="pageNumber"></span> / <span class="totalPages"></span></div>'});
 await page.setViewportSize({width:390,height:900});await page.screenshot({path:path.join(qa,document.key+'.png')});await page.close();
 const bytes=await fs.readFile(path.join(output,document.key+'.pdf'));manifest[document.key]={bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex'),contentSha256:document.contentSha256,sourceSha256:data.sourceSha256,rendererSha256};
 console.log(document.key,bytes.length);
}}finally{await browser.close();}
await fs.writeFile(root+'/pdf-manifest.json',JSON.stringify(manifest,null,2)+'\n');
