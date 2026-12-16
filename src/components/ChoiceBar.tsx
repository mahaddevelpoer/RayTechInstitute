"use client";
import {useId,useState} from 'react';
type Choice={value:string;label:string};
export function ChoiceBar({label,value,options,onPick,limit=10}:{label:string;value:string;options:Choice[];onPick:(v:string)=>void;limit?:number}){
 const [open,expand]=useState(false),[q,search]=useState('');
 const id=useId(), long=options.length>limit;
 const selected=options.find(o=>o.value===value);
 const shown=!long?options:open?options.filter(o=>o.value===value||o.label.toLowerCase().includes(q.trim().toLowerCase())):options.filter((o,i)=>i<limit||o===selected);
 return <div className="choice-bar" role="group" aria-label={label}>
 <div className="choice-heading"><span>{label}</span>{long&&<button type="button" aria-expanded={open} aria-controls={id} onClick={()=>{search('');expand(!open)}}>{open?'Show fewer':'Show all '+options.length}</button>}</div>
 {long&&open&&<input type="search" aria-label={'Search '+label} placeholder={'Search '+label.toLowerCase()} value={q} onChange={e=>search(e.target.value)}/>}
 <div className="choice-options" id={id}>{shown.map(o=><button key={o.value} type="button" data-value={o.value} aria-pressed={o.value===value} onClick={()=>onPick(o.value)}>{o.value===value&&<span aria-hidden="true">✓</span>}{o.label}</button>)}</div>
 {long&&open&&q.trim()&&!options.some(o=>o.label.toLowerCase().includes(q.trim().toLowerCase()))&&<p role="status">No matches. Try another search.</p>}
 </div>
}