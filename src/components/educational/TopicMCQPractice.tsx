'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import type {MCQItem} from '@/types/educational';
import {emptyQuestionProgress,emptyTopicProgress,encodeTopicProgress,mcqProgressKey,restoreTopicProgress,seededTopicAttempt} from '@/utils/mcq-progress';
import {BilingualText} from './BilingualText';
import {readRecords,updateRecord,clearRecords} from '@/utils/study-record';
import {RevisionRound} from './RevisionRound';
import {MCQAnswerChoices} from './MCQAnswerChoices';

type PracticeProps={questions:MCQItem[];chapter?:string;notesHref?:string;nextHref?:string};
function origin(id:string){return id.startsWith('dit-guide-')?'Guide practice':id.startsWith('dit-print-')?'Exercise':id.startsWith('dit-concept-')?'New concepts':'Original practice'}
export function TopicMCQPractice(props:PracticeProps){
 const [filter,setFilter]=useState('All');
 const [active,setActive]=useState(false);
 useEffect(()=>{
  const params=new URLSearchParams(location.search);
  const source=params.get('source');
  const saved=params.get('review');
  const match=props.questions.find(q=>saved?q.id===saved:origin(q.id)===source);
  setFilter(match?origin(match.id):'All');
  setActive(true);
 },[props.questions]);
 function choose(label:string){
  const url=new URL(location.href);
  url.searchParams.delete('review');
  if(label==='All')url.searchParams.delete('source');
  else url.searchParams.set('source',label);
  window.history.replaceState(window.history.state,'',url);
  setFilter(label);
 }
 const selected=useMemo(()=>filter==='All'?props.questions:props.questions.filter(q=>origin(q.id)===filter),[filter,props.questions]);
 if(!props.questions.some(q=>origin(q.id)!=='Original practice'))return <PracticeBank {...props}/>;
 return <>
  <div className="practice-sources" role="group" aria-label="Choose question source">
  {['All','New concepts','Guide practice','Exercise','Original practice'].map(label=>{
   const count=label==='All'?props.questions.length:props.questions.filter(x=>origin(x.id)===label).length;
   return count?<button key={label} disabled={!active} type="button" aria-pressed={label===filter} onClick={()=>choose(label)}>{label} · {count}</button>:null;
  })}</div>
  <PracticeBank {...props} key={filter} filterKey={filter==='All'?'':':'+filter} questions={selected}/>
 </>;
}
function PracticeBank({questions,chapter,notesHref,nextHref,filterKey=""}:PracticeProps&{filterKey?:string}){
 const [round,setRound]=useState<{items:MCQItem[];timed:boolean}|null>(null);
 const [marks,setMarks]=useState<string[]>([]);
 const [review,setReview]=useState<MCQItem|null>(null);
 const [recordError,setRecordError]=useState(false);
 function record(q:MCQItem,right:boolean){
  try{updateRecord(q.id,q.question.split('\n')[0],chapter||q.topic||'Practice',{topic:q.topic?.split(" / ")[0],right});}catch{setRecordError(true)}
 }
 function bookmark(q:MCQItem){
  const marked=!marks.includes(q.id);
  try{updateRecord(q.id,q.question.split('\n')[0],chapter||q.topic||'Practice',{topic:q.topic?.split(" / ")[0],marked})}
  catch{setRecordError(true)}
  setMarks(marked?[...marks,q.id]:marks.filter(id=>id!==q.id));
 }
 const [ready,setReady]=useState(false);
 const [storageAvailable,setStorageAvailable]=useState(true);
 const [progress,setProgress]=useState(emptyTopicProgress);
 const focus=useRef<HTMLHeadingElement>(null);
 const storageKey=mcqProgressKey(questions)+filterKey;
 useEffect(()=>{
  try{setProgress(restoreTopicProgress(localStorage.getItem(storageKey),questions));}
  catch{setStorageAvailable(false);}
  try{
   setMarks(readRecords().filter(r=>r.marked).map(r=>r.id));
   const id=new URLSearchParams(window.location.search).get('review');
   if(id)setReview(questions.find(q=>q.id===id)||null);
  }catch{setRecordError(true)}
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
 const missed=state?items.filter(q=>state.confirmed[q.id]&&state.answers[q.id]!==q.correctIndex):[];
 const retryKey=storageKey+':retry';
 function begin(items:MCQItem[],timed=false){
  setRound({items,timed});
  requestAnimationFrame(()=>document.querySelector('.revision-round')?.scrollIntoView?.({block:'start'}));
 }
 if(round)return <RevisionRound items={round.items} timed={round.timed} record={record} storageKey={round.items.length===1&&review?retryKey+':review':retryKey} onExit={()=>{setRound(null);focusQuestion()}}/>;
 const content=current&&state&&<>
  <div className="practice-meter">
    <p role="status">{current.id.startsWith('dit-')?origin(current.id)+' · ':''}{isTest?'Test':'Practice'} · Question {state.position+1} of {items.length}</p>
    <strong>{score} correct</strong>
    <progress value={answered} max={items.length} aria-label="Answers checked"/>
  </div>
  <h2 ref={focus} tabIndex={-1}><BilingualText text={current.question}/></h2>
  {current.codeSnippet&&<pre><code>{current.codeSnippet}</code></pre>}
  {!state.confirmed[current.id]&&<p className="choice-help">Select one answer, then press OK.</p>}
  <MCQAnswerChoices key={current.id} variant={isTest?'test':'bank'} question={current} selectedIndex={state.answers[current.id]} confirmed={!!state.confirmed[current.id]} onSelect={index=>update(s=>({...s,answers:{...s.answers,[current.id]:index}}))} onConfirm={()=>{record(current,state.answers[current.id]===current.correctIndex);update(s=>({...s,confirmed:{...s.confirmed,[current.id]:true}}))}}/>
  <div className="topic-test-controls">
   <button type="button" className="learn-button" disabled={!ready||!state.position} onClick={()=>move(state.position-1)}>Previous</button>
   <button type="button" className="learn-button topic-primary" disabled={!ready||!state.confirmed[current.id]} onClick={()=>state.position+1===items.length?finish():move(state.position+1)}>{state.position+1===items.length?'View result':'Next question'}</button>
  </div>
  <div className="revision-links">
   <button type="button" aria-pressed={marks.includes(current.id)} onClick={()=>bookmark(current)}>{marks.includes(current.id)?'Bookmarked':'Bookmark'}</button>
   {notesHref&&<a href={notesHref}>Chapter notes</a>}
   <a href={'/?correction='+encodeURIComponent(current.id)+'#contact'}>Report an error</a>
  </div>
  {recordError&&<p role="status">Study desk storage unavailable. Bookmarks last for this visit.</p>}
 </>;
 return <section className="topic-practice" aria-label="Topic MCQs">
  <div className="topic-interactive" data-ready={ready} data-mode={progress.mode}>
   {review&&<div className="review-prompt"><strong>{review.question.split('\n')[0]}</strong>
    <button type="button" className="learn-button" onClick={()=>begin([review])}>Practise saved question</button>
    <button type="button" className="learn-button" onClick={()=>setReview(null)}>Continue topic</button></div>}
   {!result&&(isTest?<div className="topic-test-panel">{content}</div>:<ol className="topic-question-bank" start={progress.bank.position+1}><li className="topic-question">{content}</li></ol>)}
   {result&&<section className="topic-result" aria-label="Your result"><h2 ref={focus} tabIndex={-1}>Your result: {score} / {items.length}</h2><div className="result-summary">
     <div><strong>{Math.round(score/items.length*100)}%</strong>Accuracy</div>
     <div><strong>{score}</strong>Correct</div><div><strong>{missed.length}</strong>Incorrect</div>
    </div>
    <p>{missed.length?'Review the missed questions, then try them again. Your original score stays saved.':'All correct. Try a different topic or a timed round.'}</p>
    {missed.length>0&&<details className="my-errors"><summary>My mistakes ({missed.length})</summary>
      {missed.map(q=><div key={q.id}><strong>{q.question.split('\n')[0]}</strong>
        <p>Your answer: {q.options[state!.answers[q.id]].split('\n')[0]}</p>
        <p>Correct: {q.options[q.correctIndex].split('\n')[0]}</p></div>)}</details>}
    <div className="revision-links">
     {missed.length>0&&<button className="retry-primary" type="button" onClick={()=>begin(missed)}>Retry incorrect questions</button>}
     {notesHref&&<a href={notesHref}>Read related notes</a>}
     {nextHref&&<a href={nextHref}>Continue to next topic →</a>}
    </div><div className="topic-test-controls"><button type="button" className="learn-button" onClick={()=>{update(s=>({...s,position:0}));setProgress(p=>({...p,mode:isTest?'test':'bank'}));focusQuestion();}}>Review answers</button>{isTest&&<button type="button" className="learn-button topic-primary" onClick={start}>Try another test</button>}</div></section>}
   <div className="topic-practice-toolbar"><p>{questions.length} questions in this topic</p>{!isTest?<button type="button" className="learn-button topic-primary" disabled={!ready} onClick={start}>Start {Math.min(10,questions.length)}-question test</button>:<button type="button" className="learn-button" onClick={()=>{setProgress(p=>({...p,mode:'bank'}));focusQuestion();}}>Question bank</button>}</div>
   {ready&&<div className="revision-links">
    <button type="button" onClick={()=>begin(seededTopicAttempt(questions,Math.floor(Math.random()*4294967296)),true)}>Timed practice · {Math.min(10,questions.length)} min</button>
    <a href="/#my-study">My study desk</a>
   </div>}
   {ready&&<div className="topic-progress-storage"><p>{storageAvailable?'Progress is saved on this browser for 24 hours after your last activity.':'Browser storage is unavailable. Answers stay available while this page remains open.'}</p><button type="button" className="learn-button" onClick={()=>{if(window.confirm("Clear saved answers for this topic and start again?")){try{clearRecords(new Set(questions.map(q=>q.id)));localStorage.removeItem(retryKey);localStorage.removeItem(retryKey+':review')}catch{setRecordError(true)}setReview(null);setMarks([]);setProgress(emptyTopicProgress());focusQuestion();}}}>Clear saved progress</button></div>}
  </div>
  <noscript><style>{'.topic-interactive{display:none}'}</style><p>Interactive practice needs JavaScript. Read the questions and reveal answers below, or download the printable MCQs PDF.</p><ol className="topic-question-bank">{questions.map((q,index)=><li key={q.id} className="topic-question"><h2>{index+1}. <BilingualText text={q.question}/></h2>{q.codeSnippet&&<pre><code>{q.codeSnippet}</code></pre>}<ol type="A">{q.options.map((option,i)=><li key={i}><BilingualText text={option}/></li>)}</ol><details className="topic-answer"><summary>Show answer and explanation</summary><p><strong>Correct answer: {'ABCD'[q.correctIndex]}.</strong> <BilingualText text={q.options[q.correctIndex]}/></p>{q.explanation&&<p><BilingualText text={q.explanation}/></p>}</details></li>)}</ol></noscript>
 </section>;
}
