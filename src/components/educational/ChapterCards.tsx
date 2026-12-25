import { reader } from "@/data/chapterReader";
import { ChevronRight } from "lucide-react";
import { ChapterActions } from "./ChapterActions";

export function ChapterCards({ book }: { book: string }) {
  const rows = reader.filter(c => c.book.href === book);
  if (!rows.length) return null;
  if (!rows[0].isDit) {
    return (
      <section className="rt-study" aria-label="Book contents">
        <h2>Chapters</h2>
        {rows.map((c) => (
          <a className="rt-choice" key={c.href} href={c.href}>
            <div>
              <small>Chapter {String(c.number).padStart(2, "0")}</small>
              <h3>{c.title}</h3>
              <p>
                {c.topics.slice(0, 3).map((t) => t.title).join(" · ")}
                {c.topics.length > 3 ? " …" : ""}
              </p>
            </div>
            <strong>
              {c.topics.length
                ? "View all " + c.topics.length + " topics"
                : "Open chapter"} →
            </strong>
          </a>
        ))}
      </section>
    );
  }
  return <section className="reader-books" aria-label="Book contents">
    <h2>Choose a chapter <span>{rows.length} {rows.length === 1 ? "chapter" : "chapters"}</span></h2>
    <div className="reader-grid">
      {rows.map(c => (
        <article className="reader-card" key={c.href}>
          <a className="reader-cover" href={c.href}>
            <span className="reader-number">{String(c.number).padStart(2, "0")}</span>
            <div>
              <small>Chapter {c.number}</small>
              <h3>{c.title}</h3>
              <span className="reader-count">{[
                c.topics.length && c.topics.length + (c.topics.length === 1 ? " topic" : " topics"),
                c.questions && c.questions + (c.questions === 1 ? " MCQ" : " MCQs"),
              ].filter(Boolean).join(" · ")}</span>
            </div>
            <span className="reader-go">{c.topics.length ? "View topics" : "Open chapter"} <ChevronRight size={18}/></span>
          </a>
          <ChapterActions chapter={c}/>
        </article>
      ))}
    </div>
  </section>;
}
