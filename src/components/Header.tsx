"use client";

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, MoreHorizontal, Search, X } from 'lucide-react';
import { channelData } from '@/data/channel';
import { MAIN_NAVIGATION, MORE_NAVIGATION, activeNavigationKey } from '@/data/site-navigation';
import { ThemeToggle } from '@/hooks/useTheme';
import { useHeaderVisibility } from '@/hooks/useHeaderVisibility';

// A fixed navigation shell. Book, subject and chapter catalogues belong to Study.
export const Header: React.FC<{ scrollContainer?: React.RefObject<HTMLElement>; autoHide?: boolean }> = ({ scrollContainer, autoHide = true }) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState({ pathname: '', search: '' });
  const root = useRef<HTMLElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const menuTrigger = useRef<HTMLButtonElement>(null);
  const { hidden, reveal } = useHeaderVisibility(scrollContainer, open);
  const active = location.pathname ? activeNavigationKey(location.pathname, location.search) : undefined;

  useEffect(() => {
    // Static exports use native document links, including query-filter links.
    const sync = () => setLocation({ pathname: window.location.pathname, search: window.location.search });
    sync();
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => { window.removeEventListener('popstate', sync); window.removeEventListener('hashchange', sync); };
  }, []);

  useEffect(() => {
    if (!open) return;
    search.current?.focus();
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
  }, [open]);

  const close = () => setOpen(false);
  const showSearch = (event: React.MouseEvent<HTMLButtonElement>) => {
    trigger.current = event.currentTarget; reveal();
    if (open) search.current?.focus(); else setOpen(true);
  };
  const mainLinks = MAIN_NAVIGATION.map(item => <Link key={item.key} href={item.href} prefetch={false} onClick={close} className="rt-nav-link" aria-current={active === item.key ? 'page' : undefined}>{item.label}</Link>);

  return <header ref={root} className="site-header rt-header" data-scroll-hidden={autoHide && hidden} onFocusCapture={reveal}>
    <div className="rt-header-inner">
      <Link href="/" prefetch={false} className="rt-brand" onClick={close} aria-label="RayTech Institute home">
        <img src={channelData.profileImage} alt="RayTech Institute logo" width={44} height={44} className="object-contain" />
        <span><strong>{channelData.name}</strong><small>{channelData.tagline}</small></span>
      </Link>
      <nav className="rt-main-nav" aria-label="Main Navigation">{mainLinks}</nav>
      <div className="rt-header-actions">
        <button type="button" className="rt-icon-button rt-search-trigger" aria-label="Search study resources" aria-expanded={open} aria-controls={id} onClick={showSearch}><Search size={20} aria-hidden="true" /></button>
        <ThemeToggle className="rt-header-theme" />
        <button ref={menuTrigger} type="button" className="rt-icon-button rt-menu-trigger" aria-label="Toggle menu" aria-expanded={open} aria-controls={id} onClick={event => { trigger.current = event.currentTarget; reveal(); setOpen(value => !value); }}>
          {open ? <X size={21} aria-hidden="true" /> : <><Menu className="rt-mobile-menu-icon" size={21} aria-hidden="true" /><MoreHorizontal className="rt-desktop-menu-icon" size={21} aria-hidden="true" /></>}
        </button>
      </div>
    </div>
    {open && <div className="rt-menu-panel" id={id}>
      <form action="/classes/" method="get" role="search" aria-label="Search study resources" className="rt-menu-search">
        <label htmlFor={id + '-search'}>What are you studying?</label>
        <div><input ref={search} id={id + '-search'} type="search" name="q" maxLength={180} placeholder="Class, subject or topic" /><button type="submit" aria-label="Find resources"><Search size={19} aria-hidden="true" /></button></div>
      </form>
      <nav className="rt-mobile-nav" aria-label="Main Navigation">{mainLinks}</nav>
      <nav className="rt-more-nav" aria-label="More resources">
        <p>Explore RayTech</p>
        {MORE_NAVIGATION.map(item => <Link key={item.href} href={item.href} prefetch={false} onClick={close}>{item.label}<ArrowRight size={16} aria-hidden="true" /></Link>)}
      </nav>
    </div>}
  </header>;
};
