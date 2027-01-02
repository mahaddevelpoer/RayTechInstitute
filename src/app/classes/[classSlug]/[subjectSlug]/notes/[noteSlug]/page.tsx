import { DitModelPapers } from "@/components/educational/DitModelPapers";
import {class11NoteSeo} from '@/data/class11Computer2027';
import {relatedStudiesNoteSeo} from '@/data/relatedStudies2027';
import { withSocialMetadata } from '@/utils/social-metadata';
import { chapterDisplayLabel, chapterPlacement, resolveChapterForResource } from '@/utils/chapter-books';
import { staticExportParams } from "@/utils/staticExport";
import { siteUrl } from "@/lib/site";
import { DEFAULT_SOCIAL_IMAGE } from '@/data/social';
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PdfDetailClientView } from "@/components/educational/PdfDetailClientView";
import {
  INITIAL_CLASSES,
  INITIAL_SUBJECTS,
  INITIAL_NOTES,
  INITIAL_MCQS,
  INITIAL_CHAPTERS,
} from "@/data/staticCatalog";
import { buildSeoTitle, buildDocumentDescription, serializeJsonLd } from "@/utils/seo";
import { noteStructuredData, studyResourceKeywords } from '@/utils/study-resource-seo';

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function generateStaticParams() {
  return staticExportParams(
    INITIAL_NOTES.map((note) => ({
      classSlug: note.classSlug,
      subjectSlug: note.subjectSlug,
      noteSlug: slug(note.id),
    })),
    ["classSlug", "subjectSlug", "noteSlug"],
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ classSlug: string; subjectSlug: string; noteSlug: string }>;
}): Promise<Metadata> {
  const { classSlug, subjectSlug, noteSlug } = await params;
  const note = INITIAL_NOTES.find(
    (item) =>
      item.classSlug === classSlug &&
      item.subjectSlug === subjectSlug &&
      slug(item.id) === noteSlug,
  );
  const currentSubject = INITIAL_SUBJECTS.find(
    (item) => item.classSlug === classSlug && item.slug === subjectSlug,
  );
  const currentClass = INITIAL_CLASSES.find(item => item.slug === classSlug);
  if (!note || !currentSubject) return withSocialMetadata({});
  const className = currentClass?.title.replace(/\s*\([^)]*\)/, '').trim() || classSlug;
  const sourceChapter = resolveChapterForResource({ ...note, title: note.chapterTitle }, INITIAL_CHAPTERS);
  const displayChapterNumber = chapterPlacement(sourceChapter)?.number || note.chapterNumber;
  const reviewedTitle = class11NoteSeo(note.id) || relatedStudiesNoteSeo(note.id);
  const title = classSlug === 'dit-intermediate' && note.id.endsWith('-textbook-pages')
    ? buildSeoTitle(`DIT ${subjectSlug === 'dit-ict' ? 'ICT' : 'Python'} Ch ${displayChapterNumber} Textbook Pages PDF`)
    : reviewedTitle ? buildSeoTitle(reviewedTitle) : note.id === 'dit-ict-practical-workbook'
    ? buildSeoTitle('DIT ICT Practical Workbook & Lab PDF')
    : classSlug === 'dit-intermediate' && subjectSlug === 'dit-ict'
    ? buildSeoTitle(`DIT ICT Chapter ${displayChapterNumber} Notes PDF & MCQs`)
    : buildSeoTitle(`${className} ${note.chapterTitle} Ch ${displayChapterNumber} Notes PDF`);
  const fullDescription = buildDocumentDescription(note.description || '', `${className} ${note.chapterTitle} Chapter ${displayChapterNumber} notes PDF`);
  const limitedDescription = fullDescription.slice(0, 154);
  const wordBoundary = limitedDescription.replace(/\s+\S*$/, '');
  const description = fullDescription.length > 155
    ? (wordBoundary.length >= 120 ? wordBoundary : limitedDescription) + '\u2026'
    : fullDescription;
  return withSocialMetadata({
    title,
    description,
    keywords: studyResourceKeywords(className, currentSubject.title, [note.chapterTitle]),
    robots: { index: true, follow: true },
    twitter: { card: 'summary_large_image', title, description, images: [DEFAULT_SOCIAL_IMAGE.url] },
    alternates: {
      canonical: siteUrl(
        `/classes/${classSlug}/${subjectSlug}/notes/${noteSlug}/`,
      ),
    },
    openGraph: {
      images: [DEFAULT_SOCIAL_IMAGE],
      title,
      description,
      url: siteUrl(`/classes/${classSlug}/${subjectSlug}/notes/${noteSlug}/`),
      type: "article",
    },
  });
}

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ classSlug: string; subjectSlug: string; noteSlug: string }>;
}) {
  const { classSlug, subjectSlug, noteSlug } = await params;
  const note = INITIAL_NOTES.find(
    (item) =>
      item.classSlug === classSlug &&
      item.subjectSlug === subjectSlug &&
      slug(item.id) === noteSlug,
  );
  const currentClass = INITIAL_CLASSES.find((item) => item.slug === classSlug);
  const currentSubject = INITIAL_SUBJECTS.find(
    (item) => item.classSlug === classSlug && item.slug === subjectSlug,
  );
  if (!note || !currentClass || !currentSubject) notFound();
  const canonical = siteUrl(`/classes/${classSlug}/${subjectSlug}/notes/${noteSlug}/`);
  const sourceChapter = resolveChapterForResource({ ...note, title: note.chapterTitle }, INITIAL_CHAPTERS);
  const placement=classSlug==='dit-intermediate'&&subjectSlug==='dit-computer-science'?chapterPlacement(sourceChapter):null;
  const parentBook=placement&&['ms-office','computer-networking'].includes(placement.bookId)?placement:null;
  const topics = Array.from(new Set(INITIAL_MCQS.filter(item => item.classSlug === classSlug && item.subjectSlug === subjectSlug && item.chapterNumber === note.chapterNumber).map(item => item.topic?.trim()).filter((topic): topic is string => !!topic)));
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(noteStructuredData(note, currentClass.title, currentSubject.title, canonical, topics)) }} />
      <PdfDetailClientView
        modelPapers={classSlug==='dit-intermediate'?<DitModelPapers subject={parentBook?.bookId||subjectSlug}/>:null}
        backHref={parentBook?`/classes/${classSlug}/${subjectSlug}/notes/books/${parentBook.bookId}/`:`/classes/${classSlug}/${subjectSlug}/notes/`}
        backLabel={parentBook?`Back to ${parentBook.bookTitle} notes`:'Back to notes'}
        practiceHref={INITIAL_MCQS.some(q=>q.classSlug===classSlug&&q.subjectSlug===subjectSlug&&q.chapterNumber===note.chapterNumber)
          ? `/classes/${classSlug}/${subjectSlug}/mcqs/${parentBook?'books/'+parentBook.bookId+'/':''}#chapter-${note.chapterNumber}`
          : undefined}
        eyebrow={chapterDisplayLabel(sourceChapter)}
        title={note!.title}
        description={note!.description}
        lastUpdated={note.lastUpdated}
        content={note!.content}
        pdfUrl={note!.pdfUrl}
        previewPdfUrl={note!.previewPdfUrl}
        metadata={[
          currentClass!.title,
          parentBook?.bookTitle || currentSubject!.title,
          chapterDisplayLabel(sourceChapter),
          note!.fileSize || "PDF resource",
        ]}
      />
      <Footer />
    </div>
  );
}
