# Account and access

## Sub-features

- Private-route authentication gate; fresh owner with no agency or traction.
- Required/invalid credentials, sign-up, sign-out, sign-in and saved session across reload.

## How to get to it (user POV)

Open a private workspace link while signed out. Use Create an account on Sign in, enter Your name, Email address and Password, then Create account. Sign out is in the workspace header; Sign in returns to the same owner.

## Driving it with control-seedee

1. `v open /app/projects`; snapshot must show Sign in at `/sign-in`, with no private project records.
2. Click Create an account. Fill a unique `@example.test` email, Your name `Verification Creative` and password `Local review password!`. First leave Your name empty and submit: native required validation must prevent account creation. Fill the name and submit; wait for `Welcome, Verification Creative.` and `Your agency starts with you`. Capture the filled trigger before submit and resulting empty workspace.
3. `v reload`; confirm the same welcome/empty agency state. Visit Projects using the Workspace navigation; no prior owner's records should appear.
4. Click Sign out, then `v open /app`; both must land on Sign in. Attempt Sign in with the created email and `Incorrect password!`; wait for an alert and stay signed out. Capture the alert. Then refill the email and correct password and submit; welcome returns.
5. Reload again and confirm the owner remains signed in with no fabricated agency. Capture DOM location, heading and final screenshot; inspect `v network` for auth POSTs and redirects and `v console` for errors. Sign out at the end and recheck the private-route gate. No cancel action exists in the auth form.

## Gotchas

Passwords require at least 12 characters; use unique addresses to avoid collisions. The public demo password is deliberately rejected in production. A rejected sign-in clears the uncontrolled fields: refill both email and password. There is no OAuth, verification email or email password recovery. `eval` can inspect DOM/location but should not print session cookies.
