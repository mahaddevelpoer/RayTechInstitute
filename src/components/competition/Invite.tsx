'use client';
import {useEffect,useState} from 'react';
import {ArrowUpRight,Copy,Download,Facebook,MessageCircle,Music2,Share2} from 'lucide-react';
import {competitionGet,type CompetitionStanding} from '@/lib/competition/api';
import {inviteKey,joinUrl,resultCard} from '@/lib/competition/share-card';
import {CompetitionNav} from './CompetitionDirectory';

export function Invite(){
 const [result,setResult]=useState<CompetitionStanding|null>(null);
 const [name,setName]=useState(''),[message,setMessage]=useState(''),[personal,setPersonal]=useState(true);
 const [image,setImage]=useState<{file:File;src:string}|null>(null);
 useEffect(()=>{
  const controller=new AbortController();
  async function load(){
   const id=location.hash.slice(1)||sessionStorage.getItem(inviteKey);
   if(!id)return;
   if(id==='practice'){
    const saved=JSON.parse(sessionStorage.getItem('arena-practice-result')||'null');
    if(saved?.resultId==='practice'&&typeof saved.displayName==='string'&&saved.total===10&&Number.isInteger(saved.score)&&saved.score>=0&&saved.score<=10)setResult(saved);
    else throw Error();
   }else if(/^[a-f0-9-]{36}$/.test(id))setResult(await competitionGet('result',id,controller.signal));
  }
  void load().catch(()=>{if(!controller.signal.aborted)setMessage('Score unavailable. You can still send a general invite.')});
  return()=>controller.abort();
 },[]);
 const score=personal?result:null, player=score?.displayName||name;
 useEffect(()=>{
  let live=true;
  setImage(null);
  const timer=setTimeout(async()=>{
   try{
    const blob=await resultCard(score,player,!!window.__COMPETITION_PREVIEW__&&score?.resultId!=='practice');
    if(!live)return;
    const reader=new FileReader();
    reader.onload=()=>{if(live)setImage({file:new File([blob],'RayTech-DIT.png',{type:'image/png'}),src:String(reader.result)})};
    reader.onerror=()=>{if(live)setMessage('Image unavailable. Copy the join link below.')};
    reader.readAsDataURL(blob);
   }catch{if(live)setMessage('Image unavailable. Copy the join link below.')}
  },130);
  return()=>{live=false;clearTimeout(timer)};
 },[score,player]);
 const caption=(score?player+' scored '+score.score+'/'+score.total+(score.resultId==='practice'?' in practice':score.underReview?' (under review)':'')+'. ':player?player+' invites you! ':'')+'Try the RayTech DIT Weekly Challenge!\n'+joinUrl;
 async function copy(){
  try{await navigator.clipboard.writeText(joinUrl);setMessage('Join link copied. Paste it with your photo.')}
  catch{setMessage('Select the link under the card and copy it manually.')}
 }
 function download(){
  if(!image)return;
  const a=document.createElement('a');a.href=image.src;a.download=image.file.name;a.click();
 }
 async function share(tiktok=false){
  if(!image)return;
  try{
   const files=[image.file];
   if(navigator.canShare?.({files})&&navigator.share){
    await navigator.share(tiktok?{files}:{files,text:caption});
    return;
   }
  }catch(e){if(e instanceof Error&&e.name==='AbortError')return}
  download();
  setMessage('Save the PNG, then upload it as a photo. Copy the join link for your caption or profile.');
 }
 return <div className="meet"><CompetitionNav active="invite"/>
 <section className="invite-grid">
 <figure>{image?<img width="1080" height="1920" src={image.src} alt={(player||'Classmate')+' DIT invitation'+(score?' showing '+score.score+' out of '+score.total:'')+' and a join QR code'}/>:<div role="status">Preparing card...</div>}
 <figcaption><a href={joinUrl}>raytechinstitute.com/competition/play/</a><button type="button" aria-label="Copy join link" onClick={copy}><Copy size={18}/></button></figcaption></figure>
 <div><span className="bib">DIT / STUDENT INVITE</span><h1>Challenge a friend</h1>
 <p>Share a story card or send the weekly challenge link. Everyone joins through the same link.</p>
 {result?<label className="arena-check"><input type="checkbox" checked={personal} onChange={e=>setPersonal(e.target.checked)}/>Show my name and score</label>:<label>Your name (optional)<input value={name} maxLength={30} autoComplete="nickname" onChange={e=>setName(e.target.value)}/></label>}
 <button className="arena-button" disabled={!image} onClick={()=>share()}><Share2 size={19}/>Share image</button>
 <div className="lanes">
 <a href={'https://wa.me/?text='+encodeURIComponent(caption)} target="_blank" rel="noopener noreferrer"><MessageCircle/>WhatsApp · message and link<ArrowUpRight/></a>
 <a href={'https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(joinUrl)} target="_blank" rel="noopener noreferrer"><Facebook/>Facebook · join link<ArrowUpRight/></a>
 <button disabled={!image} onClick={()=>share(true)}><Music2/>TikTok · story card<ArrowUpRight/></button>
 <button disabled={!image} onClick={download}><Download/>Save PNG · 1080 × 1920</button></div>
 <p role="status">{message}</p><small>Choose TikTok in the share menu if available, or upload the saved photo. Add the link to your caption or profile. Friends can also scan the QR code.</small>
 </div></section></div>
}
