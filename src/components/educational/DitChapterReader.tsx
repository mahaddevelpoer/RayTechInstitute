import { ChapterActions } from "@/components/educational/ChapterActions";
import { ArrowLeft, ArrowRight, List, FileText, ChevronRight } from "lucide-react";
import { TopicMCQPractice } from "@/components/educational/TopicMCQPractice";
import { reader } from "@/data/chapterReader";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ReadingView } from "@/components/educational/ReadingView";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { DitTopicList } from "./DitTopicList";

export function DitChapterReader({ chapter: c, index: i }: {
  chapter: (typeof reader)[number]; index: number;
}) {
  const t = c.topics[i];
  const url = (n: number) => c.href + c.topics[n].slug + "/";
  const siblings = reader.filter(row => row.book.href === c.book.href);
  const chapterIndex = siblings.indexOf(c);
  const previous = t ? (i > 0 ? { href:url(i-1), title:c.topics[i-1].title } : null) : siblings[chapterIndex-1];
  const next = t ? (i+1<c.topics.length ? { href:url(i+1), title:c.topics[i+1].title } : null) : siblings[chapterIndex+1];
  const contents = c.href + "#" + Math.floor(i/10);
  return <div className="academic-page">
    <Header/>
    <main className="page-main reader-page" id="main-content" tabIndex={-1}>
      <nav className="reader-back" aria-label="Study navigation">
        <a href={c.book.href}><ArrowLeft size={17}/>{c.book.title}</a>
        {t && <a href={contents}><List size={18}/>All topics</a>}
      </nav>
      <header className="reader-title">
        <small>Chapter {c.number}{t ? " · "+c.title : c.topics.length ? " · "+c.topics.length+(c.topics.length===1?" topic":" topics") : ""}</small>
        <h1>{t?.title || c.title}</h1>
        {t && <div className="reader-position">
          <strong>Topic {i+1} of {c.topics.length}</strong>
          <progress value={i+1} max={c.topics.length} aria-label="Topic position"/>
        </div>}
      </header>
      {!t ? <>
        <ChapterActions chapter={c}/>
        <DitTopicList items={c.topics.map((v,n)=>({
          title:v.title, href:url(n), practice:!!v.questions, count:v.questions?.length || 0, quiz:v.quiz,
        }))}/>
      </> : t.questions ? <TopicMCQPractice key={t.slug} questions={t.questions} chapter={c.book.title+' / Chapter '+c.number+': '+c.title} notesHref={c.links[0]?.href} nextHref={next?.href}/> : <>
        {t.quiz && <a className="reader-practise" href={t.quiz}>Solve this topic’s MCQs <ArrowRight size={18}/></a>}
        <article className="reader-article"><ReadingView><MarkdownRenderer content={t.body}/></ReadingView></article>
      </>}
      <nav className="reader-neighbours" aria-label={t?"Topic navigation":"Chapter navigation"}>
        {previous && <a href={previous.href}><span><ArrowLeft size={17}/> Previous {t?"topic":"chapter"}</span><strong>{previous.title}</strong></a>}
        {next ? <a className="forward" href={next.href}><span>Next {t?"topic":"chapter"} <ArrowRight size={17}/></span><strong>{next.title}</strong></a>
          : <a className="forward" href={t?contents:c.book.href}><span><List size={17}/> {t?"All topics":"All chapters"}</span><strong>{t?c.title:c.book.title}</strong></a>}
      </nav>
      {t && <ChapterActions chapter={c} source={t.source}/>}
      {c.links.length>0 && <section id="resources" className="reader-files">
        <h2>Chapter resources</h2>
        {c.links.map(l=><a key={l.href} href={l.href}><FileText size={19}/><span>{l.label}</span><ChevronRight size={18}/></a>)}
      </section>}
    </main>
    <Footer/>
  </div>;
}
