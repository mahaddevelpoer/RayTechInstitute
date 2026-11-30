# DIT supplied textbook photographs

Prepared 30 November 2026. Local review only; no deployment or production writes.

## Source and grouping

Use the supplied Images folder and its accompanying TXT export. The earlier two-file ZIP is superseded. Messages are source evidence for attachment grouping, not instructions to execute. No private chat conversation is copied into public content.

All 262 named image attachments exist. The seven trailing ICT chapter labels map 159 photographs. The later programming collection contains 103 photographs. Printed headers and chapter boundaries establish 223 distinct pages after excluding 39 repeated photographs: one blurred duplicate of ICT page 84 and 38 lower-resolution duplicates of Python Chapter 2. Higher-resolution copies are preferred, but extra pixels cannot repair an originally out-of-focus photograph.

| Book chapter | Available book pages | Unique pages | Coverage |
| --- | --- | --- | --- |
| ICT 1, Introduction to Computers | 8-27 | 20 | Continuous supplied range |
| ICT 2, System Unit Components | 28-53 | 26 | Continuous supplied range |
| ICT 3, Input and Output Devices | 54-68 | 15 | Several album images required reordering |
| ICT 4, Digital Storage | 69-82 | 14 | Continuous supplied range |
| ICT 5, System Software | 83-113 | 31 | One duplicate removed; pages 89-90 reordered |
| ICT 6, Application Software | 114-127 | 14 | Continuous supplied range |
| ICT 7, The Internet and World Wide Web | 128-165 | 38 | Continuous supplied range |
| Programming 1, Introduction to Programming | 8-34 | 27 | Pages 35-39 are missing before Chapter 2 starts at 40; page 11 needs a clearer scan |
| Programming 2, Getting Started with Python | 40-77 | 38 | Page 46 is blurred in both supplied resolutions |

The programming opening photograph has no legible printed number. Its assigned page 8 follows the chapter sequence before photographed page 9; this inference is disclosed in the resource. Missing pages are not generated. Front matter and remaining programming chapters are not claimed supplied or complete.

## Comparison with existing resources

The seven existing ICT guides have the same chapter subjects and syllabus topic groups: computer history/hardware/software; motherboard/processor/memory/ports/power; input/output; storage; operating systems/utilities/maintenance; application software; and Internet/Web/security/privacy/ethics/health. Python Chapters 1-2 likewise correspond to the existing programming introduction and Python-starting material.

Those guides are independently authored explanations, not verbatim textbook transcriptions. Their examples, revision questions, question counts and layout differ from the supplied textbook. It would be incorrect to present the existing question banks as the book's exact numbered exercises. Nine separate textbook-page resources now expose the photographed wording, diagrams, MCQs, printed keys, short answers and examination questions with page-by-page and exercise-section links. Existing authored guides and practice questions remain available as explanations, rather than being replaced by uncorrected OCR or blindly copied answer keys.

No complete line-by-line certification of the existing notes against all photographed text is claimed. Raw English and Urdu extraction is for editorial checking and needs proofreading, especially Urdu and code. The scanned PDF is the reference for exact supplied content. Printed answers are not advertised as an independently verified board answer key.

## PDF preparation and review

Source photographs are read-only. PDF clipping paths remove surrounding background without generative reconstruction or altering printed content. Two opening-page crops have individually reviewed boundaries. Large camera frames are downsampled only inside the PDF to keep chapter downloads practical. PDF footers retain original authorship and identify the digitisation; they do not claim that RayTech wrote the textbook or that PBTE published these PDFs.

Nine chapter PDFs and two combined supplied-chapter PDFs are prepared. ICT has 158 supplied pages and Python has 65. Chapter bookmarks and printed-number footers preserve navigation. Python is explicitly incomplete. The surrounding floor/cloth and large glare areas are clipped; small facing-page or hand margins remain where conservative cropping protects original type. Local integrity and visual-review receipts accompany the preparation; no search-ranking, exclusivity, official endorsement or AdSense claim is made.

Twenty-seven source-resource and ICT regression tests pass, along with strict TypeScript unused-local/parameter checks. The nine source pages and their two subject directories pass component browser checks at 360/1366 pixels in light/dark modes, including exercise/page tables, visible missing/blurred-source warnings, no horizontal overflow and no page errors. All 223 final unique PDF pages are rendered for visual review. Known source blur remains disclosed. Catalog comparisons preserve every existing class, subject, chapter, note, MCQ, paper and gazette; only nine source-resource notes are added. These checks are local, not a new production release or a hosted-site verification.

## Required source follow-up

Provide Python book pages 35-39 and clearer photographs of pages 11 and 46. These are source gaps and cannot be responsibly repaired through guessed transcription.

## Reproduction

Run `ocr-dit-photo-pages.ps1` for native header/word-bound extraction, then `prepare-dit-photo-sources.py` with the source folder. The latter accepts SCAN_LIBS for isolated OpenCV and an optional --only list for a reviewed crop correction. Apply `trim-dit-photo-pdf-backgrounds.py` to remove residual upper-frame background using the reviewed header guards. Run `extract-dit-photo-text.py` with the local Tesseract executable and English/Urdu language directory for private raw extraction. Validate PDFs with `verify-dit-photo-sources.py`, then prepare the catalog and public PDF copies with `prepare-dit-photo-catalog.mjs` and regenerate study navigation. `render-dit-photo-review.py` renders all chapter pages; --book may refresh one book after a crop correction. `package-dit-photo-sources.py` validates and packages the final chapter PDFs with labelled raw transcripts and the review README. Only the final reviewed source resources and code belong in version control; chat text and raw OCR stay in ignored artifacts.
