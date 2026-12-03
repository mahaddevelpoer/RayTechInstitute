import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {loadTypescript} from './load-typescript.mjs';
const banks=JSON.parse(await fs.readFile('content/mcq-only/pdf-manifest.json','utf8'));
const root=path.resolve('out');
let pdfs=0,chapters=0;
for(const bank of banks){
 const index=`/classes/${bank.classSlug}/${bank.subjectSlug}/mcqs/${bank.bookId?`books/${bank.bookId}/`:''}`;
 const html=await fs.readFile(path.join(root,index,'index.html'),'utf8');
 for(const file of [bank,...bank.chapterPdfs]){assert.ok(html.includes(file.url),'Missing direct PDF link '+file.url);const bytes=await fs.readFile(path.join(root,file.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),file.sha256);assert.equal(bytes.length,file.bytes);pdfs++;}
 chapters+=bank.chapterPdfs.length;
}
const catalog=await loadTypescript('src/data/academicResourceSnapshot.ts');const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
let topicLinks=0;for(const topic of buildMcqTopics(catalog.INITIAL_MCQS,catalog.INITIAL_CHAPTERS)){
 const bank=banks.find(b=>b.classSlug===topic.classSlug&&b.subjectSlug===topic.subjectSlug&&b.chapterPdfs.some(c=>c.storedChapterNumber===topic.chapterNumber));if(!bank)continue;
 const chapter=bank.chapterPdfs.find(c=>c.storedChapterNumber===topic.chapterNumber);const html=await fs.readFile(path.join(root,topic.href,'index.html'),'utf8');assert.ok(html.includes(chapter.url),topic.href);topicLinks++;
}
await fs.mkdir('artifacts/mcq-only-20261203',{recursive:true});const report={pdfs,chapters,topicLinks,directLinks:true,allHashes:true};await fs.writeFile('artifacts/mcq-only-20261203/export-checks.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
