# Textbook answer wording

Mahad requires answers from every supplied book to retain the book's exact wording. Newly written questions may be used only when their answer is mapped to the supplied text. A syllabus match alone does not establish a word-for-word match.

## Current reviewed batch

English short answers were visually transcribed from the supplied teacher photographs. The nine `.mjs` banks contain 255 complete answers and 19 explicitly unresolved entries. Printed question numbers and answer pages are retained. Python Chapter 1 has additional unknown coverage because pages 35-39 were not supplied.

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

## Remaining work across books

The 255 quotations do not certify typed textbook MCQs, complete long-answer passages, all chapter body notes or the rest of the course. Printed examination questions have related short-answer pointers, not invented complete solutions. The existing RayTech MCQs and explanatory practice remain explicitly labelled original material, separate from quotations.

All supplied Grade 11 books (Computer Science, Physics, Mathematics, English, Urdu, Islamiat, Economics, Civics and Statistics) still need their own answer-by-answer wording review against the relevant supplied edition and ALP exclusions. Existing worked solutions must not be called printed textbook answers without locating the printed passage or key. The absence of a printed solution must be established from the source rather than assumed.

The remaining DIT Python chapters and OS/Networking guides also have no word-for-word certification from this batch. Their exact source books/pages must be established. Do not label the full book set complete while any of this review remains outstanding.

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
