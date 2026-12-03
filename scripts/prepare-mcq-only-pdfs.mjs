// Local publication snapshot only. Source notes and quiz records are unchanged.
import fs from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {loadTypescript} from './load-typescript.mjs';
import {chapters as textbook} from '../content/class11-computer-2027/index.mjs';
import {questionFingerprint} from './dit-bank-integrity.mjs';
const catalog=await loadTypescript('src/data/academicResourceSnapshot.ts');
const {buildDitStudySubjects}=await loadTypescript('src/utils/dit-study.ts');
const alp=JSON.parse(await fs.readFile('content/class11-computer-2027/exclusions.json','utf8'));
const dit=buildDitStudySubjects({chapters:catalog.INITIAL_CHAPTERS,notes:catalog.INITIAL_NOTES,mcqs:catalog.INITIAL_MCQS,papers:catalog.INITIAL_PAST_PAPERS});
const banks=dit.map(book=>({id:book.id,title:book.title,classSlug:'dit-intermediate',subjectSlug:book.slug,bookId:book.id==='computer-networks'?'computer-networking':book.id==='ms-office'?'ms-office':undefined,url:`/documents/dit/mcq-banks/${book.id}-mcq-bank.pdf`,modules:book.modules.map(m=>({number:m.number,storedChapterNumber:m.chapter.chapterNumber,title:m.title,questions:m.mcqs,exerciseQuestions:0,practiceQuestions:m.mcqs.length}))}));
const modules=textbook.map(ch=>{
 const scope=alp.chapters.find(a=>a.number===ch.number)||alp.chapters[ch.number-1];
 const exercise=ch.exerciseMcqs.map(q=>{
  if(scope.excludedExercise.mcqs?.includes(q.number))throw Error('Deleted exercise question '+ch.number+':'+q.number);
  const options=[...q.wrong];const key=createHash('sha256').update(`exercise:${ch.number}:${q.number}`).digest()[0]%4;options.splice(key,0,q.answer);
  return {id:`class11-exercise-ch${ch.number}-q${q.number}`,classSlug:'11th-class',subjectSlug:'computer-science',chapterNumber:ch.number,topic:'Retained textbook exercise MCQs',exerciseNumber:q.number,question:q.question,options,correctIndex:key,explanation:q.explanation};
 });
 const practice=catalog.INITIAL_MCQS.filter(q=>q.classSlug==='11th-class'&&q.subjectSlug==='computer-science'&&q.chapterNumber===ch.number);
 return {number:ch.number,storedChapterNumber:ch.number,title:scope.title,questions:[...exercise,...practice],exerciseQuestions:exercise.length,practiceQuestions:practice.length};
});
banks.unshift({id:'class11-computer',title:'Computer Science',classSlug:'11th-class',subjectSlug:'computer-science',url:'/documents/class11/computer-2027/mcq-banks/computer-science-mcq-bank.pdf',modules});
for(const b of banks){
 const all=b.modules.flatMap(m=>m.questions);if(new Set(all.map(q=>q.id)).size!==all.length)throw Error('Duplicate IDs '+b.id);
 for(const q of all)if(q.options.length!==4||new Set(q.options).size!==4||!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>3)throw Error('Invalid answer/options '+q.id);
 b.questionSha256=questionFingerprint(all);
 for(const m of b.modules){
  const groups=new Map();for(const q of m.questions){const key=q.exerciseNumber?'!exercise':q.topic.trim().replace(/\s+/g,' ');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q.id);}
  m.printOrder=[...groups].sort(([a],[b])=>a.localeCompare(b,'en',{numeric:true})).flatMap(([,ids])=>ids);
  m.url=b.url.replace(/[^/]+\.pdf$/,`${b.id}-chapter-${m.number}-mcqs.pdf`);
 }
}
await fs.mkdir('artifacts/mcq-only-20261203',{recursive:true});
await fs.writeFile('artifacts/mcq-only-20261203/source.json',JSON.stringify({preparedOn:'2026-12-03',banks},null,2)+'\n');
console.log(JSON.stringify(banks.map(b=>({id:b.id,chapters:b.modules.length,questions:b.modules.reduce((n,m)=>n+m.questions.length,0)}))));
