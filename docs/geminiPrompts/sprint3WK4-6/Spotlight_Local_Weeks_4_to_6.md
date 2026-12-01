# Prose: Antigravity Sprint (Weeks 4-6)

**Engineering Directive (Apply to all prompts):**
- Write simple, clean, modular, and bulletproof code.
- Adhere strictly to the project's TypeScript interfaces and Tailwind conventions (`cn()`, design system).
- Anticipate potential edge cases (e.g., missing data, network failures) and handle them gracefully.
- Ensure all new logic is highly cohesive and loosely coupled to accommodate future changes.

**Deployment & Verification Protocol (Apply to all prompts):**
Execute the deployment sequence (`git checkout production`, `git merge master`, `git push origin production`). Monitor the GitHub Actions pipeline for Firebase App Hosting. If the build or deployment fails, autonomously diagnose the error logs, fix any build/type errors, and push patch commits until a successful deployment is verified.

---

## Week 4: The Physics Layer (Advanced Geolocation & Mapping)
*Focus: Transitioning from basic text-matching to battery-efficient, real-world spatial awareness.*

### Day 22: OS-Level Geofence Hooks
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/shared/hooks/use-location.ts @src/lib/geohash.ts Design a bulletproof custom hook for battery-efficient background location tracking. Instead of aggressive GPS polling, implement logic to register OS-level geofence transitions (entering/exiting a 2-mile radius). Ensure it degrades gracefully if location permissions are denied. Execute Deployment Protocol.

### Day 23: Map UI Overhaul
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/search/map-view.tsx @src/components/ Update the `@react-google-maps/api` integration. Apply a strict dark-mode JSON theme to the map instance. Create a custom, accessible Map Marker component using the global design system (subtle borders, themePalette) to display `social_posts` and `businesses`. Execute Deployment Protocol.

### Day 24: Spatial Indexing Optimization
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/services/server/social/posts-queries.ts @src/lib/pinecone.ts Optimize the vector search queries. Implement a Pinecone metadata filter that strictly bounds the semantic search results within the user's current geohash and a dynamic radius (e.g., 5 miles). Ensure the query handles empty result sets cleanly. Execute Deployment Protocol.

### Day 25: Local Event Creation Flow
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/events/ @src/lib/types.ts Build the UI forms for creating a Local Event. Include inputs for precise geolocation, start/end timestamps, and capacity limits. Use optimistic UI updates and handle form validation rigorously before submitting to the server action. Execute Deployment Protocol.

### Day 26: Event RSVP State Machine
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/app/actions/events.ts @src/services/firestore/ Refactor the Event RSVP backend logic. Implement a strict state machine and use Firestore Transactions to prevent race conditions when a user RSVPs to an event with a hard capacity limit. Return clear, typed error messages for edge cases. Execute Deployment Protocol.

### Day 27: Proximity Push Notifications
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @functions/index.ts @src/services/commerce/ads.ts Write a Firebase Cloud Function that triggers when a user's location document updates. If the user's new geohash overlaps with an active, high-tier Ad Campaign or a Saved Spot, send a localized FCM push notification. Implement a 24-hour cooldown per user to prevent spam. Execute Deployment Protocol.

### Day 28: Location Privacy Dashboard
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/app/settings/privacy.tsx @src/lib/types.ts Create a Privacy Settings client component. Build a clean toggle UI allowing users to switch between "Exact Location", "Approximate Location" (City-level geohash), and "Offline/Hidden". Ensure these toggles update the `users` Firestore document and immediately reflect in the app's state. Execute Deployment Protocol.

---

## Week 5: The Brain (Babel Forge Data & AI Concierge)
*Focus: Aggregating local demand signals and deploying AI for tribe discovery.*

### Day 29: Demand Signal Aggregation
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @functions/scripts/demand-aggregator.ts @src/lib/collections.ts Write a Cloud Function cron job that runs nightly. It must securely aggregate anonymized search queries and ad clicks from the `demand_signals` collection into summarized "Local Trends" documents grouped by city-level geohashes. Execute Deployment Protocol.

### Day 30: AI Concierge Genkit Endpoint
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/app/ai-concierge/actions.ts @src/lib/pinecone.ts Build a server action utilizing Firebase Genkit (gemini-1.5-pro). The AI must take a user's natural language query, run a vector search against local `businesses` and `events`, and return a structured, context-aware recommendation. Strictly limit the AI's context to local data to prevent hallucinations. Execute Deployment Protocol.

### Day 31: AI Concierge Chat UI
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/ai-concierge/chat-interface.tsx @src/components/ Scaffold the chat interface for the AI Discovery Assistant. Include typing indicators, smooth auto-scrolling, and interactive "Suggestion Chips" based on the user's current city. Ensure the UI handles streamed responses cleanly. Execute Deployment Protocol.

### Day 32: Tribe Hubs UI
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/tribes/ @src/app/tribes/ Build the client UI for the Tribe Control Boards. Design a clean, high-contrast layout for localized, anonymous discussion threads. Use the established design system (`rounded-2xl`, subtle borders). Ensure the UI accommodates a pinned "AI Moderator" message at the top. Execute Deployment Protocol.

### Day 33: Automated Tribe Governance
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @functions/index.ts @src/lib/genkit/ Write a Cloud Function triggered `onDocumentCreated` in the `tribes` collection. Use Genkit to evaluate the text against a strict safety and relevance prompt. If flagged, automatically hide the post and log it to the Moderation Dashboard for human review. Execute Deployment Protocol.

### Day 34: Babel Forge Data Export API
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/app/api/babel-forge/route.ts @src/lib/server-auth.ts Create a secure REST endpoint for the Babel Forge research integration. Authenticate via a specialized API key. The endpoint must efficiently stream anonymized, aggregated demographic and spatial trend data (from Day 29) out of Firestore for external AI macroeconomic analysis. Execute Deployment Protocol.

### Day 35: Local Metrics Visualizer
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/business/local-metrics.tsx @src/components/ Use Recharts to build a data visualization component for the business dashboard. It should dynamically fetch the "Local Trends" documents and display a clean, interactive heat map or bar chart showing peak activity times in their specific geohash. Execute Deployment Protocol.

---

## Week 6: The Network (Influencer Tooling & E2E Messaging)
*Focus: Securing peer-to-peer communication and building the B2B acquisition pipeline.*

### Day 36: E2E Encryption Utility
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/lib/encryption.ts @src/lib/types.ts Bulletproof the Web Crypto API AES-GCM encryption utility. Implement strict payload typing and robust error handling for missing keys or malformed ciphertexts. Write a lightweight wrapper to encrypt/decrypt `chat_threads` messages transparently before they hit Firestore. Execute Deployment Protocol.

### Day 37: Encrypted Messaging UI
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/messaging/ @src/app/messages/ Build the real-time chat UI. Implement the `chat_threads` Firestore listeners. Crucially, add visual indicators (like a lock icon and dynamic status text) that clearly communicate to the user when a message is successfully decrypted client-side via the `encryption.ts` utility. Execute Deployment Protocol.

### Day 38: Verified Influencer Profiles
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/profile/ @src/app/users/[id]/ Update the user profile architecture to support a "Verified Creator" tier. If the `user` document contains a verification flag, render a distinct UI layout featuring a custom badge, highlighted tribe links, and an expanded portfolio section. Keep the design elegant and not cluttered. Execute Deployment Protocol.

### Day 39: B2B Conversion Analytics
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/services/commerce/ads.ts @src/app/actions/business.ts Write the backend logic to calculate Ad Campaign ROI. Aggregate views, clicks, and physical geofence conversions into a single cohesive metric object. Ensure this aggregation utilizes Firestore `count()` queries where possible to minimize read costs. Execute Deployment Protocol.

### Day 40: Creator Affiliate System
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/services/commerce/transactions.ts @functions/index.ts Build an affiliate tracking mechanism. When a new business registers or purchases an ad campaign using an influencer's unique referral code, execute a Firestore Transaction to safely credit the influencer's `transactions` ledger with a percentage of the spent credits. Execute Deployment Protocol.

### Day 41: End-to-End E-Commerce Tests
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @tests/e2e/ @src/services/commerce/ Write a comprehensive suite of tests (Playwright or Vitest) specifically targeting the Ad Creation and dynamic pricing engine. Simulate multiple competing campaigns in the same geohash and verify that the 1x-5x multiplier calculates exactly as expected without race conditions. Execute Deployment Protocol.

### Day 42: Production Load Audit
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @firebase.json @firestore.indexes.json Analyze the entire repository for missing composite indexes based on the complex queries written over the last 6 weeks (specifically targeting geohashes + timestamps). Generate the exact `firestore.indexes.json` required to prevent production query failures under load. Execute Deployment Protocol.
