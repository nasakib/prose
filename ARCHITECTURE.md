# Architecture

```text
Browser (Next.js App Router, React 19)
  │  Firebase ID token
  ├─ Firebase Auth ............ email/password, Google, anonymous guests
  ├─ Firestore ................ public feed reads; all writes via server actions
  ├─ Firebase Storage ......... media uploads
  └─ /api/* ................... checkout, media, geocode, photo proxy, webhooks
        │
Firebase App Hosting (Cloud Run)
        ├─ Next.js server .... SSR, server actions, API routes
        ├─ Gemini ............ chat + structured recommendations
        ├─ Google Maps ....... place discovery
        ├─ Pinecone .......... vector index for semantic search
        └─ Cloud Logging ..... runtime logs
```

## Identity and data

- The browser obtains a Firebase **ID token**.
- Server actions wrapped in `authedAction` verify it with the Admin SDK and pass the verified `uid` as the
  first argument. Client-supplied ids are only targets, never the acting identity.
- API routes use `src/lib/http/api-guard.ts` (`requireUid`, `enforceRateLimit`, `ApiError`).
- Firestore rules allow public reads for feed content and deny client writes for social objects; the Admin
  SDK bypasses rules by design, so ownership checks live in code.

## AI

Genkit + Gemini. The concierge streams replies and can call the place-search tool; embeddings for posts are
written to Pinecone by the indexing functions. The provider layer is deliberately thin (`src/ai`) so a
different model can be swapped in.

## Realtime

Firestore `onSnapshot` drives the feed and messages. Long polling is available through
`NEXT_PUBLIC_FIRESTORE_FORCE_LONG_POLLING` for environments that hit firebase-js-sdk streaming bugs.

## Operational notes

- App Hosting runs the app; `apphosting.yaml` is the runtime contract (env, secrets, instance sizing).
- Rate limiting is in-memory per instance. Move it to Firestore/Redis before running many instances.
- The message encryption key is exposed to the client by design; it is obfuscation, not confidentiality.
