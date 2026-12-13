# RayTech product rules

Rules explicitly agreed with Mahad. Future product rules should be added here with their scope and agreement date.

## MCQ selection and feedback, 3 December 2026

Applies to every public class MCQ bank and topic practice test, including every current and future grade, board, subject and DIT book. Use the shared `MCQAnswerChoices` component rather than implementing class-specific behavior.

1. Show exactly one interactive question at a time in both the default topic practice and tests. Replace that question in the same area when the student chooses Next or Previous. Display selectable, keyboard-accessible radio options directly; a separate test is optional.
2. Selecting an option does not reveal correctness. Students can change their selection before confirmation.
3. Show an **OK** button for each question. Disable it until an option is selected and the control is ready.
4. On OK, a correct selected option becomes **green**.
5. On OK, a wrong selected option becomes **red**, and the correct option becomes **green** at the same time.
6. Include visible Correct/Incorrect labels and an announced result, so feedback does not depend on color alone. Both light and dark themes must remain readable, with touch targets at least 48px.
7. Keep the question visible after confirmation. Do not automatically advance. Confirmed answers are locked for that attempt; a new test resets selections and feedback.
8. In both topic practice and tests, enable Next question/View result only after OK. Previous remains available after the first question. Score confirmed answers once and preserve selections and green/red feedback when moving back and forward. Results offer a one-question-at-a-time review, not a long scrolling question list.
9. Temporarily save progress on the same browser/device using localStorage, expiring after 24 hours without activity. Save the current question, selected options, confirmations and shuffled test seed. Refresh and topic navigation must restore the same state and shuffled option order. Keep topics isolated, invalidate progress if questions change, offer Clear saved progress, and continue in memory if storage is unavailable. No account or server storage is required.
10. Keep a read-only answer fallback when JavaScript is unavailable. PDFs remain printable, static MCQs and answer keys.

Secure live competitions and server-graded assessments retain their existing answer-release/access rules; public practice styling must never disclose their private keys early.

## Fixed-size public header, 11 December 2026

Mahad requires the header to remain compact as new books and classes are added. Keep the main navigation task-based and fixed in size: Home, Study, Practice, Boards and Coding. Do not generate header dropdowns from class, subject, book, chapter or MCQ catalogues. New academic resources belong in their study directories and search results.

The public header must not import the academic catalogue. Keep its height independent of book count, including while its compact menu is open. Limit the menu to the viewport with internal scrolling, preserve the real logo and theme choice, use native immediate navigation, and retain keyboard focus, Escape and click-outside dismissal. Search should lead to the existing study finder. Main resources remain open to guests.

### Browse-first refinement, 13 December 2026

Mahad requested more than direct search. The bounded Explore panel may offer a small, fixed set of featured class/semester choices and four resource shortcuts. New books must not expand this set automatically. Keep Browse, Search and More in separate accessible tabs and link class/resource choices to the existing filtered study finder. Header height and panel viewport limits remain unchanged.
