"use client";
import { useEffect,useState } from "react";
import type {MCQItem} from "@/types/educational";
import {BilingualText} from "./BilingualText";
import {MCQAnswerChoices} from "./MCQAnswerChoices";
import {emptyQuestionProgress,encodeTopicProgress,restoreTopicProgress} from "@/utils/mcq-progress";

export function RevisionRound({items,timed,onExit,record,storageKey}:{
 items:MCQItem[]; timed:boolean; onExit:()=>void; record:(q:MCQItem,right:boolean)=>void; storageKey:string;
}){
 const [state,set]=useState(emptyQuestionProgress);
 const [end]=useState(()=>Date.now()+items.length*60000);
 const [remaining,tick]=useState(items.length*60);
 const [done,finish]=useState(false);
 const [available,setAvailable]=useState(true);
 const [loaded,setLoaded]=useState(false);
 const expired=timed&&remaining===0;
 useEffect(()=>{
  if(!timed)try{set(restoreTopicProgress(localStorage.getItem(storageKey),items).bank)}catch{setAvailable(false)}
  setLoaded(true);
  if(!timed)return;
  const clock=setInterval(()=>tick(Math.max(0,Math.ceil((end-Date.now())/1000))),500);
  return ()=>clearInterval(clock);
 },[end,items,storageKey,timed]);
 useEffect(()=>{
  if(!timed&&loaded&&available)try{
   if(done)localStorage.removeItem(storageKey);
   else localStorage.setItem(storageKey,encodeTopicProgress({bank:state,mode:'bank',test:null},items));
  }catch{setAvailable(false)}
 },[timed,loaded,available,state,items,done,storageKey]);
 const q=items[state.position];
 const correct=items.filter(x=>state.confirmed[x.id]&&state.answers[x.id]===x.correctIndex).length;
 function move(position:number){
  set(s=>({...s,position}));document.querySelector('.revision-round')?.scrollIntoView?.({block:'start'});
 }
 return <section className="topic-practice revision-round"><div className="topic-interactive">
  <div className="topic-test-panel">
   <strong>{timed?'Timed practice':'Retry mistakes'}</strong>
   {done||expired?<div role="status">
    <h2>{done?'Round complete':'Time is up'} · {correct} / {items.length}</h2>
    <p>{Object.keys(state.confirmed).length} checked. Your original score is unchanged.</p>
   </div>:loaded&&<>
    <div className="practice-meter"><span>Question {state.position+1} of {items.length}</span>
      <strong>{timed?Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0'):correct+' correct'}</strong></div>
    <h2><BilingualText text={q.question}/></h2>
    {q.codeSnippet&&<pre><code>{q.codeSnippet}</code></pre>}
    <MCQAnswerChoices key={q.id} question={q} selectedIndex={state.answers[q.id]} confirmed={!!state.confirmed[q.id]}
      onSelect={i=>set({...state,answers:{...state.answers,[q.id]:i}})}
      onConfirm={()=>{
       if(timed&&Date.now()>=end){tick(0);return;}
       record(q,state.answers[q.id]===q.correctIndex);
       set({...state,confirmed:{...state.confirmed,[q.id]:true}});
      }}/>
    <div className="topic-test-controls">
     <button className="learn-button" type="button" disabled={!state.position} onClick={()=>move(state.position-1)}>Previous</button>
     <button className="learn-button topic-primary" type="button" disabled={!state.confirmed[q.id]}
      onClick={()=>state.position+1<items.length?move(state.position+1):finish(true)}>
      {state.position+1<items.length?'Next question':'View result'}
     </button>
    </div>
   </>}
   <p>{timed?'Timed practice ends if you leave this page.':available?'Return to Retry mistakes to resume on this browser within 24 hours.':'Progress is available while this round is open.'}</p>
   <button className="learn-button" type="button" onClick={onExit}>Back to original practice</button>
  </div>
 </div></section>
}
