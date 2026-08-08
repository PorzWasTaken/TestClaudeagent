# TestClaudeagent

Minimal Next.js (App Router + TypeScript) app with a login flow, dark mode, and tests.

## Run it

```bash
npm install
npm run dev
```

## Test it

```bash
npm test
```

## What's here

- `app/login` + `components/LoginForm.tsx` — a login form backed by a mock
  async `login()` call (`lib/auth.ts`).
- `components/LoginForm.test.tsx` — covers the invalid-email, short-password,
  and success paths. Every assertion on the async result uses
  `findBy*`/`waitFor` (RTL's polling queries) instead of a fixed `setTimeout`
  race, which is what usually makes a login test flaky — see the comment at
  the top of that file.
- `components/ThemeToggle.tsx` + the inline bootstrap script in
  `app/layout.tsx` — dark mode via a `data-theme` attribute on `<html>`,
  CSS variables in `app/globals.css`, persisted to `localStorage` and
  defaulting to `prefers-color-scheme` for first-time visitors, with no
  flash-of-wrong-theme on load.
- `.github/workflows/test.yml` — runs `npm test` and `npm run build` on every
  push/PR.
