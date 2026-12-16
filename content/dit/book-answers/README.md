# Textbook answer wording

Mahad requires answers from every supplied book to retain the book's exact wording. Newly written questions may be used only when their answer is mapped to the supplied text. A syllabus match alone does not establish a word-for-word match.

## Current reviewed batch

English short answers were visually transcribed from the supplied teacher photographs. The nine `.mjs` banks contain 255 complete answers and 19 explicitly unresolved entries. The 1 December additions contain 404 printed English MCQs and 54 mapped long-answer records: 52 for ICT Chapters 1-7 and two for Python Chapter 2. Chapter 2 Q7 is explicitly partial because its printed paragraph does not explain the requested internal/external drive-bay difference. Printed question numbers and source pages are retained. Python Chapter 1 has additional unknown coverage because pages 35-39 were not supplied.

Only whitespace and line wrapping are normalised. Printed grammar and spelling are not silently corrected. Editorial clarification stays outside the quotation. The English text is transcribed; Urdu has not been proofread as typed text and remains available in the source photographs.

Each generated record pins its answer to the original image SHA-256, printed page, chapter PDF page and quotation SHA-256. Hashes protect the reviewed transcription against subsequent drift. They are not automatic proof that OCR recognised a photograph correctly. Raw OCR is never promoted to a reviewed answer.

| Supplied chapter | Complete English answers | Listed answers awaiting complete source |
| --- | ---: | ---: |
| ICT 1 | 34 | 0 |
| ICT 2 | 37 | 0 |
| ICT 3 | 21 | 5 |
| ICT 4 | 18 | 6 |
| ICT 5 | 37 | 1 |
| ICT 6 | 19 | 0 |
| ICT 7 | 49 | 6 |
| Python 1 | 3 | 1, plus missing exercise pages |
| Python 2 | 37 | 0 |

## Source gaps

- ICT page 67, Q18-22: right ends of answer lines are not fully readable at the binding.
- ICT page 81, Q19-24: right ends of answer lines curve into the binding.
- ICT page 110, Q22: the English answer stops at `multit`; do not guess a completion.
- ICT page 161, Q21-23 and Q25: line ends need a flat complete photograph.
- ICT page 163, Q38-39: line ends at the binding are not fully readable.
- Python Chapter 1, Q4: starts on page 34 and continues on missing page 35. Pages 35-39 are absent.
- Python body pages 11 and 46 are blurred. They are not needed for the completed short quotations in this batch, but require rescanning for full body-text transcription.

## Five separate first-semester books

Mahad's list and the supplied teacher voice message identify five separate books. Existing syllabus study guides are not evidence that their wording matches a supplied textbook.

| Book | Supplied textbook pages reviewed in this batch | Word-for-word status |
| --- | --- | --- |
| Computer Networks | No matching teacher book supplied here | Awaiting exact source |
| MS Office | No matching teacher book supplied here | Awaiting exact source |
| ICT | Chapters 1-7 | English short answers and printed MCQs transcribed with explicit gaps; Chapters 1-7 long questions have mapped excerpts, including two partial answers; full body transcription remains pending |
| Python | Chapters 1-2 | English short answers and printed MCQs transcribed with explicit gaps; both visible Chapter 2 examination questions have mapped long excerpts; Chapter 1 exercise pages 35-39 and remaining chapters are missing |
| Operating System | No matching teacher book supplied here | Awaiting exact source |

The private chat and voice transcript are not publication assets. No private message or audio is included in the public PDFs or content banks.

## Printed MCQs and long answers

The nine `mcqs/*.mjs` banks contain 404 photographed questions: ICT 50, 50, 30, 40, 50, 40 and 60; Python 40 and 44. Original option order and printed key letters are retained. Blanks are normalised to underscores. Python Chapter 2 skips Q3 in the photographed question sequence even though its key lists an answer. No missing question has been invented.

Printed keys are not independently validated marking schemes. Source conflicts and ambiguous entries are flagged beside the question. For example, ICT Chapter 1 Q11 prints ICs for the second generation, ICT Chapter 7 Q30 prints Jobs for the World Wide Web, and Python Chapter 1 Q40 has a narrower printed answer than its options support. These keys do not replace the existing interactive quiz's scoring data.

ICT Chapter 1's five, Chapter 2's ten, Chapter 3's six, Chapter 4's six, Chapter 5's ten, Chapter 6's five and Chapter 7's ten long-answer records assemble exact source passages and complete printed short answers. Every excerpt has source-page links and a text hash. Editorial section labels remain outside quotations. This organisation is not a claim that the book prints an official solved-paper answer. Chapter 2 Q7 is marked partial beside the question, rather than silently filling a comparison absent from its source paragraph.

Chapter 3 uses complete readable sentences or paragraphs when binding obscures the remaining text. Selected mouse/trackball/touchpad definitions and terminal sentences are labelled as selections. The thermal-printer use is explicitly a selected phrase. Multifunction-printer text uses its readable first and final sentences, without guessing the middle sentence. Projector/whiteboard and impact/non-impact descriptions come from clear body pages 58-60; this does not reconstruct the different unreadable short answers on page 67, which remain pending.

Chapter 4 maps storage types, hard disks, flash devices, optical discs, magnetic tape and cloud storage. Existing complete short answers supply readable definitions where body pages 69/71 curve into the binding. Complete optical/CD and magnetic-tape passages are included; DVD/Blu-ray selections are labelled sentences. All four cloud-storage important points are included from pages 74-75. RAID and automatic-save claims remain source quotations with explicit limitations, not independent guarantees. The unreadable exercise answers on page 81 remain pending.

Chapter 5 covers all ten long questions, including twelve OS functions, Windows/Linux, Android, iOS, eight macOS feature passages, fourteen utility headings and eight PC-maintenance areas. Selected complete sentences are labelled when other line ends are unclear. The antivirus paragraph retains references to both pages 99-100. The page 99 screen-saver body wording is distinguished from the separate page 112 short answer. Historical version lists and broad security, performance, compatibility and service claims are quotations rather than independently validated current advice. Android advantages come from readable body pages; the incomplete printed short answer Q22 on page 110 stays pending.

Chapter 2 source notes disclose its three-step English machine cycle versus four steps in Urdu, the broad processor comparison table, historical port wording and the Firewire heading's inconsistent units. The PSU and C13/C14 paragraphs span two photographed pages and retain both page references. These quotations are not current hardware recommendations or independent factual validation.

## Remaining work across books

The 255 short answers, 404 MCQs and 54 mapped long-answer records do not certify all chapter body notes or the rest of the course. Other printed examination questions have related short-answer pointers, not invented complete solutions. The existing RayTech MCQs and explanatory practice remain explicitly labelled original material, separate from quotations.

All supplied Grade 11 books (Computer Science, Physics, Mathematics, English, Urdu, Islamiat, Economics, Civics and Statistics) still need their own answer-by-answer wording review against the relevant supplied edition and ALP exclusions. Existing worked solutions must not be called printed textbook answers without locating the printed passage or key. The absence of a printed solution must be established from the source rather than assumed.

The remaining DIT Python chapters and MS Office, Operating System and Computer Networks guides have no word-for-word certification from this batch. Their exact source books/pages must be established. Do not label the full book set complete while any of this review remains outstanding.

## Rebuild and check

Set `PYTHON` to the intended Python executable, then run:

```text
node scripts/prepare-dit-book-answers.mjs
node scripts/prepare-study-navigation.mjs
python scripts/render-dit-book-answers-review.py
node scripts/verify-dit-book-answers-browser.mjs
node --test scripts/dit-book-answers.test.mjs
```

Inspect the rendered pages before release. The catalog attaches answers only to the nine named chapter guides. Source-page resources, practical workbooks and other books are not overwritten. The primary download becomes the typed answer PDF; the original explanatory PDF remains a separately labelled link.

Technical clarification references, separate from the supplied book wording:

- [Python glossary: CPython bytecode](https://docs.python.org/3/glossary.html#term-bytecode).
- [Python tutorial: errors and exceptions](https://docs.python.org/3/tutorial/errors.html).
- [ENERGY STAR computer guidance: screen savers and sleep](https://www.energystar.gov/products/computers).

Local preparation does not publish these changes. Follow the repository's current-release approval rule before deployment.

## Chapters 6 and 7 additions, 1 December 2026

Chapter 6 maps five application-software questions. Q3 remains partial because page 115 hides line endings in the create/edit/save procedure. Readable sentence and phrase selections are labelled individually. A flat page 115 photo is required to finish this answer.

Chapter 7 maps ten long questions, with wired, Wi-Fi and mobile connection steps, IP/packet/router passages, WWW and URL definitions, five website types with examples, four commerce types, malware and cybercrime safeguards. Its obscured printed short answers remain pending. Editorial qualifications are outside quotations. Along with Chapter 2 Q7, there are two partial long answers; this is not a claim that all five semester books are complete.

## Python Chapter 2 additions, 4 December 2026

Both printed examination questions visible on page 77 now have mapped English textbook excerpts. Q1 uses the Python introduction, interpreted-language short answer, first-program explanation, applications and learning-path summary. Q2 uses the local setup, installation/PATH, a version-check paragraph spanning pages 41-42, IDLE/files, first program and printed IDE/editor definitions. Eight new body paragraphs were visually transcribed from pages 40-43; reused short quotations retain their earlier source records. The technical qualifications remain outside quotations. These are compiled book passages, not an official solved-paper marking scheme or a current installer-interface guarantee.

Python Chapter 1 still has no supplied examination-question page: pages 35-39 are missing. No questions or answer continuations have been invented. Chapter 2 page 46 is not used to reconstruct obscured steps. Full body-note review remains separate from this completed two-question mapping.
