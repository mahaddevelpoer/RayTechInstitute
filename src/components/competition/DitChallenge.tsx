'use client';
import {useEffect,useState} from 'react';
import type {CompetitionStanding} from '@/lib/competition/api';
export const books=[['networks','Computer Networks',8],['office','MS Office',5],['ict','ICT',7],['python','Python',9],['os','Operating Systems',6]] as const;
export const encouragement='Your first reward is the preparation you have earned. Take that confidence into your annual exams and let your marks show what you learned. Good luck and keep your spirits high!';
import {Layers,Network,Files,Monitor,Code2,HardDrive} from 'lucide-react';
const subjects=[['','Whole DIT',Layers],...books.map(([id,label],i)=>[id,label,[Network,Files,Monitor,Code2,HardDrive][i]] as const)] as const;
export function Groups({value,change}:{value:string;change:(s:string)=>void}){
 const current=books.find(([id])=>id===value.split('-')[0]);
 const season=value==='season';
 const chapter=value.split('-')[1];
 return <div className="filters">
 <div className="board-period" role="group" aria-label="Ranking period">
 <button aria-pressed={!season} onClick={()=>season&&change('')}>This week</button>
 <button aria-pressed={season} onClick={()=>change('season')}>Season totals</button>
 </div>
 {season?<p>Points from all completed rounds. If points are equal, more rounds win the tie.</p>:<>
 <div className="board-subjects" role="group" aria-label="Book rankings">
 {subjects.map(([id,label,Icon])=><button key={id} aria-pressed={(current?.[0]||'')===id} onClick={()=>change(id)}><Icon size={22} aria-hidden="true"/>{label}</button>)}
 </div>
 {current&&<div className="board-chapters" role="group" aria-label={current[1]+' chapters'}>
 <strong>Chapters</strong><button aria-pressed={!chapter} onClick={()=>change(current[0])}>All</button>
 {Array.from({length:current[2]},(_,i)=><button key={i} aria-label={'Chapter '+(i+1)} aria-pressed={chapter===String(i+1)} onClick={()=>change(current[0]+'-'+(i+1))}>{i+1}</button>)}
 </div>}
 </>}
 <h2 id="board-title" tabIndex={-1}>{season?'Season standings':current?current[1]+(chapter?' · Chapter '+chapter:' · All chapters'):'Whole DIT · 50 questions'}</h2>
 </div>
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
