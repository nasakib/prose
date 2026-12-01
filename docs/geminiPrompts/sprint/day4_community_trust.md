# Day 4: Tribe Trust & Engagement
**Date**: 2026-05-04 | **Token Budget**: High | **Mode**: Thinking Mode (full implementation plan required before execution)

---

## Context
Read `geminiPrompts/codebase_update_20260501.md` for full codebase context.

Today is the most security-sensitive day. Push notifications require Firebase Cloud Messaging (FCM) token management, and the moderation dashboard handles user-reported encrypted content. Generate an **Implementation Plan** for review before writing code.

### Key Files
- `src/lib/collections.ts` — Firestore collection constants
- `src/services/server/social/` — social data layer
- `src/features/tribes/` — tribe UI components
- `src/shared/providers/firebase/provider.tsx` — Firebase client initialization
- `functions/` — Cloud Functions

---

## Task 1: Push Notifications (FCM)

### Architecture

**1. Client Token Registration**
- On login, request notification permission via `Notification.requestPermission()`
- If granted, get FCM token via `getToken(messaging, { vapidKey })`
- Store token in Firestore: `users/{userId}/fcm_tokens/{tokenId}`
- Refresh token on each app load (tokens can rotate)

**2. Notification Triggers (Cloud Functions)**
Create Cloud Functions that fire on Firestore document writes:

| Trigger | Event | Recipient |
|---|---|---|
| New follower | `connections` doc created | The followed user |
| Plan invite | `publicPlans/{id}/invites` doc created | The invited user |
| Nearby deal | `ad_campaigns` doc created with `tier=local` | Users within radius |
| New comment on your post | `social_posts/{id}/comments` doc created | The post author |

**3. Notification Payload**
```typescript
const message = {
  token: recipientFcmToken,
  notification: {
    title: 'New Follower',
    body: `${followerName} started following you`,
  },
  webpush: {
    fcmOptions: { link: '/users/{followerId}' },
  },
};
await getMessaging().send(message);
```

**4. Security Rules**
- Only the authenticated user can write their own FCM tokens
- Cloud Functions use Admin SDK (bypasses rules)
- Rate limit notification sends to prevent spam

### Files to Create/Modify
- `[NEW] src/lib/fcm.ts` — client-side token management
- `[NEW] functions/src/notifications/` — Cloud Function triggers
- `[MODIFY] src/shared/providers/firebase/provider.tsx` — init FCM on auth
- `[MODIFY] src/lib/collections.ts` — add `FCM_TOKENS` subcollection
- `[NEW] public/firebase-messaging-sw.js` — service worker for background notifications

---

## Task 2: Tribe Moderation Dashboard

### Architecture

The `reportMessage` server action already exists — users can report E2E encrypted messages by submitting the decrypted plaintext client-side (message franking). But there's no admin UI to review reports.

**1. Moderation Queue Page**
- `[NEW] src/app/tribes/[id]/moderation/page.tsx`
- Server component that fetches all reports for the tribe
- Only accessible to tribe admins (check `members/{userId}.role === 'admin'`)

**2. Report Data Model**
```typescript
// Collection: tribes/{tribeId}/reports
interface ModerationReport {
  id: string;
  reporterId: string;
  reporterName: string;
  messageId: string;
  decryptedContent: string;  // Franked content
  threadId: string;
  reportedUserId: string;
  reportedUserName: string;
  reason: 'harassment' | 'spam' | 'hate_speech' | 'other';
  status: 'pending' | 'reviewed' | 'action_taken' | 'dismissed';
  adminNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
}
```

**3. Admin Actions**
- **Dismiss**: Mark as `dismissed` with optional note
- **Warn**: Mark as `action_taken`, send a notification to the reported user
- **Ban**: Remove user from tribe members, mark report as `action_taken`
- **Escalate**: Flag for platform-level review

**4. Security**
- Admin role verification on every action via `assertUser` + tribe membership check
- Reports are encrypted at rest in Firestore (the decrypted content is sensitive)
- Audit log: every admin action is logged with timestamp and admin ID

### Files to Create/Modify
- `[NEW] src/app/tribes/[id]/moderation/page.tsx`
- `[NEW] src/app/tribes/[id]/moderation/moderation-client.tsx`
- `[NEW] src/app/pulse/actions/moderation.ts` — server actions for admin review
- `[MODIFY] src/lib/collections.ts` — verify `REPORTS` subcollection exists (it does)

---

## Pre-Execution Checklist
> **IMPORTANT**: Before writing any code, generate a full Implementation Plan artifact and wait for approval. This day involves security-critical systems.

- [ ] Implementation Plan reviewed and approved
- [ ] FCM VAPID key generated and added to environment
- [ ] Firebase Messaging service enabled in console
- [ ] Cloud Functions deploy tested locally with emulator

## Verification
- [ ] Notification permission prompt appears on login
- [ ] Test notification sends successfully via Admin SDK
- [ ] Moderation dashboard loads reports for tribe admins
- [ ] Non-admins receive 403 when accessing moderation page
- [ ] `npx tsc --noEmit` passes

## Deployment
```bash
git add -A
git commit -m "feat: day 4 sprint - FCM push notifications, tribe moderation dashboard"
git push origin master
cd functions && firebase deploy --only functions
git checkout production && git merge master --no-edit && git push origin production && git checkout master
```
