import { DitChapterReader } from "@/components/educational/DitChapterReader";
import { TopicMCQPractice } from "@/components/educational/TopicMCQPractice";
import { reader } from "@/data/chapterReader";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ReadingView } from "@/components/educational/ReadingView";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { TopicList } from "@/components/educational/TopicList";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export const metadata = {
  title: "Chapter reader | RayTech Institute",
  robots: { index: false, follow: true },
};
export function generateStaticParams() {
  return reader.flatMap(
    (c) => [
      { parts: c.parts },
      ...c.topics.map((t) => ({ parts: [...c.parts, t.slug] })),
    ],
  );
}
export default async function Reader(
  { params }: { params: Promise<{ parts: string[] }> },
) {
  const { parts } = await params;
  const c = reader.find((v) =>
    v.parts.join("/") === parts.slice(0, 3).join("/")
  );
  if (!c) notFound();
  const i = c.topics.findIndex((t) => t.slug === parts[3]), t = c.topics[i];
  if (parts.length > 3 && !t) notFound();
  if (c.isDit) return <DitChapterReader chapter={c} index={i}/>;
  const url = (n: number) => c.href + c.topics[n].slug + "/";
  return (
    <div className="academic-page">
      <Header />
      <main className="page-main rt-study" id="main-content">
        <nav>
          <a href={c.book.href}>← {c.book.title}</a>
          {t && <a href={c.href + "#" + Math.floor(i / 10)}>All topics</a>}
        </nav>
        <small>Chapter {c.number}{t ? " · Topic " + (i + 1) : ""}</small>
        <h1>{t?.title || c.title}</h1>
        {t
          ? (
            <>
              <nav>
                {t.source && <a href={t.source}>Full notes</a>}
                {!t.questions && t.quiz && <a href={t.quiz}>MCQ practice</a>}
              </nav>
              {!t.source && <h2>Practice with explanations</h2>}
              {t.questions ? (
                <>
                  <p>{t.body}</p>
                  <TopicMCQPractice questions={t.questions} chapter={c.book.title+' / Chapter '+c.number+': '+c.title} notesHref={c.links[0]?.href} nextHref={i+1<c.topics.length?url(i+1):undefined} />
                </>
              ) : <ReadingView><MarkdownRenderer content={t.body} /></ReadingView>}
              <nav>
                {i > 0 && <a href={url(i - 1)}>← Previous topic</a>}
                {i + 1 < c.topics.length && (
                  <a href={url(i + 1)}>Next topic →</a>
                )}
              </nav>
            </>
          )
          : (
            <TopicList
              items={c.topics.map((v, n) => ({
                title: v.title,
                href: url(n),
                practice: !v.source,
              }))}
            />
          )}
        {c.links.length > 0 && (
          <>
            <h2>Chapter resources</h2>
            <nav>
              {c.links.map((l) => <a href={l.href} key={l.href}>{l.label}</a>)}
            </nav>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
