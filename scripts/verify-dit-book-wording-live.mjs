import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const require=createRequire(process.cwd()+'/package.json');
const {JSDOM}=require('jsdom');
const base=process.env.VERIFY_BASE_URL||'https://raytechinstitute.com';
const expected=process.env.EXPECTED_REVISION;
assert.match(expected||'',/^[a-f0-9]{40}$/);
const get=async path=>{const response=await fetch(new URL(path,base),{signal:AbortSignal.timeout(60000)});assert.equal(response.status,200,path);return response;};
const deployment=await(await get('/deployment.json')).json();
assert.equal(deployment.revision,expected,'Live source revision');
const banks=JSON.parse(await fs.readFile('content/dit/book-answers/generated.json','utf8'));
const clean=s=>s.replace(/\s+/g,' ').trim();
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const report={checkedAt:new Date().toISOString(),base,revision:expected,build:deployment.workflowUrl,guides:[],downloads:[]};
const downloads=new Map();
const sitemap=await(await get('/sitemap.xml')).text();
const classDoc=new JSDOM(await(await get('/classes/dit-intermediate/syllabus/')).text()).window.document;
assert.equal(classDoc.querySelectorAll('a[data-dit-note]').length,45);
report.classLinks=45;
const mcqBanks=JSON.parse(await fs.readFile('content/dit/study-banks.generated.json','utf8'));
for(const bank of mcqBanks)downloads.set(bank.url,{sha256:bank.sha256,bytes:bank.bytes});
report.printableMcqBanks=mcqBanks.length;
for(const bank of banks){
 const path=`/classes/dit-intermediate/dit-${bank.book}/notes/${bank.noteId}/`;
 const doc=new JSDOM(await(await get(path)).text()).window.document;
 assert.equal(doc.querySelectorAll('h1').length,1,path);
 assert.equal(doc.querySelector('link[rel="canonical"]')?.href,base+path);
 assert.ok(!/noindex/i.test(doc.querySelector('meta[name="robots"]')?.content||''));
 assert.ok(sitemap.includes(base+path),'Sitemap: '+path);
 const text=clean(doc.body.textContent);
 for(const row of bank.rows.filter(r=>r.text))assert.ok(text.includes(clean(row.text)),`${bank.key} short ${row.number}`);
 for(const answer of bank.longAnswers){
  assert.ok(text.includes(clean(answer.question)),`${bank.key} long ${answer.number}`);
  for(const section of answer.sections)assert.ok(text.includes(clean(section.text)),`${bank.key} passage ${section.id}`);
  for(const note of answer.notes)assert.ok(text.includes(clean(note)),`${bank.key} source note`);
 }
 for(const q of bank.mcqs)assert.ok(text.includes(clean(q.question)),`${bank.key} MCQ ${q.number}`);
 const links=Array.from(doc.querySelectorAll('a[href]'),a=>a.getAttribute('href'));
 assert.ok(links.some(h=>new URL(h,base).pathname===bank.pdfUrl),'Typed PDF link');
 assert.ok(links.some(h=>new URL(h,base).pathname===new URL(bank.sourceUrl).pathname),'Source PDF link');
 downloads.set(bank.pdfUrl,{sha256:bank.pdfSha256,bytes:bank.pdfBytes});
 downloads.set(new URL(bank.sourceUrl).pathname,{sha256:bank.sourcePdfSha256});
 report.guides.push({path,shortAnswers:bank.ready,mcqs:bank.mcqs.length,longAnswers:bank.longAnswers.length,pendingShorts:bank.pending,canonical:true,indexable:true,sitemap:true});
 console.log('Verified live guide: '+bank.key);
}
const sourceNotes=JSON.parse(await fs.readFile('content/dit/photo-sources-20261130/notes.json','utf8'));
for(const note of sourceNotes){
 const path=`/classes/${note.classSlug}/${note.subjectSlug}/notes/${note.id}/`;
 const doc=new JSDOM(await(await get(path)).text()).window.document;
 assert.equal(doc.querySelectorAll('h1').length,1);
 assert.equal(doc.querySelector('link[rel="canonical"]')?.href,base+path);
 assert.ok(doc.title.includes('Textbook Pages PDF'));
 assert.ok(!/noindex/i.test(doc.querySelector('meta[name="robots"]')?.content||''));
 assert.ok(sitemap.includes(base+path));
}
report.sourcePages=sourceNotes.length;
const optimized=JSON.parse(await fs.readFile('docs/reviews/dit-publication-20261201/pdf-optimization.json','utf8'));
for(const row of optimized)downloads.set('/documents/dit/textbook-pages/'+row.file,{sha256:row.sha256,bytes:row.afterBytes});
for(const [path,expectedFile] of downloads){
 const response=await get(path);assert.ok(response.headers.get('content-type')?.includes('application/pdf'));
 const bytes=Buffer.from(await response.arrayBuffer());assert.equal(bytes.subarray(0,5).toString(),'%PDF-');
 assert.equal(sha(bytes),expectedFile.sha256,path);
 if(expectedFile.bytes)assert.equal(bytes.length,expectedFile.bytes,path);
 report.downloads.push({path,bytes:bytes.length,sha256:sha(bytes)});
 console.log('Verified live PDF: '+path);
}
for(const subject of ['dit-ict','dit-python']){
 const doc=new JSDOM(await(await get(`/classes/dit-intermediate/${subject}/notes/`)).text()).window.document;
 const links=Array.from(doc.querySelectorAll('a[href]'),a=>a.getAttribute('href'));
 for(const bank of banks.filter(b=>'dit-'+b.book===subject))assert.ok(links.some(h=>h.includes(bank.noteId+'/')),'Directory guide link: '+bank.noteId);
}
report.subjectDirectories=true;
await fs.writeFile('artifacts/dit-book-wording-20261130/live-checks.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({revision:expected,guides:report.guides.length,pdfs:report.downloads.length,subjectDirectories:true}));
