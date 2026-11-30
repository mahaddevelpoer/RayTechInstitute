import chapters from '../../content/dit/book-answers/generated.json';
import type {NoteItem} from '@/types/educational';

/** Attach source wording only to the reviewed guides, preserving their saved IDs. */
export function withDitBookAnswers(note: NoteItem): NoteItem {
  if (note.classSlug !== 'dit-intermediate' || note.id.endsWith('-textbook-pages')) return note;
  const book = note.subjectSlug === 'dit-ict' ? 'ict' : note.subjectSlug === 'dit-python' ? 'python' : undefined;
  const bank = chapters.find(c => c.noteId === note.id && c.book === book && c.chapter === note.chapterNumber);
  if (!bank) return note;
  if (note.content?.includes('## Textbook short questions and printed answers')) return note;
  const original = (note.content ?? '').replace(/^## Solved short questions$/gm, '## Original practice: solved short questions')
    .replace(/^## Solved long questions$/gm, '## Original practice: solved long questions');
  const oldPdf = note.pdfUrl ? `\n\n[Download the original explanatory study guide](${note.pdfUrl})` : '';
  return {...note,
    description: `Read ${bank.ready} English textbook answers for DIT ${bank.book === 'ict' ? 'ICT' : 'Python'} Chapter ${bank.chapter}, with source-page links, pending-answer flags and separate revision practice.`,
    content: `${bank.content}\n\n## RayTech explanations and original practice\n\nThe following notes, MCQs, solved questions and practice-test answers are authored explanations. They are not word-for-word textbook quotations. Their answer numbering is separate from the Book Q numbering above.${oldPdf}\n\n${original}`,
    pdfUrl: bank.pdfUrl, previewPdfUrl: bank.pdfUrl, actionButtonUrl: bank.pdfUrl, fileSize: `${Math.ceil(bank.pdfBytes / 1024)} KB`,
    actionButtonText: 'Download textbook answers', lastUpdated: bank.reviewedOn};
}
