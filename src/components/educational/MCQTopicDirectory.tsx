'use client';
import { ComingSoon } from "@/components/educational/ComingSoon";
import Link from 'next/link';
import {useEffect,useState} from 'react';
export interface TopicLink {chapterNumber:number;displayChapterNumber:number;bookTitle:string;chapterLabel:string;title:string;href:string;count:number}
export interface ChapterMCQPdf {storedChapterNumber:number;url:string;questions:number}
export function MCQTopicDirectory({topics,chapterPdfs=[]}:{topics:TopicLink[];chapterPdfs?:ChapterMCQPdf[]}){
 const [query,setQuery]=useState('');
 useEffect(()=>{const number=Number(new URLSearchParams(location.search).get('chapter'));if(topics.some(t=>t.chapterNumber===number))document.getElementById('chapter-'+number)?.scrollIntoView({block:'start'});},[topics]);
 const filtered=topics.filter(t=>(t.title+' '+t.chapterLabel).toLowerCase().includes(query.trim().toLowerCase()));
 const chapters=Array.from(new Set(filtered.map(t=>t.chapterNumber)));
 const books=Array.from(new Set(filtered.map(t=>t.bookTitle).filter(Boolean)));
 if(!topics.length)return <ComingSoon item="Topic MCQs for this subject"/>;
 return <div className="mcq-topic-directory"><label className="topic-search" htmlFor="mcq-topic-search">Find a topic<input id="mcq-topic-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search chapter or topic" maxLength={180}/></label><p className="topic-directory-status" role="status">{filtered.length} {filtered.length===1?'topic':'topics'} available</p><nav className="topic-chapter-nav" aria-label="Jump to chapter">{books.length>1?books.map(book=><a key={book} href={'#chapter-'+filtered.find(t=>t.bookTitle===book)!.chapterNumber}>{book}</a>):chapters.map(n=><a key={n} href={'#chapter-'+n}>Chapter {filtered.find(t=>t.chapterNumber===n)!.displayChapterNumber}</a>)}</nav>{chapters.map(n=><section className="topic-chapter" id={'chapter-'+n} key={n}><h2>{filtered.find(t=>t.chapterNumber===n)!.chapterLabel}</h2>{chapterPdfs.filter(p=>p.storedChapterNumber===n).map(p=><a className="chapter-mcq-download" key={p.url} href={p.url} download>Download chapter MCQs PDF ({p.questions} questions)</a>)}<ol className="topic-link-list">{filtered.filter(t=>t.chapterNumber===n).map(t=><li key={t.href}><Link prefetch={false} href={t.href}><span>{t.title}</span><span className="topic-link-count">Solve {t.count} MCQs <span aria-hidden="true">→</span></span></Link></li>)}</ol></section>)}{!filtered.length&&<p className="directory-empty">No topics match. <button type="button" onClick={()=>setQuery('')}>Show all topics</button></p>}</div>;
}
