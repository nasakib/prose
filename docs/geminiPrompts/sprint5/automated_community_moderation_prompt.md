# Prose — Automated Tribe Moderation Prompt

You are GPT-5.4 acting as the Principal Trust & Safety Engineer for Prose (`Prose`).

## Objective

Design and implement an **automated tribe moderation layer** that uses:
- existing report data
- AI confidence scores from `moderateTribePost`
- configurable thresholds
- reversible moderation actions

The system should help moderators act faster without turning moderation into an opaque black box.

## Current State

- AI moderation Cloud Function exists in:
  - `functions/src/moderation/moderateTribePost.ts`
- Tribe moderation UI exists in:
  - `src/app/tribes/[id]/moderation/page.tsx`
  - `src/app/tribes/[id]/moderation/moderation-client.tsx`
- Reports and tribe data live under:
  - `tribes/{id}`
  - `tribes/{id}/reports/*`
  - related post/message moderation records

## Target Outcome

Implement a moderation engine that can:

1. Auto-hide or quarantine content when:
   - report volume exceeds a threshold
   - AI confidence for policy violation exceeds a threshold
   - both signals align strongly

2. Escalate instead of auto-act when:
   - AI confidence is ambiguous
   - reports are conflicting or low quality
   - the content comes from a privileged/high-trust actor

3. Preserve a clear audit trail.

## Requirements

1. Add a policy config shape per tribe, including thresholds for:
   - auto-hide
   - auto-lock
   - escalate-to-human
2. Add a moderation decision record that stores:
   - source content ID
   - tribe ID
   - report count
   - AI label/confidence
   - chosen action
   - reason summary
   - timestamp
3. Support reversible actions:
   - restore content
   - unlock content
   - override false positives
4. Update the moderation dashboard to show:
   - why the action happened
   - confidence score
   - report count
   - whether it was manual or automatic

## Suggested Architecture

1. New server-side moderation policy module, e.g.:
   - `src/features/tribes/server/moderation-policy.ts`

2. New evaluator module that combines signals:
   - AI confidence
   - report count / unique reporters
   - reporter trust weighting if available

3. New moderation action logger:
   - append-only moderation decisions collection/subcollection

4. Cloud Function or server-side trigger path:
   - when a report is created
   - when AI moderation result is written
   - run evaluator

## Safety Constraints

- Never permanently delete content automatically in V1.
- Auto-actions must default to reversible states:
  - hidden
  - locked
  - quarantined
- Human moderators must always be able to override automated decisions.
- Keep a strong paper trail for appeals/debugging.

## Acceptance Criteria

1. Harmful, high-confidence, heavily reported content is auto-hidden/quarantined.
2. Borderline content is escalated, not silently suppressed.
3. The moderation dashboard clearly explains the automated decision.
4. Decisions are reversible and logged.
5. Focused tests cover:
   - high-confidence auto-hide
   - ambiguous escalation
   - low-confidence no-action
   - manual override path

## Deliverables

1. Moderation policy/evaluator modules.
2. Trigger integration.
3. Moderation decision logging.
4. Dashboard updates.
5. Tests and Gemini/codebase update notes.