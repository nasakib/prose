"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onNewComment = void 0;
const firestore_1 = require("firebase-functions/v2/firestore");
const firebase_functions_1 = require("firebase-functions");
const firestore_2 = require("firebase-admin/firestore");
const sender_1 = require("./sender");
exports.onNewComment = (0, firestore_1.onDocumentCreated)({
    document: 'social_posts/{postId}/comments/{commentId}',
    region: 'us-central1',
}, async (event) => {
    const snap = event.data;
    if (!snap)
        return;
    const data = snap.data();
    const { authorId, authorName } = data;
    const postId = event.params.postId;
    // Fetch the post to get the authorId
    const db = (0, firestore_2.getFirestore)();
    const postDoc = await db.collection('social_posts').doc(postId).get();
    if (!postDoc.exists)
        return;
    const postData = postDoc.data();
    const postAuthorId = postData?.authorId;
    if (!postAuthorId || postAuthorId === authorId)
        return;
    firebase_functions_1.logger.info(`Sending new comment notification to post author ${postAuthorId}`);
    await (0, sender_1.sendPushNotification)(postAuthorId, 'New Comment', `${authorName || 'Someone'} commented on your post.`, `/pulse`);
});
