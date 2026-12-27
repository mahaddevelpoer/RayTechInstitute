'use client';
import {useEffect,useState} from 'react';
import type {CompetitionStanding} from '@/lib/competition/api';
export const books=[['networks','Computer Networks',8],['office','MS Office',5],['ict','ICT',7],['python','Python',9],['os','Operating Systems',6]] as const;
export const encouragement='Your first reward is the preparation you have earned. Take that confidence into your annual exams and let your marks show what you learned. Good luck and keep your spirits high!';
export function Groups({value,change}:{value:string;change:(s:string)=>void}){
 const current=books.find(([id])=>id===value.split('-')[0]);
 return <section className="dit-groups" aria-label="Filter standings">
 <div className="filters"><label>Standings<select value={current?.[0]||value} onChange={e=>change(e.target.value)}><option value="">Whole DIT</option>{books.map(([id,label])=><option key={id} value={id}>{label}</option>)}<option value="season">Season totals</option></select></label>
 {current&&<label>Chapter<select value={value} onChange={e=>change(e.target.value)}><option value={current[0]}>Whole book</option>{Array.from({length:current[2]},(_,n)=><option key={n} value={current[0]+'-'+(n+1)}>Chapter {n+1}</option>)}</select></label>}</div>
  <p>{value==='season'?'Cumulative points across completed rounds. More rounds break a points tie.':current?current[1]+(value.includes('-')?' · Chapter '+value.split('-')[1]:' · All chapters'):'All five books · 50 questions'}</p>
 <small>Prize distribution will begin after the exams. Date to be announced.</small>
 </section>
}
export function Breakdown({result}:{result:CompetitionStanding}){
 const scores=result.breakdown;
 if(!scores)return null;
 return <section className="dit-groups"><h2>Where to revise next</h2>
 {!result.underReview&&(result.score>=40||result.rank===1)&&<p>{encouragement}</p>}
 {books.map(([id,label,count])=><details key={id}><summary>{label} · {scores[id]?.score??0}/10</summary>
 {Array.from({length:count},(_,n)=>{const x=scores[id+'-'+(n+1)];return <p key={n}>Chapter {n+1} · {x?.score??0}/{x?.total??0}</p>})}</details>)}
 <a href="/competition/leaderboard/">Compare scores by chapter →</a></section>
}
export function Schedule(){
 const [now,setNow]=useState(0);
 useEffect(()=>{setNow(Date.now());const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
 const start=Date.parse('2026-12-27T15:00:00+05:00'),week=604800000;
 if(!now)return null;
 const future=now<start,deadline=future?start:start+(Math.floor((now-start)/week)+1)*week;
 return <p className="dit-clock">{future?'Opens':'Closes'} {new Date(deadline).toLocaleString('en-GB',{timeZone:'Asia/Karachi',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:true})} PKT</p>
}
