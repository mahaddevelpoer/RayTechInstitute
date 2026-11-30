import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
const root='content/dit/photo-sources-20261130';
const manifest=JSON.parse(await fs.readFile(`${root}/manifest.json`,'utf8'));
const ranges={
 'ict-1':[[18,21],[21,27],[27,27]],'ict-2':[[44,47],[47,52],[52,53]],
 'ict-3':[[62,64],[64,68],[68,68]],'ict-4':[[75,78],[78,81],[81,82]],
 'ict-5':[[103,107],[107,112],[112,113]],'ict-6':[[120,123],[123,127],[127,127]],
 'ict-7':[[153,158],[158,165],[165,165]],'python-1':[[30,34],[34,34],null],
 'python-2':[[69,73],[73,77],[77,77]],
};
const publicDir='public/documents/dit/textbook-pages';
await fs.mkdir(publicDir,{recursive:true});
for(const book of ['ict','python']){
 const file=`dit-${book}-supplied-chapters.pdf`;
 await fs.copyFile(path.join('output/pdf/dit-source-20261130',file),path.join(publicDir,file));
}
const notes=[];
for(const d of manifest.documents){
 const bytes=await fs.readFile(path.join('output/pdf/dit-source-20261130',d.file));
 if(createHash('sha256').update(bytes).digest('hex')!==d.sha256)throw Error(`PDF mismatch: ${d.file}`);
 await fs.writeFile(path.join(publicDir,d.file),bytes);
 const url=`/documents/dit/textbook-pages/${d.file}`;
 const name=d.book==='ict'?'ICT':'Python';
 const section=(label,range)=>range?`| ${label} | ${range[0]===range[1]?range[0]:`${range[0]}-${range[1]}`} | [Open ${label.toLowerCase()}](https://raytechinstitute.com${url}#page=${d.pages.indexOf(range[0])+1}) |`:`| ${label} | Not supplied | Missing pages are not reconstructed |`;
 const content=[
  '## Quick summary',
  `Read the supplied DIT ${name} Chapter ${d.chapter} textbook photographs in printed page order. This resource preserves the English and Urdu text, diagrams and exercises visible in the supplied pages. It accompanies RayTech study notes; it is a digitised source copy, not a newly authored textbook or an official PBTE publication.`,
  `## Chapter ${d.chapter}: ${d.title}`,
  `**Available printed pages:** ${d.pages[0]}-${d.pages.at(-1)} (${d.count} pages). The PDF footer and bookmarks retain the printed book page numbers. Photo backgrounds are clipped outside the page; the original image files are unchanged.`,
  `[Download the chapter textbook pages](https://raytechinstitute.com${url})`,
  `[Download all supplied ${name} chapters](https://raytechinstitute.com/documents/dit/textbook-pages/dit-${d.book}-supplied-chapters.pdf)${d.book==='python'?' (Chapter 1 remains incomplete; pages 35-39 are missing)':''}`,
  '## Textbook exercises',
  'The following are the photographed textbook questions and printed answers. RayTech original revision questions remain separate. A printed answer is not automatically an independently verified answer key.',
  '| Section | Printed book pages | Read in the PDF |\n| --- | --- | --- |',
  ...['MCQs and printed key','Short questions and printed answers','Examination questions'].map((label,i)=>section(label,ranges[`${d.book}-${d.chapter}`][i])),
  '## Page-by-page reading',
  '| Printed book page | Open the supplied page |\n| --- | --- |',
  ...d.pages.map((p,i)=>`| ${p} | [Read book page ${p}](https://raytechinstitute.com${url}#page=${i+1})${d.rescanPages.includes(p)?' - source photograph is blurred; clearer scan needed':''} |`),
  '## Source quality and coverage',
  d.missingPages.length?'**Incomplete supplied chapter:** printed pages 35-39 are missing. The short-answer section continues beyond the provided page 34. Missing text and answers have not been invented.':'All printed page numbers in the stated range are represented once. This does not establish that the front matter, remaining chapters or entire course were supplied.',
  ...(d.rescanPages.length?[`**Clearer photograph required:** book page ${d.rescanPages.join(', ')} is out of focus${d.chapter===2?' in both supplied copies':''}. It is retained in its correct position, but its text${d.chapter===2?' and code':''} cannot be certified from this photograph.`]:[]),
  ...(d.book==='python'&&d.chapter===1?['The opening page is assigned page 8 from its chapter position before the photographed page 9; the opening photograph does not show a legible page number.']:[]),
  '## How this differs from the study guide',
  'The existing guide explains the syllabus with original examples, MCQs and solved revision questions. Its wording, question count and layout differ from this textbook. Use this source PDF for the exact supplied wording and exercise numbering; use the study guide for explanations. Raw machine-extracted text is kept for editorial checking and is not presented as a proofread transcription.',
  `## Related study resources\n[${name} notes and guides](/classes/dit-intermediate/dit-${d.book==='ict'?'ict':'python'}/notes/)\n\n[DIT class resources](/classes/dit-intermediate/)`,
 ].join('\n\n');
 notes.push({id:`dit-${d.book}-chapter-${d.chapter}-textbook-pages`,resourceKind:'notes',classSlug:'dit-intermediate',subjectSlug:`dit-${d.book==='ict'?'ict':'python'}`,chapterNumber:d.chapter,chapterTitle:d.title,title:`DIT ${name} Chapter ${d.chapter}: Textbook Pages and Exercises`,description:`Read DIT ${name} Chapter ${d.chapter} English and Urdu textbook pages in order, with photographed exercises, diagrams and clear source-coverage notes.`,pdfUrl:url,fileSize:`${(bytes.length/1024/1024).toFixed(1)} MB`,downloadCount:0,lastUpdated:'2026-11-30',actionButtonText:'Download textbook pages',content});
}
await fs.writeFile(`${root}/notes.json`,JSON.stringify(notes,null,2)+'\n');
console.log(`Prepared ${notes.length} separate textbook source resources; existing guides remain intact.`);
