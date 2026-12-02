# DIT publication, 1 December 2026

Mahad approved publication of the prepared DIT batch. Coverage remains 255 complete short answers, 404 printed MCQs and 52 mapped ICT long answers, including two partial mappings. Nineteen printed short answers remain unresolved. Python long answers and the other three exact semester books are not certified complete.

## Release fixes

The first artifact build found nine duplicate titles between study guides and source-photo pages. The actual metadata generator now gives source pages distinct Textbook Pages PDF titles, with all 18 reviewed page titles regression checked.

The next build passed the metadata audit but exposed an outdated hub test: 36 study guides plus nine source resources now produce 45 links. Source links now say Read textbook pages, and source/export/live checks distinguish the nine additions from the original 36 guides. No guide was removed.

Three photographed PDFs exceeded Pages' 25 MiB asset limit. Embedded JPEGs were recompressed from preserved pre-optimization PDF backups without resizing; the smaller original JPEG is retained when recompression would grow it. ASCII85 overhead is removed. Page content streams, extracted footer text, geometry, clipping and bookmark destinations are unchanged on all 261 PDF pages checked, including repeated Python pages across the bundle and chapter file. Original source JPEGs are untouched. Known photographed blur and missing pages remain disclosed.

Before/after rendered samples were visually reviewed for Python chapter 2 pages 1, 7, 17 and 38, and ICT bundle pages 1, 80, 120 and 158. Pixel comparison is an image-quality check, not proof that an originally blurred page is readable. Compression receipts record sizes, hashes and minimum PSNR. Source manifest, source-resource size, typed-bank source fingerprint and academic snapshot are updated. Other typed answer PDFs are unchanged.

## Publication evidence

Published and verified on 2 December 2026 (Pakistan client date). Application revision: f1a1625dde1bff84c6c82e7748ff52eff8b5c577. All release gates passed in build 46868797230. That exact artifact was deployed successfully in run 46870306328.

Custom-domain verification passed nine typed-answer guides, nine photographed-source pages, all 25 PDFs (nine typed, eleven source chapter/bundle files and five printable MCQ banks), subject directory links, all quoted short/long text, source notes, canonical/indexability and sitemap checks. Download SHA-256 hashes match the reviewed public files. The DIT class contains the expected 36 original guide/workbook links plus nine source pages. See live-checks-20261202.json. The private chat/audio and unrelated dirty local snapshot were not committed or deployed. Historical local review receipts describe earlier PDF hashes and publication states; they are preserved as historical evidence.
