"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EMBEDDER = exports.ai = void 0;
const genkit_1 = require("genkit");
const google_genai_1 = require("@genkit-ai/google-genai");
/**
 * Genkit instance used inside Cloud Functions. Mirrors the setup in
 * `src/ai/genkit.ts` but lives in the functions package so it can be
 * deployed independently of the Next.js bundle.
 *
 * Authentication is automatic — Cloud Functions run with a Google
 * service account that has Vertex AI access by default.
 */
const aiPlugin = (0, google_genai_1.vertexAI)({ location: 'us-central1' });
exports.ai = (0, genkit_1.genkit)({ plugins: [aiPlugin] });
/** Embedding model. 768-dim — match this in your Pinecone index. */
exports.EMBEDDER = google_genai_1.vertexAI.embedder('text-embedding-005');
