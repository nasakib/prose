# Prose Context & State Update

This document provides context for the current state of the Prose project.

## Recent Changes
1. **PWA Enhancements & UI Polish:**
   - Ensured the default name for the PWA is "Prose" in `public/manifest.json`.
   - Updated `src/app/install-app/install-app-client.tsx` to fix unescaped entities, removed unused imports, and updated the UI for "Install App" instructions with correct OS/Browser detection.
   
2. **Sidebar Updates:**
   - In `src/components/sidebar.tsx`, options were made larger (`text-base h-12 w-full justify-start rounded-xl`) for easier navigation and intuitive scrolling.
   - Added a highly visible "Get the App" (Install Prose) section at the bottom of the sidebar to encourage PWA adoption.

3. **Pulse & Planner Resizing:**
   - In `src/features/pulse/components/pulse-page.tsx`, the pulse component max-width was expanded for desktop (`max-w-4xl lg:max-w-5xl`).
   - In `src/features/planner/components/planner-page.tsx`, the `CardFooter` buttons were updated to wrap properly (`flex flex-col sm:flex-row flex-wrap gap-3`), resolving overlap and overflow issues on generated plan pages on mobile devices.

4. **Economics Logic & Stability:**
   - In `src/services/server/social/economics.ts`, updated type definitions by removing `any` to ensure strict TS standard compliance.
   - The credit system uses secure Firebase Transactions to maintain ACID compliance and is guarded by HMAC hashing to prevent ledger tampering. All 109 tests currently pass.

## Current Architecture
- **Framework:** Next.js 15 (App Router).
- **Styling:** Tailwind CSS + custom components (Radix/Lucide).
- **Backend/Auth:** Firebase Auth, Firestore, Firebase Storage.
- **Microtransactions:** Custom ledger-based credit system handling "Smart Tab" subsidies and business ad credits.
