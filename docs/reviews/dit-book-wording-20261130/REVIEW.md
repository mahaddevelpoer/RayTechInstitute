# DIT textbook wording review, 30 November 2026

Status: a locally prepared, partially completed answer-wording revision. This is not a completed review of every book and is not deployed.

## Completed

- Transcribed 255 complete English short answers from the teacher's supplied ICT Chapters 1-7 and Python Chapters 1-2 photographs. Preserved printed wording, spelling, grammar and exercise numbering; normalised line wrapping/whitespace only.
- Kept 19 incomplete/unreadable listed answers explicitly pending. Python Chapter 1 also has unknown remaining exercise coverage because printed pages 35-39 are missing.
- Pinned each quotation to its original photo SHA-256, printed page, source PDF page and text SHA-256.
- Added the reviewed answers before explanatory practice in nine existing chapter guides. Preserved saved note IDs and original study-guide downloads. Practical workbooks and photographed source resources are not repurposed.
- Prepared nine typed chapter PDFs and a 52-page combined review PDF. The package includes explicit coverage and pending-source notes.
- Kept original RayTech MCQs and solved revision material visibly separate from the textbook quotations. The original practice has not received word-for-word certification.

## Verification

- 37 relevant content, catalog, PDF and preservation tests passed.
- The final description change also passed the targeted quotation/catalog tests and strict TypeScript checks with unused checks enabled.
- All 255 complete quotation strings survived PDF text extraction without wording changes. All nine chapter PDFs were rendered, and all 52 pages were inspected. An examination-section heading orphan found during inspection was corrected and the PDFs regenerated.
- Real `PdfDetailClientView` and `MarkdownRenderer` browser checks passed for all nine guides at 360px and 1366px, light and dark themes. Quoted text, source-page anchors, PDF requests, one H1, no horizontal overflow and no page errors were checked.
- Catalog comparison against the captured pre-change state found exactly nine altered notes. Counts remain 72 notes, 2,663 MCQs, 52 chapters, 12 subjects, five classes, four past papers and three gazettes. All unrelated rows are unchanged.
- Rehashed all 45 original answer-photo files used by the typed batch. All match the previous source manifest.
- Full lint reports the pre-existing forbidden em dash in the unrelated dirty `src/data/staticOverrides.ts`. That file is not changed or included in this batch. No passing full-build or production-validation claim is made.

Receipts alongside this review cover browser checks, catalog integrity, PDF rendering and packaging. Source coverage and exact rescan requirements are in `content/dit/book-answers/README.md`.

## Still required

- Complete readable sources for ICT pages 67, 81, 110, 161 and 163, and Python pages 35-39. Python body pages 11 and 46 also need clearer photographs for body-text review.
- Typed textbook MCQs and full long-answer passages, with a real passage mapping rather than short-answer fragments presented as complete solutions.
- Answer-by-answer wording review of the remaining supplied Grade 11 books and DIT material. Existing worked solutions must not be described as printed book answers unless the printed answer/passage is located.
- No deployment, main-branch push or production-content write is included. Current-release publishing approval remains required under `AGENTS.md`.

Technical clarifications are outside quotations. References checked during this work: [Python bytecode glossary](https://docs.python.org/3/glossary.html#term-bytecode), [ENERGY STAR computer guidance](https://www.energystar.gov/products/computers).
