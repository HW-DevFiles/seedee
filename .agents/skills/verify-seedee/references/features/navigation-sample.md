# Navigation and sample tour

## Sub-features

- Overview and workspace links; mobile Workspace menu and Skip to content.
- Searchable tables, sample preview disclosure, disabled mutations and return to real workspace.

## How to get to it (user POV)

After fresh sign-up, use Explore sample workspace. Follow the sidebar links to Projects, Crew, Growth and Investor preparation. Return to my workspace appears inside the Sample preview disclosure. On narrow screens open Workspace menu.

## Driving it with control-seedee

1. Capture the fresh empty overview, then click Explore sample workspace. Check `Sample preview disclosure` and `?preview=sample` persist when using Workspace → Projects.
2. Search projects for `absent client`: expect `No records match this search.` Search `Fern`, open Fern launch website → Review launch plan → Open artifact review. Verify `Review the launch website plan`, revision 1/unapproved and disabled Approve artifact.
3. Return to my workspace. Expect the fresh agency empty state; opening `/app/projects/sample-project` without preview must not reveal that record.
4. `v resize 360 800` sets the narrow viewport, inspect `document.documentElement.scrollWidth <= innerWidth`, press Tab then Enter on Skip to content and inspect `#main-content`. Toggle Workspace menu; verify `aria-expanded` and the selected navigation link's `aria-current=page`. Restore with `v resize 1440 1000`. Keep before/after snapshots and screenshots.

## Gotchas

`preview=sample` is read-only and distinct from `Sample workspace disclosure` on the seeded editable account. Query persistence is part of proof. Snapshot refs expire after navigation. `v resize` and `v scroll` stay attached to this run; never use the default/global axi browser session.
