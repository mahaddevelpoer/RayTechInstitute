# RayTech product rules

Rules explicitly agreed with Mahad. Future product rules should be added here with their scope and agreement date.

## MCQ selection and feedback, 3 December 2026

Applies to every public class MCQ bank and topic practice test, including every current and future grade, board, subject and DIT book. Use the shared `MCQAnswerChoices` component rather than implementing class-specific behavior.

1. Display selectable, keyboard-accessible radio options directly with each MCQ. Students should not have to start a separate test to select an answer in the question bank.
2. Selecting an option does not reveal correctness. Students can change their selection before confirmation.
3. Show an **OK** button for each question. Disable it until an option is selected and the control is ready.
4. On OK, a correct selected option becomes **green**.
5. On OK, a wrong selected option becomes **red**, and the correct option becomes **green** at the same time.
6. Include visible Correct/Incorrect labels and an announced result, so feedback does not depend on color alone. Both light and dark themes must remain readable, with touch targets at least 48px.
7. Keep the question visible after confirmation. Do not automatically advance. Confirmed answers are locked for that attempt; a new test resets selections and feedback.
8. In a test, enable Next question/View result only after OK. Score confirmed answers once and preserve their state when moving back and forward.
9. Keep a read-only answer fallback when JavaScript is unavailable. PDFs remain printable, static MCQs and answer keys.

Secure live competitions and server-graded assessments retain their existing answer-release/access rules; public practice styling must never disclose their private keys early.
