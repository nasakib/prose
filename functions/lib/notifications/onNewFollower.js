"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onNewFollower = void 0;
const firestore_1 = require("firebase-functions/v2/firestore");
const firebase_functions_1 = require("firebase-functions");
const firestore_2 = require("firebase-admin/firestore");
const sender_1 = require("./sender");
exports.onNewFollower = (0, firestore_1.onDocumentCreated)({
    document: 'connections/{connectionId}',
    region: 'us-central1',
}, async (event) => {
    const snap = event.data;
    if (!snap)
        return;
    const data = snap.data();
    const { followerId, followingId, followingType } = data;
    // Only notify if following a USER
    if (followingType !== 'USER')
        return;
    // Fetch follower name
    const db = (0, firestore_2.getFirestore)();
    const followerDoc = await db.collection('users').doc(followerId).get();
    const followerName = followerDoc.exists ? followerDoc.data()?.name || 'Someone' : 'Someone';
    firebase_functions_1.logger.info(`Sending new follower notification to ${followingId}`);
    await (0, sender_1.sendPushNotification)(followingId, 'New Follower', `${followerName} started following you.`, `/users/${followerId}`);
});
