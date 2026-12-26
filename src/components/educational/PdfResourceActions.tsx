"use client";
import { ComingSoon } from "@/components/educational/ComingSoon";

import { ExternalLink, BookOpen, Download } from "lucide-react";
import { documentLinks } from "@/utils/documents";

interface PdfResourceActionsProps {
  pdfUrl?: string;
  title: string;
  detailHref?: string;
  downloadLabel?: string;
  previewLabel?: string;
  className?: string;
}

export function PdfResourceActions({
  pdfUrl,
  title,
  detailHref,
  downloadLabel = "Open PDF",
  className = "",
}: PdfResourceActionsProps) {
  const { href, isPdf } = documentLinks(pdfUrl);
  const local = href.startsWith("https://raytechinstitute.com/documents/") && isPdf && new URL(href).pathname.toLowerCase().endsWith(".pdf");
  return (
    <div className={`study-actions ${className}`}>
      {detailHref && (
        <a
          href={detailHref}
          aria-label={`Read online: ${title}`}
        >
          <BookOpen size={18}/> Read online
        </a>
      )}
      {local ? <a className="save-file" href={new URL(href).pathname} download aria-label={`Download PDF: ${title}`}><Download size={17}/> Download PDF</a> : href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="save-file"
        >
          {isPdf ? downloadLabel : "Open source website"}
          <ExternalLink className="h-4 w-4" />
        </a>
      ) : (
        <ComingSoon compact item="PDF download"/>
      )}
    </div>
  );
}
