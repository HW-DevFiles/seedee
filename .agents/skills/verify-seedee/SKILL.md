---
name: verify-seedee
description: Launch and drive Seedee's real production web UI in an isolated fixture workspace, reject stale builds or wrong instances, and capture behavior and persistence evidence for review.
---

# Verify Seedee

Use this skill for browser verification, screenshots, and regression walkthroughs of this Next.js/React/Prisma SQLite app. No paid services or API keys are needed: the supported provider is deterministic `demo`.

## Pick a flow

Run from the repository root. `test -f .git` identifies an isolated worktree; a directory identifies the main checkout. **Both use the same isolated flow below.** Never attach to a shared localhost:3000 instance, copy a user's browser profile, or seed/reset their database.

The driver copies application inputs to an OS temporary directory, links the installed dependencies, builds with webpack, applies migrations and runs the existing Playwright fixture preparer against a private SQLite file. Fixture preparation uses development mode; the actual Next server uses production mode with public demo login disabled. It reuses `scripts/serve-browser-production.ts` for loopback HTTPS so secure session cookies and origin checks remain enabled.

Playwright (`@playwright/test`, already in the lockfile) owns a private Chromium profile and random CDP port. All UI commands use **chrome-devtools-axi** attached to that browser, under a checkout-specific session. The app's HTTPS/HTTP port pair is allocated independently. Bind failures fail launch rather than adopting a running server. One managed run per canonical checkout; different checkouts get separate builds, DBs, profiles and ports.

## Quick start

Prerequisites: the project's Node version (`.nvmrc`, Node 22.12+), npm, openssl, lsof, and `chrome-devtools-axi` on PATH.

```sh
npm ci
npx playwright install chromium
node .agents/skills/verify-seedee/control-seedee.mjs launch
node .agents/skills/verify-seedee/control-seedee.mjs doctor
node .agents/skills/verify-seedee/control-seedee.mjs open /sign-in
node .agents/skills/verify-seedee/control-seedee.mjs snapshot
```

The printed `evidence` directory contains `driver.log`, `state.json`, the private fixture DB, the browser profile and persistent console/network logs. `sample-password.txt` is a generated local synthetic credential, not an API key; use it only to sign in as `demo@seedee.local` in this run. Fresh-owner paths use normal sign-up with a unique `@example.test` address and a password of at least 12 characters. Never use the README's public demo password against the production server.

`restart` rebuilds the temporary application, retains this run's DB/browser session, and rotates the sample password. `cleanup` stops only owned app/browser/axi processes and retains evidence. After successful cleanup, archive the proof elsewhere, then remove the printed temporary directory if a completely fresh fixture is needed. A launch failure is described in `driver.log`; do not remove a `launching` lock until you have confirmed that its driver process has exited.

## Health and freshness

Run `doctor` before proof (every UI command also runs it). It rejects changed application input hashes, a changed build ID, missing/replaced driver or harness, a TLS listener owned by another process, mismatched served production JS, and a different browser endpoint. It prints the canonical checkout, build commit/time, source digest, build ID, PIDs, URL and evidence path. Source content is authoritative: a documentation-only commit can have a different HEAD without invalidating the application build. Rebuild with `restart` after app changes. No watcher or development hot reload is involved.

## Command surface

`node .agents/skills/verify-seedee/control-seedee.mjs --help` is canonical.

- Health/lifecycle: `launch`, `restart`, `doctor`, `info`, `cleanup`.
- Inspect: `snapshot`, `screenshot /tmp/proof.png`, `eval '<read-only JS>'`, `console`, `network`.
- Navigate/interact: `open /app`, `click '@fresh-ref'` or CSS, `type '<selector>' 'value'`, `press Tab`, `resize 360 800`, `scroll down`, `reload`.
- Script: `run` reads a chrome-devtools-axi script from stdin (`page.open`, `page.snapshot`, `page.click`, `page.fill`, `page.press`, `page.wait`, `page.eval`). `page` is axi's API, not a Playwright Page.

```sh
# Short alias for the examples in the feature files (current shell only).
v() { node .agents/skills/verify-seedee/control-seedee.mjs "$@"; }
v type '#email' 'review-unique@example.test'
v type '#password' 'Local review password!'
v click 'button[type="submit"]'
v screenshot /tmp/seedee-after-sign-in.png
v network
```

Downloads are saved automatically in the evidence directory with unique filenames. Screenshots capture the viewport; scroll or use several captures for long pages. Console and network logs persist between commands, include timestamps and response statuses/failures, and omit request bodies and cookies.

## Proof bar

Drive the production user path through visible controls and normal server actions. Show trigger and stable end state together in a capture sequence or recording, with timestamps/steps linking them. Include doctor output, commit/source/build identity and precise assertions. “It opens” is not proof.

Read the relevant [feature file](references/features/README.md), exercise its reachable success/error/empty/persistence paths, and verify side effects through DOM state, network responses, downloaded file contents, or reload/sign-out/sign-in/restart round trips. Use `eval` for observation, never to invoke internal handlers, mutate the database, fabricate evidence or force an unavailable action. Check console/network failures before reporting a pass. Name each unreachable path, its blocker, and the closest real path covered. A deterministic simulated crew run proves only the supported demo provider, not a live AI service.

## Driving conventions

Take a fresh snapshot before using its refs. Prefer visible accessible names/labels; use a scoped CSS selector from the rendered form when needed. Action forms have accessible titles and hidden `command` markers: `form:has(input[name="command"][value="settings.update"])` scopes a form, without modifying any hidden value. Native selects are driven by focus and keyboard; inspect the selected value afterwards. Required labels may include a decorative `*`.

Wait for observable headings, `role=status`/`role=alert`, `aria-busy=false`, or a specific value. Do not declare success from a fixed sleep or a 200 alone. Forms report `Saved. Your workspace now shows the recorded result.` on success; reload then check the saved record. Confirmation checkboxes are required for archive, approval and cancellation. Do not disable fieldsets to force blocked operations during ordinary verification.

For a full sweep, follow [the behavior index](references/features/README.md) in order, finishing with [multi-surface journeys](references/features/multi-surface-journeys.md).
