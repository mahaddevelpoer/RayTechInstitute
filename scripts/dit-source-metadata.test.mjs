import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';
import {createRequire} from 'node:module';
import {loadTypescript} from './load-typescript.mjs';
const require=createRequire(import.meta.url);

test('every public photographed chapter and supplied-chapter bundle fits static hosting',async()=>{
 const directory='public/documents/dit/textbook-pages';
 const files=(await fs.readdir(directory)).filter(f=>f.endsWith('.pdf'));
 assert.equal(files.length,11);
 for(const file of files)assert.ok((await fs.stat(directory+'/'+file)).size<25*1024*1024,'Oversized source PDF: '+file);
});

test('actual note metadata keeps nine photographed chapters distinct from their study guides',async()=>{
 const catalog=await loadTypescript('src/data/staticCatalog.ts');
 const mocks={
  '@/data/staticCatalog':catalog,
  '@/data/class11Computer2027':{class11NoteSeo:()=>undefined},
  '@/data/relatedStudies2027':{relatedStudiesNoteSeo:()=>undefined},
  '@/utils/seo':await loadTypescript('src/utils/seo.ts'),
  '@/utils/social-metadata':await loadTypescript('src/utils/social-metadata.ts'),
  '@/utils/chapter-books':await loadTypescript('src/utils/chapter-books.ts'),
  '@/utils/study-resource-seo':{studyResourceKeywords:()=>[]},
  '@/lib/site':{siteUrl:path=>'https://raytechinstitute.com'+path},
  '@/data/social':{DEFAULT_SOCIAL_IMAGE:{url:'/og/raytech-study-resources.png'}},
 };
 const module={exports:{}};
 const code=ts.transpileModule(await fs.readFile('src/app/classes/[classSlug]/[subjectSlug]/notes/[noteSlug]/page.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText;
 vm.runInNewContext(code,{module,exports:module.exports,process:{env:{}},URL,require:id=>id in mocks?mocks[id]:id.startsWith('@/')?{}:require(id)});
 const titles=new Set();
 const banks=JSON.parse(await fs.readFile('content/dit/book-answers/generated.json','utf8'));
 const reviewedIds=new Set(banks.map(b=>b.noteId));
 const notes=catalog.INITIAL_NOTES.filter(n=>n.id.endsWith('-textbook-pages')||reviewedIds.has(n.id));
 assert.equal(notes.length,18);
 for(const note of notes){
  const meta=await module.exports.generateMetadata({params:Promise.resolve({classSlug:note.classSlug,subjectSlug:note.subjectSlug,noteSlug:note.id})});
  assert.ok(!titles.has(meta.title),'Duplicate note title: '+meta.title);titles.add(meta.title);
  if(note.id.endsWith('-textbook-pages')){
   assert.match(meta.title,/Textbook Pages PDF/);assert.ok(meta.title.length>=50&&meta.title.length<=60,meta.title);
   assert.equal(meta.alternates.canonical,`https://raytechinstitute.com/classes/${note.classSlug}/${note.subjectSlug}/notes/${note.id}/`);
   assert.equal(meta.openGraph.title,meta.title);assert.equal(meta.twitter.title,meta.title);
  }
 }
 assert.equal(catalog.INITIAL_NOTES.filter(n=>n.id.endsWith('-textbook-pages')).length,9);
});
