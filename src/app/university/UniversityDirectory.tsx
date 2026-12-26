"use client";
import { ComingSoon } from "@/components/educational/ComingSoon";
import {ChoiceBar} from "@/components/ChoiceBar";
import { useEffect, useState } from "react";
import listings from "./iub.json";
type Level = "undergraduate" | "masters";
type Unit = {
  title: string;
  notes?: string;
  exercise?: string;
  mcqs?: string;
  pdf?: string;
};
type Chapter = { title: string; topics: Unit[] };
type Book = { title: string; chapters: Chapter[] };
type Subject = { title: string; books: Book[] };
type Semester = { title: string; subjects: Subject[] };
type Programme = {
  title: string;
  faculty: string;
  level: string;
  source?: string;
  department?: string;
  semesters?: Semester[];
};
const universities: Record<string, { name: string; programmes: Programme[] }> =
  {
    iub: { name: "The Islamia University of Bahawalpur", programmes: listings },
  };
type Branch = { title: string; children?: Branch[]; links?: Unit };
function branch(p: Programme): Branch {
  return {
    title: p.title,
    children: p.semesters?.map((s) => ({
      title: s.title,
      children: s.subjects.map((a) => ({
        title: a.title,
        children: a.books.map((b) => ({
          title: b.title,
          children: b.chapters.map((c) => ({
            title: c.title,
            children: c.topics.map((t) => ({ title: t.title, links: t })),
          })),
        })),
      })),
    })),
  };
}
const labels = ["Semester", "Subject", "Book", "Chapter", "Topic"];
export function UniversityDirectory() {
  const [type, setType] = useState("");
  const [hash, set] = useState(""),
    [query, search] = useState(""),
    [group, filter] = useState("");
  useEffect(() => {
    function sync() {
      const [route, params] = location.hash.slice(1).split("?");
      set(route);
      setType(new URLSearchParams(params).get("degree") || "");
      search("");
      filter("");
      window.scrollTo(0, 0);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const [kind, code = "iub", id, ...path] = hash.split("/");
  const level: Level = kind === "undergraduate" ? "undergraduate" : "masters";
  const uni = universities[code] || universities.iub;
  const rows = uni.programmes.filter((p) => p.level === level);
  const key = (p: Programme) => encodeURIComponent(p.faculty + "|" + p.title);
  const chosen = rows.find((p) => key(p) === id);
  let node = chosen && branch(chosen);
  for (const n of path) node = node?.children?.[Number(n)];
  const category = (p: Programme) =>
    p.faculty === "Entry routes"
      ? "BS (5th semester entry)"
      : p.faculty === "Associate degrees"
      ? "ADP"
      : p.faculty === "ADP pathways"
      ? "ADP pathways"
      : p.title.startsWith("Bachelor in Fine Arts")
      ? "BFA"
      : p.title.startsWith("BEd")
      ? "B.Ed"
      : p.title.split(" ")[0].replace(/\.$/, "");
  const groups = Array.from(
    new Set(
      rows.filter((p) => !type || type === category(p)).map((p) => p.faculty),
    ),
  ).sort();
  const types = Array.from(new Set(rows.map(category))).sort();
  const visible = rows.filter((p) =>
    (!type || type === category(p)) && (!group || group === p.faculty) &&
    (p.title + " " + p.faculty).toLowerCase().includes(
      query.trim().toLowerCase(),
    )
  );
  return (
    <>
      <small>{uni.name}</small>
      <h1>{node?.title || "IUB programme directory"}</h1>
      <nav>
        {(["masters", "undergraduate"] as const).map((k) => (
          <a
            key={k}
            aria-current={k === level ? "page" : undefined}
            href={"#" + k}
          >
            {k === "masters" ? "Masters" : "Undergraduate"}
          </a>
        ))}
      </nav>
      {node && chosen
        ? (
          <>
            <p>{chosen.department || chosen.faculty}</p>
            <nav>
              <a href={"#" + hash.split("/").slice(0, -1).join("/")}>
                ← Back to{" "}
                {path.length ? labels[path.length - 1] + " list" : "programmes"}
              </a>
            </nav>
            {node.links
              ? (
                <nav>
                  {(["notes", "exercise", "mcqs", "pdf"] as const).map((k) =>
                    node?.links?.[k] && (
                      <a key={k} href={node.links[k]}>{k.toUpperCase()}</a>
                    )
                  )}
                </nav>
              )
              : node.children?.length
              ? node.children.map((child, i) => (
                <a key={i} className="rt-choice" href={"#" + hash + "/" + i}>
                  {child.title} →
                </a>
              ))
              : (
                <section>
                  <h2>{labels[path.length]} outline</h2>
                  <ComingSoon item={"Verified outline for "+chosen.title}/>
                </section>
              )}
          </>
        )
        : (
          <>
            <p>Browse programme names and examination routes. Listings do not confirm current admissions.</p>
            {rows.some(p=>!p.semesters?.length)&&<ComingSoon item={rows.some(p=>p.semesters?.length)?"More semester outlines":"Semester outlines, books and study notes"}/>}
            <input
              type="search"
              aria-label="Search programmes"
              placeholder="Search programmes or faculties"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            <ChoiceBar label="Degree type" value={type} options={[{value:'',label:'All degrees'},...types.map(t=>({value:t,label:t}))]} onPick={v=>{setType(v);filter('')}}/>
            <ChoiceBar key={level+type} label="Faculty or pathway" limit={4} value={group} options={[{value:'',label:'All faculties'},...groups.map(g=>({value:g,label:g.replace(/^Faculty of /,'')}))]} onPick={filter}/>
            {(!visible.length||query||group||type)&&<button type="button" onClick={()=>{filter('');setType('');search('')}}>Clear filters</button>}
            <p role="status">{visible.length} programmes</p>
            {visible.map((p) => (
              <a
                className="rt-choice"
                key={key(p)}
                href={"#" + level + "/iub/" + key(p)}
              >
                <div>
                  <small>{p.faculty}</small>
                  <h3>{p.title}</h3>
                </div>
                <strong>→</strong>
              </a>
            ))}
          </>
        )}
      <nav>
        {chosen?.source && <a href={chosen.source}>IUB reference (PDF)</a>}
        <a href="https://iub.edu.pk/academic-programs">IUB programme list ↗</a>
        <a href="https://www.iub.edu.pk/academicprograms/undergraduate-programs">
          IUB undergraduate directory ↗
        </a>
      </nav>
    </>
  );
}
