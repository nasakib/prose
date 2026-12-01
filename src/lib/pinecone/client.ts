import 'server-only';
import { Pinecone, type Index } from '@pinecone-database/pinecone';

/**
 * Lean Pinecone metadata stored alongside each vector.
 *
 * IMPORTANT: We deliberately DO NOT store `content` (or any other PII /
 * post body text) in the index. The only things Pinecone learns about a
 * post are:
 *   - firestoreId  → the canonical id we use to hydrate the full post
 *                    from Firestore at read time
 *   - lat / lon    → numeric metadata for bounding-box pre-filtering
 *   - createdAt    → epoch ms, used for recency filters / decay
 */
export interface PostVectorMetadata extends Record<string, string | number> {
  firestoreId: string;
  lat: number;
  lon: number;
  createdAt: number;
}

let cached: Pinecone | null = null;

export function getPineconeClient(): Pinecone {
  if (cached) return cached;
  const apiKey = process.env.PINECONE_API_KEY;
  if (!apiKey) throw new Error('PINECONE_API_KEY is not set.');
  cached = new Pinecone({ apiKey });
  return cached;
}

export function getPostsIndex(): Index<PostVectorMetadata> {
  const name = process.env.PINECONE_POSTS_INDEX;
  if (!name) throw new Error('PINECONE_POSTS_INDEX is not set.');
  return getPineconeClient().index<PostVectorMetadata>(name);
}

