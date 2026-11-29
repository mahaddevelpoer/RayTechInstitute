# Related studies continuation 2

Prepared 29 November 2026. Local authoring and review branch only. No production database writes or website deployment.

## Added resources

- BISE Mathematics Chapter 2, Functions and Graphs: explanatory notes, all ten Exercise 2.1 groups and the three retained Exercise 2.2 groups, including every subpart. Thirty independent MCQs.
- PBTE DIT Mathematics-I Chapter 2: the complete Exercise 2.1 and only Exercise 2.2 Q1-2, as prescribed on the official second-semester syllabus PDF page 18. Twenty independent MCQs. The square/cube-root graph question is not copied into the DIT pack.
- BISE English Unit 2, Responsibility of the Youth in Nation-Building: notes, eight reading answers, five reading word-form answers, the four-row word-family chart, original usage sentences, tense analysis, an imagined journal, an event timeline, eight verb-choice answers, three oral activities, an original argumentative essay and a complete Urdu translation. Fifteen contextual textbook MCQs and twenty-five independent MCQs.
- Five original Matplotlib SVG sheets cover the four axis-intercept plots, eight intersections and seven root functions. Exact values appear in text tables; full-size plot links accompany the images.

This adds six notes/exercise documents and 75 course-specific practice records. Total related-studies coverage is now 16 notes/exercise resources, 205 independent MCQ records, two Multan 2026 paper companions and 18 PDFs across 134 pages. Shared DIT questions are separate course placements, not additional unique mathematical questions. Remaining books, chapters and board papers are not claimed complete.

## Source and syllabus checks

The supplied Mathematics book printed pages 22-33 and English book pages 13-24 were checked. Maths exercises were visually inspected; English extraction was checked against rendered exercise pages. The user-supplied ALP PDF page 24 excludes Maths section 2.5, examples 12-13 and Exercise 2.2 Q4-5. English Unit 2 is not among the four excluded units. PBTE DIT page 18 prescribes a different graph-question selection.

The original books and ALP retain the hashes recorded in source-review.json. The PBTE source is the official [second-semester course PDF](https://pbte.edu.pk/Academics/textbooks/2026/DIT/Syllabus%20of%20DIT%2002%20year/2.%20Course%20Contents%20DIT%202nd%20Semester%20First%20Year.pdf).

## Source issues explained to students

- Maths Exercise 2.1 Q6 states an initial height of 60 m, while its displayed formula gives 40 m at time zero. Answers clearly use the displayed formula; a possible correction is distinguished from the printed model.
- Q8 declares a rational map on all real inputs despite its zero denominator at -1. The corrected natural domain, excluded range value, injectivity and codomain-dependent surjectivity are stated separately.
- Q9 cannot be bijective from positive reals onto all positive reals as printed. Its actual range and a valid corrected codomain are explained.
- English tense analysis distinguishes a non-finite working phrase from a continuous tense. The timeline follows the stated event sequence instead of treating past-perfect form alone as a date.
- Grammar G7 lacks enough context to exclude all alternative tenses. The intended general reading and the valid current-activity alternative are explained; it is not used as an ambiguous graded independent MCQ.
- The glossary sense of incumbent is checked against its adjectival use in the speech. Serviceable/serviceably are legitimate related forms but have a different sense from selfless service. References: [Cambridge](https://dictionary.cambridge.org/dictionary/english/incumbent), [Merriam-Webster](https://www.merriam-webster.com/dictionary/serviceable).

## Rendering and validation

Markdown paragraphs use automatic text direction so the Urdu translation reads right-to-left without changing the English page layout. The printable Urdu paragraph uses the bundled Noto Naskh Arabic font. LearningResource language metadata identifies the actual bilingual exercise resource; the English-only guide retains English metadata.

Nine content/PDF tests and six note-publishing regression tests pass. Twenty-nine independent Sympy checks verify shifted-function algebra, difference-quotient identities, all eight intersection solution sets and the cube-root inner minimum. TypeScript checks with unused-local/parameter checks pass. Browser checks pass at 360 and 1366 pixels in light/dark modes, including course-specific graph inclusion, image decoding, translation direction and no horizontal overflow. Every PDF page was extracted and rendered; the new pages and all five graph sheets were visually inspected.

Receipts for this continuation are named continuation-02-*.json. The previous ci-review.json documents the earlier batch. The fresh artifact-only workflow [46268498928](https://github.com/mahaddevelpoer/RayTechInstitute/actions/runs/46268498928) passed for commit fd9b128. Its source, content, static build, export, SEO and browser checks succeeded. Both hosting deployment steps and deployed-page verification were skipped as required for an artifact-only run. The exact commit and step results are recorded in continuation-02-ci.json. This batch has not been published.

## Regeneration

The five function sheets use Python with Matplotlib 3.10.7. Set RAYTECH_PYTHON when the executable is not on PATH; RAYTECH_PLOT_LIBS optionally supplies an isolated dependency directory. The plotting tool is used only during authoring and is not a website runtime dependency.

Run the diagram preparer, related-studies preparer, PDF printer, then the preparer again to incorporate final file sizes and finally the study-navigation preparer. The PDF printer reuses a document only after checking content, renderer/image fingerprints and existing PDF bytes. This avoids regenerating unrelated documents during a correction. PDF links use full public HTTPS addresses.
