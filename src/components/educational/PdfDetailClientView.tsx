"use client";
import { DitModelPapers } from "@/components/educational/DitModelPapers";
import { ComingSoon } from "@/components/educational/ComingSoon";

import { StudySummary } from '@/components/StudySummary';
import { useState } from "react";
import { documentLinks } from "@/utils/documents";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { ReadingView } from "@/components/educational/ReadingView";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

interface PdfDetailClientViewProps {
  modelPaperSubject?: string;
  practiceHref?: string;
  backHref: string;
  backLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  content?: string;
  pdfUrl?: string;
  previewPdfUrl?: string;
  metadata: string[];
  lastUpdated?: string;
}

export function PdfDetailClientView({
  modelPaperSubject,
  practiceHref,
  backHref,
  backLabel,
  eyebrow,
  title,
  description,
  content,
  pdfUrl,
  previewPdfUrl,
  metadata,
  lastUpdated,
}: PdfDetailClientViewProps) {
  const {
    href: safePdfUrl,
    embed,
    isPdf,
    hosted,
  } = documentLinks(pdfUrl, previewPdfUrl);
  const [previewOpen, setPreviewOpen] = useState(false);

  const localFile = isPdf && safePdfUrl.startsWith("https://raytechinstitute.com/documents/") && new URL(safePdfUrl).pathname.toLowerCase().endsWith(".pdf");
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="study-document mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6"
    >
      <a
        href={backHref}
        className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-navy-700 hover:text-navy-900"
      >
        <ArrowLeft className="h-4 w-4" /> {backLabel}
      </a>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.85fr)] lg:items-start">
        <article className="min-w-0 [overflow-wrap:anywhere]">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-orange-700">
            {eyebrow}
          </p>
          <h1 className="text-3xl font-bold leading-tight text-navy-950 sm:text-4xl">
            {title}
          </h1>
          <nav className="study-actions document-nav" aria-label="Document actions">
            {content&&<a href="#read-notes"><FileText size={17}/> Read online</a>}
            {embed&&<a href="#pdf-preview" className="save-file" onClick={()=>setPreviewOpen(true)}>Preview PDF</a>}
            {safePdfUrl&&(localFile
              ? <a href={new URL(safePdfUrl).pathname} className="file" download><Download size={18}/> Download PDF</a>
              : <a href={safePdfUrl} target="_blank" rel="noopener noreferrer" className="file">Open source <ExternalLink size={16}/></a>)}
            {practiceHref&&<a className="solve" href={practiceHref}>Solve chapter MCQs</a>}
          </nav>
          {modelPaperSubject && <DitModelPapers subject={modelPaperSubject}/>}
          <StudySummary summary={description} lastUpdated={lastUpdated} />
          <div className="mt-6 flex flex-wrap gap-2">
            {metadata.map((item) => (
              <span
                key={item}
                className="max-w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 [overflow-wrap:anywhere]"
              >
                {item}
              </span>
            ))}
          </div>

          {content&&<section id="read-notes" className="mt-9 border-t border-slate-200 pt-7">
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-navy-900">
              <FileText className="h-5 w-5 text-orange-600"/> {practiceHref?'Study notes':'Document details'}
            </h2>
            <ReadingView><MarkdownRenderer content={content}/></ReadingView>
          </section>}
        </article>

        <aside id="pdf-preview" className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
            <span className="text-sm font-bold text-navy-900">
              Document preview
            </span>
            {safePdfUrl && (
              <a
                href={safePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-1 text-sm font-semibold text-navy-700 underline"
              >
                Open in new tab <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
          {previewOpen && embed ? (
            <iframe
              loading="lazy"
              src={hosted && embed.startsWith('/documents/') ? embed.split('#')[0]+'#view=FitH' : embed}
              title={`${title} preview`}
              className="h-[520px] w-full border-0 bg-slate-100 sm:h-[650px]"
              sandbox={hosted ? undefined : "allow-same-origin allow-scripts allow-popups allow-forms"}
            />
          ) : (
            <div className="flex min-h-[135px] items-center justify-center px-8 text-center text-sm text-slate-500">
              {embed ? (
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setPreviewOpen(true)}
                >
                  Preview PDF
                </button>
              ) : safePdfUrl ? (
                "This source opens in a separate tab. Some boards do not allow embedded previews."
              ) : (
                <ComingSoon item="Document download"/>
              )}
            </div>
          )}
          {safePdfUrl && (
            <div className="border-t border-slate-200 p-4">
              <p className="mb-3 text-xs leading-relaxed text-slate-500">{hosted ? 'This PDF is hosted by RayTech Institute. Open it in a new tab if your browser does not support the embedded preview.' : 'Preview loads through Google only when requested. Some source providers block previews; the original document link remains available.'}</p>
              <a
                href={safePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex w-full items-center justify-center gap-2 text-sm"
              >
                <Download className="h-4 w-4" />{" "}
                {isPdf ? "Open PDF" : "Open source website"}
              </a>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
