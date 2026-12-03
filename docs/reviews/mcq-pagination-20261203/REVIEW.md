# One-question class practice and device progress

Requested by Mahad on 3 December 2026. All current and future class practice banks and tests must show one interactive question at a time. OK reveals the existing green/red feedback, then Next replaces the question in the same area. Previous restores the selected answer and feedback. Full-topic practice is the default; the separate shuffled test remains optional.

## Persistence

The current topic question, selected options, confirmations, mode and shuffled test seed are saved in localStorage on this browser/device. Progress expires after 24 hours without activity. Shuffled option order is deterministic from the saved seed. Topics have separate keys; source changes invalidate old records. Restored indices, modes, confirmation maps and completed results are validated. No textbook text, account details or private competition answers are stored. Storage failures leave practice working in memory, with an accurate notice. Clear saved progress resets the current topic.

Results use a summary and a one-question-at-a-time Review answers action. Without JavaScript, the static questions and answer disclosures remain available. PDFs and question content are unchanged. The permanent rules are in docs/product-rules.md and AGENTS.md.

## Verification

Strict TypeScript checks and 13 focused component, persistence, expiry, corruption, shuffled-answer, routing and preservation tests passed locally. These include revisiting a wrong confirmed answer, retaining an unconfirmed selection, restoring state after remount, clearing answers, completing a bank at 1/2 and storage-blocked navigation.

Application revision: 838adce. Artifact-only workflow: 47078495387. The built export passed browser scenarios at 360px and 1366px in light and dark themes. Each checks exactly one visible interactive question, wrong/red plus correct/green feedback, an unconfirmed selection restored after refresh, Previous restoring the earlier selected wrong answer and its feedback, and a confirmed correct selection restored after another refresh. The test helper reloads an unconfirmed shuffled attempt and verifies the identical question, option order and selected option, then revisits a confirmed test answer using Previous.

All four scenarios completed ten-question tests at 10/10 and smaller four-question tests at 4/4. Topic state isolation, direct refresh, back navigation, full read-only fallback with JavaScript disabled, and the actual lazy Python compiler passed. No page errors, horizontal overflow or public database reads were observed. Mobile light/dark feedback and desktop restored-answer screenshots were manually reviewed. See browser-checks.json and the PNGs alongside this review.

The single topic directory Lighthouse audit reports performance 98, accessibility 100, SEO 100 and best practices 96. These are lab results for that URL, not field INP, whole-site performance or ranking proof. Final workflow status is recorded in build-receipt.json. No live deployment is implied by this artifact-only build.

## Publication

Published on 3 December 2026 after Mahad explicitly requested "kr do publish". Successful deployment run 47082929688 deployed the exact reviewed artifact from run 47078495387. The custom domain reports application revision 838adcea3260ae45165c3e9b2787e5c0abd0816d.

Read-only live browser checks passed four topics: Class 11 Computer Science, bilingual DIT Networks, Class 11 Mathematics and DIT semester 2 Mathematics, across mobile light and desktop dark. Each verifies one question, wrong/right feedback, selected answers after refresh, Previous preserving the selected wrong answer and feedback, and leaving/returning to the topic preserving the current confirmed answer. The Computer Science scenario also verifies shuffled option order and selection after refresh, returning to a confirmed test question, and Clear saved progress. No page errors, horizontal overflow or public database reads were observed. Live English/mobile and Urdu/desktop screenshots were manually inspected.

Reproduce with EXPECTED_REVISION=838adcea3260ae45165c3e9b2787e5c0abd0816d node scripts/verify-mcq-progress-live.mjs. Receipts and screenshots are in live/ and deployment-receipt.json.
