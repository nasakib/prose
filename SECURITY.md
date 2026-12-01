# Security policy

## Reporting a vulnerability

Use GitHub's **private vulnerability reporting** (Security → Report a vulnerability) or email the maintainer
listed on the repository profile. Include a reproduction, affected commit, and impact. We aim to acknowledge
within 3 business days.

## Supported versions

Only `main` is supported.

## Secrets

- Never commit credentials. `.env*`, service-account JSON and `.firebaserc` are gitignored; tracked
  examples contain placeholders only.
- Runtime secrets live in App Hosting/Secret Manager and are referenced by name in `apphosting.yaml`.
- CI runs `gitleaks` on every push and pull request.
- If a secret reaches a commit, rotate it first, then rewrite history.

## Threat model

The main adversary is an authenticated user scripting the app.

| Control | Where |
| :--- | :--- |
| Server actions verify Firebase ID tokens and bind the uid | `src/lib/authed-action.ts`, `src/lib/server-auth.ts` |
| Business actors checked against ownership | `src/lib/actor-auth.ts` |
| API routes require a token and are rate-limited | `src/lib/http/api-guard.ts` |
| Checkout derives the payer from the token | `src/app/api/checkout/credits/route.ts` |
| Stripe webhooks require a signature in production | `src/app/api/webhooks/stripe/route.ts` |
| Uploads are token-gated and size/MIME limited | `src/app/api/media/upload/route.ts` |
| Photo proxy is host-allowlisted | `src/app/api/place-photo/route.ts` |
| Firestore rules deny client writes for social data | `firestore.rules` |

## Known limitations

- In-memory rate limiting is per instance.
- Message "encryption" uses a client-visible key; treat it as obfuscation.
- The dependency tree has known transitive high advisories (Firebase 12, genkit/opentelemetry, zod). CI gates
  on **critical** only; see the audit note in the repository history.
