# Classes and topic MCQs, 2 December 2026

Mahad requests direct pages and a simpler study journey. His teacher's private voice says that MCQ surfaces should contain MCQs only, short/long answers belong separately, topic practice should use ten questions, and MCQ bank opening needs checking. No private audio or transcript belongs in public assets.

## Existing interface audit

Live before screenshots are retained in ignored artifacts. Branding is navy/blue, green accents, white/slate surfaces, charcoal dark mode, sans typography and small rectangular corners. Preserve the logo, header, footer, theme toggle, consent, existing legal copy and existing academic URLs.

The classes page starts with a large search section, repeats subject resources, then offers in-place program/course cards. Subject pages add chapter cards, resource cards and sometimes full overview trees. MCQs require chapter selection and another topic button inside the same page; topic state has no standalone URL. The same book/chapter navigation is repeated during a quiz. Retire these nested selection layers and duplicate teaching blocks on navigation pages.

## Direction

Targeted redesign with the requested information-architecture changes. DESIGN_VARIANCE 3, MOTION_INTENSITY 1, VISUAL_DENSITY 5. Use the existing Tailwind 3, Lucide and semantic CSS tokens. No new UI framework or decorative animation.

Classes should expose real class/semester URLs immediately. A class page should list subjects with direct MCQ, notes and paper links. A subject page should offer clear resource destinations without reproducing every chapter. The existing DIT syllabus/printable download overview moves to its own page, retaining its material and links.

Subject MCQ directories should list all available topics in chapter order, with optional search. Every topic gets its own static URL, canonical metadata and visible question bank. The topic page contains only topic MCQs, answer/explanation reveals and a test of up to ten existing questions. Smaller banks disclose their actual count; no duplicate or invented questions fill a quota. Test shuffling must preserve the correct answer's identity.

Existing subject, notes and paper routes stay available. Legacy chapter query links remain useful for locating the chapter in the topic directory. New topic URLs must be deterministic, unique across chapters and independent of question order. Validate deep links, refresh/back, topic isolation, answers, PDF links, mobile/dark layouts and existing content preservation before any new UI publication.

## Implemented navigation scope

The four saved DIT subject records are presented as five student-facing books. Office and Networks have separate book, note-directory and MCQ-directory URLs, with no migration of saved notes or questions. Class links, header menus, search results and homepage shortcuts use the same book destinations. Topic and note breadcrumbs return to the relevant book. The combined legacy URLs remain compatible and no canonical note URL changes.

The new topic system reuses the 2,663 existing interactive practice questions. The 404 printed textbook MCQs retain their separately labelled source PDFs and answer-key flags; unvalidated printed keys are not used for scoring. Topic tests use at most ten existing questions and disclose smaller banks. Question banks and answer reveals are server-rendered and usable without JavaScript; starting a scored test is enabled after its event handlers are ready.
