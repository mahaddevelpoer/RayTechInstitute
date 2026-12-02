import type {ChapterItem, MCQItem} from '@/types/educational';
import {chapterDisplayLabel,chapterPlacement} from './chapter-books';

export interface McqTopic {
 classSlug:string;subjectSlug:string;chapterNumber:number;displayChapterNumber:number;bookTitle:string;chapterLabel:string;chapterSlug:string;
 title:string;topic:string;slug:string;href:string;questions:MCQItem[];
}
const normalise=(text:string)=>text.normalize('NFC').replace(/[\u2013\u2014]/g,'-').trim().replace(/\s+/g,' ');
export function topicSlug(text:string):string {
 const clean=normalise(text).toLowerCase();
 const readable=clean.normalize('NFKD').replace(/\+/g,' plus ').replace(/#/g,' sharp ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80).replace(/-$/,'');
 // A stable suffix prevents punctuation, transliteration and truncation collisions.
 let hash=2166136261;for(let i=0;i<clean.length;i++)hash=Math.imul(hash^clean.charCodeAt(i),16777619);
 return `${readable||'topic'}-${(hash>>>0).toString(36)}`;
}
export function mcqChapterSlug(number:number,label:string){
 const book=label.match(/^(.+) \/ Chapter (\d+):/);
 return book?`${book[1].toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}-chapter-${Number(book[2])}`:`chapter-${number}`;
}
export function buildMcqTopics(items:MCQItem[],chapters:ChapterItem[]):McqTopic[]{
 const groups=new Map<string,McqTopic>();
 for(const question of items){
  const chapter=chapters.find(c=>c.classSlug===question.classSlug&&c.subjectSlug===question.subjectSlug&&c.chapterNumber===question.chapterNumber);
  if(chapter?.isActive===false)continue;
  const placement=chapter?chapterPlacement(chapter):null;
  const topic=normalise(question.topic||'');const title=topic||'General chapter questions';
  const chapterLabel=chapter?chapterDisplayLabel(chapter):`Chapter ${question.chapterNumber}`;
  const slug=topicSlug(title);const chapterSlug=mcqChapterSlug(question.chapterNumber,chapterLabel);
  const key=[question.classSlug,question.subjectSlug,chapterSlug,slug].join('/');
  const existing=groups.get(key);
  if(existing){if(existing.title.toLowerCase()!==title.toLowerCase())throw Error('MCQ topic URL collision');existing.questions.push(question);}
  else groups.set(key,{classSlug:question.classSlug,subjectSlug:question.subjectSlug,chapterNumber:question.chapterNumber,
   displayChapterNumber:placement?.number||question.chapterNumber,bookTitle:placement?.bookTitle||'',
   chapterLabel,chapterSlug,title,topic,slug,
   href:`/classes/${question.classSlug}/${question.subjectSlug}/mcqs/${chapterSlug}/${slug}/`,questions:[question]});
 }
 return Array.from(groups.values()).sort((a,b)=>a.classSlug.localeCompare(b.classSlug)||a.subjectSlug.localeCompare(b.subjectSlug)||a.bookTitle.localeCompare(b.bookTitle)||a.displayChapterNumber-b.displayChapterNumber||a.title.localeCompare(b.title,undefined,{numeric:true}));
}
export function createTopicAttempt(items:MCQItem[],random:()=>number=Math.random,limit=10){
 function shuffled<T>(input:T[]):T[]{const result=[...input];for(let i=result.length-1;i>0;i--){const j=Math.min(i,Math.floor(Math.max(0,random())*(i+1)));[result[i],result[j]]=[result[j],result[i]];}return result;}
 return shuffled(items).slice(0,Math.max(0,Math.min(10,limit))).map(question=>{
  const options=shuffled(question.options.map((text,index)=>({text,index})));
  return {...question,options:options.map(o=>o.text) as MCQItem['options'],correctIndex:options.findIndex(o=>o.index===question.correctIndex)};
 });
}
