# HelloBooks — Login & Signup Test Plan

## Executive Summary

Target: https://dev.hellobooks.ai/
Scope: Login and Signup (Onboarding) flows: happy paths, validations, error handling, and post-signup onboarding redirect.

Goals:
- Map primary user journeys for Signup and Login.
- Provide 25+ test cases (balanced across Login & Signup).
- Implement a Playwright-based automation suite (POM) with stable waits and basic retry strategy.

Assumptions
- Tests start from a fresh browser state.
- OTP/email verification may be required; tests include a mock/seam approach (see README).
- Tests will run against Chromium by default.
- Test data uses unique emails of form `qa.automation+<timestamp>@example.com`.

## Flows Mapped

1) Signup flow
- Visit /register
- Fill First Name, Last Name, Email, Password, Confirm Password
- Accept Terms & Conditions
- Click Sign Up
- (Optional) Email/OTP verification
- First-login / onboarding redirect (organization setup) or dashboard

2) Login flow
- Visit /login
- Enter Email + Password
- Click Sign In
- Successful login redirects to dashboard/onboarding
- Support for Google SSO (not automated)

## High-level Test Suites
- Signup (P1/P2) — 14 tests
- Login (P1/P2/P3) — 11 tests

---

## Test Cases (25)

Columns: ID | Suite | Title | Pre-req/Test Data | Steps | Expected Result | Priority | Type | Status

1 | Signup | Signup — Happy Path | none; email: qa.automation+<ts>@example.com | 1. Go to /register 2. Fill valid FN/LN/email/password/confirm 3. Accept T&C 4. Click Sign Up 5. Complete OTP (mock or via disposable inbox) | Account created; onboarding screen or dashboard visible | P1 | Positive | Not Run

2 | Signup | Required Field Validation | none | 1. Go to /register 2. Leave email and password empty 3. Click Sign Up | Inline field-level errors shown for required fields; sign up blocked | P1 | Negative | Not Run

3 | Signup | Invalid Email Format | none | Enter `foo@bar` as email and submit | Inline "invalid email" message; blocked | P1 | Negative | Not Run

4 | Signup | Weak Password Rejected | none | Password `abc123` and submit | Password policy message; submit blocked | P1 | Negative | Not Run

5 | Signup | Duplicate Email Handling | Pre-req: existing account created in test | Try to sign up again with same email | Error shown: "email already registered" | P2 | Negative | Not Run

6 | Signup | Password Masking & Toggle | none | Fill password; verify input type is password; click "Show password" | Password masked by default; toggles to visible when clicked | P1 | Positive | Not Run

7 | Signup | Confirm Password Mismatch | none | Enter different Confirm Password | Inline error shown; submit blocked | P1 | Negative | Not Run

8 | Signup | Oversized Input (Name) | none | Enter 512-char name and submit | Client/server validation; graceful message or truncation | P2 | Negative | Not Run

9 | Signup | XSS in Name Field | none | Enter `<script>alert(1)</script>` in name field and submit | Input sanitized; no script executes | P2 | Negative | Not Run

10 | Signup | Terms & Conditions Required | none | Fill all but do not check T&C; submit | Submit blocked; message to accept T&C | P1 | Negative | Not Run

11 | Signup | Show Password for Confirm Field | none | Use show confirm-password toggle | Confirm password visibility toggles | P2 | Positive | Not Run

12 | Signup | Redirect after Signup | none | Complete signup | Redirect to onboarding wizard or dashboard; first-login state shown | P2 | Positive | Not Run

13 | Signup | Google SSO Button Presence | none | Visit /register | "Continue with Google" button present | P3 | Positive | Not Run

14 | Signup | Email Verification Seam | none | Use mock OTP seam (env variable) | Tests bypass OTP to reach post-verification steps | P2 | Positive | Not Run

15 | Login | Login — Happy Path | Pre-req: valid account | Go to /login; enter valid creds; Sign In | Redirect to dashboard/onboarding; profile visible | P1 | Positive | Not Run

16 | Login | Wrong Password | Pre-req: valid email | Enter valid email and wrong password | Error: invalid credentials; no session | P1 | Negative | Not Run

17 | Login | Unregistered Email | none | Enter random email + password | Error: unregistered email; no session | P1 | Negative | Not Run

18 | Login | Forgot Password Link Presence | none | Visit /login | "Forgot Password?" link present and navigates accordingly | P2 | Positive | Not Run

19 | Login | Remember Me Persistence | If checkbox present | Login with Remember Me checked; reload | Session persists; on logout cleared | P2 | Positive | Not Run

20 | Login | Logout & Session Invalidation | Pre-req: logged in | Click logout | Session cleared; protected pages redirect to login | P1 | Positive | Not Run

21 | Login | Rate Limiting / Lockout (Exploratory) | none | Rapid failed attempts | Observe throttle/lockout; document behavior | P3 | Negative | Not Run

22 | Login | Password Field Clipboard Prevention | none | Try copying password from masked field | Copy prevented if policy requires; else document behavior | P3 | Security | Not Run

23 | Onboarding | Required Fields in Wizard | Pre-req: newly signed up | Proceed through onboarding wizard; leave required field empty | Inline validation; cannot proceed | P2 | Negative | Not Run

24 | Onboarding | Navigation Between Steps | Pre-req: onboarding wizard present | Use Back/Next; verify state persisted | Data persisted between steps; can navigate | P3 | Positive | Not Run

25 | Onboarding | Save & Resume (If present) | Pre-req: onboarding wizard present | Save progress and return later | Progress resumed | P3 | Positive | Not Run

---

## Test Data & OTP Strategy

- Emails: `qa.automation+<timestamp>@example.com` (use timestamp in tests)
- OTP:
  - Preferred: use disposable inbox service (MailSlurp) to fetch OTP programmatically.
  - Alternate seam: set `OTP_MODE=mock` in `.env` which the test reads and bypasses OTP UI by submitting a known OTP or calling post-verification API (documented in README).
  - Manual: specify OTP via `OTP_OVERRIDE` env var for interactive runs.

## Reporting & Artifacts
- Playwright HTML reporter (configured in `playwright.config.ts`) — open `playwright-report/index.html` after runs.
- Screenshots and traces captured on failure (`trace: on-first-retry` enabled in config).

## Priority & Test Execution Guidance
- Run P1 tests first in parallel on Chromium.
- Use unique email namespace to avoid collisions.
- Clean up: tests namespace users by timestamp; if env provides user deletion API, include cleanup (not implemented here).

## Next Steps
- Implement MailSlurp integration for OTP retrieval.
- Add CI job (GitHub Actions) to run tests on each PR.

---

Document prepared for devs and QA. See `README.md` for how to run the automated suite and OTP seam details.
