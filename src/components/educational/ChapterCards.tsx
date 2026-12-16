import { reader } from "@/data/chapterReader";
export function ChapterCards({ book }: { book: string }) {
  const rows = reader.filter((c) => c.book.href === book);
  if (!rows.length) return null;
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
