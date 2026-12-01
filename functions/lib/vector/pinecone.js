"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPineconeClient = getPineconeClient;
exports.getPineconeIndex = getPineconeIndex;
const pinecone_1 = require("@pinecone-database/pinecone");
let pineconeInstance = null;
function getPineconeClient() {
    if (!pineconeInstance) {
        if (!process.env.PINECONE_API_KEY) {
            throw new Error('PINECONE_API_KEY is missing in Cloud Functions environment');
        }
        pineconeInstance = new pinecone_1.Pinecone({
            apiKey: process.env.PINECONE_API_KEY,
        });
    }
    return pineconeInstance;
}
function getPineconeIndex() {
    const client = getPineconeClient();
    const indexName = process.env.PINECONE_POSTS_INDEX || 'spotlight-local-posts';
    return client.Index(indexName);
}
