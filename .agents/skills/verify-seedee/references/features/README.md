# Seedee feature map

Behavior inventory of the current production UI. These are instructions, not claims that every path passed. Read only the relevant area for a narrow change; run top to bottom for a broad sweep.

## Baseline preconditions

- Use the skill's isolated production launch and a passing `doctor`; define `v()` as shown in SKILL.md.
- Use a fresh owner for empty/onboarding paths. Use the isolated `demo@seedee.local` fixture for populated financials and editable synthetic records. Sign in with this run's rotated password.
- `?preview=sample` is a separate read-only tour; the seeded sample account is an editable synthetic workspace. Keep both disclosures and all unknown/assumption labels visible.
- Accepted agency is required for most write actions. Use onboarding first, or the sample fixture. Dates for actuals/readiness must be closed UTC months.
- Use snapshots for accessible labels and current refs. Do not guess IDs; follow rendered record links. Wait for status/alert and then reload to check persistence.

## Proof and skip reporting

Record UTC time, checkout/commit, doctor source/build ID, account mode, route, trigger, expected/actual end state, side-effect assertion and external evidence paths. Keep screenshots, DBs, browser profiles and logs outside Git. Cover success, validation, blocked/empty states and persistence relevant to the change. When an area has no applicable cancel action, say so rather than inventing one.

Mark each item PASS, FAIL or SKIP. A skip names the exact path and missing prerequisite (e.g. a routine not yet due), plus the closest real coverage. Never count sample-preview pixels as proof of saving, simulated output as proof of a live provider, or a screenshot as proof of a downloaded pack's contents. No outbound email, payments, publishing or live model provider exists here.

## Full sweep / account and shell

1. [Account and access](account-access.md): private-route gate, validation, sign-up/in/out and session round trip.
2. [Navigation and sample tour](navigation-sample.md): desktop/mobile shell, search, preview isolation and keyboard access.

## Agency and delivery

3. [Onboarding](onboarding.md): saved practice/goals, deterministic proposal, edit and explicit acceptance.
4. [Agency and offers](agency-offers.md): agency profile, package scope/pricing and archive.
5. [Clients and projects](clients-projects.md): client lifecycle, project scopes, delivery and closeout facts.
6. [Crew and review](crew-review.md): task dependencies, simulated runs, provenance, revision, approval and cancel.
7. [Routines and notifications](routines-notifications.md): schedule enable/process/pause, internal notices and read state.
8. [Growth](growth.md): factual metrics, milestone rules and recommendation actions.

## Private preparation and preferences

9. [Readiness and finance](readiness-finance.md): actuals, score, scenarios, capacity/cash assumptions.
10. [Equity education](equity.md): supported ownership arithmetic and unsupported boundaries.
11. [Pitch and data room](pitch-data-room.md): claims, private versions, evidence/checklist and Markdown/CSV snapshots.
12. [Settings](settings.md): timezone/currency persistence and production sample-reset boundary.
13. [Multi-surface journeys](multi-surface-journeys.md): fresh owner → delivery → evidence, sample isolation, exports and restart.

## Entry contract

Every feature file uses exactly four H2s: `Sub-features`, `How to get to it (user POV)`, `Driving it with control-seedee`, `Gotchas`.
