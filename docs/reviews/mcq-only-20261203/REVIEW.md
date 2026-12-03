# MCQ-only publication review, 3 December 2026

Mahad accepted the proposed work after four teacher voice notes. The teacher requests MCQs and correct options in the MCQ PDFs, separate notes, a working first-year Computer MCQ bank and easy access to all five DIT books. Publication is part of the accepted verified-batch plan. Private voice files and transcripts are excluded from publication assets.

## Prepared changes

- Six complete MCQ banks and 44 chapter downloads: first-year Computer and all five DIT first-semester books. The first-year combined PDF contains the existing 400 reviewed practice questions and 60 retained, adapted textbook-exercise MCQs. Three ambiguous exercise source issues are not promoted to scored answers. The 40 ALP-excluded legacy questions remain withheld.
- The existing 400-MCQ direct download is also cleaned, preserving its URL and all 400 question/answer identities. Notes, complete study books, source-photo PDFs and past-paper documents retain their own content and URLs.
- DIT retains 2,038 current revision MCQs across 35 syllabus modules. No invented questions pad small banks. The two legacy combined subject records are still displayed as five books by the already reviewed navigation redesign.
- MCQ print pages contain headings, numbered questions, options, inline correct-option letters, watermark and page numbering. Topic grouping prevents repeated topic blocks. Introductory essays, short/long notes, separate explained keys and general study instructions are removed from MCQ PDFs.
- MCQ indexes and topic pages link directly to the correct chapter PDF; the subject/book MCQ index also provides the combined bank. Stored chapter IDs remain separate from displayed book chapter numbers.
- The closed Python compiler no longer loads its execution iframe before user intent; the same sandbox is retained after first opening. Unit tests preserve download cancellation, run identity, execution deadlines and minimize behavior. Topic directories use content-visibility to avoid unnecessary initial offscreen layout work. The required official Google widget is unchanged.

## PDF checks

All 51 PDF files (six combined banks, 44 chapter files and the compatible original 400-question download) passed every question/options text check, correct-answer sequence/count and Urdu letter coverage. All 1,369 pages were rendered. Contact sheets and detailed English/bilingual samples were visually inspected. The print pipeline uses the project's established Chromium shaping. Urdu required compatible fonts, disabled ligature substitutions and presentation-only fathatan/carrier ordering to preserve PDF extraction; source question strings and answer identities are unchanged. The English verifier rejoins an existing hyphen across a PDF line break rather than treating it as altered wording.

Strict TypeScript and 24 targeted source/PDF/navigation/compiler tests passed locally. The final static artifact, browser flows and updated Lighthouse measurements are recorded after the full workflow completes.

## Source boundaries

The supplied first-year Computer textbook and ALP files still match the original reviewed SHA-256 hashes. Exercise questions are study adaptations, not a claim of exact reproduction or an official marking key. Existing source-page mappings and ALP exclusions are preserved.

The available DIT source photos cover ICT chapters 1-7 and Python chapters 1-2, with previously disclosed missing/blurred Python pages. Existing Networks/Office teacher MCQ documents and syllabus-derived revision questions remain preserved. Mahad confirmed on 3 December that the Operating System book and Python chapters 3-9 source pages are not currently available. Exact textbook-wording certification for those unavailable sources remains pending. The separately disclosed 19 pending short answers and partial long answers are not certified complete by this MCQ/navigation release.

## Reproduction

1. node scripts/prepare-class11-computer.mjs
2. node scripts/print-class11-computer.mjs --changed
3. node scripts/prepare-mcq-only-pdfs.mjs
4. node scripts/print-mcq-only-pdfs.mjs
5. python scripts/verify-mcq-only-pdfs.py (Pillow, pypdf, PyMuPDF and Poppler; optional RAYTECH_PDF_QA_LIBS)
6. node --test scripts/mcq-only-pdfs.test.mjs scripts/mcq-topic-pages.test.mjs scripts/dit-study.test.mjs scripts/class11-computer-2027.test.mjs scripts/legacy-compiler.test.mjs

The final export gate checks all bank/chapter PDF hashes and server-rendered topic download links. The browser gate exercises real lazy compiler execution, topic switching, tests, native navigation, no-JavaScript disclosure and both themes/viewports. No live deployment is implied by an artifact-only build.
## Successful release candidate

Artifact run 47029849370 passed every release gate for application revision 7edf502ec58792817c29869f697225a7b0c2297d. This includes all 50 new/updated bank and chapter PDF assets and server-rendered topic PDF links, the compatible legacy 400-question PDF, native page-data-independent navigation, the real lazy Python compiler execution, all topic quiz flows, existing DIT/Class 11 downloads, source exercises, archive exclusions and Google's official widget.

The same static MCQ directory's simulated mobile Lighthouse performance score is now 83 versus the prior 67. LCP is 1.807 seconds, CLS 0.034 and TBT 0.621 seconds. Accessibility and SEO are 100; best practices 96 retains the official Google service-iframe cookie warning. This one-page lab comparison does not establish field INP or uniform device performance. The reviewed export is the source for the accepted publication step; live verification is recorded separately.

## Published and verified

Published on 3 December 2026 (Asia/Karachi client date). Deployment run 47031100759 successfully deployed the exact reviewed artifact from run 47029849370. The custom domain reports application revision 7edf502ec58792817c29869f697225a7b0c2297d.

Live HTTP verification passed every one of the 51 PDF sizes/SHA-256 hashes, all six MCQ indexes and all 297 separate topic pages, self-canonicals, sitemap entries and chapter-download links. All five DIT book labels are present on the public class page. Live browser checks opened and advanced quizzes across all nine first-year Computer chapters on mobile, repeated chapters 1 and 9 on desktop, and followed each of the five DIT book MCQ quick links. No page errors or public database reads were observed. The matching receipts are stored alongside this review.

The unavailable original Operating System/Python source pages remain an editorial gap, as confirmed by Mahad. Publication of these existing revision banks does not certify unavailable textbook wording or the previously pending short/long source answers.
