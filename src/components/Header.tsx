"use client";

import {ChoiceBar} from "@/components/ChoiceBar";
import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, FileText, GraduationCap, HelpCircle, LayoutGrid, Menu, Search, X } from 'lucide-react';
import { channelData } from '@/data/channel';
import { MAIN_NAVIGATION, MORE_NAVIGATION, QUICK_STUDY_LEVELS, activeNavigationKey, studyShortcutHref } from '@/data/site-navigation';
import { ThemeToggle } from '@/hooks/useTheme';
import { useHeaderVisibility } from '@/hooks/useHeaderVisibility';

// A fixed navigation shell. Book, subject and chapter catalogues belong to Study.
export const Header: React.FC<{ scrollContainer?: React.RefObject<HTMLElement>; autoHide?: boolean }> = ({ scrollContainer, autoHide = true }) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [view,setView]=useState<'browse'|'search'|'more'>('browse');
  const [level,setLevel]=useState('');
  const [location, setLocation] = useState({ pathname: '', search: '' });
  const root = useRef<HTMLElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const levelSelect=useRef<HTMLDivElement>(null);
  const tabs=useRef<Partial<Record<'browse'|'search'|'more',HTMLButtonElement|null>>>({});
  const { hidden, reveal } = useHeaderVisibility(scrollContainer, open);
  const active = location.pathname ? activeNavigationKey(location.pathname, location.search) : undefined;

  useEffect(() => {
    // Static exports use native document links, including query-filter links.
    const sync = () => {
      const {pathname,search:query}=window.location;
      setLocation({pathname,search:query});
      const selected=new URLSearchParams(query).get('class')||pathname.split('/')[2];
      setLevel(QUICK_STUDY_LEVELS.some(item=>item.slug===selected)?selected:'');
    };
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => { window.removeEventListener('popstate', sync); window.removeEventListener('hashchange', sync); };
  }, []);

  useEffect(() => {
    if (!open) return;
    if(view==='search')search.current?.focus();
    else if(view==='browse')levelSelect.current?.querySelector<HTMLButtonElement>('button[aria-pressed=true]')?.focus();
    else tabs.current.more?.focus();
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault(); setOpen(false);
      (trigger.current?.getClientRects().length ? trigger.current : menuTrigger.current)?.focus();
    };
    const outside = (event: Event) => { if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => { document.removeEventListener('keydown', dismiss); document.removeEventListener('pointerdown', outside); document.removeEventListener('focusin', outside); };
  }, [open,view]);

  const close = () => setOpen(false);
  const showSearch = (event: React.MouseEvent<HTMLButtonElement>) => {
    trigger.current = event.currentTarget; reveal();
    setView('search');
    if (open&&view==='search') search.current?.focus(); else setOpen(true);
  };
  const mainLinks = MAIN_NAVIGATION.map(item => <Link key={item.key} href={item.href} prefetch={false} onClick={close} className="rt-nav-link" aria-current={active === item.key ? 'page' : undefined}>{item.label}</Link>);

  return <><header ref={root} className="site-header rt-header" data-scroll-hidden={autoHide && hidden} onFocusCapture={reveal}>
    <div className="rt-header-inner">
      <Link href="/" prefetch={false} className="rt-brand" onClick={close} aria-label="RayTech Institute home">
        <img src={channelData.profileImage} alt="RayTech Institute logo" width={44} height={44} className="object-contain" />
        <span><strong>{channelData.name}</strong><small>{channelData.tagline}</small></span>
      </Link>
      <nav className="rt-main-nav" aria-label="Main Navigation">{mainLinks}</nav>
      <div className="rt-header-actions">
        <div id="compiler-launcher-slot" />
        <button type="button" className="rt-icon-button rt-search-trigger" aria-label="Search study resources" aria-expanded={open} aria-controls={id} onClick={showSearch}><Search size={20} aria-hidden="true" /></button>
        <ThemeToggle className="rt-header-theme" />
        <button ref={menuTrigger} type="button" className="rt-icon-button rt-menu-trigger" aria-label="Toggle menu" aria-expanded={open} aria-controls={id} onClick={event => { trigger.current = event.currentTarget; reveal(); if(!open)setView('browse');setOpen(value => !value); }}>
          {open ? <X size={21} aria-hidden="true" /> : <><Menu className="rt-mobile-menu-icon" size={21} aria-hidden="true" /><LayoutGrid className="rt-desktop-menu-icon" size={18} aria-hidden="true" /></>}<span className="rt-explore-label">{open?'Close':'Explore'}</span>
        </button>
      </div>
    </div>
    {open && <div className="rt-menu-panel" id={id}>
      <nav className="rt-mobile-nav" aria-label="Main Navigation">{mainLinks}</nav>
      <div className="rt-explore-tabs" role="tablist" aria-label="Explore resources">{(['browse','search','more'] as const).map((tab,index)=><button key={tab} ref={node=>{tabs.current[tab]=node;}} id={id+'-'+tab} type="button" role="tab" aria-selected={view===tab} aria-controls={id+'-panel'} tabIndex={view===tab?0:-1} onClick={()=>setView(tab)} onKeyDown={event=>{const keys=['browse','search','more'] as const;let next=index;if(event.key==='ArrowRight')next=(index+1)%3;else if(event.key==='ArrowLeft')next=(index+2)%3;else if(event.key==='Home')next=0;else if(event.key==='End')next=2;else return;event.preventDefault();setView(keys[next]);requestAnimationFrame(()=>tabs.current[keys[next]]?.focus());}}>{tab==='browse'?'Browse':tab==='search'?'Search':'More'}</button>)}</div>
      <div role="tabpanel" id={id+'-panel'} aria-labelledby={id+'-'+view}>
      {view==='browse'&&<div className="rt-study-browser">
        <h2>What do you want to study?</h2><p>Choose your class, then open the material you need.</p>
        <div ref={levelSelect}><ChoiceBar label="Class or semester" value={level} onPick={setLevel} options={[{value:'',label:'All classes'},...QUICK_STUDY_LEVELS.map(item=>({value:item.slug,label:item.label}))]}/></div>
        <div className="rt-study-shortcuts">{([
          {key:'notes',title:'Notes & PDFs',detail:'Read and revise',Icon:BookOpen},
          {key:'mcqs',title:'MCQ practice',detail:'Practise one question at a time',Icon:HelpCircle},
          {key:'papers',title:'Past papers',detail:'Find available exam papers',Icon:FileText},
          {key:'class',title:level?'Open this class':'All classes',detail:'Subjects and study materials',Icon:GraduationCap},
        ] as const).map(item=><Link key={item.key} className="rt-study-shortcut" href={studyShortcutHref(level,item.key)} prefetch={false} onClick={close}><item.Icon size={21} aria-hidden="true"/><strong>{item.title}</strong><span>{item.detail}</span><ArrowRight className="rt-shortcut-arrow" size={16} aria-hidden="true"/></Link>)}</div>
      </div>}
      {view==='search'&&<form action="/classes/" method="get" role="search" aria-label="Search study resources" className="rt-menu-search">
        <label htmlFor={id + '-query'}>What are you studying?</label>
        <div><input ref={search} id={id + '-query'} type="search" name="q" maxLength={180} placeholder="Class, subject or topic" /><button type="submit" aria-label="Find resources"><Search size={19} aria-hidden="true" /></button></div>
      </form>}
      {view==='more'&&<nav className="rt-more-nav" aria-label="More resources">
        <p>Explore RayTech</p>
        {MORE_NAVIGATION.map(item => <Link key={item.href} href={item.href} prefetch={false} onClick={close}>{item.label}<ArrowRight size={16} aria-hidden="true" /></Link>)}
      </nav>}
      </div>
    </div>}
  </header>{!location.pathname.startsWith("/competition/")&&!location.pathname.startsWith("/admin")&&<a className="dit-invite" href="/competition/play/"><strong>DIT weekly challenge</strong><span>50 MCQs · Enter →</span></a>}</>;
};
