"use client";
import {useEffect,useRef,useState,type ReactNode} from 'react';

export function ReadingView({children}:{children:ReactNode}){
 const [ready,setReady]=useState(false);
 useEffect(()=>setReady(true),[]);
 const box=useRef<HTMLDialogElement>(null);
 const [large,setLarge]=useState(false);
 const [focused,setFocused]=useState(false);
 const button=useRef<HTMLButtonElement>(null);
 const content=<div className="reading-section" data-large={large}>
  <div className="reading-controls">
   <button disabled={!ready} type="button" ref={focused?undefined:button} onClick={()=>{
    if(focused)box.current?.close();
    else {setFocused(true);box.current?.showModal();}
   }}>{focused?'Exit focus':'Focus reading'}</button>
   <button disabled={!ready} type="button" aria-pressed={large} onClick={()=>setLarge(!large)}>{large?'Normal text':'Larger text'}</button>
  </div>
  {children}
 </div>;
 return <>
  {!focused&&content}
  <dialog className="reading-window" ref={box} aria-label="Focus reading" onClose={()=>{
   setFocused(false);requestAnimationFrame(()=>button.current?.focus({preventScroll:true}));
  }}>{focused&&content}</dialog>
 </>;
}
