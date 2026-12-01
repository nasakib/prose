"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateEmbedding = generateEmbedding;
const generative_ai_1 = require("@google/generative-ai");
let genAI = null;
async function generateEmbedding(text) {
    if (!genAI) {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error('GEMINI_API_KEY is not set in Cloud Functions environment');
        }
        genAI = new generative_ai_1.GoogleGenerativeAI(apiKey);
    }
    // text-embedding-004 returns 768 dimensions
    const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
    const result = await model.embedContent(text);
    const embedding = result.embedding.values;
    return embedding;
}
