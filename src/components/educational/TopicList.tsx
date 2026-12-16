"use client";
import { useEffect, useState } from "react";
export function TopicList(
  { items }: { items: { title: string; href: string; practice: boolean }[] },
) {
  const [q, search] = useState("");
  const [page, set] = useState(0);
  useEffect(() => {
    const sync = () => {
      const n = Number(location.hash.slice(1));
      set(
        Number.isInteger(n) && n >= -1 && n < Math.ceil(items.length / 10)
          ? n
          : 0,
      );
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [items.length]);
  const term = q.trim().toLowerCase();
  const rows = items.map((v, i) => ({ ...v, n: i + 1 })).filter((v) =>
    !term || v.title.toLowerCase().includes(term) || v.n === Number(term)
  );
  const visible = term || page === -1
    ? rows
    : rows.slice(page * 10, page * 10 + 10);
  if (!items.length) return null;
  return (
    <section className="rt-study">
      <h2>Topics</h2>
      <input
        aria-label="Search all topics"
        type="search"
        placeholder="Search by topic name or number"
        value={q}
        onChange={(e) => search(e.target.value)}
      />
      {!term && items.length > 10 && (
        <nav aria-label="Topic groups">
          {Array.from(
            { length: Math.ceil(items.length / 10) },
            (_, i) => (
              <a
                key={i}
                aria-current={i === page ? "page" : undefined}
                href={"#" + i}
              >
                {i * 10 + 1}–{Math.min(i * 10 + 10, items.length)}
              </a>
            ),
          )}
          <a href="#-1" aria-current={page === -1 ? "page" : undefined}>
            Show all
          </a>
        </nav>
      )}
      <p role="status">
        {visible.length
          ? visible.length + " of " + items.length + " topics"
          : "No topics found. Try another word or number."}
      </p>
      {visible.map((v) => (
        <a className="rt-choice" key={v.href} href={v.href}>
          <div>
            <small>Topic {v.n} {v.practice ? " · Practice review" : ""}</small>
            <h3>{v.title}</h3>
          </div>
          <strong>Open →</strong>
        </a>
      ))}
      {!term && page >= 0 && (
        <nav>
          {page > 0 && (
            <a
              href={"#" + (page - 1)}
              onClick={() => window.scrollTo(0, 0)}
            >
              ← Previous topics
            </a>
          )}
          {(page + 1) * 10 < rows.length && (
            <a
              href={"#" + (page + 1)}
              onClick={() => window.scrollTo(0, 0)}
            >
              Next topics →
            </a>
          )}
        </nav>
      )}
    </section>
  );
}
