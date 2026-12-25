import { documentLinks } from "@/utils/documents";
import {
  INITIAL_CHAPTERS,
  INITIAL_MCQS,
  INITIAL_NOTES,
  INITIAL_SUBJECTS,
} from "./staticCatalog";
import { chapterPlacement } from "@/utils/chapter-books";
import {
  studentSubjectChapters,
  studentSubjects,
} from "@/utils/student-subjects";
import { buildMcqTopics, topicSlug } from "@/utils/mcq-topics";

const quizzes = buildMcqTopics(INITIAL_MCQS, INITIAL_CHAPTERS);
export const reader = studentSubjects(INITIAL_SUBJECTS).flatMap((book) => {
  const { classSlug, subjectSlug } = book;
  const isDit = classSlug === "dit-intermediate" || /^dit-semester-\d+$/.test(classSlug);
  return studentSubjectChapters(book, INITIAL_CHAPTERS).map((number) => {
    const matches = (
      v: { classSlug: string; subjectSlug: string; chapterNumber: number },
    ) =>
      v.classSlug === classSlug && v.subjectSlug === subjectSlug &&
      v.chapterNumber === number;
    const ch = INITIAL_CHAPTERS.find(matches)!;
    const info = chapterPlacement(ch);
    const parts = [classSlug, subjectSlug, "chapter-" + number];
    const href = "/study/" + parts.join("/") + "/";
    const notes = INITIAL_NOTES.filter(matches);
    const links = notes.map((n) => ({
      ...(isDit ? { pdf: documentLinks(n.pdfUrl).href, kind: n.resourceKind || "notes" } : {}),
      label: n.resourceKind === "exercises" ? "Solved exercises" : n.title,
      href: "/classes/" + classSlug + "/" + subjectSlug + "/notes/" +
        n.id.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") +
        "/",
    }));
    const practice = quizzes.filter(matches);
    const sections = notes.flatMap((n, i) => {
      if (
        n.id.endsWith("-textbook-pages") || n.id.includes("model-paper") ||
        n.resourceKind === "exercises" || n.resourceKind === "model-paper" ||
        !n.content
      ) return [];
      return n.content.split(/^## /m).slice(1).flatMap((section) => {
        const [heading, ...lines] = section.split("\n");
        const title = heading.trim().replace(/\*\*/g, "");
        const body = lines.join("\n").trim();
        if (
          /MCQs?$/i.test(title) || !body || body.length < 50 ||
          /^(?:independent |chapter practice|expected practice|continue studying|chapter overview|quick summary|textbook |printed |long |raytech |original practice|study guide|topic map|retained topic map|exam scope|choose your|syllabus |excluded |sources|references|download|practice test|mcqs|answer key|solved |examination |review |how to use|related |chapter test)/i
            .test(title)
        ) return [];
        return [{ title, body, source: links[i].href }];
      });
    });
    const topics = Array.from(
      new Map(sections.map((s) => [s.title, s])).values(),
    ).map((s) => ({
      ...s,
      questions: undefined as typeof quizzes[number]["questions"] | undefined,
      slug: topicSlug(s.title),
      quiz: practice.find((q) =>
        q.title.toLowerCase() ===
          s.title.replace(/^[\d.]+\s+/, "").toLowerCase()
      )?.href,
    }));
    for (const q of practice) {
      const same = topics.find((t) =>
        t.title.toLowerCase() === q.title.toLowerCase() || t.quiz === q.href
      );
      if (same) {
        same.quiz = q.href;
        continue;
      }
      const slug = "practice-" + q.slug;
      topics.push({
        title: q.title,
        slug,
        body: "Choose an answer and press OK to see the explanation. Use Previous to review your answers.",
        questions: q.questions,
        source: "",
        quiz: q.href,
      });
    }
    return {
      book,
      isDit,
      parts,
      href,
      links,
      questions: isDit ? practice.reduce((total, q) => total + q.questions.length, 0) : 0,
      practiceHref: isDit && practice.length ? book.mcqsHref + "#chapter-" + number : "",
      topics,
      number: info?.number || number,
      title: info?.title || ch.title,
    };
  }).filter((c) => c.links.length || c.topics.length).sort((a, b) =>
    a.number - b.number
  );
});
