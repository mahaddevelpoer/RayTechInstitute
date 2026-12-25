import { BookOpen, Download, CircleHelp, Files } from "lucide-react";
import type { reader } from "@/data/chapterReader";

export function ChapterActions({ chapter, source }: {
  chapter: (typeof reader)[number];
  source?: string;
}) {
  const { links, practiceHref, href, number } = chapter;
  const guide = links.find(l => l.href === source) || links.find(l => l.kind === "notes") || links[0];
  const pdf = guide?.pdf && new URL(guide.pdf);
  const local = pdf && pdf.origin === "https://raytechinstitute.com" &&
    pdf.pathname.startsWith("/documents/") && /\.pdf$/i.test(pdf.pathname);
  if (!guide && !practiceHref) return null;
  return <nav className="reader-actions" aria-label={`Chapter ${number} resources`}>
    {guide && <a href={guide.href}><BookOpen size={17} aria-hidden="true"/>
      {guide.kind === "exercises" ? "Exercises" : guide.kind === "notes" ? "Read notes" : "Open guide"}
    </a>}
    {practiceHref && <a className="reader-green" href={practiceHref}><CircleHelp size={17} aria-hidden="true"/>Solve MCQs</a>}
    {local && pdf && <a href={pdf.pathname} className="reader-light" download><Download size={17} aria-hidden="true"/>PDF</a>}
    {links.length > 1 && <a className="reader-light" href={href+"#resources"}><Files size={17} aria-hidden="true"/>All files</a>}
  </nav>;
}
