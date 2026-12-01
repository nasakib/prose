"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isEligibleForVectorization = isEligibleForVectorization;
exports.vectorizePost = vectorizePost;
const firebase_functions_1 = require("firebase-functions");
const firestore_1 = require("firebase-admin/firestore");
const embedder_1 = require("../genkit/embedder");
const client_1 = require("./client");
/**
 * Decide whether a freshly-created post should ever be sent to the
 * Genkit / Pinecone pipeline.
 *
 * THIS IS THE E2E PRIVACY BOUNDARY. Any document that fails this gate
 * MUST NOT have its content embedded, sent to Vertex AI, or written to
 * Pinecone in any form. Failing closed is intentional: an unrecognised
 * `visibility` value is treated as private.
 */
function isEligibleForVectorization(post) {
    if (!post.showOnMap)
        return false;
    if (typeof post.content !== 'string' || post.content.trim().length === 0)
        return false;
    if (typeof post.latitude !== 'number' || typeof post.longitude !== 'number')
        return false;
    return true;
}
/**
 * Embed the post content and upsert a single vector into Pinecone.
 *
 * Failures are logged but never re-thrown above the trigger boundary —
 * we don't want a Pinecone outage to wedge the entire function runtime
 * or trigger infinite Firestore retries.
 */
async function vectorizePost(firestoreId, post) {
    if (!isEligibleForVectorization(post)) {
        firebase_functions_1.logger.info('vectorizePost: skipping ineligible post', {
            firestoreId,
            showOnMap: post.showOnMap,
        });
        return { status: 'skipped', reason: 'ineligible' };
    }
    try {
        const result = await embedder_1.ai.embed({ embedder: embedder_1.EMBEDDER, content: post.content });
        const embedding = Array.isArray(result) ? result[0]?.embedding : result.embedding;
        if (!embedding || embedding.length === 0) {
            throw new Error('Empty embedding returned by Vertex AI.');
        }
        const metadata = {
            firestoreId,
            lat: post.latitude,
            lon: post.longitude,
            createdAt: post.createdAt?.toMillis() ?? Date.now(),
            // NOTE: post.content is intentionally NOT stored.
        };
        await (0, client_1.getPostsIndex)().upsert([{ id: firestoreId, values: embedding, metadata }]);
        // Mark the doc so we can audit / re-process selectively.
        await (0, firestore_1.getFirestore)().collection('social_posts').doc(firestoreId).update({
            vectorized: true,
            vectorizedAt: new Date(),
        });
        return { status: 'upserted' };
    }
    catch (err) {
        firebase_functions_1.logger.error('vectorizePost: failed', { firestoreId, err });
        // Best-effort: record the failure so a backfill job can pick it up.
        await (0, firestore_1.getFirestore)()
            .collection('social_posts')
            .doc(firestoreId)
            .update({
            vectorized: false,
            vectorizationError: err instanceof Error ? err.message : String(err),
        })
            .catch(() => { });
        return { status: 'failed', reason: err instanceof Error ? err.message : 'unknown' };
    }
}
