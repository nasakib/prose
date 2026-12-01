"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moderateTribePost = void 0;
const firestore_1 = require("firebase-functions/v2/firestore");
const firebase_functions_1 = require("firebase-functions");
const firestore_2 = require("firebase-admin/firestore");
const generative_ai_1 = require("@google/generative-ai");
const params_1 = require("firebase-functions/params");
const shared_1 = require("./shared");
const GEMINI_API_KEY = (0, params_1.defineSecret)('GEMINI_API_KEY');
/**
 * Day 33: Automated Tribe Governance.
 *
 * Fires on every new tribe post stored in `social_posts`.
 * Captures AI confidence on the post, then lets the moderation evaluator
 * combine AI and report signals into a reversible action.
 */
exports.moderateTribePost = (0, firestore_1.onDocumentCreated)({
    document: 'social_posts/{postId}',
    region: 'us-central1',
    secrets: [GEMINI_API_KEY],
    memory: '256MiB',
    timeoutSeconds: 30,
    retry: false,
}, async (event) => {
    const snap = event.data;
    if (!snap)
        return;
    const db = (0, firestore_2.getFirestore)();
    const data = snap.data();
    const tribeId = typeof data.tribeId === 'string' ? data.tribeId : '';
    const content = data.content || data.text || '';
    const postId = event.params.postId;
    if (!tribeId || !content || content.length < 5)
        return;
    const tribeSnap = await db.collection('tribes').doc(tribeId).get();
    if (!tribeSnap.exists || tribeSnap.data()?.isAiEnabled === false) {
        return;
    }
    try {
        const genAI = new generative_ai_1.GoogleGenerativeAI(GEMINI_API_KEY.value());
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
        const result = await model.generateContent({
            contents: [{
                    role: 'user',
                    parts: [{
                            text: `You are a content moderation system for a local tribe discussion board.

Evaluate the following post for safety violations. Return a JSON object with:
- "safe": boolean (true if the post is acceptable)
- "reason": string (brief explanation if flagged)
- "category": string (one of: "spam", "hate_speech", "harassment", "inappropriate", "off_topic", "safe")
- "confidence": number (0 to 1 indicating confidence that the label is correct)

The post should be flagged if it contains:
- Hate speech, slurs, or discriminatory language
- Personal attacks or harassment
- Spam or promotional content
- Explicit or violent content
- Doxxing or sharing private information

POST CONTENT:
"${content.substring(0, 500)}"

Return only the JSON object, no markdown wrapping.`,
                        }],
                }],
        });
        const responseText = result.response.text();
        const moderation = (0, shared_1.parseAiModerationResponse)(responseText);
        if (!moderation) {
            firebase_functions_1.logger.warn('[Moderation] Failed to parse AI response', { responseText });
            return;
        }
        await db.collection('social_posts').doc(postId).set({
            aiModeration: {
                safe: moderation.safe,
                category: moderation.category,
                reason: moderation.reason,
                confidence: moderation.confidence,
                moderatedAt: firestore_2.FieldValue.serverTimestamp(),
            },
        }, { merge: true });
        await (0, shared_1.evaluateTribePostModeration)({
            db,
            tribeId,
            postId,
            postData: {
                ...data,
                aiModeration: {
                    safe: moderation.safe,
                    category: moderation.category,
                    reason: moderation.reason,
                    confidence: moderation.confidence,
                },
            },
            triggerSource: 'ai',
            aiSignal: moderation,
        });
        firebase_functions_1.logger.info('[Moderation] Post evaluated', {
            tribeId,
            postId,
            category: moderation.category,
            confidence: moderation.confidence,
        });
    }
    catch (error) {
        firebase_functions_1.logger.error('[Moderation] Error evaluating post', { error, tribeId, postId });
        // Don't hide posts on error — fail open
    }
});
