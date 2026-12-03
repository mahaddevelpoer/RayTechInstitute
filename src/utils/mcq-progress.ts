import type {MCQItem} from '@/types/educational';
import {createTopicAttempt} from './mcq-topics';

export const MCQ_PROGRESS_TTL = 24 * 60 * 60 * 1000;
export interface QuestionProgress {
 position:number;
 answers:Record<string,number>;
 confirmed:Record<string,boolean>;
}
export interface TopicProgress {
 mode:'bank'|'test'|'bank-result'|'test-result';
 bank:QuestionProgress;
 test:(QuestionProgress & {seed:number})|null;
}
export function emptyQuestionProgress():QuestionProgress{return {position:0,answers:{},confirmed:{}};}
export function emptyTopicProgress():TopicProgress{return {mode:'bank',bank:emptyQuestionProgress(),test:null};}
export function mcqProgressKey(questions:MCQItem[]){return 'raytech:mcq-progress:v1:'+encodeURIComponent(questions[0]?.id||'empty');}
function signature(questions:MCQItem[]){
 const text=JSON.stringify(questions);let hash=2166136261;
 for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619);
 return (hash>>>0).toString(36);
}
/** A saved seed restores the same question/option order without storing textbook text. */
export function seededTopicAttempt(questions:MCQItem[],seed:number){
 let state=seed>>>0;
 return createTopicAttempt(questions,()=>{state=(state+0x6D2B79F5)|0;let t=Math.imul(state^(state>>>15),1|state);t^=t+Math.imul(t^(t>>>7),61|t);return ((t^(t>>>14))>>>0)/4294967296;});
}
function cleanProgress(value:unknown,questions:MCQItem[]):QuestionProgress{
 const clean=emptyQuestionProgress();
 if(!value||typeof value!=='object')return clean;
 const input=value as Partial<QuestionProgress>;
 if(Number.isInteger(input.position))clean.position=Math.max(0,Math.min(questions.length-1,input.position!));
 for(const q of questions){
  const answer=input.answers?.[q.id];
  if(Number.isInteger(answer)&&answer!>=0&&answer!<q.options.length){
   clean.answers[q.id]=answer!;
   if(input.confirmed?.[q.id]===true)clean.confirmed[q.id]=true;
  }
 }
 return clean;
}
export function encodeTopicProgress(progress:TopicProgress,questions:MCQItem[],now=Date.now()){
 return JSON.stringify({version:1,signature:signature(questions),savedAt:now,progress});
}
export function restoreTopicProgress(raw:string|null,questions:MCQItem[],now=Date.now()):TopicProgress{
 const empty=emptyTopicProgress();if(!raw||!questions.length)return empty;
 try{
  const record=JSON.parse(raw);
  if(record?.version!==1||record.signature!==signature(questions)||!Number.isFinite(record.savedAt)||record.savedAt>now||now-record.savedAt>=MCQ_PROGRESS_TTL)return empty;
  const source=record.progress;if(!source||typeof source!=='object')return empty;
  const bank=cleanProgress(source.bank,questions);
  const validSeed=Number.isInteger(source.test?.seed)&&source.test.seed>=0&&source.test.seed<=4294967295;
  const attempt=validSeed?seededTopicAttempt(questions,source.test.seed):[];
  const test=validSeed?{...cleanProgress(source.test,attempt),seed:source.test.seed}:null;
  let mode:TopicProgress['mode']=['bank','test','bank-result','test-result'].includes(source.mode)?source.mode:'bank';
  if(mode.startsWith('test')&&!test)mode='bank';
  if(mode==='bank-result'&&!questions.every(q=>bank.confirmed[q.id]))mode='bank';
  if(mode==='test-result'&&!attempt.every(q=>test?.confirmed[q.id]))mode='test';
  return {mode,bank,test};
 }catch{return empty;}
}
