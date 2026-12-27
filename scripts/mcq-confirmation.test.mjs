import test from 'node:test';
import assert from 'node:assert/strict';
import {build} from 'esbuild';
import {JSDOM} from 'jsdom';
const code=(await build({stdin:{resolveDir:process.cwd(),loader:'tsx',contents:`
 import React,{useState} from 'react';import{createRoot}from'react-dom/client';import{flushSync}from'react-dom';
 import{MCQAnswerChoices}from'./src/components/educational/MCQAnswerChoices';
 import{TopicMCQPractice}from'./src/components/educational/TopicMCQPractice';
 const question={id:'source-question',classSlug:'any-class',subjectSlug:'any-subject',chapterNumber:1,question:'Choose the correct value',options:['Alpha','Beta','Gamma','Delta'],correctIndex:2,explanation:'Gamma is correct.'};
 function Choices(){const[selected,setSelected]=useState();const[confirmed,setConfirmed]=useState(false);return <MCQAnswerChoices question={question} selectedIndex={selected} confirmed={confirmed} onSelect={setSelected} onConfirm={()=>setConfirmed(true)}/>;}
 window.flushUI=flushSync;window.renderQuiz=()=>flushSync(()=>root.render(<TopicMCQPractice questions={[question]}/>));
 const topicQuestions=[question,{...question,id:'second-question',question:'Second value',options:['One','Two','Three','Four'],correctIndex:1}];
 const extra=[...topicQuestions,{...question,id:"dit-concept-ict-1-1-1",question:"New idea"}];
 window.renderExtra=()=>flushSync(()=>root.render(<TopicMCQPractice questions={extra}/>));
 window.renderTopic=()=>flushSync(()=>root.render(<TopicMCQPractice questions={topicQuestions}/>));window.unmountUI=()=>flushSync(()=>root.render(null));
 const root=createRoot(document.getElementById('root'));flushSync(()=>root.render(<Choices/>));
 `},bundle:true,jsx:'automatic',format:'iife',platform:'browser',write:false,define:{'process.env.NODE_ENV':'"production"'}})).outputFiles[0].text;
async function mount(){const dom=new JSDOM('<!doctype html><div id="root"></div>',{runScripts:'outside-only',pretendToBeVisual:true,url:'https://test.local/'});dom.window.eval(code);await new Promise(r=>setTimeout(r,30));return dom;}
const click=(dom,el)=>dom.window.flushUI(()=>el.click());
test('OK requires a selection; selections remain neutral and editable until confirmation',async()=>{const dom=await mount();try{const d=dom.window.document,button=d.querySelector('button'),radios=d.querySelectorAll('input');assert.equal(button.textContent,'OK');assert.ok(button.disabled);click(dom,radios[0]);assert.equal(d.querySelectorAll('[data-answer-state]').length,0);assert.equal(d.querySelectorAll('[role=status]').length,0);click(dom,radios[2]);assert.ok(radios[2].checked);assert.equal(d.querySelectorAll('[data-answer-state]').length,0);click(dom,button);assert.equal(d.querySelectorAll('[data-answer-state=correct]').length,1);assert.equal(d.querySelectorAll('[data-answer-state=incorrect]').length,0);assert.match(d.querySelector('[role=status]').textContent,/^Correct\./);assert.ok([...radios].every(r=>r.matches(':disabled')));click(dom,radios[0]);assert.ok(radios[2].checked);}finally{dom.window.close();}});
test('a wrong confirmed option is red-marked while the right option is independently green-marked',async()=>{const dom=await mount();try{const d=dom.window.document;click(dom,d.querySelectorAll('input')[1]);click(dom,d.querySelector('button'));assert.match(d.querySelector('[data-answer-state=incorrect]').textContent,/Beta/);assert.match(d.querySelector('[data-answer-state=correct]').textContent,/Gamma/);assert.match(d.querySelector('[role=status]').textContent,/^Incorrect\. Correct answer: C/);assert.ok(d.querySelector('button').disabled);}finally{dom.window.close();}});
test('tests require OK, lock a wrong confirmed answer, score it once and reset feedback on retry',async()=>{const dom=await mount();try{dom.window.renderQuiz();await new Promise(r=>setTimeout(r,20));const d=dom.window.document;const button=text=>[...d.querySelectorAll('button')].find(b=>b.textContent===text);click(dom,button('Start 1-question test'));await new Promise(r=>setTimeout(r,20));const labels=[...d.querySelectorAll('.topic-test-options label')];const wrong=labels.find(l=>!l.querySelector('.bilingual-text').textContent.includes('Gamma'));click(dom,wrong.querySelector('input'));assert.ok(button('View result').disabled);click(dom,button('OK'));assert.ok(!button('View result').disabled);assert.equal(d.querySelectorAll('[data-answer-state=incorrect]').length,1);click(dom,button('View result'));assert.match(d.querySelector('h2').textContent,/Your result: 0 \/ 1/);click(dom,button('Try another test'));assert.equal(d.querySelectorAll('[data-answer-state]').length,0);assert.equal(d.querySelectorAll('input:checked').length,0);assert.ok(button('OK').disabled);assert.ok(button('View result').disabled);}finally{dom.window.close();}});

const pause=()=>new Promise(r=>setTimeout(r,30));
const findButton=(d,text)=>[...d.querySelectorAll('button')].find(b=>b.textContent===text);
test('default practice shows one question, Previous restores feedback, and remount restores local progress',async()=>{
 const dom=await mount();try{
  dom.window.renderTopic();await pause();const d=dom.window.document;
  const button=text=>findButton(d,text);
  assert.equal(d.querySelectorAll('.topic-question-bank>li').length,1);
  assert.match(d.querySelector('h2').textContent,/Choose the correct value/);
  assert.ok(button('Previous').disabled);assert.ok(button('Next question').disabled);
  click(dom,d.querySelectorAll('input')[0]);click(dom,button('OK'));click(dom,button('Next question'));await pause();
  assert.match(d.querySelector('h2').textContent,/Second value/);
  assert.equal(d.querySelectorAll('.topic-question-bank>li').length,1);
  click(dom,d.querySelectorAll('input')[1]);
  click(dom,button('Previous'));await pause();
  assert.ok(d.querySelectorAll('input')[0].checked);
  assert.equal(d.querySelectorAll('[data-answer-state=incorrect]').length,1);
  assert.equal(d.querySelectorAll('[data-answer-state=correct]').length,1);
  click(dom,button('Next question'));await pause();
  assert.ok(d.querySelectorAll('input')[1].checked);assert.equal(d.querySelectorAll('[data-answer-state]').length,0);
  dom.window.unmountUI();dom.window.renderTopic();await pause();
  assert.match(d.querySelector('h2').textContent,/Second value/);assert.ok(d.querySelectorAll('input')[1].checked);
  assert.ok(!button('OK').disabled);click(dom,button('OK'));click(dom,button('View result'));
  assert.match(d.querySelector('h2').textContent,/Your result: 1 \/ 2/);
  click(dom,button('Review answers'));await pause();
  assert.ok(d.querySelectorAll('input')[0].checked);assert.equal(d.querySelectorAll('[data-answer-state=incorrect]').length,1);
  dom.window.confirm=()=>false;
  click(dom,button('Clear saved progress'));await pause();
  assert.equal(d.querySelectorAll('input:checked').length,1);
  dom.window.confirm=()=>true;
  click(dom,button('Clear saved progress'));await pause();
  assert.equal(d.querySelectorAll('input:checked').length,0);assert.ok(button('Next question').disabled);
 }finally{dom.window.close();}
});
test('blocked device storage still allows single-question navigation in memory',async()=>{
 const dom=await mount();try{
  Object.defineProperty(dom.window,'localStorage',{get(){throw new Error('blocked');}});
  dom.window.renderTopic();await pause();const d=dom.window.document;
  assert.match(d.querySelector('.topic-progress-storage').textContent,/storage is unavailable/);
  click(dom,d.querySelectorAll('input')[2]);click(dom,findButton(d,'OK'));click(dom,findButton(d,'Next question'));await pause();
  click(dom,findButton(d,'Previous'));await pause();assert.ok(d.querySelectorAll('input')[2].checked);
  assert.equal(d.querySelectorAll('[data-answer-state=correct]').length,1);
 }finally{dom.window.close();}
});
test('retry uses missed questions only and preserves the first score',async()=>{
 const dom=await mount();
 try{
  dom.window.history.replaceState({},'', '/classes/sample/mcqs/topic/');
  dom.window.renderTopic();await pause();
  const d=dom.window.document;
  const press=text=>click(dom,findButton(d,text));
  press('Bookmark');
  click(dom,d.querySelectorAll('input')[0]);press('OK');press('Next question');await pause();
  click(dom,d.querySelectorAll('input')[1]);press('OK');press('View result');await pause();
  assert.match(d.querySelector('.topic-result h2').textContent,/1 \/ 2/);
  press('Retry incorrect questions');await pause();
  assert.match(d.querySelector('.practice-meter').textContent,/Question 1 of 1/);
  assert.equal(d.querySelectorAll('input:checked').length,0);
  click(dom,d.querySelectorAll('input')[2]);press('OK');press('View result');await pause();
  assert.match(d.querySelector('.revision-round h2').textContent,/1 \/ 1/);
  press('Back to original practice');await pause();
  assert.match(d.querySelector('.topic-result h2').textContent,/1 \/ 2/);
  const rows=JSON.parse(dom.window.localStorage.getItem('raytech:revision:v1'));
  assert.equal(rows.length,2);
  assert.ok(rows.every(r=>r.right));
  assert.equal(rows.filter(r=>r.marked).length,1);
 }finally{dom.window.close();}
});

test('DIT source filter survives returning to the same URL with the checked choice',async()=>{
 const dom=await mount();
 try{
  const w=dom.window,d=w.document;
  w.history.replaceState({},'', '/classes/dit-intermediate/dit-ict/mcqs/topic/');
  w.renderExtra();await pause();
  const concept=d.querySelectorAll('.practice-sources button')[1];
  assert.equal(concept.disabled,false);
  click(dom,concept);await pause();
  assert.equal(new URL(w.location.href).searchParams.get('source'),'New concepts');
  assert.match(d.querySelector('.topic-question h2').textContent,/New idea/);
  click(dom,d.querySelectorAll('input')[2]);click(dom,findButton(d,'OK'));await pause();
  w.unmountUI();w.renderExtra();await pause();await pause();
  assert.match(d.querySelector('.topic-question h2').textContent,/New idea/);
  assert.ok(d.querySelectorAll('input')[2].checked);
  assert.ok(d.querySelector('[data-answer-state=correct]'));
 }finally{dom.window.close();}
});
