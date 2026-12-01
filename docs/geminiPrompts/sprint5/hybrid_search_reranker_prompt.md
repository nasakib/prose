# Prose — Hybrid Search Re-ranker Prompt

You are GPT-5.4 acting as the Staff Search Architect for Prose (`Prose`).

## Objective

Implement a **hybrid search re-ranker** that combines:
- Pinecone vector similarity
- BM25-style keyword relevance
- lightweight business logic boosts

The goal is to outperform pure semantic search for typo-heavy, short, and mixed-intent local queries such as:
- `cheap tacos near downtown`
- `late coffee with wifi`
- `family friendly brunch`
- `rooftop jazz tonight`

## Current State

- Vector search already exists in:
  - `src/services/server/vector/search.ts`
  - `src/services/server/vector/index-manager.ts`
  - `src/services/server/vector/pinecone.ts`
- Pulse semantic search already calls:
  - `src/app/pulse/actions/posts.ts` → `searchPostsAction`
- The pulse search tab is in:
  - `src/features/pulse/components/pulse-page.tsx`
- Post/event/tribe text exists across:
  - `social_posts`
  - `events`
  - `tribes`

## Requirements

1. Build a hybrid retrieval pipeline.
2. Keep Pinecone as the candidate generator, not the only ranking signal.
3. Add a keyword scorer that rewards exact/near token matches in title, venue, author, category, and description/content.
4. Normalize and combine scores into a final rank.
5. Add domain boosts for:
   - fresher content
   - nearby/local content when location is known
   - featured events
   - verified or higher-tier authors only as a mild boost
6. Preserve strict TypeScript and existing App Router patterns.
7. Do not regress the current semantic search tab behavior.

## Suggested Architecture

1. `src/services/server/vector/search.ts`
   - keep vector retrieval as the first pass
   - return richer candidate metadata for reranking

2. New module:
   - `src/services/server/vector/rerank.ts`

3. In `rerank.ts`, implement:
   - query normalization
   - tokenization
   - simple BM25-inspired lexical scoring
   - exact phrase boost
   - category / venue / title field boosts
   - recency decay boost
   - optional local-distance boost when coordinates are present

4. Update callers to use:
   - `hybridSearch(query, options)`
   instead of raw `query()` where appropriate.

## Acceptance Criteria

1. Queries with strong exact keywords should no longer be outranked by semantically related but lexically weak content.
2. Short queries like `pizza`, `karaoke`, or `market` should feel precise.
3. Multi-intent queries like `brunch patio dog friendly` should reward documents that cover more explicit tokens.
4. The final score composition must be inspectable in logs or debug metadata.
5. Add focused tests for:
   - exact keyword dominance
   - semantic fallback when lexical overlap is low
   - recency/local boosts

## Constraints

- Prefer small, explicit math over introducing a heavyweight search dependency.
- Do not replace Pinecone.
- Do not move search to a separate service.
- Keep the result shape backward-compatible where practical.

## Deliverables

1. New reranker module.
2. Updated search pipeline.
3. Focused tests.
4. Any necessary Gemini/codebase update notes.