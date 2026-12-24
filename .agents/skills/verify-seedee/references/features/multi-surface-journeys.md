# Multi-surface journeys

## Sub-features

- Fresh agency → client/project → reviewed simulated delivery → closeout → growth/readiness.
- Sample/real owner separation, private downloads and persisted data across server restart.

## How to get to it (user POV)

Follow the linked area files in index order using normal Workspace navigation and record links. Keep the fresh owner credentials and returned record URLs only in external task evidence.

## Driving it with control-seedee

1. Fresh-owner journey: [account](account-access.md) → [onboarding](onboarding.md) → [offers](agency-offers.md) → [project](clients-projects.md) → [review](crew-review.md). End with separate delivery and closeout facts; refresh Growth twice, calculate readiness, draft pitch and export. Link trigger captures to final metric/file assertions.
2. Isolation: save an owned project and export URL, sign out, sign up as another owner and visit those exact URLs. Private data must be absent/denied; fresh finance stays Unknown. Explore read-only sample, return, and verify the real owner remains empty. Do not treat sample tour data as persisted actuals.
3. Restart: save a distinctive client note or agency name; record doctor/DOM evidence. `v restart`, then `v doctor`. Sign in through the UI if needed; navigate back and verify the same saved values and immutable export bytes. Rebuild identity may change; database facts must not.
4. At 360px repeat navigation and the core loop with keyboard Tab/Space/Enter. Inspect no horizontal overflow, selected navigation state, confirmations and alerts. Restore desktop size and check console/network logs for unexpected errors/off-origin requests.
5. Finish `v cleanup`; verify owned listener/browser processes are gone and proof remains outside Git.

## Gotchas

Restart rotates the synthetic sample password; read the new external sample-password.txt. New owners remain persisted in the same fixture DB. A second browser tab is not a second owner unless the first session was revoked or a separate profile is used. No live provider/outbound communications can be certified by these journeys.
