# RayTech phase 1 | local review

## Student journeys

The local test against the December catalogue returned results for 15 of 16 sample searches. The outstanding 12th Physics query should explain its actual availability. Recheck after each catalogue import. Keep the two legacy Computer Science cards labelled as unverified archive material. Separate the RayTech study guide from original source links.

## Traffic controls

No infrastructure changes or paid services are activated by this document. Use separate staging and production configurations. Do not impose a low site-wide IP cap on class pages, PDF downloads or search crawlers.

* Competition Worker only. Configure the two Cloudflare rate limit bindings in workers/wrangler.toml. Confirm that the namespace IDs are unused and supported by the account before deployment. The initial shared-network values are 900 reads and 300 writes per ten seconds per edge location. These are trial thresholds, not a billing ceiling. Retain backend account quotas and authentication.
* Direct Supabase functions. Each warm instance has a separate replenishing POST budget. The starting capacities per ten seconds are 100 for dispatch, 90 for assignment review and 180 for voice. These are overload controls, not user identities or shared global quotas. Keep per-user reservations. Measure normal class traffic and adjust before production rollout.
* Published notices. Concurrent reads share a single upstream request per warm instance. Cache successful reads for 30 seconds, reject excess requests with 429, and back off briefly when the database is unavailable. Verify that an unpublished announcement disappears after the cache and poll interval. Do not cache admin operations.
* Check the Cloudflare zone proxy status, DDoS events and existing WAF policies separately. Static Pages and direct Supabase traffic are separate from the competition Worker. Review function invocation caps, provider spend controls and alerts with the account owner. Do not enable billing automatically.
* Before promotion, verify with local fixtures and a staging account. Test consent, parallel classroom reads, saving a quiz, moderator sign-in, and scheduled notifications. Review 429 and 503 rates by function without logging tokens or raw student input. Restore the previous Worker and individual function versions if legitimate requests are denied. Do not replay writes automatically.

## Measurement still needed

Obtain current GSC Web performance and indexing reasons plus consented GA4 active users, activation and retention. Compare two full 28-day windows by country and device. The November export cannot establish the current baseline.

## Verification

Run the traffic-guard, study-intent, competition, admin-auth and codi-cloud tests with Node 24. Run TypeScript, the competition type checks and Deno checks on changed function entry points. Use an isolated preview before a public release.
