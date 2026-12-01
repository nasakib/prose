# Day 5: The Data Pipeline — Vector Search Setup
**Date**: 2026-05-05 | **Token Budget**: High | **Mode**: Thinking Mode (architectural, requires plan approval)

---

## Context
Read `geminiPrompts/codebase_update_20260501.md` for full codebase context.

Current search uses naive Firestore prefix matching (`where('field', '>=', query).where('field', '<=', query + '\uf8ff')`). This fails for multi-word queries, fuzzy matching, and semantic similarity. Today we set up the vector database infrastructure.

### Key Files
- `src/features/search/` — current search UI
- `src/app/search/` — search page
- `src/app/pulse/actions/search.ts` — `searchPostsAction`
- `src/services/server/social/posts-queries.ts` — `searchPosts()` (current naive impl)
- `apphosting.yaml` — environment variables

### Existing Infra
- Pinecone environment variables already exist in `apphosting.yaml` (added in commit `4fea4bb6`)
- `PINECONE_API_KEY` and `PINECONE_INDEX` may already be configured

---

## Task 1: Pinecone Index Setup

### Architecture Decision
Use **Pinecone** for vector search with Google's `text-embedding-004` model for embeddings.

**Index Schema**:
```
Index: spotlight-local
Dimension: 768 (text-embedding-004 output)
Metric: cosine
Namespace: posts | plans | businesses
```

**Metadata per vector**:
```json
{
  "type": "post|plan|business",
  "authorId": "uid",
  "authorName": "display name",
  "content_preview": "first 200 chars",
  "city": "city",
  "state": "state",
  "latitude": 40.7,
  "longitude": -74.0,
  "createdAt": "2026-05-01T12:00:00Z",
  "firestoreId": "docId"
}
```

### Files to Create
- `[NEW] src/services/server/vector/pinecone.ts` — Pinecone client initialization
- `[NEW] src/services/server/vector/embeddings.ts` — embedding generation via Vertex AI
- `[NEW] src/services/server/vector/index-manager.ts` — upsert/delete operations

---

## Task 2: Embedding Generation Scripts

### Batch Indexing Script (for existing data)
Create a standalone script that can run in Google Colab or locally:

```typescript
// scripts/batch-index-posts.ts
import { getAdminFirestore } from '../src/lib/firebase-server';
import { generateEmbedding } from '../src/services/server/vector/embeddings';
import { upsertVector } from '../src/services/server/vector/pinecone';

async function batchIndexPosts() {
  const db = await getAdminFirestore();
  const snap = await db.collection('social_posts')
    .orderBy('createdAt', 'desc')
    .limit(1000)
    .get();

  for (const doc of snap.docs) {
    const data = doc.data();
    const embedding = await generateEmbedding(data.content);
    await upsertVector({
      id: doc.id,
      values: embedding,
      metadata: {
        type: 'post',
        authorId: data.authorUserId || data.authorBusinessPageId,
        content_preview: data.content?.substring(0, 200),
        city: data.city,
        state: data.state,
        latitude: data.latitude,
        longitude: data.longitude,
        createdAt: data.createdAt?.toDate?.()?.toISOString(),
        firestoreId: doc.id,
      },
    });
  }
}
```

### Real-Time Indexing (Cloud Function)
When a post is created, automatically generate and upsert its embedding:

```typescript
// functions/src/index-new-post.ts
import { onDocumentCreated } from 'firebase-functions/v2/firestore';

export const indexNewPost = onDocumentCreated('social_posts/{postId}', async (event) => {
  const data = event.data?.data();
  if (!data?.content) return;

  const embedding = await generateEmbedding(data.content);
  await upsertVector({
    id: event.params.postId,
    values: embedding,
    metadata: { /* ... */ },
  });
});
```

---

## Task 3: Vector Search Function

### Server-Side Search
```typescript
// src/services/server/vector/search.ts
export async function vectorSearch(
  query: string,
  filters?: { city?: string; state?: string; type?: string },
  topK: number = 20
): Promise<SearchResult[]> {
  const queryEmbedding = await generateEmbedding(query);

  const results = await pineconeIndex.query({
    vector: queryEmbedding,
    topK,
    filter: filters ? buildPineconeFilter(filters) : undefined,
    includeMetadata: true,
  });

  return results.matches.map(match => ({
    firestoreId: match.metadata.firestoreId,
    score: match.score,
    type: match.metadata.type,
    preview: match.metadata.content_preview,
    city: match.metadata.city,
  }));
}
```

---

## Pre-Execution Checklist
> **IMPORTANT**: Generate Implementation Plan before coding.

- [ ] Pinecone API key is set in `apphosting.yaml` / `.env.local`
- [ ] Pinecone index created with correct dimensions (768)
- [ ] Vertex AI API enabled in GCP project
- [ ] `@pinecone-database/pinecone` package installed

## Verification
- [ ] Batch script indexes existing posts without errors
- [ ] `vectorSearch("coffee shops")` returns relevant results
- [ ] Cloud Function triggers on new post creation
- [ ] `npx tsc --noEmit` passes

## Deployment
```bash
npm install @pinecone-database/pinecone
git add -A
git commit -m "feat: day 5 sprint - Pinecone vector search infrastructure"
git push origin master
cd functions && firebase deploy --only functions:indexNewPost
```
