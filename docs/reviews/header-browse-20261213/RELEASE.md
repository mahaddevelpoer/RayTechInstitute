# Browse-first header release, 13 December 2026

Mahad explicitly requested implementation, further improvement and publication. The Explore panel now offers Browse, Search and More tabs. A bounded class/semester selector changes the Notes, MCQ, Past Paper and class-overview destinations. Existing class context is inferred from the page URL. The five primary navigation destinations and 77px header stay fixed; no book catalogue is imported.

The release is based on the exact live application revision 838adcea3260ae45165c3e9b2787e5c0abd0816d. Only header components/styles, their shared layout import, navigation checks and related product rules change. Academic content from the separate authoring branch is preserved there and is not part of this deployment.

Local checks: 14 navigation/branding/contrast/scroll tests, source lint and strict TypeScript passed. Sixteen browser scenarios passed across mobile, tablet, desktop, landscape and both themes. Class-specific links and a real click through to the filtered MCQ directory were checked, along with URL-derived default class selection, search, focus restoration, outside dismissal, touch targets, theme restoration and viewport bounds.

Publication will use the exact successful artifact build. Record the build, deploy and live-verification receipts here before calling the release published.

Published application revision: `e7f08f696c13b3bea83747e1b5d9faf807caae57`.

- Artifact build 49109750881 succeeded.
- Main deployment [49110407825](https://github.com/mahaddevelpoer/RayTechInstitute/actions/runs/49110407825) completed successfully, including Cloudflare deployment and static-delivery/compiler-isolation verification. Firebase deployment was skipped as configured.
- The public custom-domain `/deployment.json` returned the exact application revision above, built at `2026-12-13T12:43:45.932Z`, and the matching workflow URL on 13 December 2026.
- The independent local 16-scenario actual-component browser suite passed before publication. The additional custom-domain browser suite did not finish: Windows Chrome reported QUIC/connection-reset errors, and the in-app browser also reported `ERR_QUIC_PROTOCOL_ERROR`. These are recorded as incomplete live visual verification, not passing tests. No browser security or network protections were changed.

The application is published. This documentation-only follow-up is saved on the release branch without another production deployment.
