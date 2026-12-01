"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendPushNotification = sendPushNotification;
const messaging_1 = require("firebase-admin/messaging");
const firestore_1 = require("firebase-admin/firestore");
const firebase_functions_1 = require("firebase-functions");
/**
 * Helper to send a push notification to a specific user.
 */
async function sendPushNotification(userId, title, body, link) {
    const db = (0, firestore_1.getFirestore)();
    const tokensSnap = await db
        .collection('users')
        .doc(userId)
        .collection('fcm_tokens')
        .get();
    if (tokensSnap.empty) {
        firebase_functions_1.logger.info(`No FCM tokens for user ${userId}`);
        return;
    }
    const tokens = tokensSnap.docs.map(doc => doc.id);
    const message = {
        notification: {
            title,
            body,
        },
        webpush: {
            fcmOptions: {
                link: link || '/',
            },
        },
        tokens,
    };
    try {
        const response = await (0, messaging_1.getMessaging)().sendEachForMulticast(message);
        if (response.failureCount > 0) {
            const failedTokens = [];
            response.responses.forEach((resp, idx) => {
                if (!resp.success) {
                    failedTokens.push(tokens[idx]);
                    // Clean up invalid tokens
                    if (resp.error?.code === 'messaging/invalid-registration-token' ||
                        resp.error?.code === 'messaging/registration-token-not-registered') {
                        tokensSnap.docs[idx].ref.delete().catch(() => { });
                    }
                }
            });
            firebase_functions_1.logger.warn(`Failed to send to ${response.failureCount} tokens`, failedTokens);
        }
    }
    catch (err) {
        firebase_functions_1.logger.error('Error sending push notification', err);
    }
}
