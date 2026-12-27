'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {ArrowRight,ChevronRight,BookOpen,Trophy,Send,Timer} from 'lucide-react';
import {Groups,encouragement} from './DitChallenge';
import {competitionGet,type CompetitionOverview} from '@/lib/competition/api';

export type CompetitionPageKind='home'|'play'|'practice'|'leaderboard'|'rules'|'results'|'invite';
export const competitionLinks=[['home','Challenge centre','/competition/'],['play','Weekly challenge','/competition/play/'],['practice','Practice lab','/competition/practice/'],['leaderboard','Leaderboard','/competition/leaderboard/'],['results','My result','/competition/results/'],['rules','How to play','/competition/rules/'],['invite','Invite','/competition/invite/']] as const;
export function CompetitionNav({active}:{active:CompetitionPageKind}){
  const label=competitionLinks.find(item=>item[0]===active)?.[1];
 return <nav className="crumb" aria-label="Competition"><a href="/competition/">DIT Challenge</a><ChevronRight size={15}/>{label}{active!=='home'&&<a href={active==='leaderboard'?'/competition/play/':'/competition/leaderboard/'}>{active==='leaderboard'?'Enter round':'Standings'} <ArrowRight size={16}/></a>}</nav>
}
export function CompetitionDirectory({view}:{view:'home'|'leaderboard'|'rules'}){
 const [mine,setMine]=useState(''),[paging,setPaging]=useState(false),[pageNote,setPageNote]=useState('');
 useEffect(()=>{try{const id=sessionStorage.getItem('raytech:last-ranked');if(id&&/^[a-f0-9-]{36}$/.test(id))setMine(id)}catch{}},[]);
 const [scope,setScope]=useState('');
 const [pageOffset,setPageOffset]=useState(0);const offsetRef=useRef(0);
 const [data,setData]=useState<CompetitionOverview|null>(null),[error,setError]=useState('');
 const [updatedAt,setUpdatedAt]=useState<number|null>(null);const inflight=useRef(false),requestRef=useRef<AbortController|null>(null);
 const refresh=useCallback(async(round?:string,offset=offsetRef.current,manual=false)=>{if(inflight.current){if(!manual)return;requestRef.current?.abort()}if(manual){setPageNote('');setPaging(true)}inflight.current=true;const controller=new AbortController();requestRef.current=controller;try{const value=await competitionGet('overview',round,controller.signal,offset,scope);if(!controller.signal.aborted){if(manual&&offset>0&&!value.leaderboard.length){setPageNote('No students on that page. Try a lower page number.');return}
 if(manual)requestAnimationFrame(()=>{const title=document.getElementById('board-title');title?.focus({preventScroll:true});title?.scrollIntoView({block:'start'})});
 offsetRef.current=offset;setPageOffset(offset);setData(value);setUpdatedAt(Date.now());setError('');}}catch{if(!controller.signal.aborted)setError('Standings could not refresh. The last loaded scores are still shown.');}finally{if(requestRef.current===controller){inflight.current=false;setPaging(false)}}},[scope]);
 useEffect(()=>{const legacy=new URLSearchParams(location.search).get('result');if(view==='home'&&legacy&&/^[a-f0-9-]{36}$/.test(legacy)){location.replace('/competition/results/?result='+legacy);return;}if(view==='rules')return;void refresh();const update=()=>{if(document.visibilityState==='visible'&&navigator.onLine)void refresh();};const timer=setInterval(update,30000);document.addEventListener('visibilitychange',update);window.addEventListener('online',update);return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',update);window.removeEventListener('online',update);requestRef.current?.abort();inflight.current=false;};},[view,refresh]);
 const round=data?.rounds.find(r=>Date.parse(r.startsAt)<=data.serverNow&&Date.parse(r.endsAt)>data.serverNow)||data?.rounds[0];
 return <div className="meet">
   <CompetitionNav active={view}/>
   {data?.localPreview&&<p className="competition-demo">Local preview · Sample players and scores</p>}
  {error&&<div role="alert" className="competition-load-error">{error}<button type="button" onClick={()=>refresh()}>Retry</button></div>}
 {view==='home'&&<>
 <section className="track kickoff"><div className="seal" aria-hidden="true"><span>50<small>MCQs</small></span></div>
 <span className="bib">RAYTECH / SUNDAY SERIES</span>
 <h1>DIT Weekly<br/>Challenge</h1>
 <p>Five books. One mixed paper. Find out which chapters need another look before exams.</p>
 <a className="arena-button" href="/competition/play/">Enter this week’s round <ArrowRight size={20}/></a>
 <small>New round every Sunday at 3 PM PKT</small></section>
 <div className="lanes"><a href="/competition/practice/"><Timer/>Warm up with 10 questions<ChevronRight/></a>
 <a href="/competition/leaderboard/"><Trophy/>Weekly and season standings<ChevronRight/></a>
 <a href="/competition/invite/"><Send/>Invite a classmate<ChevronRight/></a>
 <a href="/competition/rules/"><BookOpen/>How to play<ChevronRight/></a></div></>}
 {view==='leaderboard'&&<section className="paper board">
 <div className="board-heading"><h1>Leaderboard</h1>{mine&&<a href={'/competition/results/?result='+mine}>My last result <ArrowRight size={16}/></a>}</div>
 <Groups value={scope} change={v=>{if(v===scope)return;setData(null);setScope(v);setUpdatedAt(null);setError('');setPaging(false);setPageNote('');offsetRef.current=0;setPageOffset(0)}}/>
 <div className="board-meta">
 {round&&scope!=='season'&&<small>Results · {new Date(round.resultsAt||round.endsAt).toLocaleString('en-GB',{timeZone:'Asia/Karachi',dateStyle:'medium',timeStyle:'short'})} PKT</small>}
 {updatedAt&&<small>Updated {new Date(updatedAt).toLocaleTimeString('en-GB')} · Auto-refresh 30s</small>}</div>

 {!data?!error&&<p role="status">Loading standings...</p>:<>
 {data.leaderboard.length?<table aria-labelledby="board-title" aria-busy={paging}>
 <thead><tr><th>Rank</th><th>Student</th><th>{scope==='season'?'Points':'Score'}</th></tr></thead>
 <tbody>{data.leaderboard.map(person=><tr key={person.resultId} data-place={person.rank} className={mine===person.resultId?'own-score':''}>
 <td><span>{person.rank==null?'Pending':'#'+person.rank}</span></td>
 <td><a href={'/competition/results/?result='+person.resultId}>{person.displayName}{mine===person.resultId&&' (You)'}<small>{scope==='season'?person.weeks+' rounds · Latest result':''}</small></a></td>
 <td>{person.score} / {person.total}</td></tr>)}</tbody></table>:
 <p>{pageOffset?'No more scores here.':'No eligible scores yet. Check back after students finish.'}</p>}
 {(pageOffset>0||data.leaderboard.length===20)&&<nav className="board-pages" aria-label="Standings pages">
 <button disabled={!pageOffset||paging} onClick={()=>void refresh(undefined,pageOffset-20,true)}>Previous</button>
 <form key={scope+':'+pageOffset} onSubmit={e=>{e.preventDefault();const page=Number(new FormData(e.currentTarget).get('page'));if(!paging&&Number.isInteger(page)&&page>=1&&page<=5001)void refresh(undefined,(page-1)*20,true)}}>
 <label>Page <input name="page" aria-label="Page number" type="number" inputMode="numeric" min={1} max={5001} defaultValue={1+pageOffset/20} required/></label><button type="submit" disabled={paging}>Go</button></form>
 <button disabled={paging||data.leaderboard.length<20||pageOffset>=100000} onClick={()=>void refresh(undefined,pageOffset+20,true)}>Next</button>
 </nav>}
 <div role="status">{paging?'Loading page...':pageNote}</div>
 {data.leaderboard.length>0&&<small>Page {1+pageOffset/20} · Students {pageOffset+1} to {pageOffset+data.leaderboard.length} · Select a name for results</small>}
 {scope===''&&data.leaderboard.some(x=>x.total===50&&(x.score>=40||x.rank===1))&&<p className="dit-note">{encouragement}</p>}
 </>}
 <small>Prize distribution begins after exams. Date to be announced.</small>
 <a href="/email-preferences/">Email preferences</a></section>}
 {view==='rules'&&<article className="paper"><span className="bib">DIT / PLAYER GUIDE</span><h1>How to play</h1>
     <section id="rule-1"><h2>Getting started</h2><p>Practice works without an account and uses a separate question set. To appear on the leaderboard, choose Google or enter a guest name. Choose your display name and optionally use your Google profile photo.</p><p>One attempt is allowed per player, browser and public IP each round. Each round starts on Sunday at 3 PM Pakistan time and runs for seven days. Shared connections can block a second student. Use the entry appeal form to request a review. Signing in after practice does not turn that practice score into a ranked result.</p></section>
    <section id="rule-2"><h2>Questions and timing</h2><p>A ranked paper contains 50 mixed questions, ten from each DIT book. Questions and answer options are shuffled. Each question shows its own deadline. Each question allows 45 seconds or the time left before the round closes, whichever is shorter.</p><p>Choose one option and lock your answer. You cannot go back to change a submitted answer. An unanswered or late question earns no point. Different players may receive some overlapping questions from the reviewed bank.</p></section>
    <section id="rule-3"><h2>Scores and rankings</h2><p>Each correct answer earns one point. Speed does not break ties: equal scores share the same rank. Your result page shows the verified score and current rank. Standings can change as other students finish or an administrator reviews an attempt.</p><p>Your optional card shows your score and a general join link. Correct answers unlock for the attempt owner after the weekly round closes.</p></section>
    <section id="rule-4"><h2>Connection problems</h2><p>If your connection drops, reopen the weekly challenge with the same Google account or guest browser and resume your saved attempt. Refreshing does not reset the current question deadline. Use Resume attempt if an answer was not confirmed, instead of opening another account.</p><p>The timer is enforced by the service, so changing your device clock cannot extend your answer time. Guest practice is a temporary session and does not preserve an unfinished test after a reload.</p></section>
    <section id="rule-5"><h2>Privacy and fair play</h2><p>Use your own knowledge. No camera or microphone is requested. Limited page visibility events can help administrators review an attempt, but switching tabs alone is not proof of cheating. Browser checks cannot guarantee that another device or person is not helping.</p><p>Your chosen name, opted-in photo, score and rank are public. Account identifiers, private question banks and review notes are not public. Read the <a href="/privacy-policy/#policy-section-8">competition privacy information</a> before entering.</p></section>
 <a className="arena-button" href="/competition/play/">Enter the challenge <ArrowRight/></a></article>}
 </div>
}
