# Topic MCQ navigation review, 2 December 2026

Prepared locally. The previously approved DIT transcription batch is already live at revision f1a1625dde1bff84c6c82e7748ff52eff8b5c577, verified separately on 18 educational pages and 25 PDFs. This review covers a subsequent navigation redesign, not a claim that every DIT book or source gap is complete.

## Changes

- Each of the 297 current topic groups has its own static question-bank URL, with direct refresh, canonical metadata, visible bank questions and a ten-question test (or the real smaller count). The 2,663 stored interactive questions and answer identities are preserved.
- Topic surfaces contain MCQs only. Answers and explanations can be revealed in the question bank; test review shows score, selected and correct answers. The start control enables after hydration so a fast first click is not lost. The bank and answer reveals remain usable without JavaScript.
- Classes and subjects use native direct links instead of nested card-selection state. Office and Networks are separate student-facing books, each with overview, notes and MCQ destinations. The five DIT book labels are Networks, Office, ICT, Python and Operating System.
- Menus, class lists, search results and homepage shortcuts share the same book destinations. Resource-filtered search shows the selected resource type. Topic and note breadcrumbs return to the relevant book. Original note IDs, question IDs and canonical note URLs stay intact.
- The full DIT module/download overview has its own syllabus page. Empty resource cards and repeated chapter overviews are removed from the normal subject journey. The logo, primary navigation labels, footer, theme, consent copy and existing learning-course pages are preserved.
- New topic routes separate stored chapter identifiers from displayed book chapter numbers. Deterministic slugs include collision protection for punctuation, Unicode and long names. Legacy chapter query links still locate the correct chapter in the topic directory.

## Verified locally

Five topic/navigation tests pass for every question assignment, stable URLs, navigation shortcuts, shuffling, smaller banks, five-book separation and bounded unique metadata. Existing study-directory and contrast tests also pass (14 tests total). Strict TypeScript checks passed before final artifact verification.

Real-browser topic flows passed four combinations of 360px/1366px and light/dark themes: scoped banks, native topic URLs, refresh, answer reveal, 10/10 and smaller-bank scoring, no horizontal overflow, no page errors and no public database reads. Four native book/resource journeys also passed. Production checks, final screenshots and Lighthouse results will be recorded after the artifact build.

## Source boundaries

Existing authored interactive MCQs are reused. The 404 printed textbook MCQs retain their separate source wording and printed-key review flags, and were not promoted to validated quiz answers. Original source images/audio are unchanged and private chat/audio/transcripts are excluded from publication assets. Missing Python source pages, remaining Python long answers and partial textbook answers remain disclosed.

## Final artifact review, 3 December 2026

All workflow gates passed for application revision 67d2b4378c2932146771caf535b31c84ba0ceae1 in artifact-only run 47020527837. No live deployment was requested by this run. The reviewed export is retained as cloudflare-static-export. Deployment must use that exact artifact if Mahad approves this navigation release.

The real export passed native book/resource journeys, blocked page-data requests and index.txt recovery, topic-filtered search, all 297 topic URL/metadata assignments, 2,663 question assignments and answer shuffling, full and smaller-bank scoring, topic-to-topic state reset, back/refresh, no-JavaScript keyboard disclosure, invalid topic 404, and four mobile/desktop/light/dark scenarios. All five DIT book destinations are checked in both Notes and MCQs menus. Pointer clicks now keep hover-open desktop menus usable. Existing DIT downloads, Class 11 ALP notes/PDFs, separate exercise resources, Urdu direction/fonts, official Google widget/exclusions and unlisted archive boundaries also passed their regression gates.

Visual review covered the production mobile question bank and dark desktop class directory, alongside the four automated viewport/theme screenshots. The two included preview images come from the verified export. Existing question text, notes, book-source files, PDFs and saved resource identities were preserved. The private source chat/audio and unrelated dirty snapshot are excluded from this release.

### Performance limit

Lighthouse 13.6.0 on the static DIT ICT topic directory reports performance 67, accessibility 100, best practices 96 and SEO 100. Simulated mobile LCP is 2.286 seconds and CLS 0.033, within the repository targets. Total Blocking Time is 2.425 seconds, so initial main-thread work remains a material performance issue. The report attributes about 1.0 second of CPU time to Google's required publisher widget, with additional document/layout and first-party client work. The best-practices deduction concerns a cookie issue in Google's service iframe. The official widget was retained as instructed. These are lab results for one directory; field INP is not measured, and search ranking or indexing is not established by a successful build. The full Lighthouse JSON remains in the topic-mcq-redesign-review workflow artifact.

This release completes the topic/navigation redesign. The textbook-source gaps listed above remain separate outstanding editorial work. Live publication of this subsequent UI release awaits current approval under AGENTS.md.

This navigation release was subsequently published with the MCQ-only batch on 3 December 2026. See ../mcq-only-20261203/REVIEW.md and its live receipts. Historical pending-approval fields above describe the earlier review state.

