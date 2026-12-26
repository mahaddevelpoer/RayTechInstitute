"use client";
import {useEffect,useState} from 'react';
import {readRecords,studyDay,type RecordItem} from '@/utils/study-record';

export function StudyDesk(){
 const [open,setOpen]=useState(false);
 const [records,setRecords]=useState<RecordItem[]>([]);
 const [date,setDate]=useState('');
 const [today,setToday]=useState('');
 const [unavailable,setUnavailable]=useState(false);
 useEffect(()=>{
  function load(){
   setOpen(location.hash==="#my-study");
   setToday(studyDay());
   try{setRecords(readRecords());setDate(localStorage.getItem('raytech:exam-date')||'');}
   catch{setUnavailable(true);}
  }
  load();window.addEventListener('pageshow',load);window.addEventListener('storage',load);
  return ()=>{window.removeEventListener('pageshow',load);window.removeEventListener('storage',load)};
 },[]);
 const count=records.filter(r=>r.answered&&studyDay(new Date(r.answered))===today).length;
 const mistakes=records.filter(r=>r.right===false);
 const marked=records.filter(r=>r.marked);
 const last=records[0];
 const days=Math.round((Date.parse(date)-Date.parse(today))/86400000);
 function link(r:RecordItem){return r.path+'?review='+encodeURIComponent(r.id);}
 return <section id="my-study" className="student-desk" aria-label="My study desk">
  {last&&<a className="resume-link" href={link(last)}>Continue studying · {last.chapter} →</a>}
  <details open={open} onToggle={e=>setOpen(e.currentTarget.open)}>
   <summary>My study desk · {count}/20 today</summary>
   <p>Daily challenge: answer 20 different MCQs. Each question counts once per day.</p>
   <progress max={20} value={Math.min(20,count)} aria-label="Daily challenge"/>
   {count>=20&&<strong>Daily challenge complete</strong>}
   <label>Exam date <input type="date" min={today} value={date} onChange={e=>{
    setDate(e.target.value);try{localStorage.setItem('raytech:exam-date',e.target.value)}catch{setUnavailable(true)}
   }}/></label>
   {date&&Number.isFinite(days)&&<p>{days<0?'Choose your next exam date.':days===0?'Exam today. Review your mistakes first.':days+' days left. '+(mistakes.length?'Review '+Math.ceil(mistakes.length/days)+' missed questions per day.':'Start with a chapter quiz.')}</p>}
   <a href="/classes/?resource=mcqs#find-resources">Choose practice →</a>
   {([['My mistakes',mistakes],['Bookmarks',marked]] as const).map(([label,items])=>
    <details key={label}><summary>{label} ({items.length})</summary>
     {!items.length&&<p>{label==='Bookmarks'?'Bookmark a question during practice.':'Questions you miss will appear here.'}</p>}
     {items.map(r=><a key={r.id} href={link(r)}>{r.chapter} · {r.title}</a>)}
    </details>)}
   {mistakes.length>0&&<details><summary>Weak topics</summary>
    {Array.from(new Set(mistakes.map(r=>r.path))).map(path=>mistakes.filter(r=>r.path===path))
     .sort((a,b)=>b.length-a.length).map(group=><a key={group[0].path} href={link(group[0])}>
      {group[0].topic||group[0].chapter} · {group.length} to review
     </a>)}
   </details>}
   {records.length>0&&<details><summary>Chapter progress</summary>
    {Array.from(new Set(records.map(r=>r.chapter))).map(ch=>{
     const answers=records.filter(r=>r.chapter===ch&&typeof r.right==='boolean');
     return answers.length?<a key={ch} href={answers[0].path}>{ch} · {answers.filter(r=>r.right).length}/{answers.length} correct</a>:null;
    })}
   </details>}
   <small>{unavailable?'Browser storage unavailable.':"Answers and bookmarks stay on this browser for up to 24 hours. Your exam date stays until you clear it."}</small>
  </details>
 </section>;
}
