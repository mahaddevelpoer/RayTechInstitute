import {revisionFor} from '../content/dit/book-answers/revision.mjs';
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
 const referencesFor=pages=>pages.map(printedPage=>{
  const photo=manifest.images.find(r=>r.selected&&r.book===bank.book&&r.chapter===bank.chapter&&r.page===printedPage);
  const index=doc.pages.indexOf(printedPage);
  if(!photo||index<0)throw Error(`Missing source: ${key}/${printedPage}`);
  return {printedPage,image:photo.file,imageSha256:photo.sha256,pdfPage:index+1,
   url:`https://raytechinstitute.com/documents/dit/textbook-pages/${doc.file}#page=${index+1}`};
 });
 const longPath=path.resolve(dir,'long',`${key}.mjs`);
 let longBank;
 try{await fs.access(longPath);longBank=(await import(pathToFileURL(longPath).href)).default;}catch(error){if(error.code!=='ENOENT')throw error;}
 const seen=new Set();
 const rows=bank.answers.map(([number,page,question,text])=>{
  if(seen.has(number)||number!==seen.size+1)throw Error(`Exercise numbering: ${key}/${number}`);
  seen.add(number);
  if(text!==null&&(typeof text!=='string'||!text.trim()))throw Error('Answer must be a complete quotation or null');
  const sourcePages=key==='python-2'&&number===30?[76,77]:[page];
  const references=referencesFor(sourcePages);
  const notes=(bank.sourceNotes??[]).filter(n=>n.question===number||n.questions?.includes(number)).map(n=>n.text);
  const revision=revisionFor(key,number,longBank);
  if((text===null)!==Boolean(revision))throw Error('Check revision coverage '+key+'/'+number);
  if(revision)for(const part of revision.parts){
   part.references=referencesFor(part.pages);
   part.textSha256=hash(part.text);
  }
  return {number,question,text,...(revision?{revision}:{}),status:text===null?'needs-complete-source':'visually-transcribed',references,notes,
   ...(text===null?{}:{textSha256:hash(text)})};
 });
 const ready=rows.filter(r=>r.text!==null).length;
 const extra=rows.length-ready;
 const name=bank.book==='ict'?'ICT':'Python';
 const pdfUrl=`/documents/dit/book-answers/dit-${key}-textbook-answers.pdf`;
 const sourceUrl=`https://raytechinstitute.com/documents/dit/textbook-pages/${doc.file}`;
 const lines=[
  '## Quick summary: textbook answers',
  extra?'Revise all '+rows.length+' listed short questions with '+ready+' full exercise answers and '+extra+' sets of selected textbook excerpts or key terms. Follow the page links to check the original wording.':`Study ${ready} English short answers transcribed from the supplied DIT ${name} Chapter ${bank.chapter} textbook photographs. Each answer links to its printed book page. The wording is kept separate from RayTech explanations. Unreadable or missing text is marked pending, with no guessed completions.`,
  `[Download typed textbook answers](https://raytechinstitute.com${pdfUrl}) | [Read the photographed chapter](${sourceUrl})`,
  `**Transcription checked:** 30 November 2026. **Coverage:** ${ready} complete answers; ${rows.length-ready} listed answers need a complete source${bank.missingPages?.length?'; more exercise questions may be on missing pages 35-39':''}. This is an English transcription of the supplied edition, not an official board answer key. Printed spelling and grammar are retained; only line wrapping and whitespace are normalised. Urdu remains available in the source photographs.`,
  '**Remaining source review:** full long-answer passages remain under review. The printed MCQ key below is a transcription and can contain source errors.',
  '## Textbook short questions and printed answers',
 ];
 for(const row of rows){
  lines.push(`### Book Q${row.number}. ${row.question}`);
  if(row.revision){
   lines.push('**'+row.revision.label+'**');
   for(const part of row.revision.parts)lines.push('> '+part.text);
   const refs=new Map(row.revision.parts.flatMap(p=>p.references).map(r=>[r.printedPage,r.url]));
   lines.push([...refs].map(([n,url])=>'[Revision page '+n+']('+url+')').join(' | '));
  }
  lines.push(row.text===null?'**Exercise source:** The full printed answer is incomplete in the photo.':`> ${row.text}`);
  lines.push(row.references.map(r=>`[Book page ${r.printedPage}](${r.url})`).join(' | '));
  for(const note of row.notes)lines.push(`**Source/editorial note, outside the quotation:** ${note}`);
 }
 const mcqBank=(await import(pathToFileURL(path.resolve(dir,'mcqs',`${key}.mjs`)).href)).default;
 const mcqNumbers=new Set();
 const mcqs=mcqBank.questions.map(([number,page,question,options,pages])=>{
  if(mcqNumbers.has(number)||!question||options.length!==4||options.some(o=>typeof o!=='string'||!o))throw Error(`Incomplete MCQ: ${key}/${number}`);
  mcqNumbers.add(number);
  const printedKey=mcqBank.printedKey[number-1];
  if(!/^[a-d]$/.test(printedKey))throw Error(`Missing printed key: ${key}/${number}`);
  return {number,question,options,printedKey,reviewRequired:mcqBank.keyIssues.includes(number),
   references:referencesFor(pages??[page]),keyReference:referencesFor([mcqBank.keyPage])[0],
   notes:[...(mcqBank.notes??[]).filter(n=>n.number===number).map(n=>n.text),...(mcqBank.issueNotes?.[number]?[mcqBank.issueNotes[number]]:[])],
   textSha256:hash(JSON.stringify({question,options,printedKey}))};
 });
 const missingMcqNumbers=mcqBank.missingNumbers??[];
 for(let n=1;n<=mcqBank.printedKey.length;n++)if(!mcqNumbers.has(n)&&!missingMcqNumbers.includes(n))throw Error(`Unexplained MCQ gap: ${key}/${n}`);
 lines.push('## Printed MCQs and textbook key',
  `${mcqs.length} photographed English MCQs are transcribed below with their original option order and printed answer letters. The printed key is not an independently validated marking scheme. Flagged questions need review; the key is not silently corrected or used to score the interactive practice quiz. Blanks are normalised to underscores.`,
  `[Read the printed key, book page ${mcqBank.keyPage}](${referencesFor([mcqBank.keyPage])[0].url})`);
 if(missingMcqNumbers.length)lines.push(`**Numbering gap in the source:** Q${missingMcqNumbers.join(', Q')} has a key entry but no photographed question. Its text has not been invented.`);
 for(const q of mcqs){
  lines.push(`### Book MCQ ${q.number}. ${q.question}`,
   q.options.map((option,i)=>`${String.fromCharCode(65+i)}) \`${option}\``).join('\n\n'),
   `**Printed key: ${q.printedKey.toUpperCase()}.** This records the textbook key${q.reviewRequired?'; source wording or answer requires review':''}.`,
   q.references.map(r=>`[MCQ source, book page ${r.printedPage}](${r.url})`).join(' | '));
  if(q.reviewRequired)lines.push('**Review required:** do not treat this printed key as a checked solution. Compare the source wording and textbook explanation.');
  for(const note of q.notes)lines.push(`**Source note:** ${note}`);
 }
 const examination=(bank.examination??[]).map(([number,page,question,related])=>{
  for(const n of related)if(!seen.has(n))throw Error(`Unknown related answer: ${key}/${n}`);
  const index=doc.pages.indexOf(page);if(index<0)throw Error('Missing examination page');
  return {number,page,question,related,url:`${sourceUrl}#page=${index+1}`};
 });
 const longAnswers=[];
 if(longBank)for(const [number,ids] of Object.entries(longBank.answers)){
  const exam=examination.find(e=>e.number===Number(number));if(!exam)throw Error(`Unknown long question: ${key}/${number}`);
  const sections=ids.map(id=>{
   if(id.startsWith('short:')){
    const row=rows.find(r=>r.number===Number(id.slice(6)));if(!row?.text)throw Error(`Long answer uses incomplete short answer: ${key}/${id}`);
    return {id,heading:row.question,text:row.text,references:row.references,notes:row.notes,textSha256:row.textSha256};
   }
   const passage=longBank.passages.find(p=>p[0]===id);if(!passage)throw Error(`Missing long passage: ${key}/${id}`);
   const [,pages,heading,text]=passage;
   return {id,heading,text,references:referencesFor(pages),notes:[],textSha256:hash(text)};
  });
  const notes=longBank.answerNotes?.[number]??[];
  const coverage=longBank.partialAnswers?.includes(Number(number))?'partial-source':'mapped-source';
  longAnswers.push({number:Number(number),question:exam.question,reviewedOn:longBank.reviewedOn,coverage,notes,sections});
 }
 if(longAnswers.length){
  lines.push('## Long answers in textbook wording',
   'The following answers are compiled from the supplied book paragraphs and printed short answers. Each quoted paragraph keeps its source wording. The selection and section labels are editorial organisation, not a claim that the book prints these as a complete official solved-paper answer.');
  for(const answer of longAnswers){
   lines.push(`### Long Q${answer.number}. ${answer.question}`);
   if(answer.coverage==='partial-source')lines.push('**Partial source coverage:** the supplied passage does not fully answer every part of this question.');
   for(const note of answer.notes)lines.push(`**Source/editorial note, outside the quotation:** ${note}`);
   for(const s of answer.sections){lines.push(`**${s.heading}**`,`> ${s.text}`,s.references.map(r=>`[Book page ${r.printedPage}](${r.url})`).join(' | '));for(const note of s.notes)lines.push(`**Source/editorial note:** ${note}`);}
  }
 }
 const partialLongCount=longAnswers.filter(a=>a.coverage==='partial-source').length;
 lines[4]=`**Exercise coverage:** ${mcqs.length} printed MCQs; ${longAnswers.length} long questions have mapped textbook excerpts${partialLongCount?`, including ${partialLongCount} with partial source coverage`:''}. ${Math.max(0,examination.length-longAnswers.length)} listed long questions still need full passage mapping. Other body passages remain under review. The printed MCQ key can contain source errors.`;
 if(examination.length){
  lines.push('## Printed examination questions',
   'Only examination questions visible in the supplied pages are listed. Related short-answer references are revision pointers. Mapped excerpts, where available, appear in the preceding long-answer section. Other full passages remain under review. This is not an official marking scheme.');
  for(const e of examination){
   const mapped=longAnswers.find(a=>a.number===e.number);
   lines.push(`### Examination Q${e.number}. ${e.question}`,
    `[Printed question, book page ${e.page}](${e.url})`);
   if(mapped)lines.push(`See Long Q${e.number} in the preceding section.${mapped.coverage==='partial-source'?' Its source coverage is partial.':''}`);
   if(e.related.length)lines.push(`Related textbook short answers: ${e.related.map(n=>`Q${n}`).join(', ')}.`);
   else if(!mapped)lines.push('Full answer passage remains under source review.');
  }
 }
 const noteId=bank.book==='ict'?`dit-ict-chapter-${bank.chapter}-${ictSlugs[bank.chapter-1]}`:`dit-complete-python-${bank.chapter}-study-guide`;
 const item={key,noteId,book:bank.book,chapter:bank.chapter,title:bank.title,language:bank.language,reviewedOn:extra?'2026-12-16':longBank?.reviewedOn??'2026-12-01',shortAnswersReviewedOn:bank.reviewedOn,mcqsReviewedOn:'2026-12-01',
  bankSha256:hash((await fs.readFile(`${dir}/${key}.mjs`,'utf8')).replace(/\r\n/g,'\n')),sourcePdfSha256:doc.sha256,
  mcqSourceSha256:hash((await fs.readFile(`${dir}/mcqs/${key}.mjs`,'utf8')).replace(/\r\n/g,'\n')),
  ...(longBank?{longSourceSha256:hash((await fs.readFile(longPath,'utf8')).replace(/\r\n/g,'\n'))}:{}),
  ...(longBank?.examinationStartsNewPage===false?{examinationStartsNewPage:false}:{}),
  sourceUrl,pdfUrl,ready,pending:rows.length-ready,missingPages:bank.missingPages??[],rows,mcqs,missingMcqNumbers,longAnswers,examination,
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
