import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import path from 'node:path';

const dir='content/dit/book-answers';
const hash=value=>createHash('sha256').update(value).digest('hex');
const manifest=JSON.parse(await fs.readFile('content/dit/photo-sources-20261130/manifest.json','utf8'));
const keys=[...Array.from({length:7},(_,i)=>`ict-${i+1}`),'python-1','python-2'];
const ictSlugs=['introduction-to-computers','system-unit-components','input-output-devices','digital-storage','system-software','application-software','the-internet-and-world-wide-web'];
const chapters=[];
for(const key of keys){
 const bank=(await import(pathToFileURL(path.resolve(dir,`${key}.mjs`)).href)).default;
 const doc=manifest.documents.find(d=>`${d.book}-${d.chapter}`===key);
 if(!doc)throw Error(`Missing photo document: ${key}`);
 const seen=new Set();
 const rows=bank.answers.map(([number,page,question,text])=>{
  if(seen.has(number)||number!==seen.size+1)throw Error(`Exercise numbering: ${key}/${number}`);
  seen.add(number);
  if(text!==null&&(typeof text!=='string'||!text.trim()))throw Error('Answer must be a complete quotation or null');
  const sourcePages=key==='python-2'&&number===30?[76,77]:[page];
  const references=sourcePages.map(printedPage=>{
   const photo=manifest.images.find(r=>r.selected&&r.book===bank.book&&r.chapter===bank.chapter&&r.page===printedPage);
   const index=doc.pages.indexOf(printedPage);
   if(!photo||index<0)throw Error(`Missing source: ${key}/${printedPage}`);
   return {printedPage,image:photo.file,imageSha256:photo.sha256,pdfPage:index+1,
    url:`https://raytechinstitute.com/documents/dit/textbook-pages/${doc.file}#page=${index+1}`};
  });
  const notes=(bank.sourceNotes??[]).filter(n=>n.question===number||n.questions?.includes(number)).map(n=>n.text);
  return {number,question,text,status:text===null?'needs-complete-source':'visually-transcribed',references,notes,
   ...(text===null?{}:{textSha256:hash(text)})};
 });
 const ready=rows.filter(r=>r.text!==null).length;
 const name=bank.book==='ict'?'ICT':'Python';
 const pdfUrl=`/documents/dit/book-answers/dit-${key}-textbook-answers.pdf`;
 const sourceUrl=`https://raytechinstitute.com/documents/dit/textbook-pages/${doc.file}`;
 const lines=[
  '## Quick summary: textbook answers',
  `Study ${ready} English short answers transcribed from the supplied DIT ${name} Chapter ${bank.chapter} textbook photographs. Each answer links to its printed book page. The wording is kept separate from RayTech explanations. Unreadable or missing text is marked pending, with no guessed completions.`,
  `[Download typed textbook answers](https://raytechinstitute.com${pdfUrl}) | [Read the photographed chapter](${sourceUrl})`,
  `**Transcription checked:** 30 November 2026. **Coverage:** ${ready} complete answers; ${rows.length-ready} listed answers need a complete source${bank.missingPages?.length?'; more exercise questions may be on missing pages 35-39':''}. This is an English transcription of the supplied edition, not an official board answer key. Printed spelling and grammar are retained; only line wrapping and whitespace are normalised. Urdu remains available in the source photographs.`,
  '**Remaining source review:** typed textbook MCQs and full long-answer passages are not certified by this short-answer transcription.',
  '## Textbook short questions and printed answers',
 ];
 for(const row of rows){
  lines.push(`### Book Q${row.number}. ${row.question}`);
  lines.push(row.text===null?'**Exact answer pending:** the complete wording is not readable or not supplied.':`> ${row.text}`);
  lines.push(row.references.map(r=>`[Book page ${r.printedPage}](${r.url})`).join(' | '));
  for(const note of row.notes)lines.push(`**Source/editorial note, outside the quotation:** ${note}`);
 }
 const examination=(bank.examination??[]).map(([number,page,question,related])=>{
  for(const n of related)if(!seen.has(n))throw Error(`Unknown related answer: ${key}/${n}`);
  const index=doc.pages.indexOf(page);if(index<0)throw Error('Missing examination page');
  return {number,page,question,related,url:`${sourceUrl}#page=${index+1}`};
 });
 if(examination.length){
  lines.push('## Printed examination questions',
   'Only examination questions visible in the supplied pages are listed. Related short-answer references are revision pointers, not complete long solutions or a marking scheme. Full textbook passages still need transcription.');
  for(const e of examination)lines.push(`### Examination Q${e.number}. ${e.question}`,
   `[Printed question, book page ${e.page}](${e.url})${e.related.length?`\n\nRelated textbook short answers: ${e.related.map(n=>`Q${n}`).join(', ')}.`:'\n\nFull answer passage remains under source review.'}`);
 }
 const noteId=bank.book==='ict'?`dit-ict-chapter-${bank.chapter}-${ictSlugs[bank.chapter-1]}`:`dit-complete-python-${bank.chapter}-study-guide`;
 const item={key,noteId,book:bank.book,chapter:bank.chapter,title:bank.title,language:bank.language,reviewedOn:bank.reviewedOn,
  bankSha256:hash((await fs.readFile(`${dir}/${key}.mjs`,'utf8')).replace(/\r\n/g,'\n')),sourcePdfSha256:doc.sha256,
  sourceUrl,pdfUrl,ready,pending:rows.length-ready,missingPages:bank.missingPages??[],rows,examination,
  content:lines.join('\n\n')};
 chapters.push(item);
}
await fs.writeFile(`${dir}/compiled.json`,JSON.stringify(chapters,null,2)+'\n');
const python=process.env.PYTHON??'python';
execFileSync(python,['-X','utf8','scripts/render-dit-book-answers.py'],{stdio:'inherit'});
for(const item of chapters){
 const bytes=await fs.readFile('public'+item.pdfUrl);
 item.pdfBytes=bytes.length;item.pdfSha256=hash(bytes);
}
await fs.writeFile(`${dir}/generated.json`,JSON.stringify(chapters,null,2)+'\n');
await fs.unlink(`${dir}/compiled.json`);
console.log(JSON.stringify({chapters:chapters.length,completeAnswers:chapters.reduce((n,c)=>n+c.ready,0),pendingListedAnswers:chapters.reduce((n,c)=>n+c.pending,0),productionWrites:0}));
