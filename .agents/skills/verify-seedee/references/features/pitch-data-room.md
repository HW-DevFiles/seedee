# Private pitch, evidence and export packs

## Sub-features

- Evidence-selected deterministic pitch drafts, editable private versions, claim references and unresolved placeholders.
- Safe evidence metadata, checklist statuses and immutable private Markdown/CSV export snapshots.

## How to get to it (user POV)

Investor preparation → Pitch builder; select saved facts and Generate private pitch draft, then edit. Data room & export holds evidence/checklist forms, export selection and download links.

## Driving it with control-seedee

1. Select available computed facts, generate a private draft and reload. Inspect Claim references/source dates and [Evidence needed] gaps. Generate another version, edit the current narrative with a distinctive sentence and preserve a gap placeholder. Save/reload: edit remains; superseded drafts are not offered as current export pitch choices.
2. Data room: save customers evidence `Proof survey`, notes `Owner summary`, HTTPS reference `https://example.test/survey`, origin user_entered, as-of 2026-10-31, owner_attested. Reload. No remote document is fetched. Externally_reviewed without supporting reviewer/date/evidence must be rejected.
3. Save customers checklist owner_attested with that reference. Reload and inspect the table. Use not_applicable_with_reason only with an explicit gap reason.
4. Select readiness snapshot(s), one forecast for CSV, evidence and current pitch. Create export snapshot; download both Markdown pack and CSV from the saved row. Inspect actual files in the evidence directory: title, versions, unknowns, risks, origin and selected forecast rows must match the UI. Reload and redownload the older snapshot after a narrative edit: old export remains immutable.
5. Sign out and open the saved export URL: private content must be denied. A separate owner must also be denied. For sample exports, banner/provenance must remain sample; do not relabel synthetic evidence as actuals.

## Gotchas

No upload, publishing or external document fetch exists. Export creation may reject mixed real/sample actuals; use separate packs. The driver saves downloads automatically with unique filenames. A link or successful HTTP response alone is not proof of correct file contents.
