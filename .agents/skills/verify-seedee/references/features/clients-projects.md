# Clients, project scopes and closeout

## Sub-features

- Create/edit/archive/restore clients and economic groups; project search, stages and task/workflow links.
- Internal delivery record and separate recognized revenue, receipts, costs and founder labor closeout.

## How to get to it (user POV)

Projects → Clients → Add a client. Back on Projects use Start a project, then open its row. Project detail contains stage, workflow, task, delivery, closeout and archive forms.

## Driving it with control-seedee

1. Save client `Proof Client` with economic group `proof-group`; reload, open it and edit notes. Save project `Proof Delivery`, client Proof Client, brief `Identity package`; reload and open its row. Verify the linked client history.
2. Archive the client after confirmation; existing project history remains but new project Client options omit it. Restore and confirm the option returns. Capture both states.
3. On project, apply Creative delivery in Use a repeatable process. Verify six steps Brief → Plan → Draft → Human review → Delivery recorded → Closeout. Follow [crew review](crew-review.md) to complete dependencies; premature project completion must be refused.
4. Record internal delivery with date `2026-11-20` and a distinctive note. After human gates, move the project to completed; earned revenue and collections stay Unknown until closeout.
5. Record closeout: recognized revenue 1800.00, collected cash 900.00, delivery cost 250.00, founder labor 14, included_in_overhead, one_off. Reload; correct cash to 1200.00. Refresh Growth twice: exactly one completed project, $1,800 earned and $1,200 collections. Check records after sign-out/in. Archive only a disposable project with confirmation; history remains.

## Gotchas

A completed project is not a payment; delivery is internal and sends nothing. Client economic groups affect repeat-customer evidence. Date inputs use ISO dates. Do not bypass outstanding workflow gates or directly manufacture closeout rows.
