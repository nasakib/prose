# Credit Balance Fix Report — @nsakib

**Date:** May 4, 2026  
**User:** `@nsakib` (Firestore ID: `ZGBxYMiMndZnX4tIrifPQ0n83s62`)  
**Performed by:** Admin (via agent)

---

## What Was Found

The user's `walletBalance` field was entirely **absent** from the Firestore document at `users/ZGBxYMiMndZnX4tIrifPQ0n83s62`. The field simply did not exist — it was neither `0` nor `null`, it was missing entirely.

### Ledger audit (at time of fix)

**Credits received (as receiver):**
| Ledger ID | Type | Amount | Timestamp |
|-----------|------|--------|-----------|
| `xKlouQ5NV32MfUHSFsvD` | `PWA_INSTALL_REWARD` | +100 | ~2026-04-22 |
| `pPmEq4wIybwT2eYcFZBg` | `CONNECTION` (reward) | 0 | ~2026-05-01 |

**Credits spent (as payer):**
| Ledger ID | Type | Amount | Timestamp |
|-----------|------|--------|-----------|
| `0SXrOdryjGzxDivQit1V` | `SPONSORSHIP` | -25 | ~2026-04-22 |
| `QLjgtld1gD2oRvvIKUmI` | `SPONSORSHIP` | -25 | ~2026-04-23 |
| `jK6Nto3i9eBYx1pEMhg1` | `business_credit_topoff` | -100 | ~2026-04-23 |
| `dP0QRb13oJhC0K7EK6ZQ` | `SPONSORSHIP` | -25 | ~2026-05-01 |
| `evn8K8Pd3dt8XSr9me3e` | `CONNECTION` | -5 | ~2026-05-02 |

**Ledger-derived balance:** 100 − 180 = **−80** (clearly wrong and incomplete)

The ledger is **missing the majority of credit history** — the user reports the correct balance should be ~9,000. The gap between −80 and ~9,000 means approximately **9,080 credits worth of `receiverId` ledger entries are missing**.

---

## What Was Done (Admin Fix)

1. Set `walletBalance = 9000` directly on the user document via Firestore Admin SDK.
2. Added a corrective ledger entry:
   - **Ledger ID:** `phigerSbnSGPNg2cSO37`
   - **Type:** `ADMIN_CORRECTION`
   - **Amount:** `9080` (delta from −80 → 9000)
   - **receiverId:** `ZGBxYMiMndZnX4tIrifPQ0n83s62`
   - **Description:** "Manual admin correction: ledger-derived balance was -80 (incomplete history), corrected to 9000."

---

## Root Cause to Investigate

### Bug 1 — `walletBalance` field never initialized on user creation
The user document fields at time of fix: `uid`, `username`, `displayName`, `emailHash`, `emailVerified`, `photoURL`, `reviewIds`, `searchIds`, `createdAt`, `isPrivate`, `email` — **no `walletBalance` or `adCredits` field exists**.

When `claimPwaInstallReward()` in `src/services/server/social/economics.ts` runs:
```ts
transaction.update(userRef, {
  walletBalance: FieldValue.increment(ECONOMICS_CONFIG.pwaInstallReward),
  ...
});
```
`FieldValue.increment()` on a **missing field** in Firestore *should* create the field with the increment value. However the field is missing, which means either:
- (a) The `claimPwaInstallReward` transaction silently failed or was rolled back after the ledger entry was already committed, OR
- (b) The `transaction.update()` targeted the wrong document ref, OR
- (c) A subsequent operation deleted/overwrote the user doc without the field (e.g., a `transaction.set()` without `{ merge: true }` wiped it)

### Bug 2 — `business_credit_topoff` uses `payerId = ownerId`
In `src/features/business/server/db.ts`, the `topOffBusinessFromUserBalance` function records the ledger entry with `payerId: ownerId`. This means when querying ledger entries by `receiverId == userId`, the top-off does NOT appear as a credit to the user — it correctly appears as a debit. This is not a bug per se, but it means top-off history is not visible in the "received credits" view. **Not a bug, just noting for clarity.**

### Bug 3 — Missing ledger entries for received credits
The user should have ~9,000 credits based on owner report, but only 100 credits of received ledger entries exist. Either:
- (a) Older ledger entries were deleted or never written, OR
- (b) Credits were granted via a path that does not write to the `ledger` collection (e.g., direct Firestore writes without going through the economics service), OR
- (c) The `ledger` collection only stores recent entries and older ones were purged

---

## Recommended Fixes for Gemini

1. **In `src/app/api/auth/` or user creation flow:** Ensure `walletBalance: 0` is explicitly set when a new user document is created, rather than relying on `FieldValue.increment()` to initialize the field.

2. **In `claimPwaInstallReward()`:** Add a guard — read the current `walletBalance` before incrementing and log a warning if the field is missing. Consider using `set(..., { merge: true })` instead of `update()` to be safe against missing fields.

3. **Audit `sponsorItem()` in `src/services/server/social/economics.ts`:** The sponsorship deductions went through (entries exist in ledger), but the corresponding `walletBalance` decrement apparently operated on a field that didn't exist (treating missing as 0), meaning the user could have spent credits they didn't technically have. Add a strict balance check before allowing deductions.

4. **General:** Add a Firestore rule or server-side guard that prevents `walletBalance` from going below 0 for non-admin writes.
