"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PINECONE_API_KEY = void 0;
exports.getPostsIndex = getPostsIndex;
const pinecone_1 = require("@pinecone-database/pinecone");
const params_1 = require("firebase-functions/params");
/**
 * Secret-managed Pinecone API key. Bind this to the function via
 * `onDocumentCreated({ secrets: [PINECONE_API_KEY], ... }, ...)`.
 */
exports.PINECONE_API_KEY = (0, params_1.defineSecret)('PINECONE_API_KEY');
let cached = null;
function getPostsIndex() {
    if (!cached) {
        cached = new pinecone_1.Pinecone({ apiKey: exports.PINECONE_API_KEY.value() });
    }
    const indexName = process.env.PINECONE_POSTS_INDEX;
    if (!indexName)
        throw new Error('PINECONE_POSTS_INDEX env var is required.');
    return cached.index(indexName);
}
