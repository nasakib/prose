# Prose: Project Context & Presentation Generation Brief

**To: Gemini (Antigravity Agent)**
**From: Project Lead**
**Objective:** Read this foundational document to understand the "Prose" project. Next, autonomously scan the local workspace (specifically our React/Firebase codebase and any UX research/focus group files). Finally, synthesize this information to generate a professional presentation deck that pitches the platform to stakeholders.

---

## 1. Project Executive Summary
* **Project Name:** Prose
* **Tagline:** Tribe over Clicks.
* **Core Mission:** To build digital infrastructure that prioritizes genuine tribe connection. Mainstream social networks drown out local engagement with global viral content. Prose is built to help neighbors actually see what is happening on their own street, free from algorithmic manipulation.

## 2. Market Research & The Problem
* **Algorithmic Drowning:** On major platforms, authentic local engagement gets buried. Content pulses are heavily weighted toward "outrage-bait" to drive ad revenue, leading to toxic spaces where genuine local connection is lost.
* **Disconnected Neighbors:** Residents actively struggle to find authentic, timely information about local neighborhood events or grassroots initiatives.
* **Small Business Friction:** Local businesses, mom-and-pop shops, and tribe organizers lack a frictionless, affordable way to reach the people living just a few blocks away.

## 3. The Prose Solution
Prose cuts through the noise with an algorithm-free architecture designed for proximity.
* **Chronological, Street-Level Pulse:** Replaces engagement-driven algorithms with a strictly geographic, time-based pulse.
* **Core Content Pillars:** 
  1. *Local Events:* Block parties, town halls, farmers markets.
  2. *Business Updates:* Hours changing, local sales, new openings.
  3. *Tribe Initiatives:* Mutual aid, volunteer drives, neighborhood cleanups.
* **Frictionless Posting:** A dead-simple UI/UX flow for local businesses and event organizers to post updates without a steep learning curve.

## 4. Technical Architecture (Workspace Context)
*Gemini Directive: Please cross-reference these points with the actual codebase in the workspace to pull specific examples for the presentation.*
* **Frontend: React** 
  * Component-driven UI optimized for mobile-first, local browsing.
  * State management mapped to local geographic zones.
* **Backend: Firebase** 
  * **Firestore:** NoSQL document structure optimized for geospatial/local queries to fetch localized events rapidly.
  * **Firebase Auth:** Secure onboarding to verify tribe members and maintain trust.

---

## 🛠️ Instructions for Presentation Generation

**Agent Task:** Now that you have the core concept, analyze the workspace files to see our specific React and Firebase implementations, as well as any UX research notes. Use your code execution tools to generate the presentation file. 

**Required Slide Outline:**
* **Slide 1: Title Slide** – "Prose: Tribe Over Clicks" 
* **Slide 2: The Problem** – The failure of outrage-driven algorithms and the loss of local connection.
* **Slide 3: Our Solution** – The algorithm-free, hyper-local neighborhood pulse.
* **Slide 4: Key Features & UX** – Events, Business Updates, and Tribe Initiatives. (Highlight frictionless onboarding based on user research).
* **Slide 5: Technical Architecture** – React & Firebase stack. *(Agent Directive: Pull 1-2 specific impressive details, database schemas, or component names you find in the local codebase).*
* **Slide 6: Under the Hood** – A short code snippet or technical highlight extracted directly from the workspace demonstrating our local/geospatial logic.
* **Slide 7: Roadmap & Next Steps** – Beta rollout, scaling neighborhoods, and future features.

**Output Format:** 
Please generate the presentation file directly in the workspace. You can either write and execute a Python script (using `python-pptx`) to output a `.pptx` file, OR output a fully formatted `.md` presentation file designed for Marp/Reveal.js. Include detailed speaker notes for every slide.

I prefer the .md format.