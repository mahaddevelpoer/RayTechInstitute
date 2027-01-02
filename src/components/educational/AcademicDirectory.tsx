import { DitModelPapers } from "@/components/educational/DitModelPapers";
import { ComingSoon, partialBook } from "@/components/educational/ComingSoon";
import studyBooks from '../../../content/dit/completion/study-books.generated.json';
import { Network, Monitor, Code2, PanelsTopLeft, Files, Download, ChevronRight } from 'lucide-react';
import {ChapterCards} from './ChapterCards';
import Link from 'next/link';
import { subjectSyllabus, syllabusPath } from '@/lib/smart-syllabus';
import { BookOpen, FileText, HelpCircle, ArrowRight, Layers } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import type { ClassItem, SubjectItem } from '@/types/educational';
import { INITIAL_CLASSES, INITIAL_SUBJECTS, INITIAL_CHAPTERS, INITIAL_NOTES, INITIAL_MCQS, INITIAL_PAST_PAPERS } from '@/data/staticCatalog';

import { serializeJsonLd } from '@/utils/seo';
import {studentSubjects,studentSubjectChapters} from '@/utils/student-subjects';



export function SubjectDirectory({grade,subjects,jsonLd}:{grade:ClassItem;subjects:SubjectItem[];jsonLd:unknown}){
 const choices=studentSubjects(subjects);
 const published=[...INITIAL_NOTES,...INITIAL_MCQS,...INITIAL_PAST_PAPERS].some(row=>row.classSlug===grade.slug);
 return <div className="academic-page"><Header/><main id="main-content" className="page-main" tabIndex={-1}>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(jsonLd)}}/>
  <nav className="breadcrumb"><Link prefetch={false} href="/classes/">Classes</Link><span>/</span><span>{grade.title}</span></nav>
  <div className="study-start">
    <h1>{grade.title}</h1>
    {published ? <p>Choose a subject or go straight to notes and MCQs.</p> : <ComingSoon item={grade.title+" study material"}/>}
  </div>
  {grade.slug==="dit-intermediate"&&<DitModelPapers/>}
  <div className="study-shelf">{choices.map(choice=>{
   const numbers=studentSubjectChapters(choice,INITIAL_CHAPTERS);
   const same=(r:{classSlug:string;subjectSlug:string})=>r.classSlug===choice.classSlug&&r.subjectSlug===choice.subjectSlug;
   const notes=INITIAL_NOTES.filter(n=>same(n)&&(!choice.bookId||numbers.includes(n.chapterNumber))).length;
   const mcqs=INITIAL_MCQS.filter(q=>same(q)&&(!choice.bookId||numbers.includes(q.chapterNumber))).length;
   const papers=choice.bookId?0:INITIAL_PAST_PAPERS.filter(same).length;
   const syllabus=subjectSyllabus(grade.numericGrade,choice.title);
   const ready=notes+mcqs+papers>0;
   const coverage=new Set([...INITIAL_NOTES,...INITIAL_MCQS].filter(r=>same(r)&&(!choice.bookId||numbers.includes(r.chapterNumber))).map(r=>r.chapterNumber)).size;
   const key=choice.bookId==='computer-networking'?'computer-networks':choice.bookId||choice.subjectSlug;
   const pdf=grade.slug==='dit-intermediate'?studyBooks.find(b=>b.id===key):undefined;
   const Icon=({'computer-networks':Network,'ms-office':Files,'dit-ict':Monitor,'dit-python':Code2,'dit-operating-systems':PanelsTopLeft} as Record<string,typeof Network>)[key]||BookOpen;
   const heading=<><Icon size={27} aria-hidden="true"/><div><h2>{choice.title}</h2>
     {coverage>0&&<p>{coverage} {coverage===1?'chapter':'chapters'}{mcqs>0?' · '+mcqs+' MCQs':''}</p>}</div>
     {ready&&<span>Chapters <ChevronRight size={18} aria-hidden="true"/></span>}</>;
   return <section className="study-subject" key={choice.id}>
     {ready?<a className="study-heading" href={choice.href}>{heading}</a>:<div className="study-heading">{heading}</div>}
     <div className="study-actions">
       {notes>0&&<a href={choice.notesHref} aria-label={'Read notes for '+choice.title}><BookOpen size={18}/>Read notes</a>}
       {mcqs>0&&<a className="solve" href={choice.mcqsHref} aria-label={'Solve MCQs for '+choice.title}><HelpCircle size={18}/>Solve MCQs</a>}
       {pdf&&<a className="file" href={pdf.url} download aria-label={'Download PDF for '+choice.title}><Download size={17}/>Download PDF <small>{pdf.pages} pages</small></a>}
       {papers>0&&choice.papersHref&&<a href={choice.papersHref}>Past papers</a>}
       {syllabus&&<a href={syllabusPath(syllabus)}>Smart syllabus</a>}
       {!ready&&<span className="rt-soon-label">Coming soon</span>}
     </div>
     {ready&&partialBook(grade.slug,choice.subjectSlug)&&<ComingSoon compact item="More chapters"/>}
   </section>;
  })}</div>
  {!published&&<a href="/classes/" className="learn-button">Browse available classes</a>}
  {grade.slug==='dit-semester-2'&&choices.length===1&&<ComingSoon item="More Semester 2 subjects"/>}
  {grade.slug==='dit-intermediate'&&!INITIAL_PAST_PAPERS.some(p=>p.classSlug===grade.slug)&&<ComingSoon item="Verified DIT board past papers"/>}
  {grade.slug==='dit-intermediate'&&<nav className="study-actions more-study" aria-label="More DIT resources">
    <a href="/classes/dit-intermediate/syllabus/">Syllabus and printable study banks</a>
    <a href="/classes/dit-intermediate/dit-computer-science/notes/">MS Office and Computer Networks notes</a>
  </nav>}

 </main><Footer/></div>;
}
export function SubjectResources({grade,subject,counts,jsonLd}:{grade:ClassItem;subject:SubjectItem;counts:{notes:number;mcqs:number;papers:number};jsonLd:unknown}){
 const syllabus = subjectSyllabus(grade.numericGrade, subject.title);
 const base=`/classes/${grade.slug}/${subject.slug}`;
 const semesters = grade.programTitle ? INITIAL_CLASSES.filter(c => c.isActive && c.programTitle?.trim().toLowerCase() === grade.programTitle?.trim().toLowerCase()).sort((a,b) => (a.semesterNumber || 0) - (b.semesterNumber || 0)) : [];


 const books=studentSubjects([subject]).filter(s=>s.bookId);
 const resources=[{slug:'notes',title:'Chapter notes',description:'Read the chapter guide, preview the document and keep a PDF for revision.',count:counts.notes,unit:'documents',Icon:FileText},{slug:'mcqs',title:'Topic MCQs',description:'Open a topic question bank, reveal answers or take a test of up to ten questions.',count:counts.mcqs,unit:'questions',Icon:HelpCircle},{slug:'past-papers',title:'Board past papers',description:'Find the examination year and board, then open its paper and study guidance.',count:counts.papers,unit:'papers',Icon:Layers}];
 return <div className="academic-page"><Header/><main id="main-content" className="page-main" tabIndex={-1}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(jsonLd)}}/>
  <nav className="breadcrumb"><Link prefetch={false} href="/classes/">Classes</Link><span>/</span><Link prefetch={false} href={`/classes/${grade.slug}/`}>{grade.title}</Link><span>/</span><span>{subject.title}</span></nav>
  <div className="directory-intro"><p className="directory-kicker">{grade.title}</p><h1>{subject.title}</h1><p>{subject.description}</p></div>
  {!!semesters.length && <nav className="study-semesters" aria-label="Subject semesters">{semesters.map(c => { const sibling = INITIAL_SUBJECTS.find(s => s.classSlug === c.slug && (s.slug === subject.slug || s.title.trim().toLowerCase() === subject.title.trim().toLowerCase())); return sibling ? <Link prefetch={false} key={c.id} aria-current={c.slug === grade.slug ? 'page' : undefined} href={`/classes/${c.slug}/${sibling.slug}/`}>Semester {c.semesterNumber}</Link> : <span key={c.id}>Semester {c.semesterNumber} · Coming soon</span>; })}</nav>}

  {grade.slug==="dit-intermediate"&&<DitModelPapers subject={subject.slug}/>}
  {!books.length&&<ChapterCards book={base+'/'} />}
  {syllabus && <Link prefetch={false} className="subject-resource-item" href={syllabusPath(syllabus)}><FileText size={29}/><div><h2>Smart syllabus</h2><p>Read the exam syllabus, check the notification and preview or download your subject PDF.</p><span className="directory-count">{syllabus.pages} pages</span></div><ArrowRight size={22}/></Link>}
  <section aria-label="Choose a study resource" className="subject-resource-directory">{books.length?books.map(book=><section key={book.id} className="subject-resource-item resource-book-choice"><BookOpen size={29}/><div><h2><Link prefetch={false} href={book.href}>{book.title}</Link></h2><p>{book.description}</p><div className="resource-quick-links"><Link prefetch={false} href={book.mcqsHref}>Topic MCQs</Link><Link prefetch={false} href={book.notesHref}>Chapter notes</Link></div></div></section>):resources.filter(r=>r.count>0).map(({slug,title,description,count,unit,Icon})=><Link prefetch={false} key={slug} className="subject-resource-item" href={`${base}/${slug}/`}><Icon size={29}/><div><h2>{title}</h2><p>{description}</p><span className="directory-count">{count} {unit} available</span></div><ArrowRight size={22}/></Link>)}</section>
  {!books.length&&(resources.some(r=>!r.count)||partialBook(grade.slug,subject.slug))&&<ComingSoon item={[...(partialBook(grade.slug,subject.slug)?["More chapters"]:[]),...resources.filter(r=>!r.count).map(r=>r.title)].join(" · ")}/>}

 </main><Footer/></div>;
}
