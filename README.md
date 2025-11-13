# HelloBooks QA Automation — Login & Signup

This repository contains Playwright tests and a test plan for HelloBooks (https://dev.hellobooks.ai/).

Prereqs
- Node 18+ (recommended)
- npm or yarn

Install

```bash
npm install
# or
# yarn
```

Run tests (Chromium)

```bash
npx playwright test
```

Run specific tests

```bash
npx playwright test tests/hellobooks/signup.spec.ts
```

Environment & Config
- `TEST_EXISTING_EMAIL` and `TEST_EXISTING_PASSWORD` can be set for login happy-path tests.
- OTP strategies:
  - `OTP_MODE=mock` — tests assume OTP is not required and proceed after signup.
  - `OTP_OVERRIDE=<OTP>` — provide OTP manually for a run.
  - For production-grade runs, integrate a disposable inbox (MailSlurp) and add retrieval steps.

Notes
- Tests use Page Object Model under `tests/pages/`.
- Playwright config is in `playwright.config.ts`. Reporter is HTML by default.
- Screenshots/traces are captured for failures based on Playwright config.

