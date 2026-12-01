"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cleanupExpiredStatuses = void 0;
const scheduler_1 = require("firebase-functions/v2/scheduler");
const firestore_1 = require("firebase-admin/firestore");
const firebase_functions_1 = require("firebase-functions");
/**
 * cleanupExpiredStatuses
 * ----------------------
 * Runs every hour. Clears statusMessage and statusUpdatedAt from user
 * profiles where the status was set more than 24 hours ago. This prevents
 * stale statuses from persisting in Firestore indefinitely (the client-side
 * expiry check is cosmetic only).
 */
exports.cleanupExpiredStatuses = (0, scheduler_1.onSchedule)({
    schedule: 'every 1 hours',
    region: 'us-central1',
    memory: '256MiB',
    timeoutSeconds: 120,
}, async () => {
    const db = (0, firestore_1.getFirestore)();
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
    // Firestore inequality on statusUpdatedAt requires an index.
    // Compound filter: statusUpdatedAt < cutoff AND statusMessage != null
    const staleUsers = await db
        .collection('users')
        .where('statusUpdatedAt', '<', cutoff)
        .where('statusMessage', '!=', null)
        .limit(500)
        .get();
    if (staleUsers.empty) {
        firebase_functions_1.logger.info('[cleanup] No expired statuses found.');
        return;
    }
    // Firestore batches are limited to 500 operations
    const batch = db.batch();
    staleUsers.docs.forEach((doc) => {
        batch.update(doc.ref, {
            statusMessage: null,
            statusUpdatedAt: null,
        });
    });
    await batch.commit();
    firebase_functions_1.logger.info(`[cleanup] Cleared ${staleUsers.size} expired statuses.`);
});
