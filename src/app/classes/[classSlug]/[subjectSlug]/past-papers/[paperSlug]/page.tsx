import { paperStructuredData } from '@/utils/study-resource-seo';
import { withSocialMetadata } from '@/utils/social-metadata';
import { class11PaperSeo } from '@/data/class11Computer2027';
import { relatedStudiesPaperSeo } from '@/data/relatedStudies2027';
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
  INITIAL_PAST_PAPERS,
} from "@/data/staticCatalog";
import { buildSeoTitle, buildDocumentDescription, serializeJsonLd } from "@/utils/seo";

const slug = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function generateStaticParams() {
  return staticExportParams(
    INITIAL_PAST_PAPERS.map((paper) => ({
      classSlug: paper.classSlug,
      subjectSlug: paper.subjectSlug,
      paperSlug: slug(paper.id),
    })),
    ["classSlug", "subjectSlug", "paperSlug"],
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    classSlug: string;
    subjectSlug: string;
    paperSlug: string;
  }>;
}): Promise<Metadata> {
  const { classSlug, subjectSlug, paperSlug } = await params;
  const paper = INITIAL_PAST_PAPERS.find(
    (item) =>
      item.classSlug === classSlug &&
      item.subjectSlug === subjectSlug &&
      slug(item.id) === paperSlug,
  );
  const currentSubject = INITIAL_SUBJECTS.find(
    (item) => item.classSlug === classSlug && item.slug === subjectSlug,
  );
  if (!paper || !currentSubject) return withSocialMetadata({});
  const reviewed = relatedStudiesPaperSeo(paper.id) || class11PaperSeo(paper.id);
  const title = buildSeoTitle(reviewed?.title || `${currentSubject.title} ${paper.year} Past Paper PDF`);
  const description = reviewed?.description || buildDocumentDescription(paper.description || '', `${paper.board} ${paper.year} ${currentSubject.title} past paper PDF`);
  return withSocialMetadata({
    title,
    description,
    alternates: {
      canonical: siteUrl(
        `/classes/${classSlug}/${subjectSlug}/past-papers/${paperSlug}/`,
      ),
    },
    openGraph: {
      images: [DEFAULT_SOCIAL_IMAGE],
      title,
      description,
      url: siteUrl(
        `/classes/${classSlug}/${subjectSlug}/past-papers/${paperSlug}/`,
      ),
      type: "article",
    },
  });
}

export default async function PastPaperDetailPage({
  params,
}: {
  params: Promise<{
    classSlug: string;
    subjectSlug: string;
    paperSlug: string;
  }>;
}) {
  const { classSlug, subjectSlug, paperSlug } = await params;
  const paper = INITIAL_PAST_PAPERS.find(
    (item) =>
      item.classSlug === classSlug &&
      item.subjectSlug === subjectSlug &&
      slug(item.id) === paperSlug,
  );
  const currentClass = INITIAL_CLASSES.find((item) => item.slug === classSlug);
  const currentSubject = INITIAL_SUBJECTS.find(
    (item) => item.classSlug === classSlug && item.slug === subjectSlug,
  );
  if (!paper || !currentClass || !currentSubject) notFound();
  const title=paper.title || (class11PaperSeo(paper.id) ? `${paper.board} ${paper.year}: Legacy Computer Paper Study Guide` : `${currentSubject.title} ${paper.session} Past Paper`);
  const description=paper.description || `${currentSubject.title} past-paper resource for ${currentClass.title}. Check the board, session and syllabus before using it for revision.`;
  const canonical=siteUrl(`/classes/${classSlug}/${subjectSlug}/past-papers/${paperSlug}/`);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(paperStructuredData(paper,title,description,currentClass.title,currentSubject.title,canonical))}} />
      <PdfDetailClientView
        backHref={`/classes/${classSlug}/${subjectSlug}/past-papers/`}
        backLabel="Back to past papers"
        eyebrow={`${paper!.board} · ${paper!.year}`}
        title={title}
        description={description}
        content={paper!.content}
        pdfUrl={paper!.pdfUrl}
        metadata={[
          currentClass!.title,
          currentSubject!.title,
          paper!.board,
          `${paper!.year}`,
          paper!.session,
        ]}
      />
      <Footer />
    </div>
  );
}
