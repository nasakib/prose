"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onNearbyDeal = void 0;
const firestore_1 = require("firebase-functions/v2/firestore");
const firebase_functions_1 = require("firebase-functions");
const firestore_2 = require("firebase-admin/firestore");
const sender_1 = require("./sender");
exports.onNearbyDeal = (0, firestore_1.onDocumentCreated)({
    document: 'ad_campaigns/{campaignId}',
    region: 'us-central1',
}, async (event) => {
    const snap = event.data;
    if (!snap)
        return;
    const data = snap.data();
    if (data.tier !== 'local')
        return;
    // A real implementation would query users by geospatial proximity (e.g. Geohashes).
    // For this sprint, we'll notify users within the same city as a proxy.
    const city = data.targeting?.city || data.city;
    if (!city)
        return;
    const db = (0, firestore_2.getFirestore)();
    const localUsers = await db
        .collection('users')
        .where('city', '==', city)
        .limit(50)
        .get();
    if (localUsers.empty)
        return;
    firebase_functions_1.logger.info(`Sending nearby deal notification to ${localUsers.size} users in ${city}`);
    const sendPromises = localUsers.docs.map((userDoc) => {
        // Don't send to the business owner
        if (userDoc.id === data.businessId)
            return Promise.resolve();
        return (0, sender_1.sendPushNotification)(userDoc.id, 'Nearby Deal!', `A new local deal was just posted: ${data.content}`, `/pulse`);
    });
    await Promise.allSettled(sendPromises);
});
