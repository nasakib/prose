# Day 6: The Search UI — Vector Search Integration
**Date**: 2026-05-06 | **Token Budget**: High | **Mode**: Thinking Mode + Browser Recording for verification

---

## Context
Read `geminiPrompts/codebase_update_20260501.md` for full codebase context.
**Prerequisite**: Day 5 must be completed (Pinecone infrastructure, embedding generation, `vectorSearch()` function).

Today we wire the vector search backend into the existing search UI, replacing the naive Firestore prefix matching with semantic search. The search page already has a clean, elegant UI — we preserve that aesthetic.

### Key Files
- `src/features/search/` — search UI components
- `src/app/search/` — search page
- `src/app/pulse/actions/search.ts` — `searchPostsAction`
- `src/services/server/social/posts-queries.ts` — `searchPosts()` (OLD: prefix matching)
- `src/services/server/vector/search.ts` — `vectorSearch()` (NEW: from Day 5)

---

## Task 1: Replace Search Backend

### In `posts-queries.ts`
Replace the existing `searchPosts()` implementation:

**Before** (prefix matching):
```typescript
export async function searchPosts(query: string, limit: number = 20) {
  // where('content', '>=', query).where('content', '<=', query + '\uf8ff')
}
```

**After** (vector search with Firestore hydration):
```typescript
export async function searchPosts(query: string, limit: number = 20): Promise<Post[]> {
  const { vectorSearch } = await import('@/services/server/vector/search');

  // 1. Get ranked document IDs from Pinecone
  const searchResults = await vectorSearch(query, { type: 'post' }, limit);

  if (searchResults.length === 0) return [];

  // 2. Hydrate from Firestore (get full post data)
  const db = await getAdminFirestore();
  const docIds = searchResults.map(r => r.firestoreId);

  // Batch fetch (chunked for Firestore 'in' limit of 30)
  const posts: RawPostData[] = [];
  for (const chunk of chunkArray(docIds)) {
    const snap = await db.collection(COLLECTIONS.SOCIAL_POSTS)
      .where('__name__', 'in', chunk)
      .get();
    snap.docs.forEach(doc => posts.push({ id: doc.id, ...doc.data() } as RawPostData));
  }

  // 3. Maintain Pinecone ranking order
  const postMap = new Map(posts.map(p => [p.id, p]));
  const ordered = docIds
    .map(id => postMap.get(id))
    .filter(Boolean) as RawPostData[];

  return enrichPostsWithAuthors(db, ordered);
}
```

### Key Design Decision
- **Pinecone provides ranking** (semantic relevance)
- **Firestore provides hydration** (full post data + author enrichment)
- This two-step approach avoids duplicating all post data in Pinecone

---

## Task 2: Search UI Enhancements

### In the search page component
1. **Search-as-you-type debouncing**: Debounce search input by 400ms to avoid excessive vector queries
2. **Result type tabs**: Posts | Plans | Businesses (filter by `type` metadata in Pinecone)
3. **Relevance scores**: Optionally show a subtle relevance indicator (score from Pinecone)
4. **Empty state**: "No results for '{query}'. Try different keywords or check your spelling."
5. **Loading skeleton**: Maintain the search page's clean aesthetic during loading

### Debounce Pattern
```typescript
const [debouncedQuery, setDebouncedQuery] = useState('');

useEffect(() => {
  const timer = setTimeout(() => setDebouncedQuery(query), 400);
  return () => clearTimeout(timer);
}, [query]);

useEffect(() => {
  if (debouncedQuery.length >= 2) {
    searchAction(debouncedQuery);
  }
}, [debouncedQuery]);
```

---

## Task 3: Plan and Business Search

### Extend `vectorSearch` to support plans and businesses

**Plans search**:
- Server action: `searchPlansAction(query)` in `src/app/pulse/actions/plans.ts`
- Query Pinecone with `filter: { type: 'plan' }`
- Hydrate from `publicPlans` collection
- Display as `PublicPlanCard` in results

**Business search**:
- Server action: `searchBusinessesAction(query)` in `src/app/pulse/actions/search.ts`
- Query Pinecone with `filter: { type: 'business' }`
- Hydrate from `businesses` collection
- Display as establishment cards in results

---

## Verification
- [ ] Search for "coffee" returns semantically relevant posts (not just exact prefix matches)
- [ ] Search for "things to do tonight" returns plans and events
- [ ] Results maintain relevance ordering from Pinecone
- [ ] Empty query shows no results (not all posts)
- [ ] Search is fast (<500ms for typical queries)
- [ ] **Generate a Browser Recording** showing the search flow end-to-end
- [ ] `npx tsc --noEmit` passes

## Deployment
```bash
git add -A
git commit -m "feat: day 6 sprint - vector search integration, semantic search UI"
git push origin master
git checkout production && git merge master --no-edit && git push origin production && git checkout master
```
