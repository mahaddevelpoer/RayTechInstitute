'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import type {MCQItem} from '@/types/educational';
import {emptyQuestionProgress,emptyTopicProgress,encodeTopicProgress,mcqProgressKey,restoreTopicProgress,seededTopicAttempt} from '@/utils/mcq-progress';
import {BilingualText} from './BilingualText';
import {MCQAnswerChoices} from './MCQAnswerChoices';

export function TopicMCQPractice({questions}:{questions:MCQItem[]}){
 const [ready,setReady]=useState(false);
 const [storageAvailable,setStorageAvailable]=useState(true);
 const [progress,setProgress]=useState(emptyTopicProgress);
 const focus=useRef<HTMLHeadingElement>(null);
 const storageKey=mcqProgressKey(questions);
 useEffect(()=>{
  try{setProgress(restoreTopicProgress(localStorage.getItem(storageKey),questions));}
  catch{setStorageAvailable(false);}
  setReady(true);
 },[storageKey,questions]);
 useEffect(()=>{
  if(!ready||!storageAvailable)return;
  try{localStorage.setItem(storageKey,encodeTopicProgress(progress,questions));}
  catch{setStorageAvailable(false);}
 },[progress,questions,ready,storageAvailable,storageKey]);
 const attempt=useMemo(()=>progress.test?seededTopicAttempt(questions,progress.test.seed):[],[questions,progress.test?.seed]);
 const isTest=progress.mode.startsWith('test');
 const result=progress.mode.endsWith('result');
 const items=isTest?attempt:questions;
 const state=isTest?progress.test:progress.bank;
 const current=state?items[state.position]:undefined;
 const score=state?items.filter(q=>state.confirmed[q.id]&&state.answers[q.id]===q.correctIndex).length:0;
 function focusQuestion(){requestAnimationFrame(()=>{focus.current?.focus({preventScroll:true});focus.current?.closest('.topic-interactive')?.scrollIntoView?.({block:'start'});});}
 function start(){setProgress(p=>({...p,mode:'test',test:{...emptyQuestionProgress(),seed:Math.floor(Math.random()*4294967296)}}));focusQuestion();}
 function update(action:(s:NonNullable<typeof state>)=>NonNullable<typeof state>){
  setProgress(p=>isTest&&p.test?{...p,test:{...p.test,...action(p.test)}}:{...p,bank:action(p.bank)});
 }
 function move(next:number){update(s=>({...s,position:next}));focusQuestion();}
 function finish(){setProgress(p=>({...p,mode:isTest?'test-result':'bank-result'}));focusQuestion();}
 const answered=state?items.filter(q=>state.confirmed[q.id]).length:0;
 const content=current&&state&&<>
  <div className="practice-meter">
    <p role="status">{isTest?'Test':'Practice'} · Question {state.position+1} of {items.length}</p>
    <strong>{score} correct</strong>
    <progress value={answered} max={items.length} aria-label="Answers checked"/>
  </div>
  <h2 ref={focus} tabIndex={-1}><BilingualText text={current.question}/></h2>
  {current.codeSnippet&&<pre><code>{current.codeSnippet}</code></pre>}
  {!state.confirmed[current.id]&&<p className="choice-help">Select one answer, then press OK.</p>}
  <MCQAnswerChoices key={current.id} variant={isTest?'test':'bank'} question={current} selectedIndex={state.answers[current.id]} confirmed={!!state.confirmed[current.id]} onSelect={index=>update(s=>({...s,answers:{...s.answers,[current.id]:index}}))} onConfirm={()=>update(s=>({...s,confirmed:{...s.confirmed,[current.id]:true}}))}/>
  <div className="topic-test-controls">
   <button type="button" className="learn-button" disabled={!ready||!state.position} onClick={()=>move(state.position-1)}>Previous</button>
   <button type="button" className="learn-button topic-primary" disabled={!ready||!state.confirmed[current.id]} onClick={()=>state.position+1===items.length?finish():move(state.position+1)}>{state.position+1===items.length?'View result':'Next question'}</button>
  </div>
 </>;
 return <section className="topic-practice" aria-label="Topic MCQs">
  <div className="topic-interactive" data-ready={ready} data-mode={progress.mode}>
   {!result&&(isTest?<div className="topic-test-panel">{content}</div>:<ol className="topic-question-bank" start={progress.bank.position+1}><li className="topic-question">{content}</li></ol>)}
   {result&&<section className="topic-result" aria-label="Your result"><h2 ref={focus} tabIndex={-1}>Your result: {score} / {items.length}</h2><p>Your answers are ready to review. Use Review answers to revisit them one at a time.</p><div className="topic-test-controls"><button type="button" className="learn-button" onClick={()=>{update(s=>({...s,position:0}));setProgress(p=>({...p,mode:isTest?'test':'bank'}));focusQuestion();}}>Review answers</button>{isTest&&<button type="button" className="learn-button topic-primary" onClick={start}>Try another test</button>}</div></section>}
   <div className="topic-practice-toolbar"><p>{questions.length} questions in this topic</p>{!isTest?<button type="button" className="learn-button topic-primary" disabled={!ready} onClick={start}>Start {Math.min(10,questions.length)}-question test</button>:<button type="button" className="learn-button" onClick={()=>{setProgress(p=>({...p,mode:'bank'}));focusQuestion();}}>Question bank</button>}</div>
   {ready&&<div className="topic-progress-storage"><p>{storageAvailable?'Progress is saved on this browser for 24 hours after your last activity.':'Browser storage is unavailable. Answers stay available while this page remains open.'}</p><button type="button" className="learn-button" onClick={()=>{if(window.confirm("Clear saved answers for this topic and start again?")){setProgress(emptyTopicProgress());focusQuestion();}}}>Clear saved progress</button></div>}
  </div>
  <noscript><style>{'.topic-interactive{display:none}'}</style><p>Interactive practice needs JavaScript. Read the questions and reveal answers below, or download the printable MCQs PDF.</p><ol className="topic-question-bank">{questions.map((q,index)=><li key={q.id} className="topic-question"><h2>{index+1}. <BilingualText text={q.question}/></h2>{q.codeSnippet&&<pre><code>{q.codeSnippet}</code></pre>}<ol type="A">{q.options.map((option,i)=><li key={i}><BilingualText text={option}/></li>)}</ol><details className="topic-answer"><summary>Show answer and explanation</summary><p><strong>Correct answer: {'ABCD'[q.correctIndex]}.</strong> <BilingualText text={q.options[q.correctIndex]}/></p>{q.explanation&&<p><BilingualText text={q.explanation}/></p>}</details></li>)}</ol></noscript>
 </section>;
}
