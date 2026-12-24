# Workspace preferences and reset boundary

## Sub-features

- Saved workspace timezone and USD currency.
- Synthetic sample reset availability boundary in production.

## How to get to it (user POV)

Choose Settings in Workspace. Workspace preferences contains timezone/currency. The synthetic sample additionally shows Reset your synthetic sample workspace.

## Driving it with control-seedee

1. On an accepted fresh agency, change Workspace timezone to Europe/London, keep USD, Save preferences. Capture trigger/status, reload and sign out/in; the saved timezone remains. Try `Invalid/Timezone`: an error must leave the stored valid value intact after reload.
2. Real owner: no synthetic reset form should be offered. Sample owner: reset form explains `Sample reset is available only in a local demo environment.` and its button is disabled. Capture both account modes and verify sample records remain after reload. No preference cancel action exists.

## Gotchas

The verification driver intentionally runs production. Successful development-only reset is unreachable here: report the production refusal as covered and the development reset as SKIP. Do not switch the server to development or force disabled controls for routine proof.
