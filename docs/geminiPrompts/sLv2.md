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
    font-size: 24px; /* Shrunk from the default ~35px */
    padding: 50px 70px; /* Reduced padding to widen the usable canvas */
  }
  h1 { color: #a78bfa; font-size: 2.4em; }
  h2 { color: #c4b5fd; font-size: 1.8em; margin-bottom: 0.5em; }
  h3 { color: #8b5cf6; font-size: 1.4em; }
  strong { color: #c084fc; }
  em { color: #94a3b8; font-style: normal; }
  ul { line-height: 1.5; }
  li { margin-bottom: 0.4em; }
  .highlight { color: #a78bfa; font-weight: bold; }
  blockquote { border-left: 4px solid #7c3aed; padding-left: 1em; color: #a1a1aa; font-style: italic; font-size: 0.9em; margin-top: 1em; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start; }
  code { background: #27272a; color: #a5f3fc; border-radius: 4px; padding: 2px 6px; font-size: 0.85em; }
---

# ✦ Prose
**Tribe over Clicks.**

*The algorithm-free infrastructure for the next generation of local commerce and connection.*

---

## The Market Failure

Current social platforms are optimized for global viral outrage, actively breaking local economies. 

- **The User Drain:** Neighbors can't find genuine, localized content buried under algorithms.
- **The SMB Crisis:** Local mom-and-pop shops are forced to pay enterprise ad rates, wasting money on "impressions" miles out of their catchment zone.
- **The Trust Deficit:** Legacy neighborhood apps are plagued by unmoderated toxicity and privacy breaches.

> *There is a massive, unmonetized vacuum for a high-trust, geography-first local network.*

---

## The Solution & Technical Moat

Prose replaces algorithmic pulses with a pure, **proximity-based chronological engine**.

<div class="grid">
<div>

**Battery-Safe Geofencing**
Using `handleGeofenceTransition`, our engine relies on OS-level transitions instead of constant GPS polling. Maximum local relevance with zero battery drain.

</div>
<div>

**Privacy-First Moderation**
We implemented "Message Franking." Our `reportMessage` action uses client-side decryption, allowing admins to review harassment without breaking AES-GCM E2E Encryption for the tribe.

</div>
</div>

---

## Scalability & The Revenue Engine

We are replacing the broken "Pay-Per-Impression" model with **Proximity-Triggered Performance Marketing**.

* **Frictionless Self-Serve:** Local businesses buy prepay "Ad Credits" via Stripe.
* **Hyper-Targeted Spend:** Our engine ensures businesses *only* spend credits when users physically interact with their local offering.
* **Unit Economics:** By hard-coding `.limit(100)` clauses into our `getNearbyOfferings` queries, we bound our Firebase billing risk. This guarantees exceptionally high margins on every ad credit sold, no matter how dense the city gets.

---

## Pulse Integrity & The "Cold Start"

### Solving the hardest problems in consumer social.

**Chronological Spam Protection**
To protect pulse integrity, a server-side 60-second cooldown in our `createPost` mutation prevents any single user from dominating the neighborhood. 

**The AI Cold Start Fallback**
The killer of networks is an empty room. If our `getLocalPulse` query returns zero organic posts for a new user, our **AI Concierge** instantly injects curated, localized welcome content. Day-one users never see a blank screen.

---

## Roadmap & The Ask

### Bridging Beta and Intelligence

* **Phase 1: Targeted Beta *(Current)*** 
Validating our OS-geofencing and E2E moderation reporting flows in 3 pilot neighborhoods.
* **Phase 2: B2B Monetization** 
Activating the cost-capped Stripe Ad Credit portal for predictable local business revenue.
* **Phase 3: Hyper-Local AI Intelligence**
Our **AI Concierge** transitions from solving the cold-start problem to acting as an active natural-language discovery engine (*"Find a quiet cafe open right now"*).

**The Value:** Connect supply with demand. Locally, publically, and wholesomely. Connection over clicks.