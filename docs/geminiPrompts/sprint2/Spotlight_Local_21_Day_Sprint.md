# Prose: 21-Day Antigravity Sprint

**Engineering Directive (Apply to all prompts):**
- Write simple, clean, modular, and bulletproof code.
- Adhere strictly to the project's TypeScript interfaces and Tailwind conventions (`cn()`, design system).
- Anticipate potential edge cases (e.g., missing data, network failures) and handle them gracefully.
- Ensure all new logic is highly cohesive and loosely coupled to accommodate future changes.

**Deployment & Verification Protocol (Apply to all prompts):**
Execute the deployment sequence (`git checkout production`, `git merge master`, `git push origin production`). Monitor the GitHub Actions pipeline for Firebase App Hosting. If the build or deployment fails, autonomously diagnose the error logs, fix any build/type errors, and push patch commits until a successful deployment is verified.

---

## Week 1: Performance & Pulse Architecture

### Day 1: Dead Imports Cleanup
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/app/users/[id]/user-profile-client.tsx Remove all unused imports including CreatePost, PostCard, PublicPlanCard, and any legacy tab-related state logic. Clean up the component return statement to ensure only the new status bubble and plan card remain. Ensure the resulting component is clean and modular. Execute Deployment Protocol.

### Day 2: Cursor Pagination
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/services/server/social/posts-queries.ts @src/app/pulse/page.tsx Refactor the pulse to use cursor-based pagination. Create a bulletproof `getPostsAction` that accepts a `lastVisibleId` and handles boundary conditions. Update the Firestore query to use `.startAfter()`. Add a 'Load More' button to the UI that appends new posts seamlessly. Execute Deployment Protocol.

### Day 3: Pulse Caching Layer
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/features/pulse/ Replace the current 15-second polling interval with a robust `stale-while-revalidate` caching strategy. The pulse should only trigger a background fetch if the browser tab is focused or if the user manually triggers a refresh. Optimize for minimal Firestore reads while maintaining modularity. Execute Deployment Protocol.

### Day 4: Infinite Scroll Transition
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/pulse/pulse-page.tsx Replace the 'Load More' button with a clean `IntersectionObserver` hook. Automatically trigger the cursor-based `getPostsAction` when the user scrolls within 200px of the bottom. Ensure the scroll listener is properly debounced and detached on unmount to prevent memory leaks. Execute Deployment Protocol.

### Day 5: Ad Campaign Polish
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/pulse/ad-campaign-card.tsx Apply the global design system meticulously. Use `rounded-2xl`, subtle `border-border/20` borders, and gradient backgrounds via `themePalette`. Add a distinct UI badge displaying the campaign's tier and geographic target. Keep the markup semantic and accessible. Execute Deployment Protocol.

### Day 6: Actor Pulse Filtering
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/app/users/[id]/page.tsx @src/features/pulse/ Wire up the Profile "Posts" quick link. Create a modular, filtered pulse view that utilizes the existing `getActorPostsAction` to display only the target user's posts. Ensure the UI wrapper matches the main pulse layout without duplicating code. Execute Deployment Protocol.

### Day 7: Status Expiry Backend
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @functions/index.ts Write a bulletproof Firebase Cloud Function using the Admin SDK. Create a pub/sub cron job that runs every hour to query the `users` collection and clear the `statusMessage` field for any document where `statusUpdatedAt` is older than 24 hours. Include proper error logging. Execute Deployment Protocol.

---

## Week 2: Commerce & Social Logic

### Day 8: Business Location Extraction
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/services/commerce/ads.ts @src/features/business/ Update the ad campaign creation flow. Modify the server action to cleanly pull the business's saved latitude and longitude from the `businesses` collection to establish the ad tier radius. Handle edge cases where location data might be missing. Execute Deployment Protocol.

### Day 9: FCM Client Setup
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/shared/hooks/use-fcm.ts @functions/index.ts Set up Firebase Cloud Messaging. Generate the client-side token registration logic in a new, reusable hook. Write a corresponding Cloud Function to securely save this FCM token to the authenticated user's document in the `users` collection. Execute Deployment Protocol.

### Day 10: Dynamic Pricing Engine
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/services/commerce/ads.ts Implement dynamic pricing logic for ad campaigns. Create a pure, well-tested function that calculates a 1x-5x multiplier on the base 5-credit cost by querying the density of active, competing ad campaigns within the target geohash. Execute Deployment Protocol.

### Day 11: Moderation Dashboard UI
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/lib/types.ts @src/app/actions/reportMessage.ts Create a new Next.js client component for a tribe moderation dashboard. Fetch reported messages and build a clean table UI with functional 'Delete Message' and 'Dismiss Report' action buttons. Ensure state updates optimistically. Execute Deployment Protocol.

### Day 12: Notification Triggers
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @functions/index.ts @src/lib/collections.ts Write a Firebase Cloud Function that triggers `onDocumentCreated` in the `connections` collection. Using the Firebase Admin SDK, it must look up the target user's FCM token and send a push notification. Ensure the function fails gracefully if the token is invalid. Execute Deployment Protocol.

### Day 13: Order State Machine
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @src/services/commerce/orders.ts Refactor the order creation and management flow. Implement a strict, bulletproof state machine (PENDING -> CONFIRMED -> FULFILLED). Include robust server-side validation checks within the action to explicitly prevent skipping states or illegal transitions. Execute Deployment Protocol.

### Day 14: Business Analytics Chart
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/lib/collections.ts @src/features/business/analytics-dashboard.tsx Build a modular React component utilizing Recharts for the business dashboard. Display a 7-day trailing bar chart comparing total profile views to ad clicks, ensuring the data mapping from `demand_signals` is cleanly separated from the UI logic. Execute Deployment Protocol.

---

## Week 3: Intelligence & Infrastructure

### Day 15: Vector Pipeline Script
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @functions/scripts/ @src/lib/collections.ts Write a standalone Node.js utility script designed to run locally or in Colab. It must fetch all documents from the `social_posts` collection, utilize Firebase Genkit (gemini-1.5-flash) to generate text embeddings, and format the output for a Pinecone batch upsert. Modularize the embedding logic. Execute Deployment Protocol.

### Day 16: Search UI Integration
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/search/page.tsx @src/app/pulse/actions/ Refactor the local search UI to consume a new `vectorSearchAction(query)`. Replace the old prefix-matching query logic. Include elegant loading skeletons and robust error state boundaries to handle network timeouts. Execute Deployment Protocol.

### Day 17: PWA Manifest
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/app/layout.tsx @public/ Generate a `manifest.json` for Prose. Configure the display mode as 'standalone', set the theme color to match the dark mode `#09090b`, and inject the necessary PWA `<meta>` tags into the root layout cleanly. Execute Deployment Protocol.

### Day 18: Offline Service Worker
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @public/sw.js @src/app/planner/ Generate a Service Worker utilizing Workbox. Implement a bulletproof network-first strategy that aggressively falls back to caching the `/planner` route and its associated JSON API responses to ensure offline availability without breaking the build process. Execute Deployment Protocol.

### Day 19: Micro-interactions
**Recommended Model:** Gemini 3.1 (High)
**Prompt:**
> @src/features/pulse/PostCard.tsx Integrate Framer Motion cleanly. Wrap the upvote/like button in a `<motion.button>`. Add a subtle spring scale effect `onTap` and a smooth color transition when toggled active. Ensure it does not impact component rendering performance. Execute Deployment Protocol.

### Day 20: Security Rule Audit
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @firebase.rules Review the current rules. Add a strict, bulletproof rate-limiting security rule to the `social_posts` collection that prevents a single authenticated `uid` from writing more than 5 new documents per hour, utilizing the `request.time` variable. Execute Deployment Protocol.

### Day 21: Deployment Validation
**Recommended Model:** Claude 4.6 (Thinking)
**Prompt:**
> @apphosting.yaml @package.json @src/lib/ Act as a DevOps engineer. Review these files and identify any missing environment variables, build-step misconfigurations, or Node version mismatches that would cause a Firebase App Hosting deployment on the `production` branch to fail. Provide a precise fix. Execute Deployment Protocol.
