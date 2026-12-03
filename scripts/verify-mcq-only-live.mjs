// Read-only checks for the exact reviewed deployment, never production writes.
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {loadTypescript} from './load-typescript.mjs';
const base='https://raytechinstitute.com';
const expected=process.env.EXPECTED_REVISION;if(!expected)throw Error('EXPECTED_REVISION is required');
async function get(path){for(let n=0;n<3;n++){try{const response=await fetch(base+path,{signal:AbortSignal.timeout(45000)});const bytes=Buffer.from(await response.arrayBuffer());assert.equal(response.status,200,path);return {response,bytes};}catch(e){if(n===2)throw e;}}}
const deployment=JSON.parse((await get('/deployment.json')).bytes.toString());assert.equal(deployment.revision,expected);
const banks=JSON.parse(await fs.readFile('content/mcq-only/pdf-manifest.json','utf8'));
const old=JSON.parse(await fs.readFile('content/class11-computer-2027/pdf-manifest.json','utf8'))['400-mcq-bank'];
const files=[...banks.flatMap(b=>[b,...b.chapterPdfs]),{url:'/documents/class11/computer-2027/400-mcq-bank.pdf',...old}];
const downloads=[];for(let offset=0;offset<files.length;offset+=3){downloads.push(...await Promise.all(files.slice(offset,offset+3).map(async f=>{const {response,bytes}=await get(f.url);assert.match(response.headers.get('content-type')||'',/application\/pdf/);assert.equal(bytes.length,f.bytes,f.url);assert.equal(createHash('sha256').update(bytes).digest('hex'),f.sha256,f.url);return {url:f.url,bytes:f.bytes,sha256:f.sha256};})));}
const indexes=[];for(const b of banks){const url=`/classes/${b.classSlug}/${b.subjectSlug}/mcqs/${b.bookId?`books/${b.bookId}/`:''}`;const html=(await get(url)).bytes.toString();for(const f of [b,...b.chapterPdfs])assert.ok(html.includes(f.url),url+' missing '+f.url);indexes.push(url);}
const catalog=await loadTypescript('src/data/academicResourceSnapshot.ts');const {buildMcqTopics}=await loadTypescript('src/utils/mcq-topics.ts');
const topics=buildMcqTopics(catalog.INITIAL_MCQS,catalog.INITIAL_CHAPTERS);const sitemap=(await get('/sitemap.xml')).bytes.toString();
const pages=[];for(let offset=0;offset<topics.length;offset+=4){pages.push(...await Promise.all(topics.slice(offset,offset+4).map(async t=>{assert.ok(sitemap.includes(base+t.href));const html=(await get(t.href)).bytes.toString();assert.equal((html.match(/<h1\b/g)||[]).length,1);assert.ok(html.includes(`rel="canonical" href="${base+t.href}"`),t.href);assert.ok(html.includes('topic-question-bank'),t.href);const bank=banks.find(b=>b.classSlug===t.classSlug&&b.subjectSlug===t.subjectSlug&&b.chapterPdfs.some(c=>c.storedChapterNumber===t.chapterNumber));if(bank)assert.ok(html.includes(bank.chapterPdfs.find(c=>c.storedChapterNumber===t.chapterNumber).url));return t.href;})));}
const classes=(await get('/classes/dit-intermediate/')).bytes.toString();for(const title of ['Computer Networks','MS Office','ICT','Python','Operating System'])assert.ok(classes.includes(title));
const report={checkedAt:new Date().toISOString(),revision:expected,published:true,downloads,indexes,topicPages:pages.length,sitemap:true,allPdfHashes:true,fiveDitBooks:true};await fs.mkdir('artifacts/mcq-only-20261203',{recursive:true});await fs.writeFile('artifacts/mcq-only-20261203/live-checks.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({revision:expected,downloads:downloads.length,indexes:indexes.length,topicPages:pages.length,allPassed:true}));
