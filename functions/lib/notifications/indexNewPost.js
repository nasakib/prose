"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.indexNewPost = void 0;
const firestore_1 = require("firebase-functions/v2/firestore");
const embeddings_1 = require("../vector/embeddings");
const pinecone_1 = require("../vector/pinecone");
exports.indexNewPost = (0, firestore_1.onDocumentCreated)('social_posts/{postId}', async (event) => {
    const data = event.data?.data();
    if (!data?.content) {
        console.log(`Skipping vector indexing for ${event.params.postId} - no content`);
        return;
    }
    try {
        const embedding = await (0, embeddings_1.generateEmbedding)(data.content);
        const index = (0, pinecone_1.getPineconeIndex)();
        await index.namespace('posts').upsert([{
                id: event.params.postId,
                values: embedding,
                metadata: {
                    type: 'post',
                    authorId: data.authorUserId || data.authorBusinessPageId || 'unknown',
                    content_preview: data.content.substring(0, 200),
                    city: data.city || '',
                    state: data.state || '',
                    latitude: data.latitude || 0,
                    longitude: data.longitude || 0,
                    createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
                    firestoreId: event.params.postId,
                }
            }]);
        console.log(`Successfully indexed post ${event.params.postId} to Pinecone`);
    }
    catch (error) {
        console.error(`Error indexing post ${event.params.postId}:`, error);
    }
});
