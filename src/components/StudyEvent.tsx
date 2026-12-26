"use client";
import { useEffect, useRef, useState } from "react";
import { BookOpen, GraduationCap, School, X } from "lucide-react";
import navigation from "@/data/studyNavigation.json";
import { NoticeStrip } from "./NoticeStrip";
const key = "raytech:study-event:day";
const today = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Karachi" });
function degrees(level: string, types: string[]) {
  return types.map((label) => ({
    label,
    href: "/university/#" + level + "?degree=" + encodeURIComponent(label),
  }));
}
const groups = [
  {
    title: "Masters",
    icon: GraduationCap,
    links: degrees("masters", [
      "MS",
      "MPhil",
      "MBA",
      "MA",
      "MSc",
      "MCS",
      "M.Com",
      "M.Ed",
      "MFA",
    ]),
  },
  {
    title: "Undergraduate",
    icon: BookOpen,
    links: degrees("undergraduate", [
      "BS",
      "ADP",
      "BS (5th semester entry)",
      "BBA",
      "B.Com",
      "B.Ed",
      "BSc",
      "BFA",
      "ADP pathways",
    ]),
  },
  {
    title: "Intermediate",
    icon: School,
    links: [["11th Class", "11th-class"], ["12th Class", "12th-class"], [
      "DIT Semester 1",
      "dit-intermediate",
    ], ["DIT Semester 2", "dit-semester-2"]].map(([label, slug]) => ({
      label,
      href: "/classes/" + slug + "/",
    })),
  },
];
export function StudyEvent() {
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, setOpen] = useState(false);
  const show = () => {
    if(ref.current && !ref.current.open){
      ref.current.showModal();
      setOpen(true);
    }
  };
  useEffect(() => {
    const el = ref.current!;
    try {
      if (localStorage.getItem(key) === today()) return;
    } catch {}
    if (!location.hash && window.matchMedia("(min-width: 900px)").matches) {
      el.showModal();
      setOpen(true);
    }
    return () => el.close();
  }, []);
  return (
    <>
    <div className="programme-bar">
      <button type="button" className="programme-open" aria-haspopup="dialog" onClick={show}>
        <GraduationCap size={19} aria-hidden /> Choose programme
      </button>
      <a href="/classes/dit-intermediate/">DIT</a>
      <a href="/classes/11th-class/">11th</a>
      <a href="/university/#masters">IUB</a>
    </div>
    <dialog
      ref={ref}
      className="rt-event rt-study"
      aria-labelledby="event-heading"
      onClose={() => {
        if (!ref.current?.open) setOpen(false);
      }}
    >
      <div className="event-title">
        <div>
          <small>Exam preparation</small>
          <h2 id="event-heading">Choose your programme</h2>
        </div>
        <button
          type="button"
          className="rt-close"
          aria-label="Close"
          onClick={() => ref.current?.close()}
        >
          <X size={21} />
        </button>
      </div>
      {opened && <NoticeStrip />}
      {groups.map(({ title, icon: Icon, links }) => (
        <section className="event-level" key={title} aria-label={title}>
          <h3>
            <Icon size={20} aria-hidden />
            {title}{title!=="Intermediate"?" directory":""}
          </h3>
          <div>
            {links.map(({ label, href }) => (
              <a href={href} key={label}>{label}
                {title==="Intermediate"&&!navigation.directory.some(s=>href==="/classes/"+s.classSlug+"/"&&(s.notes||s.mcqs||s.papers))&&" · Coming soon"}
              </a>
            ))}
          </div>
        </section>
      ))}
      <a className="rt-availability-link" href="/blogs/#study-updates">Stay updated on new study material →</a>
      <label className="programme-day">
        <input
          type="checkbox"
          onChange={(e) => {
            try {
              if (e.target.checked) localStorage.setItem(key, today());
              else localStorage.removeItem(key);
            } catch {}
          }}
        />Never show again today
      </label>
    </dialog>
    </>
  );
}
