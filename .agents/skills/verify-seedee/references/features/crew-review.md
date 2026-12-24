# Crew tasks, runs and artifact review

## Sub-features

- Seven simulated role boundaries; task priority/assignment/dependencies and transition history.
- Queued/resumable simulation, provenance, revisions, approval, failure recovery and cancellation.

## How to get to it (user POV)

Crew shows roles, Work queue and Crew runs. Open a task from the queue or project detail, Queue demo run, then Open run. Run or resume simulation processes deterministic steps; artifact review actions are on the run page.

## Driving it with control-seedee

1. On a project with Creative delivery, open Plan before Brief completes: Queue demo run must be blocked by prerequisites. A Human review → done transition must also be refused early.
2. Open Brief, Queue demo run, then follow Open run and Run or resume simulation. Inspect persisted steps, provider/template/input provenance and reviewable draft. Reload: history/output persists without duplicate artifacts.
3. Fill What should change? and Request revision. Follow the rendered revision link; run it and verify incremented revision/supersession. Check approval confirmation then Approve artifact. The task becomes done, but delivery remains unrecorded.
4. Run/approve Plan and Draft in order. Move Human review through in_progress → awaiting_review → done. Delivery recorded and Closeout must refuse done before their corresponding project facts exist.
5. Queue a separate disposable run, confirm Cancel run and reload. State remains cancelled; run/resume, approval and revision are disabled and no fabricated requested-revision link appears. If a real failed run is available, Retry run and inspect retained history; otherwise SKIP failure/retry with its missing fixture reason.
6. Add tasks Scout and Book lighting, with Book depending on Scout. Editing Scout to depend on Book must be rejected as a cycle. Capture alerts plus valid unchanged dependency DOM.

## Gotchas

Running work is an explicit action, not a background worker. Approval needs the specific artifact/version checkbox; generation does not deliver to a client. Revision, retry and cancellation have different histories. Do not force a failure using internal service calls as UI proof.
