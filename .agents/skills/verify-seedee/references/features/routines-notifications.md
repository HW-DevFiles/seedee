# Routines and internal notifications

## Sub-features

- Weekly planning/monthly evidence review schedules, timezone, due processing, coalesced catch-up and pause.
- Review/failure/overdue/milestone notifications and persistent mark-all-read.

## How to get to it (user POV)

Crew → Workflows & routines to enable, run due or pause routines. Notifications is a workspace link; Clear the unread queue marks the saved notices as read.

## Driving it with control-seedee

1. Save weekly_planning with America/New_York. Reload and inspect cadence, timezone, next due and enabled state in Saved routines. Reject an invalid timezone without replacing the valid schedule.
2. Run due routines twice; compare saved occurrence/task/notification counts and next due. When due, a given occurrence appears once. When not due, both runs should create nothing: report future catch-up as SKIP, not a pass.
3. Pause the saved routine, reload and verify paused; due processing cannot create new work for it. Repeat with monthly_evidence_review if cadence behavior is in scope.
4. Produce a review-ready run as in crew-review. Notifications should contain one awaiting-review event; repeated growth refresh/run reads must not duplicate it. Mark all as read, reload and verify every existing notice is Read. An empty queue shows its empty state. Capture unread trigger/read end state and count comparisons.

## Gotchas

No email or push is sent. Do not edit the clock/database to call a future due path covered. Overdue, failed and coalesced catch-up paths need matching real fixture timing; name unmet timing conditions.
