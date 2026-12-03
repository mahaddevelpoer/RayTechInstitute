'use client';
import {useEffect,useRef,useState} from 'react';
import type {MCQItem} from '@/types/educational';
import {createTopicAttempt} from '@/utils/mcq-topics';
import {BilingualText} from './BilingualText';
import {MCQAnswerChoices} from './MCQAnswerChoices';

function BankQuestion({question:q,index}:{question:MCQItem;index:number}){
 const [selected,setSelected]=useState<number>();const [confirmed,setConfirmed]=useState(false);
 return <li className="topic-question"><h2><span className="topic-question-number">{index+1}.</span><BilingualText text={q.question}/></h2>{q.codeSnippet&&<pre><code>{q.codeSnippet}</code></pre>}<MCQAnswerChoices question={q} selectedIndex={selected} confirmed={confirmed} onSelect={setSelected} onConfirm={()=>setConfirmed(true)}/><noscript><details className="topic-answer"><summary>Show answer and explanation</summary><p><strong>Correct answer: {'ABCD'[q.correctIndex]}.</strong> <BilingualText text={q.options[q.correctIndex]}/></p>{q.explanation&&<p><BilingualText text={q.explanation}/></p>}</details></noscript></li>;
}

export function TopicMCQPractice({questions}:{questions:MCQItem[]}){
 const [ready,setReady]=useState(false);useEffect(()=>setReady(true),[]);
 const [mode,setMode]=useState<'bank'|'test'|'result'>('bank');
 const [attempt,setAttempt]=useState<MCQItem[]>([]);const [answers,setAnswers]=useState<Record<string,number>>({});
 const [confirmed,setConfirmed]=useState<Record<string,boolean>>({});
 const [position,setPosition]=useState(0);const focus=useRef<HTMLHeadingElement>(null);
 const current=attempt[position];
 function start(){setAttempt(createTopicAttempt(questions));setAnswers({});setConfirmed({});setPosition(0);setMode('test');requestAnimationFrame(()=>focus.current?.focus());}
 function move(next:number){setPosition(next);requestAnimationFrame(()=>focus.current?.focus());}
 function finish(){setMode('result');requestAnimationFrame(()=>focus.current?.focus());}
 const score=attempt.filter(q=>confirmed[q.id]&&answers[q.id]===q.correctIndex).length;
 return <section className="topic-practice" aria-label="Topic MCQs">
  <div className="topic-practice-toolbar"><p>{questions.length} questions in this topic</p>{mode==='bank'?<button type="button" className="learn-button topic-primary" disabled={!ready} onClick={start}>Start {Math.min(10,questions.length)}-question test</button>:<button type="button" className="learn-button" onClick={()=>setMode('bank')}>Question bank</button>}</div>
  <noscript><p>Practice tests need JavaScript. You can still read the question bank and reveal answers below.</p></noscript>
  {mode==='bank'&&<ol className="topic-question-bank">{questions.map((q,index)=><BankQuestion key={q.id} question={q} index={index}/>)}</ol>}
  {mode==='test'&&current&&<div className="topic-test-panel"><p className="topic-test-progress" role="status">Question {position+1} of {attempt.length}</p><h2 ref={focus} tabIndex={-1}><BilingualText text={current.question}/></h2>{current.codeSnippet&&<pre><code>{current.codeSnippet}</code></pre>}<MCQAnswerChoices variant="test" question={current} selectedIndex={answers[current.id]} confirmed={!!confirmed[current.id]} onSelect={index=>setAnswers(a=>({...a,[current.id]:index}))} onConfirm={()=>setConfirmed(c=>({...c,[current.id]:true}))}/><div className="topic-test-controls"><button type="button" className="learn-button" disabled={!position} onClick={()=>move(position-1)}>Previous</button><button type="button" className="learn-button topic-primary" disabled={!confirmed[current.id]} onClick={()=>position+1===attempt.length?finish():move(position+1)}>{position+1===attempt.length?'View result':'Next question'}</button></div><p className="topic-test-hint">Choose an option, press OK, then move to the next question.</p></div>}
  {mode==='result'&&<section aria-label="Your result"><div className="topic-result"><h2 ref={focus} tabIndex={-1}>Your result: {score} / {attempt.length}</h2><p>Review your answers below, then practise the same topic again.</p><button type="button" className="learn-button topic-primary" onClick={start}>Try another test</button></div><ol className="topic-question-bank">{attempt.map((q,index)=><li key={q.id} className="topic-question" data-correct={answers[q.id]===q.correctIndex}><h3>{index+1}. <BilingualText text={q.question}/></h3><p>Your answer: <BilingualText text={q.options[answers[q.id]]||'Not answered'}/></p><p><strong>Correct answer:</strong> <BilingualText text={q.options[q.correctIndex]}/></p><p><BilingualText text={q.explanation}/></p></li>)}</ol></section>}
 </section>;
}
