# Contributing

## Setup

```bash
# Node 22
cp .env.example .env.local
npm install
npm run dev
```

Use the Firebase emulators (`npm run demo`) if you do not have a project.

## Before opening a PR

```bash
npx tsc --noEmit
npx vitest run
npm run lint
npm audit --omit=dev --audit-level=critical
```

## Conventions

- **Server actions** use `authedAction`; the verified `uid` is the only trusted identity. Check ownership
  for anything acting on behalf of a user or business.
- **API routes** use `requireUid` + `enforceRateLimit` and `apiErrorResponse`.
- **Logging**: `createLogger(scope)` from `src/lib/logger.ts`; never log tokens, emails or full uids.
- **Docs**: update `ARCHITECTURE.md` when a boundary changes.
- **Commits**: conventional prefixes (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`).

## License

By contributing you agree that your contribution is licensed under **AGPL-3.0**.
