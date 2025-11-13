MailSlurp Integration — Setup & Notes

1) Get an API key
- Create a MailSlurp account at https://www.mailslurp.com/ and get an API key.

2) Set env var
- Locally (zsh):
```bash
export MAILSLURP_API_KEY="your_api_key_here"
```
- Or add it to your CI secrets (GitHub Actions secret `MAILSLURP_API_KEY`).

3) Install the client

```bash
npm install --save-dev mailslurp-client
```

4) How the tests use MailSlurp
- The helper `tests/utils/mailslurp.ts` provides:
  - `createMailSlurp()` — create API client from env
  - `createInbox()` — create a disposable inbox and return its email address
  - `waitForOTP(inboxId)` — wait for incoming OTP email and extract a 4-8 digit code

- The sample test `tests/hellobooks/signup.mailslurp.spec.ts` will:
  - create an inbox, use its email address in the signup form
  - wait for the verification email and extract OTP
  - fill OTP if the UI shows an OTP input and continue

5) OTP_MODE
- The older tests use `OTP_MODE=mock` (seam) to skip verification; the MailSlurp test uses `OTP_MODE=mailSlurp`.

6) Troubleshooting
- If you see `Cannot find module 'mailslurp-client'` when running tests, run `npm install`.
- If OTP is not delivered, check spam or increase `waitForOTP` timeout in the test.
