'use client';
import {useCallback,useEffect,useRef,useState,type CSSProperties} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {ArrowRight,Check,RefreshCw,Share2} from 'lucide-react';
import {Breakdown,Schedule} from './DitChallenge';
import {competitionGet,competitionPost as sendEntry,type CompetitionAttemptView,type CompetitionOverview,type CompetitionStanding} from '@/lib/competition/api';
import {practicePaper} from '@/lib/competition/practice';
import {notificationPreferences} from '@/lib/competition/notifications';
import {resultFeedback} from '@/lib/competition/result-feedback';
import {rememberResult} from '@/lib/competition/share-card';
import {ArenaAudioControls,ArenaScore,useArenaAudio} from './ArenaExperience';
import {CompetitionNav} from './CompetitionDirectory';
import {TurnstileCheck} from './TurnstileCheck';
import type {User} from 'firebase/auth';

function Avatar({name,photo,large=false}:{name:string;photo?:string|null;large?:boolean}){const[failed,setFailed]=useState(false);return <span className={`arena-avatar ${large?'is-large':''}`}>{name.trim().split(/\s+/).slice(0,2).map(word=>Array.from(word)[0]).join('').toUpperCase()}{photo&&!failed&&<img src={photo} width={72} height={72} alt="" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>}</span>;}

export function CompetitionArena({entry='ranked'}:{entry?:'ranked'|'practice'|'results'}){
 const [emailOptIn,setEmailOptIn]=useState(false),[emailBusy,setEmailBusy]=useState(false),[emailMessage,setEmailMessage]=useState(''),[emailLoaded,setEmailLoaded]=useState(false);
 const [overview,setOverview]=useState<CompetitionOverview|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const [guest,setGuest]=useState(false),[blocked,setBlocked]=useState(false),[appeal,setAppeal]=useState(''),[contact,setContact]=useState(''),[sent,setSent]=useState(false);
 const rulesBox=useRef<HTMLDialogElement>(null);
 const [user,setUser]=useState<User|null>(null),[authReady,setAuthReady]=useState(false),[name,setName]=useState(''),[photo,setPhoto]=useState(false);
 const [phase,setPhase]=useState<'lobby'|'rules'|'play'|'result'>(entry==='results'?'result':'rules'),[consent,setConsent]=useState(false),[token,setToken]=useState(''),[demo,setDemo]=useState(false),[securityRetry,setSecurityRetry]=useState(0);
 const [attempt,setAttempt]=useState<CompetitionAttemptView|null>(null),[result,setResult]=useState<CompetitionStanding|null>(null),[selected,setSelected]=useState<number|null>(null);
 const [practice,setPractice]=useState<ReturnType<typeof practicePaper>|null>(null),[practiceIndex,setPracticeIndex]=useState(0),[practiceScore,setPracticeScore]=useState(0);
 const [seconds,setSeconds]=useState(0),[clockOffset,setClockOffset]=useState(0),[roundId,setRoundId]=useState('');
 const [review,setReview]=useState<Array<{id:string;prompt:string;options:string[];correctIndex:number;explanation:string}>|null>(null);
 const sessionUid=useRef<string|null>(null),identityEpoch=useRef(0);
 const reduce=useReducedMotion();const pending=useRef(false),timerAction=useRef<()=>void>(()=>{}),lastBeep=useRef(-1);
 const [practiceDeadline,setPracticeDeadline]=useState(0);const round=overview?.rounds.find(item=>item.id===roundId)||overview?.rounds[0];
 const feedback=result?resultFeedback(result.score,result.total,result.underReview):null;
 const competitionPost=(action:string,payload:Record<string,unknown>={},preview=false)=>sendEntry(action,payload,preview,guest&&!user);
 const [time,setTime]=useState(0);
 useEffect(()=>{setTime(Date.now());const id=setInterval(()=>setTime(Date.now()),10000);return()=>clearInterval(id)},[]);
 const future=time<(round?Date.parse(round.startsAt):Date.parse('2026-12-27T15:00:00+05:00'));
 async function appealEntry(){
  if(!token){setError('Complete the security check again for the appeal.');return;}
  setBusy(true);setError('');
  try{await competitionPost('appeal',{roundId:round?.id,email:contact.trim(),message:appeal.trim(),turnstileToken:token});setSent(true)}
  catch(e){setError(e instanceof Error?e.message:'Check your connection.')}
  finally{setToken('');setSecurityRetry(n=>n+1);setBusy(false)}
 }
 const local=overview?.localPreview===true;
 const question=practice?practice[practiceIndex]:attempt?.question;const total=practice?practice.length:attempt?.total||50;const position=practice?practiceIndex:attempt?.position||0;
 const deadline=practice?practiceDeadline:attempt?.deadline||0;
 const arenaAudio=useArenaAudio(phase==='play');
 const playSound=useCallback((win=false)=>arenaAudio.cue(win?'win':'tick'),[arenaAudio.cue]);
 const adopt=useCallback((value:CompetitionAttemptView)=>{setAttempt(value);setClockOffset(value.serverNow-Date.now());setSelected(null);lastBeep.current=-1;if(value.status==='completed'){setResult(value.result);setPhase('result');if(entry!=='results'&&value.result)rememberResult(value.result);if(entry!=='results'&&value.result)location.assign('/competition/results/?result='+value.result.resultId);}else setPhase('play');},[entry]);
 const refresh=useCallback(async(reference?:string)=>{const value=await competitionGet('overview',reference) as CompetitionOverview;setOverview(value);setRoundId(()=>[reference].find(id=>value.rounds.some(round=>round.id===id))||value.rounds.find(round=>Date.parse(round.startsAt)<=value.serverNow&&Date.parse(round.endsAt)>value.serverNow)?.id||value.rounds[0]?.id||'');return value;},[]);
 useEffect(()=>{let live=true;void refresh().catch(()=>{if(live)setError('The competition could not load. Retry when your connection is ready.');});if(entry==='results'&&new URLSearchParams(location.search).get('practice')==='1'){try{const saved=JSON.parse(sessionStorage.getItem('arena-practice-result')||'null');if(saved&&Number.isInteger(saved.score)&&saved.score>=0&&saved.score<=10)setResult({resultId:'practice',displayName:typeof saved.displayName==='string'?saved.displayName.slice(0,30):'Guest learner',score:saved.score,rank:null,total:10,photoUrl:null,completedAt:typeof saved.completedAt==='string'?saved.completedAt:new Date().toISOString()});}catch{}}const id=new URLSearchParams(location.search).get('result');if(id&&/^[a-f0-9-]{36}$/.test(id))void competitionGet('result',id).then(value=>{if(live){setResult(value);setPhase('result');}}).catch(()=>{if(live)setError('This shared result is not available.');});return()=>{live=false;};},[refresh,entry]);
 useEffect(()=>{let live=true,unsubscribe=()=>{};void Promise.all([import('firebase/auth'),import('@/lib/firebase')]).then(([sdk,{auth}])=>{if(!live)return;unsubscribe=sdk.onAuthStateChanged(auth,value=>{if(!live)return;const nextUid=value?.uid||null;if(sessionUid.current!==nextUid){identityEpoch.current++;if(sessionUid.current){setAttempt(null);setPractice(null);setPhase('rules');setDemo(false);}sessionUid.current=nextUid;}setUser(value);setAuthReady(true);if(value){setName(current=>current||value.displayName||'');}else{setAttempt(null);}});}).catch(()=>{if(live)setAuthReady(true);});return()=>{live=false;unsubscribe();};},[]); // Identity changes never transfer another student's attempt.
 useEffect(()=>{if(!authReady||(!user&&!guest)||demo||entry!=='ranked')return;let live=true;void competitionPost('me').then(value=>{if(live&&value)adopt(value);}).catch(()=>{/* A lobby remains available if sign-in restoration is offline. */});return()=>{live=false;};},[user?.uid,guest,authReady,demo,adopt,entry]);
 useEffect(()=>{if(phase==='result'&&result&&resultFeedback(result.score,result.total,result.underReview).celebrate)playSound(true);},[phase,result?.resultId,playSound]);
 useEffect(()=>{if(phase!=='play'||practice||!attempt)return;let last=0;const event=()=>{if(Date.now()-last<1000)return;last=Date.now();void competitionPost('event',{type:document.visibilityState==='hidden'?'hidden':'visible'},demo).catch(()=>{});};document.addEventListener('visibilitychange',event);return()=>document.removeEventListener('visibilitychange',event);},[phase,attempt?.id,practice,demo]);
 useEffect(()=>{if(phase!=='play'||!deadline)return;const tick=()=>{const left=Math.max(0,Math.ceil((deadline-Date.now()-(practice?0:clockOffset))/1000));setSeconds(left);if(left>0&&left<=3&&left!==lastBeep.current){lastBeep.current=left;playSound();}if(!left&&!pending.current)timerAction.current();};tick();const id=setInterval(tick,250);return()=>clearInterval(id);},[phase,deadline,clockOffset,practice,playSound]);
 useEffect(()=>{let live=true;setEmailLoaded(false);setEmailOptIn(false);setEmailMessage('');if(user&&!demo)void notificationPreferences('preferences').then(value=>{if(live){setEmailOptIn(value.enabled===true);setEmailLoaded(true);}}).catch(()=>{if(live)setEmailMessage('Saved email preferences could not load. You can retry without affecting your attempt.');});return()=>{live=false;};},[user?.uid,demo]);
 async function saveEmailPreference(){if(!user||emailBusy)return;setEmailBusy(true);setEmailMessage('');try{await notificationPreferences('save',emailOptIn);setEmailLoaded(true);setEmailMessage(emailOptIn?'Winner emails enabled for your Google account.':'Winner emails are turned off.');}catch(e){setEmailMessage(e instanceof Error?e.message:'Email preference could not be saved.');}finally{setEmailBusy(false);}}
 async function signIn(){setError('');setBusy(true);try{const[sdk,{auth}]=await Promise.all([import('firebase/auth'),import('@/lib/firebase')]);const provider=new sdk.GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});await sdk.signInWithPopup(auth,provider);}catch{setError('Google sign-in did not finish. Allow the sign-in window and try again.');}finally{setBusy(false);}}
 async function start(){if(pending.current)return;if(!round){setError('No competition is open yet. Please try practice while the next round is prepared.');return;}if(!user&&!demo&&!guest){setError('Choose Google or guest entry first.');return;}if(name.trim().length<2){setError('Enter a display name of at least two characters.');return;}if(!consent){setError('Accept the competition rules before starting.');return;}if(!local&&!token){setError('Complete the security check before starting. If it expired, retry the security check below.');return;}const epoch=identityEpoch.current;pending.current=true;setBusy(true);setError('');try{const value=await competitionPost('start',{roundId:round.id,displayName:name,photoUrl:photo?user?.photoURL||null:null,consent,turnstileToken:token},demo);if(epoch===identityEpoch.current){setPractice(null);arenaAudio.cue('start');adopt(value);}}catch(e){setBlocked(e instanceof Error&&e.message.includes('already entered'));setError(e instanceof Error?e.message:'The test could not start.');setToken('');setSecurityRetry(value=>value+1);}finally{pending.current=false;setBusy(false);}}
 function startPractice(){arenaAudio.cue('start');setPractice(practicePaper());setPracticeIndex(0);setPracticeScore(0);setPracticeDeadline(Date.now()+30000);setSelected(null);lastBeep.current=-1;setError('');setPhase('play');}
 async function answer(option:number|null){if(pending.current||phase!=='play'||!question)return;const epoch=identityEpoch.current;pending.current=true;setBusy(true);setError('');try{
  if(practice){const score=practiceScore+(Date.now()<practiceDeadline&&option===practice[practiceIndex].correctIndex?1:0);setPracticeScore(score);if(practiceIndex+1===practice.length){const practiceResult={resultId:'practice',displayName:name.trim()||'Guest learner',photoUrl:null,score,total:practice.length,rank:null,completedAt:new Date().toISOString()};try{sessionStorage.setItem('arena-practice-result',JSON.stringify(practiceResult));}catch{}rememberResult(practiceResult);setResult(practiceResult);location.assign('/competition/results/?practice=1');}else{setPracticeIndex(i=>i+1);setPracticeDeadline(Date.now()+30000);setSelected(null);lastBeep.current=-1;}}
  else if(attempt){const value=await competitionPost('answer',{attemptId:attempt.id,questionId:question.id,option},demo);if(epoch===identityEpoch.current)adopt(value);}
  arenaAudio.cue('lock');
 }catch(e){setError(e instanceof Error?e.message:'Your answer was not confirmed. Resume the test.');}finally{pending.current=false;setBusy(false);}}
 timerAction.current=()=>{if(!error)void answer(null);};
 async function resume(){const epoch=identityEpoch.current;setError('');setBusy(true);try{const value=await competitionPost('state',{},demo);if(epoch===identityEpoch.current)adopt(value);}catch(e){setError(e instanceof Error?e.message:'The attempt could not resume.');}finally{setBusy(false);}}
 async function loadReview(){if(!result)return;setBusy(true);setError('');try{setReview(await competitionPost('review',{attemptId:result.resultId},demo));}catch(e){setError(e instanceof Error?e.message:'The answers could not load.');}finally{setBusy(false);}}
 const prompt=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{if(phase==='play'){window.scrollTo(0,0);prompt.current?.focus({preventScroll:true})}},[phase,question?.id]);
 return <div className="meet" data-phase={phase}>
 {phase!=='play'&&<>
   <CompetitionNav active={entry==='ranked'?'play':entry}/>
  {local&&<div className="arena-preview-note">Local preview. Sample players and results; nothing is published.</div>}
 </>}
   {error&&phase!=='rules'&&<div role="alert" className="arena-error"><p>{error}</p>{phase==='play'&&!practice?<button type="button" onClick={resume} disabled={busy}><RefreshCw size={17}/>Resume attempt</button>:!overview&&<button type="button" onClick={()=>{setError('');void refresh().catch(()=>setError('The competition is still unavailable. Please try again later.'));}}>Retry</button>}</div>}
 {phase==='rules'&&<section className="checkin">
 <div className="track"><span className="bib">DIT / {entry==='ranked'?'RANKED':'WARM-UP'}</span>
 <h1>{entry==='ranked'?'Weekly challenge':'Practice round'}</h1>
 <p>{entry==='ranked'?'Ten questions from each of your five books. See your strongest chapters when you finish.':'Get used to the timer and try locking in your answers. Practise as often as you like.'}</p>
 <div className="splits"><strong>{entry==='ranked'?50:10}<small>questions</small></strong><strong>{entry==='ranked'?45:30}s<small>per question</small></strong></div>
 {entry==='ranked'?<Schedule/>:<small>Unranked · No account required</small>}</div>
 <div className="entry-sheet">
 {entry==='ranked'?<>
 <h2>{blocked?'Entry review':user||demo||guest?'Player details':'Choose how to join'}</h2>
    {!user&&!demo&&!guest?<div className="arena-signin"><p>Use Google to keep your scores across devices and receive optional result emails.</p><button className="arena-button" type="button" onClick={signIn} disabled={busy||!authReady}>Continue with Google<ArrowRight size={18}/></button><button className="arena-button dit-guest" type="button" disabled={busy||!authReady} onClick={()=>{setGuest(true);setName('');setError('')}}>Join as guest · name only</button><small>Guest history stays linked to this browser. Clearing browser data can lose access. Use the same profile each week.</small>{local&&<button className="arena-text-link" type="button" onClick={()=>{setDemo(true);setName('Local learner');}}>Try local ranked demo</button>}</div>:<div className="arena-profile"><Avatar name={name||'Learner'} photo={photo?user?.photoURL:null}/><label>Display name<input aria-label="Display name" maxLength={30} value={name} onChange={event=>setName(event.target.value)} autoComplete="nickname"/><small>This name appears on the public leaderboard and shared result.</small></label>{user?.photoURL&&<label className="arena-check"><input type="checkbox" checked={photo} onChange={event=>setPhoto(event.target.checked)}/>Use my Google profile photo</label>}</div>}
   {guest&&!user&&<button type="button" className="arena-text-link" onClick={()=>{setGuest(false);setBlocked(false);setError('');setToken('')}}>Back to sign-in options</button>}
 {(user||demo||guest)&&!blocked&&<>
 <p>One entry per player, browser and public IP each week. A shared network may block a second entry.</p>
 <div className="arena-entry-rules"><label className="arena-check"><input type="checkbox" aria-label="I accept the rules and public display of my chosen name and result" checked={consent} onChange={event=>setConsent(event.target.checked)}/>I accept the <a href="/competition/rules/" target="_blank" rel="noopener">rules</a> and agree to display my chosen name and result publicly.</label><a className="arena-text-link" href="/privacy-policy/#policy-section-8">How competition data is used</a></div>
 {user&&<details><summary>Optional email updates</summary>   {user&&<div className="arena-email-consent"><label className="arena-check"><input type="checkbox" checked={emailOptIn} disabled={!user||demo||emailBusy} onChange={event=>setEmailOptIn(event.target.checked)}/><span>Email me if I finish first or score at least 40/50.<small>Optional. Uses your verified Google email. Your choice does not affect entry or ranking.</small></span></label>{user&&!demo?<button type="button" className="arena-text-link" disabled={emailBusy} onClick={()=>void saveEmailPreference()}>{emailBusy?'Saving preference...':emailLoaded?'Save email preference':'Save / retry email preference'}</button>:<p>Sign in with Google to enable winner notifications.</p>}<a href="/email-preferences/">Manage notifications or unsubscribe</a>{emailMessage&&<p role="status">{emailMessage}</p>}</div>}</details>}
 </>}
    {(user||demo||guest)&&!future&&overview?.turnstileSiteKey&&!local&&<TurnstileCheck key={securityRetry} siteKey={overview.turnstileSiteKey} onToken={setToken}/>}
   {!local&&overview&&!overview.turnstileSiteKey&&<p role="status">Ranked entry will open after competition protection is configured. Practice is available now.</p>}
   {overview&&!round&&<p role="status" className="arena-entry-availability">No competition is open yet. The next round will appear after the administrator publishes its questions and schedule. <a href="/competition/practice/">Try practice in the meantime.</a></p>}
   {!round&&!error&&<p role="status">Loading the weekly schedule…</p>}
   {error&&<p className="dit-note" role="status">{error}</p>}
   {blocked?<div className="dit-appeal"><h2>Shared connection?</h2>{sent?<p role="status">Appeal sent. Watch your inbox for a reply.</p>:<>
    <p>One appeal per network per round. Tell us why you need a review. Do not include passwords or identity documents.</p>
    <label>Reply email<input type="email" maxLength={200} value={contact} onChange={e=>setContact(e.target.value)}/></label>
    <label>Reason<textarea maxLength={500} value={appeal} onChange={e=>setAppeal(e.target.value)}/></label>
    <button type="button" className="arena-button" disabled={busy||!token||appeal.trim().length<10||!contact} onClick={appealEntry}>Send appeal</button></>}</div>:
 (user||guest||demo)&&<button type="button" className="arena-button arena-start" onClick={()=>rulesBox.current?.showModal()} disabled={busy||future||(!user&&!guest&&!demo)||!round||!consent||(!local&&!token)}>{busy?'Preparing...':future?'Opens Sunday at 3 PM PKT':'Start my attempt'}<ArrowRight size={19}/></button>}
    <dialog ref={rulesBox} className="dit-fair" aria-labelledby="fair-title">
   <h2 id="fair-title">Give yourself a fair test</h2>
   <p>Looking up answers hides what you need to practise. Try each question yourself so your score helps you prepare for your annual exams.</p>
   <p>Come back every Sunday at 3 PM Pakistan time. We track completed rounds and total points. Frequent high scorers will be considered for prizes after exams. The date will be announced soon.</p>
   <p>One attempt per player, browser and public IP. Submitted answers are final. Switches away from this page may be reviewed.</p>
   <button type="button" className="arena-button" onClick={()=>{rulesBox.current?.close();void start()}}>I understand · begin 50 questions</button>
   <button type="button" className="arena-text-link" onClick={()=>rulesBox.current?.close()}>Go back</button></dialog>
 </>:<>
 <h2>Ready to practise?</h2><p>Pick one option and lock it before time runs out. Your score appears after the last question.</p>
 <label>First name for your card (optional)<input maxLength={30} value={name} onChange={e=>setName(e.target.value)} placeholder="Guest learner"/></label>
 <button className="arena-button arena-start" onClick={startPractice}>Start practice <ArrowRight/></button>
 <a href="/competition/play/">Go to ranked entry</a></>}
 </div></section>}
   {phase==='result'&&!result&&<section className="arena-practice-intro"><h1>Your competition results.</h1><p>Open a verified result link or complete a challenge to see your score here.</p><a className="arena-button" href="/competition/play/">Open weekly challenge</a><a href="/competition/practice/">Try practice first</a></section>}
 {phase==='play'&&question&&<section className="arena-game">
 <div className="match-top"><div><span className="bib">{practice?'Practice':'DIT weekly'} / {position+1} of {total}</span>
 <div className="arena-progress" role="progressbar" aria-label="Questions finished" aria-valuemin={0} aria-valuemax={total} aria-valuenow={position}><span style={{width:position/total*100+'%'}}/></div></div>
 <ArenaAudioControls audio={arenaAudio}/>
 <div className={'arena-clock '+(seconds<=5?'is-urgent':'')} role="timer" style={{'--time':seconds/(practice?30:45)*360+'deg'} as CSSProperties}><strong>{seconds}s</strong></div></div>
 <motion.div key={question.id} className="arena-question" initial={reduce?false:{opacity:0,y:6}} animate={{opacity:1,y:0}}>
 <small>{practice?'Warm-up':attempt?.question?.topic}</small>
 <h1 tabIndex={-1} ref={prompt}>{question.prompt}</h1>
 <div className="arena-options">{question.options.map((option,index)=><button key={index} type="button" aria-pressed={selected===index} onClick={()=>{setSelected(index);arenaAudio.cue('select');}} disabled={busy||seconds===0}><span>{String.fromCharCode(65+index)}</span><strong>{option}</strong>{selected===index&&<Check size={21}/>}</button>)}</div></motion.div><div className="arena-game-footer"><span role="status">{selected===null?'Choose one answer':'Option '+String.fromCharCode(65+selected)+' selected'}</span><button type="button" className="arena-button" onClick={()=>void answer(selected)} disabled={selected===null||busy||seconds===0}>{busy?'Confirming...':position+1===total?'Finish test':'Lock answer'}<ArrowRight size={19}/></button></div>
 </section>}
 {phase==='result'&&result&&feedback&&<section className="finish arena-result">
 <div className="track"><div className="bib">{result.resultId==='practice'?'Practice':'DIT weekly'} / {result.displayName}</div>
 <div className="arena-result-score" aria-label={result.score+" out of "+result.total}><ArenaScore score={result.score}/><span> / {result.total}</span></div>
    <div className="arena-result-badges"><span>{feedback.percentage}% accuracy</span><span>{result.underReview?'Under review':result.resultsPending?'Ranking releases on result day':result.rank?`${result.endsAt&&Date.now()>=Date.parse(result.endsAt)?'Final':'Current'} rank #${result.rank}`:'Unranked'}</span></div>
 <h1>{feedback.title}</h1><p>{feedback.message}</p>
 <a className="arena-button" href={'/competition/invite/#'+result.resultId}><Share2 size={18}/>Create an invite card</a></div>
 <div className="lanes"><a href={result.resultId==='practice'?'/competition/play/':'/competition/leaderboard/'}>{result.resultId==='practice'?'Enter the weekly challenge':'See standings'}<ArrowRight/></a><a href="/competition/practice/">Practise again<ArrowRight/></a></div>
 <Breakdown result={result}/>
    {(user||demo)&&result.endsAt&&Date.now()>=Date.parse(result.endsAt)&&result.resultId!=='practice'&&<div className="arena-guest-message"><button type="button" className="arena-button is-light" disabled={busy} onClick={()=>void loadReview()}>Review correct answers</button>{review?.map((item,index)=><article key={item.id} className="arena-review-answer"><h2>{index+1}. {item.prompt}</h2><p><strong>Correct answer:</strong> {item.options[item.correctIndex]}</p>{item.explanation&&<p>{item.explanation}</p>}</article>)}</div>}
 </section>}
 </div>
}
