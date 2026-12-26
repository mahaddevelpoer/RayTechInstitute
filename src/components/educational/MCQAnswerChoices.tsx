'use client';

import {useEffect,useId,useState} from 'react';
import type {MCQItem} from '@/types/educational';
import {revisionTip} from '@/utils/revision-tips';
import {BilingualText} from './BilingualText';

/** Shared public class-MCQ rule: select, confirm with OK, then reveal feedback. */
export function MCQAnswerChoices({question,selectedIndex,confirmed,onSelect,onConfirm,variant='bank'}:{
 question:MCQItem;selectedIndex:number|undefined;confirmed:boolean;
 onSelect:(index:number)=>void;onConfirm:()=>void;variant?:'bank'|'test';
}){
 const id=useId();const [ready,setReady]=useState(false);useEffect(()=>setReady(true),[]);
 const tip=confirmed?revisionTip(question.id,question.topic,question.explanation):null;
 const correct=selectedIndex===question.correctIndex;
 return <div className="mcq-answer-control">
  <fieldset className={`mcq-choice-options ${variant==='test'?'topic-test-options':'mcq-bank-choices'}`} data-question-id={question.id} disabled={!ready||confirmed} aria-describedby={confirmed?id+'-feedback':undefined}>
   <legend className="sr-only">Choose one answer</legend>
   {question.options.map((option,index)=>{
    const state=confirmed?(index===question.correctIndex?'correct':index===selectedIndex?'incorrect':undefined):undefined;
    return <label key={index} data-selected={selectedIndex===index||undefined} data-answer-state={state}>
     <input type="radio" name={id+'-answer'} checked={selectedIndex===index} onChange={()=>onSelect(index)}/>
     <span className="topic-option-letter">{'ABCD'[index]}</span>
     <span className="mcq-choice-copy"><BilingualText text={option}/>{state&&<span className="mcq-choice-label">{state==='correct'?'Correct answer':'Your answer: incorrect'}</span>}</span>
    </label>;
   })}
  </fieldset>
  <button hidden={confirmed} type="button" className="learn-button topic-primary mcq-confirm" disabled={!ready||selectedIndex===undefined||confirmed} onClick={onConfirm}>OK</button>
  {confirmed&&<div className="mcq-answer-feedback" id={id+'-feedback'}><p role="status" className={correct?'mcq-feedback-correct':'mcq-feedback-incorrect'}>{correct?'Correct.':'Incorrect.'} Correct answer: {'ABCD'[question.correctIndex]}.</p>{question.explanation&&(!tip||!/^Correct answer/i.test(question.explanation))&&<p><BilingualText text={question.explanation}/></p>}{tip&&<p className="revision-tip"><strong>{tip.label}</strong> {tip.body}</p>}</div>}
 </div>;
}
