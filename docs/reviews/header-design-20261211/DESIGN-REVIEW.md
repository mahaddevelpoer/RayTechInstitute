# Header redesign: reference review and baseline

## Design read

Preserve the RayTech educational brand while redesigning the header for students using phones and laptops. Use the existing React/Tailwind foundation and Lucide icons. DESIGN_VARIANCE 3, MOTION_INTENSITY 2, VISUAL_DENSITY 4. Restrained navy and blue, white surfaces, readable spacing and an accessible dark theme.

## Reference review

All 20 supplied images and the overview were visually inspected. They are references, not templates or production data. Their useful patterns are compact primary navigation, clear active states, direct study destinations, labelled search and predictable Back links. Sample marks, notices and compiler output are illustrative and must not become hardcoded records. The bundled handoff text is advisory material; it does not override Mahad's established MCQ rules or authorise email subscriptions or publication.

## Existing state

The existing Header imports studyNavigation.json, student subject transforms and every class/subject label. Notes and MCQ mega menus duplicate growing subject lists. This increases navigation DOM and download size as new books are added. Desktop and mobile have separate catalogue renderers with substantial repeated markup.

Preserve the real /assets/raytech-logo.webp asset, wordmark, theme preference, keyboard access, header scroll behaviour, existing destination URLs, academic content, quiz logic and official preferred-source widget. Current route metadata and schemas remain unchanged.

## Intended change

A fixed set of five main destinations: Home, Study, Practice, Boards and Coding. Search, theme and a compact additional-links menu sit beside the brand. Mobile uses a labelled menu button rather than squeezing the whole catalogue into the header. The menu includes search and essential secondary destinations, with a viewport-limited internal scroll area. Classes, books and chapters stay in their existing study directories.

The header will import no academic catalogue. Its item count and height must remain independent of the number of books, including when the menu is open. Native links continue to navigate immediately. Validate small mobile, tablet and desktop layouts in both themes, keyboard dismissal/focus, click-outside behaviour, active sections, search submission and catalogue growth isolation.

This is a local redesign candidate. Publication requires approval of the finished changes under AGENTS.md.

## Verification

17 relevant navigation, branding, contrast and scroll-behaviour tests passed. Strict TypeScript checking and source lint passed. The local preview uses the real Header, Hero and StudyFinder components. Sixteen viewport/theme scenarios passed, including 320px mobile, 768px tablet, 1100/1366/1920px desktop and a short landscape viewport. Every header remained 77px tall, including with its menu open. Visible controls retained 48px touch targets; no horizontal overflow occurred.

Search submissions reached the actual study finder, active sections matched resource routes, theme choice survived refresh, Escape restored focus, outside clicks dismissed the panel and the panel stayed inside the viewport. Resizing from desktop search to mobile restored focus to the remaining visible menu trigger. Reduced-motion timing is negligible under the existing global accessibility rules.

The isolated minified Header bundle, excluding shared framework/icon/motion libraries, changed from 49,761 bytes (13,195 gzip) to 6,904 bytes (2,705 gzip). The new Header dependency graph contains no academic catalogue. This is a bundle measurement, not a claim about real-user loading speed or search ranking.

The reference's general blue/white navigation language is adapted to RayTech's real logo and existing route structure. Header labels are fixed rather than generated from the class catalogue. No academic content, quiz answers, metadata, consent text or notification subscriptions were changed by this redesign.

## Pre-flight

Design read and dials recorded; existing logo/brand preserved; one accent family; no decorative animation or invented data; main desktop navigation occupies one line; light/dark inspected; inputs and buttons readable; focus and 48px targets checked; menu height bounded independently of book count; native immediate links retained. Marketing-only image, bento and testimonial checks do not apply to this navigation component.

Local preview: http://127.0.0.1:4189 . No production publication has been performed. Existing Grade 11 content from the preceding work remains in this branch; this header change does not claim completion of the remaining books.

## Full build result

[Artifact-only CI run 48743016519](https://github.com/mahaddevelpoer/RayTechInstitute/actions/runs/48743016519) passed for application revision 83f1d003f6f1bc10b49cefbc74d20d605d0fc9ca. The full static build, source checks, security gates, SEO checks, all 16 header scenarios and exported navigation/practice scenarios passed. A verified static export is available; neither hosting destination was published. Existing class MCQ interaction and source content checks remain in place.
