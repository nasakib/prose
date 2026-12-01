# Day 1: The Warmup & UI Polish
**Date**: 2026-05-01 | **Token Budget**: Low | **Mode**: Editor View / Fast Mode

---

## Context
Read `geminiPrompts/codebase_update_20260501.md` for full codebase context. This day focuses on visible tech debt cleanup — no architectural changes.

## Tasks

### Task 1: Dead Import Cleanup in Profile
**File**: `src/app/users/[id]/user-profile-client.tsx`

The profile page was recently simplified from a 5-tab layout to a status bubble + plan card + quick links. The old tab system left behind unused imports.

**Action**: Remove all unused imports. The following are likely dead:
- `CreatePost` — no longer rendered
- `PostCard` — was used in the posts tab
- `PublicPlanCard` — was used in the plans tab
- `Grid`, `CalendarDays`, `MessageSquare`, `ImageIcon`, `Globe2`, `Play` — tab-specific icons
- Any remaining references to `TabType`, `activeTab`, `setActiveTab`
- State variables: `posts`, `plans`, `replies`, `mediaPosts`, `tribes`, `isLoadingContent`

**Verify**: `npx tsc --noEmit` passes with no new errors in this file.

---

### Task 2: Ad Campaign Card Polish
**File**: `src/features/pulse/components/ad-campaign-card.tsx`

The `AdCampaignCard` component renders ads in the pulse but doesn't show any targeting information.

**Action**:
1. Display a small `Badge` showing the campaign tier (e.g., "Local", "City")
2. If the campaign has a `city`/`state`, show it as a subtle location line
3. Ensure the card follows UI conventions: `rounded-2xl`, `border-border/20`, themed gradients
4. The card should feel native to the pulse — not like an obvious ad block

**Design reference**: Look at how `PostCard` handles its layout for consistency.

---

### Task 3: Fix Cold-Start Presentation
**File**: `geminiPrompts/Prose.md`

The presentation slide deck (Marp format) references "60-Second Cooldown" for rate limiting. This is now outdated.

**Action**: Update the Pulse Integrity section (around line 57-60) to reflect the new progressive rate limiting system:
- Replace "60-Second Cooldown" with "Progressive Cooldown (1min → 24hr)"
- Update the description to mention that the cooldown scales from 1 minute to 24 hours based on daily post count
- Add a note about the philosophy: "Encourages users to live their plans between posts"

---

## Verification Checklist
- [ ] `npx tsc --noEmit` — no new type errors
- [ ] Profile page loads without console errors
- [ ] Ad cards in pulse show tier badge
- [ ] Presentation slide content is accurate

## Deployment
```bash
git add -A
git commit -m "chore: day 1 sprint - dead import cleanup, ad card polish, presentation fix"
git push origin master
# If ready for prod:
git checkout production && git merge master --no-edit && git push origin production && git checkout master
```
