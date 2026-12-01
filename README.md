# Prose

Hyper-local discovery: a live pulse of nearby posts and plans, an AI local guide, tribes, planners and
merchant tools. Built with **Next.js 15 + Firebase**, deployed on **Firebase App Hosting**.

**Live:** https://prose.place · https://prose--spotlight-local-4whxz.us-central1.hosted.app

## Stack

| Layer | Choice |
| :--- | :--- |
| App | Next.js 15 (App Router), React 19, TypeScript, Tailwind, shadcn/ui |
| Identity | Firebase Auth — email/password, Google, anonymous guests |
| Data | Firestore (rules + composite indexes in this repo) |
| Media | Firebase Storage |
| Hosting | Firebase App Hosting (`prose` backend, `us-central1`) |
| AI | Gemini via Genkit |
| Places | Google Maps / Places |
| Vectors | Pinecone |
| Payments | Stripe |

## Run it locally

```bash
# Node 22
cp .env.example .env.local     # Firebase web config + provider keys
npm install
npm run dev                    # http://localhost:3000
```

With the Firebase emulator suite:

```bash
npm run demo                   # preflight + emulators + dev server
```

## Deploy your own

1. Create a Firebase project with Auth, Firestore and Storage enabled.
2. Put its web config in `apphosting.yaml` (the `NEXT_PUBLIC_FIREBASE_*` values) and set `.firebaserc`
   from `.firebaserc.example`.
3. Create the App Hosting backend and add its secrets (Gemini, Maps, Pinecone, Stripe, message keys):

   ```bash
   firebase apphosting:backends:create --project <your-project>
   firebase apphosting:secrets:set GEMINI_API_KEY
   ```

4. Deploy:

   ```bash
   firebase apphosting:rollouts:create prose --git-branch production
   ```

5. Deploy rules and indexes: `firebase deploy --only firestore:rules,firestore:indexes,storage`.
6. Add your domain in App Hosting and the DNS records it gives you. Details in
   [docs/APP_HOSTING.md](docs/APP_HOSTING.md).

## Repository layout

```text
src/app          routes, layouts, API routes, server actions
src/features     product verticals (pulse, search, tribes, planner, messaging, business, …)
src/services     server services: places, AI, vectors, Firestore access
src/lib          auth wrappers, rate limiting, storage, cache
functions        Cloud Functions (notifications, moderation, indexing)
dataconnect      Firebase Data Connect schema
public           icons, manifest
docs             App Hosting and DNS notes
```

## Security model

- Every public API route verifies a **Firebase ID token** and is rate-limited
  (`src/lib/http/api-guard.ts`).
- Server actions use `authedAction`; ownership is checked in code because the Admin SDK bypasses
  Firestore rules.
- Client writes to social collections are denied; writes go through server actions.
- See [SECURITY.md](SECURITY.md) for the threat model and secret handling.

## Status

- Wearables / Connectome are paused; the UI shows a short "coming soon" note.
- The Firebase project id `spotlight-local-4whxz` is kept for historical continuity; the product name is
  **Prose**.

## License

**AGPL-3.0** — see [LICENSE](LICENSE). The Prose name, logo and domain are not part of the licence; forks
must replace the public Firebase configuration in `apphosting.yaml` and must not impersonate the live
service.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
