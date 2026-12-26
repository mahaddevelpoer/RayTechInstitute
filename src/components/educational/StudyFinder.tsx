'use client';
import { LahorePapers } from './LahorePapers';
import { ComingSoon } from "@/components/educational/ComingSoon";
import {ChoiceBar} from "@/components/ChoiceBar";
import {useEffect, useId, useState, useRef} from 'react';
import Link from 'next/link';
import {ArrowRight, BookOpen, Search} from 'lucide-react';
import navigation from '@/data/studyNavigation.json';
import {topicSlug,mcqChapterSlug} from '@/utils/mcq-topics';
import {studentStudySubjects} from '@/utils/student-subjects';
const studentDirectory=studentStudySubjects(navigation.directory);
import {studyIntent,findStudyResults} from '@/utils/study-intent';
import {matchingStudyChapters, type StudyResource} from '@/utils/study-directory';

function lahorePaper(q:string) {
  return /\b(lahore|2026)\b/i.test(q)&&/\b(board|bise|paper[s]?|2026)\b/i.test(q)&&q.toLowerCase().split(/[^a-z0-9]+/).every(word=>/^(?:|lahore|bise|board|punjab|class|11th|11|1st|first|year|ics|computer|cs|science|and|entrepreneurship|past|papers?|group|i|ii|2026|annual|solved|pdf)$/.test(word));
}
export function StudyQuickFind() {
  const [text,setText]=useState('');
  const hints=text.trim().length>=2?findStudyResults(studentDirectory,text,'',studyIntent(text).resource).slice(0,3):[];
  return <form action="/classes/" method="get" role="search" className="study-quick-find" aria-label="Find your study resources">
    <label htmlFor="home-study-search">What are you studying?</label>
    <div><input id="home-study-search" type="search" autoComplete="off" value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{if(e.key==='Escape')setText('')}} name="q" maxLength={180} placeholder="Class, subject or topic, e.g. DIT ICT"/><button type="submit"><Search size={18}/>Find resources</button></div>
    {hints.length>0&&<ul className="quick-matches" aria-label="Suggested subjects">{hints.map(h=><li key={h.id}><a href={`/classes/?q=${encodeURIComponent(text)}&class=${h.classSlug}`}>{h.title} · {h.classTitle} →</a></li>)}</ul>}
    <nav aria-label="Choose your study level"><Link href="/classes/?class=11th-class#find-resources">11th class</Link><Link href="/classes/?class=dit-intermediate#find-resources">DIT</Link><Link href="/courses/">Programming</Link><Link href="/classes/#find-resources">All classes</Link></nav>
  </form>;
}

export function StudyFinder({classSlug = '',compact=false}: {classSlug?: string;compact?:boolean}) {
  const id = useId();
  const resultTop=useRef<HTMLDivElement>(null);
  const pendingJump=useRef(false);
  function showMatches(){
    requestAnimationFrame(()=>{resultTop.current?.focus({preventScroll:true});resultTop.current?.scrollIntoView({block:'start'});});
  }
  const [query,setQuery] = useState(''), [grade,setGrade] = useState(classSlug), [selectedKind,setResource] = useState<StudyResource|null>(null);
  const intent=studyIntent(query);
  const resource=selectedKind??intent.resource;
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    pendingJump.current=!!params.get("q")?.trim()||!!params.get("resource")||!!params.get("class");
    setQuery((params.get('q') || '').slice(0,180));
    const selected = params.get('class');
    setGrade(classSlug || (navigation.classes.some(c=>c.slug===selected) ? selected! : ''));
    const kind = params.get('resource');
    setResource(kind === 'notes' || kind === 'mcqs' || kind === 'papers' || kind==='all' ? kind : null);
  },[classSlug]);
  useEffect(()=>{
    if(pendingJump.current && (query.trim()||grade||selectedKind)){
      pendingJump.current=false;
      showMatches();
    }
  },[query,grade,selectedKind]);
  const matches=findStudyResults(studentDirectory,query,grade,resource);
  function saveFilters(nextGrade:string,kind:StudyResource|null,clearQuery=false){
    const url=new URL(location.href);
    if(nextGrade)url.searchParams.set('class',nextGrade);else url.searchParams.delete('class');
    if(kind)url.searchParams.set('resource',kind);else url.searchParams.delete('resource');
    if(clearQuery)url.searchParams.delete('q');
    if(url.href!==location.href)window.history.replaceState(window.history.state,'',url);
  }
  const showResults=!compact||!!query.trim()||!!grade||resource!=='all';
  const extraPaper=lahorePaper(query)&&(!grade||grade==="11th-class")&&(resource==="papers"||resource==="all");
  const groups = navigation.classes.filter(c=>(!grade || c.slug===grade) && matches.some(s=>s.classSlug===c.slug));
  const reset = () => {setQuery('');setGrade(classSlug);setResource(null);saveFilters(classSlug,null,true);};
  return <section id="find-resources" className="study-finder" aria-labelledby={id+'-title'}>
    <div className="study-finder-intro"><h2 id={id+'-title'}>Find your class, subject or topic</h2><p>Search published study material, then go straight to the notes or practice you need.</p></div>
    <form action="/classes/" method="get" role="search" className="study-finder-form" onSubmit={e=>{e.preventDefault();const u=new URL(location.href);if(query.trim())u.searchParams.set("q",query.trim());else u.searchParams.delete("q");history.replaceState(history.state,"",u);showMatches()}}>
      <div className="study-finder-query"><label htmlFor={id+'-query'}>Subject or topic</label><input id={id+'-query'} type="search" name="q" maxLength={180} value={query} onChange={e=>{
        setQuery(e.target.value);
        const nextKind=studyIntent(e.target.value).resource;
        const kind=nextKind!=='all'&&nextKind!==intent.resource?null:selectedKind;
        setResource(kind);saveFilters(grade,kind,true);
      }} placeholder="Try ICT, networking, algebra or a chapter title"/></div>
      {!classSlug&&<ChoiceBar label="Class or program" value={grade} onPick={v=>{setGrade(v);saveFilters(v,selectedKind)}} options={[{value:'',label:'All classes'},...navigation.classes.filter(c=>navigation.directory.some(s=>s.classSlug===c.slug)).map(c=>({value:c.slug,label:({ '11th-class':'11th Class','12th-class':'12th Class','dit-intermediate':'DIT Semester 1','dit-semester-2':'DIT Semester 2'} as Record<string,string>)[c.slug]||c.title}))]}/>}
      <ChoiceBar label="Resource type" value={resource} onPick={v=>{setResource(v as StudyResource);saveFilters(grade,v as StudyResource)}} options={[{value:'all',label:'All resources'},{value:'notes',label:'Notes & PDFs'},{value:'mcqs',label:'MCQ practice'},{value:'papers',label:'Past papers'}]}/>
      <button type="submit" className="learn-button topic-primary">Show results</button>
      <button type="button" className="study-finder-reset" onClick={reset}>Clear filters</button>
    </form>
    <div ref={resultTop} className="match-destination" tabIndex={-1}>
    {showResults&&<a href="#find-resources" onClick={()=>document.getElementById(id+'-query')?.focus({preventScroll:true})}>Edit search ↑</a>}
    {extraPaper&&<LahorePapers/>}
    {(!extraPaper||matches.length>0)&&<p className="study-finder-status" role="status">{showResults?`${matches.length} ${matches.length===1?'subject':'subjects'} with available ${resource==='all'?'study resources':resource==='mcqs'?'MCQ practice':resource==='notes'?'notes':'past papers'}${query?` matching “${query}”`:''}.`:'Search for a subject or topic to see matching resources.'}</p>}
    </div>
    {intent.ics&&<p>ICS subjects vary by college. Choose the subject on your timetable.</p>}
    {intent.exercises&&matches.length>0&&<p>Open Notes &amp; PDFs and choose solved exercises where available.</p>}
    {showResults&&!extraPaper&&!matches.length && <div className="study-finder-empty"><BookOpen size={25}/><h3>No published resources match these filters</h3>{(grade||intent.grade)&&!studentDirectory.some(s=>s.classSlug===(grade||intent.grade)&&(s.notes||s.mcqs||s.papers))?<ComingSoon item="Study material for this class"/>:<p>Try a broader topic or clear the resource filter.</p>}<button type="button" onClick={reset}>Show available subjects</button><Link href="/courses/">Browse programming courses<ArrowRight size={16}/></Link></div>}
    {showResults&&groups.map(c=><section className="study-result-group" key={c.slug} aria-labelledby={id+'-'+c.slug}><h3 id={id+'-'+c.slug}><Link prefetch={false} href={`/classes/${c.slug}/`}>{c.title}<ArrowRight size={18}/></Link></h3>
      {matches.filter(s=>s.classSlug===c.slug).map(s=>{
        const chapters=matchingStudyChapters(s,intent.terms).filter(ch=>intent.chapter===null||Number(ch.label.match(/\bchapter\s+(\d+)/i)?.[1]??ch.number)===intent.chapter);
        const chapter=intent.chapter!==null||chapters.length===1&&!!intent.terms?chapters[0]:undefined;
        return <article className="study-result"  key={s.id}>
        <div className="study-result-heading"><div><h4><Link prefetch={false} href={s.href}>{s.title}</Link></h4><p>{s.chapters.length} {s.chapters.length===1?'chapter':'chapters'} with published material</p></div><Link prefetch={false} className="study-result-open" href={s.href}>Open subject<ArrowRight size={17}/></Link></div>
        <div className="resource-quick-links">{(resource==='all'||resource==='notes')&&s.notes>0 && <Link prefetch={false} href={chapter&&!s.bookId?s.notesHref+"?chapter="+chapter.number:s.notesHref}>{chapter&&!s.bookId?chapter.notes:s.notes} notes & PDFs</Link>}{(resource==='all'||resource==='mcqs')&&s.mcqs>0 && <Link prefetch={false} href={chapter?s.mcqsHref+"?chapter="+chapter.number:s.mcqsHref}>{chapter?chapter.mcqs:s.mcqs} MCQs</Link>}{(resource==='all'||resource==='papers')&&s.papers>0 && <Link prefetch={false} href={s.papersHref!}>{s.papers} past papers</Link>}</div>

        {query.trim()&&resource!=='papers'&&<p className="study-match-context">{chapters.slice(0,3).map(ch=>ch.label).join(' / ')}</p>}
        {query.trim()&&(resource==='all'||resource==='mcqs')&&<ul className="study-match-links">{chapters.flatMap(ch=>ch.topics.map(topic=>({topic,chapter:ch.number,label:ch.label}))).filter(row=>intent.chapter!==null||!!intent.terms&&row.topic.toLowerCase().includes(intent.terms)).slice(0,6).map(row=><li key={row.chapter+row.topic}><Link prefetch={false} href={`/classes/${s.classSlug}/${s.slug}/mcqs/${mcqChapterSlug(row.chapter,row.label)}/${topicSlug(row.topic)}/`}>{row.topic} MCQs</Link></li>)}</ul>}
      </article>})}
    </section>)}
  </section>;
}
