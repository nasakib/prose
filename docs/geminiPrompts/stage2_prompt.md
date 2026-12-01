# Prose: Stage 2 Features & UI/UX Improvements Plan

## Objective
Implement a suite of UI/UX polishes and new engagement features to elevate Prose into a premium, highly interactive local social platform.

## Proposed Features & Enhancements

### 1. Interactive Local Map View
- **Description:** Add a map toggle on the main pulse to visually plot posts, active plans, and sponsored businesses.
- **Tech:** Use Google Maps API or Mapbox. Group nearby markers.
- **UX Impact:** Gives users a tangible sense of what's happening *exactly* around them.

### 2. Micro-Interactions & Animations
- **Description:** Implement satisfying, tactile animations for core actions.
- **Tech:** Framer Motion or CSS keyframes.
- **Details:** 
  - Exploding heart animation for liking a post.
  - Smooth slide-in transitions for comments.
  - Satisfying haptic-like visual pulseback when joining a plan.

### 3. Media Post Gallery Enhancements
- **Description:** Improve the image/video viewing experience.
- **Details:** Add an immersive fullscreen lightbox gallery with swipe gestures, pinch-to-zoom, and a blurred background.

### 4. Rich Text Formatting in Posts
- **Description:** Allow users to express themselves better.
- **Details:** Parse simple markdown (bold, italics, links) in pulse posts and comments while strictly sanitizing HTML to prevent XSS.

### 5. Skeleton Loaders Polish
- **Description:** Audit all loading states across the app.
- **Details:** Replace any jarring spinners with smooth, gradient-animated skeleton placeholders that perfectly match the shape of the content to come.

---

# AI Prompt for Stage 2 Execution

Copy and paste the following prompt to begin Stage 2:

```text
Please execute the "Stage 2 Features & UI/UX Improvements Plan" outlined in `geminiPrompts/stage2_prompt.md`.

Here is the priority order:
1. First, implement the micro-interactions (like animations) and audit the skeleton loaders to make the app feel incredibly smooth and premium.
2. Next, build the fullscreen lightbox gallery for media posts.
3. Then, implement the Markdown parser for rich text in posts and comments.
4. Finally, begin scaffolding the Interactive Local Map View feature.

For each step, create an implementation plan, wait for my approval, build it, and provide a walkthrough. Ensure you stick strictly to the high-end, glassmorphism UI aesthetic we've established. Let's get started with step 1!
```
