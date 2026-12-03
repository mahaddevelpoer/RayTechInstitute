import { withSocialMetadata } from '@/utils/social-metadata';
import { staticExportParams } from "@/utils/staticExport";
import { siteUrl } from "@/lib/site";
import { DEFAULT_SOCIAL_IMAGE } from '@/data/social';
import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  INITIAL_SUBJECTS,
  INITIAL_CLASSES,
  INITIAL_MCQS,
  INITIAL_CHAPTERS,
} from "@/data/staticCatalog";
import { MCQTopicDirectory } from "@/components/educational/MCQTopicDirectory";
import {buildMcqTopics} from "@/utils/mcq-topics";
import Link from "next/link";
import banks from "../../../../../../content/mcq-only/pdf-manifest.json";
import { serializeJsonLd, buildResourceSeoTitle, buildDocumentDescription } from "@/utils/seo";
import { studyResourceKeywords } from '@/utils/study-resource-seo';

export function generateStaticParams() {
  return staticExportParams(
    INITIAL_SUBJECTS.map((s) => ({
      classSlug: s.classSlug,
      subjectSlug: s.slug,
    })),
    ["classSlug", "subjectSlug"],
  );
}

interface PageProps {
  params: Promise<{
    classSlug: string;
    subjectSlug: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { classSlug, subjectSlug } = await params;
  const currentClass = INITIAL_CLASSES.find((c) => c.slug === classSlug);
  const currentSubject = INITIAL_SUBJECTS.find(
    (s) => s.classSlug === classSlug && s.slug === subjectSlug,
  );
  if (!currentClass || !currentSubject) return withSocialMetadata({});
  const hasResources = INITIAL_MCQS.some(item=>item.classSlug===classSlug&&item.subjectSlug===subjectSlug);
  const className = currentClass.title.replace(/\s*\([^)]*\)/, "");
  const topics = Array.from(new Set(INITIAL_MCQS.filter(item => item.classSlug === classSlug && item.subjectSlug === subjectSlug).map(item => item.topic?.trim()).filter((topic): topic is string => !!topic)));
  const description = buildDocumentDescription('Practise by chapter and topic, answer one question at a time, then review your score and explanations.', `${className} ${currentSubject.title} MCQs`);
  const title = buildResourceSeoTitle(className, currentSubject.title, 'MCQs & Answers');

  return withSocialMetadata({
    title,
    description,
    keywords: studyResourceKeywords(className, currentSubject.title, topics),
    robots: { index: hasResources, follow: true },
    twitter: { card: 'summary_large_image', title, description, images: [DEFAULT_SOCIAL_IMAGE.url] },
    alternates: {
      canonical: siteUrl(`/classes/${classSlug}/${subjectSlug}/mcqs/`),
    },
    openGraph: {
      images: [DEFAULT_SOCIAL_IMAGE],
      title,
      description,
      url: siteUrl(`/classes/${classSlug}/${subjectSlug}/mcqs/`),
      type: "website",
    },
  });
}

export default async function SubjectMCQsServerPage({ params }: PageProps) {
  const { classSlug, subjectSlug } = await params;
  const currentClass = INITIAL_CLASSES.find((c) => c.slug === classSlug);
  const currentSubject = INITIAL_SUBJECTS.find(
    (s) => s.classSlug === classSlug && s.slug === subjectSlug,
  );

  if (!currentClass || !currentSubject) {
    notFound();
  }

  const subjectMCQs = INITIAL_MCQS.filter(
    (m) => m.classSlug === classSlug && m.subjectSlug === subjectSlug,
  );

  const topics=buildMcqTopics(subjectMCQs,INITIAL_CHAPTERS);
  const bank=banks.find(b=>b.classSlug===classSlug&&b.subjectSlug===subjectSlug&&!('bookId' in b));
  const jsonLd={'@context':'https://schema.org','@type':'CollectionPage',name:currentSubject.title+' MCQ topics',url:siteUrl(`/classes/${classSlug}/${subjectSlug}/mcqs/`),mainEntity:{'@type':'ItemList',itemListElement:topics.map((t,index)=>({'@type':'ListItem',position:index+1,name:t.title,url:siteUrl(t.href)}))}};
  return <div className="academic-page"><Header/><main id="main-content" tabIndex={-1} className="page-main topic-index-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(jsonLd)}}/><nav className="breadcrumb"><Link prefetch={false} href={`/classes/${classSlug}/`}>{currentClass.title}</Link><span>/</span><Link prefetch={false} href={`/classes/${classSlug}/${subjectSlug}/`}>{currentSubject.title}</Link><span>/</span><span>MCQs</span></nav><div className="topic-page-intro"><h1>{currentSubject.title} MCQs</h1><p>Choose a topic below. Each topic opens its own question bank and practice test.</p></div><>{bank&&<a href={bank.url} download className="learn-button">Download full MCQs PDF ({bank.questions} questions)</a>}</><MCQTopicDirectory chapterPdfs={bank?.chapterPdfs} key={`${classSlug}/${subjectSlug}`} topics={topics.map(t=>({chapterNumber:t.chapterNumber,displayChapterNumber:t.displayChapterNumber,bookTitle:t.bookTitle,chapterLabel:t.chapterLabel,title:t.title,href:t.href,count:t.questions.length}))}/></main><Footer/></div>;
}
