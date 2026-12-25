"use client";
import { useEffect, useRef, useState } from "react";
import { BookOpen, CircleHelp, ChevronRight, Search } from "lucide-react";

type Item = { title: string; href: string; practice: boolean; count: number; quiz?: string };
const size = 10;
export function DitTopicList({ items }: {items: Item[]}) {
  const [query, search] = useState("");
  const [page, setPage] = useState(0);
  const [mode, setMode] = useState<"All" | "Reading" | "MCQs">("All");
  const top = useRef<HTMLElement>(null);
  useEffect(() => {
    function sync() {
      const n = Number(location.hash.slice(1));
      if (!Number.isInteger(n) || n < -1 || n >= Math.ceil(items.length / size)) return;
      setPage(n);
      search("");
      setMode("All");
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [items.length]);
  if (!items.length) return null;
  const term = query.trim().toLowerCase();
  const filtered = term !== "" || mode !== "All";
  const rows = items.map((v, i) => ({ ...v, n: i + 1 })).filter(v =>
    (mode === "All" || (mode === "Reading" ? !v.practice : !!v.quiz)) &&
    (!term || v.title.toLowerCase().includes(term) || v.n === Number(term))
  );
  const visible = filtered || page === -1 ? rows : rows.slice(page * size, page * size + size);
  const groups = !filtered && items.length > size;
  const jump = () => top.current?.scrollIntoView({block:"start"});
  return <section className="reader-topics" ref={top} aria-labelledby="topics-title">
    <h2 id="topics-title">Choose a topic</h2>
    <div className="reader-tools">
      <label><Search size={19} aria-hidden="true"/><input type="search" aria-label="Search all topics"
        placeholder="Topic name or number" value={query} onChange={e=>search(e.target.value)}/></label>
      {items.some(t=>!t.practice) && items.some(t=>t.quiz) && <div role="group" aria-label="Topic type">
        {(["All","Reading","MCQs"] as const).map(label =>
          <button key={label} type="button" aria-pressed={mode===label} onClick={()=>setMode(label)}>{label}</button>)}
      </div>}
    </div>
    {groups && <nav className="reader-groups" aria-label="Topic groups">
      {Array.from({length:Math.ceil(items.length/size)},(_,i)=>
        <a key={i} href={"#"+i} aria-current={i===page?"page":undefined}>{i*size+1}–{Math.min((i+1)*size,items.length)}</a>)}
      <a href="#-1" aria-current={page===-1?"page":undefined}>Show all</a>
    </nav>}
    <div className="reader-status">
      <span role="status">{visible.length ? `Showing ${visible.length} of ${items.length} topics` : "No matching topics"}</span>
      {filtered && <button type="button" onClick={()=>{search("");setMode("All");}}>Clear filters</button>}
    </div>
    <div className="reader-rows">
      {visible.map(v=>{
        const quiz = v.practice || mode === "MCQs";
        return <a key={v.href} className="reader-row" data-quiz={quiz}
          href={quiz && !v.practice && v.quiz ? v.quiz : v.href}>
          <span className="reader-symbol">{quiz?<CircleHelp size={21}/>:<BookOpen size={21}/>}</span>
          <div><small>Topic {v.n}{v.count ? " · "+v.count+" MCQs" : v.quiz ? " · Includes MCQs" : ""}</small>
            <h3>{v.title}</h3></div>
          <span className="reader-go">{quiz?"Solve MCQs":"Read topic"} <ChevronRight size={17}/></span>
        </a>;
      })}
    </div>
    {groups && page>=0 && <nav className="reader-pager" aria-label="More topics">
      {page>0 && <a href={"#"+(page-1)} onClick={jump}>← Previous topics</a>}
      {(page+1)*size<items.length && <a href={"#"+(page+1)} onClick={jump}>Next topics →</a>}
    </nav>}
  </section>;
}
