import { INITIAL_CLASSES, INITIAL_SUBJECTS, INITIAL_NOTES, INITIAL_MCQS, INITIAL_PAST_PAPERS, INITIAL_CHAPTERS } from "@/data/staticCatalog";
import {studentSubjects,studentSubjectChapters} from "@/utils/student-subjects";
import {partialBook} from "./ComingSoon";
import programmes from "@/app/university/iub.json";

export function StudyUpdates() {
  const available = [...INITIAL_NOTES,...INITIAL_MCQS,...INITIAL_PAST_PAPERS];
  return <section id="study-updates" aria-labelledby="study-updates-title">
    <h2 id="study-updates-title">Study material updates</h2>
    <p>Bookmark this page to check which subjects and chapters are available.</p>
    <div className="rt-release-list">
      {INITIAL_CLASSES.filter(c=>c.isActive).map(c=>{
        const subjects=studentSubjects(INITIAL_SUBJECTS.filter(s=>s.classSlug===c.slug));
        if(!subjects.length)return null;
        return <section key={c.slug}>
          <h3>{c.programTitle && c.semesterNumber ? c.programTitle+" / Semester "+c.semesterNumber : c.title}</h3>
          <ul>{subjects.map(s=>{
            const chapters=studentSubjectChapters(s,INITIAL_CHAPTERS);
            const rows=available.filter(r=>r.classSlug===c.slug && r.subjectSlug===s.subjectSlug &&
              (!s.bookId || ("chapterNumber" in r && chapters.includes(r.chapterNumber))));
            const count=new Set(rows.flatMap(r=>"chapterNumber" in r?[r.chapterNumber]:[])).size;
            return <li key={s.id}>
              {rows.length?<a href={s.href}>{s.title}</a>:<span>{s.title}</span>}
              <small>{!rows.length?"Coming soon":count?count+(count===1?" chapter":" chapters"):"Available"}
                {!!rows.length&&partialBook(c.slug,s.subjectSlug)?" · More coming soon":""}</small>
            </li>;
          })}</ul>
        </section>;
      })}
      <section><h3>IUB programmes</h3>
        {(["masters","undergraduate"] as const).map(level=>{
          const rows=programmes.filter(p=>p.level===level);
          const ready=rows.filter(p=>"semesters" in p && Array.isArray(p.semesters) && p.semesters.length).length;
          return <div key={level}><a href={"/university/#"+level}>{level==="masters"?"Masters":"Undergraduate"} directory</a>
            <small>{ready?ready+" outlines available":"Semester outlines coming soon"}</small></div>;
        })}
      </section>
    </div>
  </section>;
}
