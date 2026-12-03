# Class MCQ confirmation, 3 December 2026

## Requested behavior

Every public class question bank and topic test uses the shared MCQAnswerChoices control. Select an option, then press OK. A correct choice turns green; a wrong choice turns red while the correct option turns green. Selection stays editable and neutral before OK. After confirmation it is locked, with text feedback and an announced result. Test navigation waits for confirmation, and retry resets the attempt.

The permanent rule is recorded in docs/product-rules.md and referenced from AGENTS.md. It applies to current and future grades, subjects, boards and DIT books. Private competition key-release rules remain separate.

## Scope

Application revision: 012adcd4edda78c3c1e8c0610e6ba0dfdf47c3cd. All 297 class topic routes share this component. The page introduction explains the interaction. English, Urdu and code content still use the existing bilingual renderer. Printable PDFs and academic question content are unchanged.

## Verification

- Strict TypeScript checks passed locally.
- Eight focused component, attempt, topic-routing and data-preservation tests passed locally. These cover neutral editable selection, disabled confirmation without a selection, correct and incorrect confirmation, locked answers, scoring and retry reset.
- Artifact-only build 47074731968 runs the complete export and browser checks. This successful build passed every gate and does not publish either live site.
- The built export passed real browser checks at 360px and 1366px in both light and dark themes. Each scenario checks neutral selection before OK, wrong/red plus right/green feedback, correct/green feedback and locked choices. The wrong-choice confirmation is activated with Enter. Computed background colors match the intended light/dark values.
- All four browser scenarios completed a shuffled ten-question attempt at 10/10 and a four-question attempt at 4/4. Back/refresh, topic switching, no-JavaScript answer disclosure and the lazy Python compiler still work. No page errors, overflow or public database reads were observed.
- Manually inspected mobile light/dark and desktop light screenshots. Feedback labels, option text and controls remain legible and separated.
- The static topic directory mobile Lighthouse scores are performance 85, accessibility 100, best practices 96 and SEO 100. This one-page lab check does not establish field INP or rankings.
- Final artifact workflow completion is recorded in build-receipt.json.

## Publication

This initial candidate was superseded by the published single-question practice release in ../mcq-pagination-20261203/REVIEW.md. That release includes this OK confirmation and feedback behavior, plus the subsequent Previous/Next and temporary-device-progress requirements. The initial artifact itself was not deployed.
