# Onboarding and proposal acceptance

## Sub-features

- Multiple creative practices and saved goals/capacity/timezone.
- Deterministic proposal, editable draft, explicit one-time acceptance and generated offers/roles.

## How to get to it (user POV)

From the fresh overview click Describe your creative practice. Save practice & goals, then review the draft at `/app/onboarding/review`. Generate agency draft, refine it, and explicitly accept it using Make this your starting point.

## Driving it with control-seedee

1. Before saving, open review: Generate a draft explains `Save your creative practice and goals first.` and acceptance is disabled.
2. On onboarding choose designer (also exercise a second practice when relevant), working name `Verification Studio`, work `Brand design`, buyer `Independent makers`, goal `A sustainable studio`, capacity 25. Submit Save practice & goals. Reload and sign out/in: buyer, checked practices and capacity must persist. Agency is still unavailable before acceptance.
3. Generate agency draft, reload and inspect three illustrative offers. Generate again unchanged: proposal content should remain deterministic. Refine Agency name, Positioning and Intended buyer; save/reload and verify edits.
4. Accept with the rendered confirmation checkbox. Reload: `Your agency is already active.` must replace the acceptance opportunity. Agency has exactly three package rows; Crew shows seven simulated roles. Overview completed projects stays zero and Growth earned revenue stays Unknown.
5. Required blank buyer or out-of-range capacity must not save. Capture trigger/status and persisted values; never count generating alone as creating an agency.

## Gotchas

Seven supported disciplines plus other are visible; no live AI request occurs. Acceptance is the write boundary. A saved draft is not an active agency and creates no traction. Capacity is human time, not simulated role count.
