import { DitModelPapers } from "@/components/educational/DitModelPapers";
import { chapterPlacement } from '@/utils/chapter-books';
import { PdfResourceActions } from './PdfResourceActions';
import {ChapterCards} from './ChapterCards';
import Link from 'next/link';
import {HelpCircle,BookOpen,ArrowRight} from 'lucide-react';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Header} from '@/components/Header';
import {Footer} from '@/components/Footer';
import {MCQTopicDirectory} from './MCQTopicDirectory';
import {INITIAL_SUBJECTS,INITIAL_CHAPTERS,INITIAL_NOTES,INITIAL_MCQS} from '@/data/staticCatalog';
import {studentSubjects,studentSubjectChapters} from '@/utils/student-subjects';
import {buildMcqTopics} from '@/utils/mcq-topics';
import {buildSeoTitle,serializeJsonLd} from '@/utils/seo';
import {siteUrl} from '@/lib/site';
import {withSocialMetadata} from '@/utils/social-metadata';
import banks from '../../../content/dit/study-banks.generated.json';
export type BookPageParams={classSlug:string;subjectSlug:string;bookSlug:string};
type Mode='overview'|'notes'|'mcqs';
const choices=studentSubjects(INITIAL_SUBJECTS).filter(choice=>choice.bookId);
export function bookStaticParams(){return choices.map(c=>({classSlug:c.classSlug,subjectSlug:c.subjectSlug,bookSlug:c.bookId!}));}
function getBook(p:BookPageParams){return choices.find(c=>c.classSlug===p.classSlug&&c.subjectSlug===p.subjectSlug&&c.bookId===p.bookSlug);}
function route(book:NonNullable<ReturnType<typeof getBook>>,mode:Mode){return mode==='notes'?book.notesHref:mode==='mcqs'?book.mcqsHref:book.href;}
export function bookMetadata(p:BookPageParams,mode:Mode):Metadata{
 const book=getBook(p);if(!book)return withSocialMetadata({robots:{index:false,follow:true}});
 const purpose=mode==='notes'?'Chapter Notes PDF':mode==='mcqs'?'MCQs and Answers':book.bookId==='ms-office'?'Study Guide and PDFs':'Study Guide';
 const title=buildSeoTitle(`DIT ${book.title} ${purpose}`);
 const description=mode==='mcqs'?`Practise DIT ${book.title} MCQs by chapter and topic. Open the question bank, check answers and take a test of up to ten questions.`:mode==='notes'?`Read DIT ${book.title} chapter notes. Open each guide on its own page, preview study material and download the PDF for revision.`:`Study DIT ${book.title} with separate chapter notes and topic MCQs. Choose a study guide, read answers or practise a short topic test.`;
 const canonical=siteUrl(route(book,mode));
 return withSocialMetadata({title,description,robots:{index:true,follow:true},alternates:{canonical},openGraph:{title,description,url:canonical,type:'website'}});
}
export function AcademicBookPage({params,mode}:{params:BookPageParams;mode:Mode}){
 const book=getBook(params);if(!book)notFound();
 const numbers=studentSubjectChapters(book,INITIAL_CHAPTERS);
 const notes=INITIAL_NOTES.filter(n=>n.classSlug===book.classSlug&&n.subjectSlug===book.subjectSlug&&numbers.includes(n.chapterNumber));
 function chapterNumber(n:typeof notes[number]){
  const ch=INITIAL_CHAPTERS.find(c=>c.classSlug===n.classSlug&&c.subjectSlug===n.subjectSlug&&c.chapterNumber===n.chapterNumber);
  return (ch&&chapterPlacement(ch)?.number)||n.chapterNumber;
 }
 notes.sort((a,b)=>chapterNumber(a)-chapterNumber(b));
 const questions=INITIAL_MCQS.filter(q=>q.classSlug===book.classSlug&&q.subjectSlug===book.subjectSlug&&numbers.includes(q.chapterNumber));
 const topics=buildMcqTopics(questions,INITIAL_CHAPTERS);
 const bank=banks.find(b=>b.id===(book.bookId==='computer-networking'?'computer-networks':book.bookId));
 const title=book.title+(mode==='mcqs'?' MCQs':mode==='notes'?' notes':'');
 const schema={'@context':'https://schema.org','@type':'CollectionPage',name:title,url:siteUrl(route(book,mode)),mainEntity:{'@type':'ItemList',itemListElement:mode==='mcqs'?topics.map((t,index)=>({'@type':'ListItem',position:index+1,name:t.title,url:siteUrl(t.href)})):mode==='notes'?notes.map((n,index)=>({'@type':'ListItem',position:index+1,name:n.title,url:siteUrl(`/classes/${book.classSlug}/${book.subjectSlug}/notes/${n.id}/`)})):[{'@type':'ListItem',position:1,name:'Topic MCQs',url:siteUrl(book.mcqsHref)},{'@type':'ListItem',position:2,name:'Chapter notes',url:siteUrl(book.notesHref)}]}};
 return <div className="academic-page"><Header/><main id="main-content" tabIndex={-1} className="page-main topic-index-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(schema)}}/><nav className="breadcrumb"><Link prefetch={false} href={`/classes/${book.classSlug}/`}>DIT subjects</Link><span>/</span>{mode==='overview'?<span>{book.title}</span>:<><Link prefetch={false} href={book.href}>{book.title}</Link><span>/</span><span>{mode==='mcqs'?'MCQs':'Notes'}</span></>}</nav><div className="topic-page-intro"><h1>{title}</h1><p>{mode==='mcqs'?'Pick a chapter, then tap a topic to practise.':mode==='notes'?'Choose a chapter to read online or save its PDF.':book.description}</p></div>
  {mode!=='mcqs'&&book.classSlug==='dit-intermediate'&&<DitModelPapers subject={book.bookId}/>}
  {mode==='overview'&&<ChapterCards book={book.href}/>}
  {mode==='overview'&&<section className="subject-resource-directory" aria-label="Choose a study resource"><Link prefetch={false} className="subject-resource-item" href={book.mcqsHref}><HelpCircle size={29} aria-hidden="true"/><div><h2>Topic MCQs</h2><p>{questions.length} questions across {topics.length} topics. Read answers or take a short test.</p></div><ArrowRight size={22} aria-hidden="true"/></Link><Link prefetch={false} className="subject-resource-item" href={book.notesHref}><BookOpen size={29} aria-hidden="true"/><div><h2>Chapter notes</h2><p>{notes.length} study guides with their own pages and PDF downloads.</p></div><ArrowRight size={22} aria-hidden="true"/></Link></section>}
  {mode==='mcqs'&&<>{bank&&<a href={bank.url} download className="learn-button">Download MCQ bank PDF</a>}<MCQTopicDirectory chapterPdfs={bank?.chapterPdfs} key={book.mcqsHref} topics={topics.map(t=>({chapterNumber:t.chapterNumber,displayChapterNumber:t.displayChapterNumber,bookTitle:t.bookTitle,chapterLabel:t.chapterLabel,title:t.title,href:t.href,count:t.questions.length}))}/></>}
  {mode==='notes'&&<ol className="study-note-list">{notes.map(note=>{
    const href=`/classes/${book.classSlug}/${book.subjectSlug}/notes/${note.id}/`;
    return <li key={note.id} className="study-note">
      <strong className="study-number">Chapter {chapterNumber(note)}</strong>
      <h2><a href={href}>{note.title}</a></h2>
      <p>{note.description}</p>
      <PdfResourceActions title={note.title} detailHref={href} pdfUrl={note.pdfUrl}/>
    </li>;
  })}</ol>}
 </main><Footer/></div>;
}
