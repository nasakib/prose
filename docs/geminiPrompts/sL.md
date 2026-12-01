---
marp: true
theme: uncover
paginate: true
backgroundColor: #0a0a0f
color: #e4e4e7
style: |
  section {
    font-family: 'Inter', 'Segoe UI', sans-serif;
    background: linear-gradient(135deg, #0a0a0f 0%, #18181b 100%);
  }
  h1 { color: #a78bfa; font-size: 2.4em; }
  h2 { color: #c4b5fd; font-size: 1.8em; }
  h3 { color: #8b5cf6; }
  strong { color: #c084fc; }
  em { color: #94a3b8; font-style: normal; }
  code { background: #27272a; color: #a5f3fc; border-radius: 4px; padding: 2px 6px; font-size: 0.85em; }
  a { color: #818cf8; }
  blockquote { border-left: 4px solid #7c3aed; padding-left: 1em; color: #a1a1aa; font-style: italic; }
  table { border-collapse: collapse; margin: 0 auto; width: 100%; }
  th { background: #7c3aed; color: white; padding: 8px 16px; }
  td { background: #1e1e24; padding: 8px 16px; border: 1px solid #3f3f46; }
  pre { background: #1e1e2e !important; border: 1px solid #3f3f46; border-radius: 8px; font-size: 0.8em; }
  ul { line-height: 1.7; }
  section.lead h1 { font-size: 3em; }
  section.lead p { font-size: 1.2em; color: #a1a1aa; }
  .highlight { color: #a78bfa; font-weight: bold; }
---

# ✦ Prose
## Architecture Update: Security & Scale

*Navigating the realities of production deployment.*

---

## 1. Tribe Moderation

### Client-Side Decryption Reporting (Message Franking)

**The Challenge:** End-to-End Encryption (AES-GCM) prevents the server from natively scanning for harassment. 

**The Solution:** 
When a user clicks "Report," the client application decrypts the malicious content locally and submits the plaintext, message ID, and reporter ID to a secure `moderation_reports` collection via the `reportMessage` action.

* **Maintains absolute E2E privacy** for the rest of the tribe.
* **Empowers admins** to review reported harassment verifiably.

> *Industry Benchmark: This technique, known in cryptography as "message franking," is the same privacy-preserving reporting mechanism utilized by WhatsApp and Signal.*

---

## 2. Pulse Integrity & Engagement

### Protecting the Chronological Experience

| The Challenge | The Solution |
|---|---|
| **Chronological Spam** | **Progressive Cooldown:** Server-side rate limiting scales with daily post volume: 0 posts = 1 min, 1 = 5 mins, 2 = 30 mins, 3 = 2 hours, 4+ = 24 hours. Encourages users to live their plans between posts. |
| **The "Cold Start"** | **AI Fallback Injector:** If `getLocalPulse` returns 0 posts, our AI Concierge automatically injects a localized "Welcome" post. |

---

## 3. Under the Hood: Scalability

### Geofencing & Query Cost Limits

```typescript
// src/services/server/firestore/offerings.ts
export async function getNearbyOfferings(lat: number, lng: number) {
  return offeringsRef
    .where('geohash', 'in', hashes)
    .where('isActive', '==', true)
    .limit(100) // 🛡️ Hard limit prevents runaway read costs
    .get();
}

// src/services/server/proximity.ts
// 🔋 Triggered by OS Geofence transition, NOT constant polling
export async function handleGeofenceTransition(lat, lng, userId) {
  const nearby = await getNearbyOfferings(lat, lng);
  // ... Haversine filtering and push notifications
}