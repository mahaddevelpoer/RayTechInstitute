import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';
import {createRequire} from 'node:module';
import {loadTypescript} from './load-typescript.mjs';
const require=createRequire(import.meta.url);
const catalog=await loadTypescript('src/data/academicResourceSnapshot.ts');
const helpers=await loadTypescript('src/utils/mcq-topics.ts');
const topics=helpers.buildMcqTopics(catalog.INITIAL_MCQS,catalog.INITIAL_CHAPTERS);

test('all published questions map once to stable, separate topic URLs',()=>{
 assert.equal(topics.length,297);assert.equal(new Set(topics.map(t=>t.href)).size,topics.length);
 assert.equal(topics.reduce((sum,t)=>sum+t.questions.length,0),2663);
 assert.deepEqual(topics.map(t=>t.href),helpers.buildMcqTopics([...catalog.INITIAL_MCQS].reverse(),catalog.INITIAL_CHAPTERS).map(t=>t.href));
 for(const t of topics)for(const q of t.questions){assert.equal(q.classSlug,t.classSlug);assert.equal(q.subjectSlug,t.subjectSlug);assert.equal(q.chapterNumber,t.chapterNumber);assert.equal((q.topic||'').trim().replace(/\s+/g,' ').toLowerCase(),t.topic.toLowerCase());}
 assert.notEqual(helpers.topicSlug('C++'),helpers.topicSlug('C#'));
 assert.notEqual(helpers.topicSlug('Word processing'),helpers.topicSlug('Word-processing'));
 assert.notEqual(helpers.topicSlug('اعداد'),helpers.topicSlug('الفاظ'));
 const q=catalog.INITIAL_MCQS[0];const hidden={classSlug:q.classSlug,subjectSlug:q.subjectSlug,chapterNumber:q.chapterNumber,isActive:false};
 assert.equal(helpers.buildMcqTopics([q],[hidden]).length,0);
});
test('every chapter/topic shortcut resolves to an actual standalone question bank',async()=>{
 const navigation=JSON.parse(await fs.readFile('src/data/studyNavigation.json','utf8'));
 const urls=new Set(topics.map(t=>t.href));
 for(const subject of navigation.directory)for(const chapter of subject.chapters)for(const topic of chapter.topics){
  const href=`/classes/${subject.classSlug}/${subject.slug}/mcqs/${helpers.mcqChapterSlug(chapter.number,chapter.label)}/${helpers.topicSlug(topic)}/`;
  assert.ok(urls.has(href),href);
 }
});
test('ten-question attempts preserve answer identities, stay in topic and disclose smaller banks',()=>{
 for(const topic of topics)for(const random of [()=>0,()=>0.37,()=>0.999999]){
  const attempt=helpers.createTopicAttempt(topic.questions,random);
  assert.equal(attempt.length,Math.min(10,topic.questions.length));assert.equal(new Set(attempt.map(q=>q.id)).size,attempt.length);
  for(const q of attempt){const source=topic.questions.find(row=>row.id===q.id);assert.ok(source);assert.equal(q.options[q.correctIndex],source.options[source.correctIndex]);assert.deepEqual([...q.options].sort(),[...source.options].sort());}
 }
});
test('five DIT book destinations preserve every source question and separate Office from Networks',async()=>{
 const student=await loadTypescript('src/utils/student-subjects.ts');
 const subjects=catalog.INITIAL_SUBJECTS.filter(s=>s.classSlug==='dit-intermediate');
 const original=JSON.stringify(subjects);const choices=student.studentSubjects(subjects);
 assert.deepEqual(choices.map(c=>c.title),['Computer Networks','MS Office','ICT','Python','Operating System']);
 const navigation=JSON.parse(await fs.readFile('src/data/studyNavigation.json','utf8'));
 const displayed=student.studentStudySubjects(navigation.directory);
 for(const key of ['notes','mcqs','papers'])assert.equal(displayed.reduce((n,s)=>n+s[key],0),navigation.directory.reduce((n,s)=>n+s[key],0),key+' navigation scope');
 const office=displayed.find(s=>s.bookId==='ms-office');assert.ok(office.chapters.every(ch=>ch.label.startsWith('MS Office /')));
 assert.ok(office.mcqsHref.endsWith('/mcqs/books/ms-office/'));
 const assigned=[];
 for(const choice of choices){const numbers=student.studentSubjectChapters(choice,catalog.INITIAL_CHAPTERS);assigned.push(...catalog.INITIAL_MCQS.filter(q=>q.classSlug===choice.classSlug&&q.subjectSlug===choice.subjectSlug&&numbers.includes(q.chapterNumber)).map(q=>q.id));}
 const source=catalog.INITIAL_MCQS.filter(q=>q.classSlug==='dit-intermediate');
 assert.equal(assigned.length,source.length);assert.equal(new Set(assigned).size,source.length);assert.equal(JSON.stringify(subjects),original);
 const mocks={
  './PdfResourceActions':{PdfResourceActions:()=>null}, // Page metadata is independent of the document action UI.
  './ChapterCards':{ChapterCards:()=>null}, // Metadata and static params do not render the chapter list.
  '@/data/staticCatalog':catalog,'@/utils/student-subjects':student,'@/utils/mcq-topics':helpers,
  '@/utils/seo':await loadTypescript('src/utils/seo.ts'),'@/utils/social-metadata':await loadTypescript('src/utils/social-metadata.ts'),
  '@/lib/site':{siteUrl:path=>'https://raytechinstitute.com'+path},
  '../../../content/dit/study-banks.generated.json':JSON.parse(await fs.readFile('content/dit/study-banks.generated.json','utf8')),
 };
 const module={exports:{}};const code=ts.transpileModule(await fs.readFile('src/components/educational/AcademicBookPages.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 vm.runInNewContext(code,{module,exports:module.exports,URL,process:{env:{}},require:id=>id in mocks?mocks[id]:id.startsWith('@/')||id==='./MCQTopicDirectory'?{}:require(id)});
 assert.equal(module.exports.bookStaticParams().length,2);const titles=new Set();
 for(const p of module.exports.bookStaticParams())for(const mode of ['overview','notes','mcqs']){
  const meta=module.exports.bookMetadata(p,mode);assert.ok(!titles.has(meta.title),meta.title);titles.add(meta.title);
  assert.ok(meta.title.length>=50&&meta.title.length<=60,meta.title+' '+meta.title.length);
  assert.ok(meta.description.length>=120&&meta.description.length<=155,meta.description+' '+meta.description.length);
 }
});
test('the actual topic route exports every topic with unique bounded metadata and rejects invalid routes',async()=>{
 const mocks={
  '../../../../../../../../content/mcq-only/pdf-manifest.json':JSON.parse(await fs.readFile('content/mcq-only/pdf-manifest.json','utf8')),
  '@/data/staticCatalog':catalog,'@/data/academicResourceSnapshot':catalog,'@/utils/mcq-topics':helpers,
  '@/utils/seo':await loadTypescript('src/utils/seo.ts'),
  '@/utils/social-metadata':await loadTypescript('src/utils/social-metadata.ts'),
  '@/utils/staticExport':await loadTypescript('src/utils/staticExport.ts'),
  '@/data/social':{DEFAULT_SOCIAL_IMAGE:{url:'/og/raytech-study-resources.png'}},
  '@/lib/site':{siteUrl:path=>'https://raytechinstitute.com'+path},
  'next/navigation':{notFound:()=>{throw Error('notFound');}},
 };
 const module={exports:{}};const file='src/app/classes/[classSlug]/[subjectSlug]/mcqs/[chapterSlug]/[topicSlug]/page.tsx';
 const code=ts.transpileModule(await fs.readFile(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 vm.runInNewContext(code,{module,exports:module.exports,URL,process:{env:{}},require:id=>id in mocks?mocks[id]:id.startsWith('@/')?{}:require(id)});
 const page=module.exports;assert.equal(page.generateStaticParams().length,topics.length);
 const titles=new Set(),descriptions=new Set();
 for(const params of page.generateStaticParams()){
  const metadata=await page.generateMetadata({params:Promise.resolve(params)});
  assert.ok(!titles.has(metadata.title),'Duplicate title: '+metadata.title);titles.add(metadata.title);
  assert.ok(!descriptions.has(metadata.description),'Duplicate description: '+metadata.description);descriptions.add(metadata.description);
  assert.ok(metadata.title.length>=50&&metadata.title.length<=60,metadata.title+' '+metadata.title.length);
  assert.ok(metadata.description.length>=120&&metadata.description.length<=155,metadata.description+' '+metadata.description.length);
  assert.equal(metadata.robots.index,true);assert.equal(metadata.openGraph.url,metadata.alternates.canonical);
  assert.ok(metadata.alternates.canonical.endsWith(`/${params.chapterSlug}/${params.topicSlug}/`));
 }
 const invalid={classSlug:'11th-class',subjectSlug:'computer-science',chapterSlug:'chapter-999',topicSlug:'missing'};
 assert.equal((await page.generateMetadata({params:Promise.resolve(invalid)})).robots.index,false);
 await assert.rejects(page.default({params:Promise.resolve(invalid)}),/notFound/);
});
