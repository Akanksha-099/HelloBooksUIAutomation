Package.json additions and helpful commands

Add these `scripts` to your `package.json` under the top-level `scripts` object (merge with existing):

```json
"scripts": {
  "test": "npx playwright test",
  "test:ci": "npx playwright test --reporter=html",
  "test:headed": "npx playwright test --headed",
  "test:debug": "PWDEBUG=1 npx playwright test"
}
```

Install MailSlurp client (used by the sample MailSlurp tests):

```bash
npm install --save-dev mailslurp-client
```

Optional: add a convenience script to run CI-style (headless) tests locally:

```bash
npm set-script test:local "cross-env NODE_ENV=test npx playwright test"
```

(If you don't have `cross-env` installed, you can omit that part.)

Notes
- I didn't modify your existing `package.json` programmatically; please copy the scripts snippet above into your `package.json`.
- After editing, run `npm install` to ensure `mailslurp-client` is installed and available to TypeScript.
