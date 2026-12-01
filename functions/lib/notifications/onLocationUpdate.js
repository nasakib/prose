"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onLocationUpdate = void 0;
const firestore_1 = require("firebase-functions/v2/firestore");
const firebase_functions_1 = require("firebase-functions");
const firestore_2 = require("firebase-admin/firestore");
const sender_1 = require("./sender");
/**
 * Day 27: Proximity Push Notifications.
 *
 * Triggers when a user's location document updates.
 * If the user's geohash overlaps with an active ad campaign or a saved spot,
 * sends a localized FCM push notification.
 *
 * Enforces a 24-hour cooldown per user to prevent spam.
 */
exports.onLocationUpdate = (0, firestore_1.onDocumentWritten)({
    document: 'user_locations/{userId}',
    region: 'us-central1',
    memory: '256MiB',
}, async (event) => {
    const after = event.data?.after?.data();
    if (!after)
        return;
    const userId = event.params.userId;
    const userGeohash = after.geohash || '';
    if (!userGeohash || userGeohash.length < 4)
        return;
    // Check locationMode — respect privacy
    if (after.locationMode === 'hidden')
        return;
    const db = (0, firestore_2.getFirestore)();
    // ── 24-hour cooldown check ──
    const cooldownRef = db.collection('proximity_cooldowns').doc(userId);
    const cooldownSnap = await cooldownRef.get();
    if (cooldownSnap.exists) {
        const lastSent = cooldownSnap.data()?.lastNotifiedAt?.toDate?.();
        if (lastSent && Date.now() - lastSent.getTime() < 24 * 60 * 60 * 1000) {
            firebase_functions_1.logger.info(`[ProximityPush] Cooldown active for user ${userId}`);
            return;
        }
    }
    // ── Check for overlapping ad campaigns ──
    const geohashPrefix = userGeohash.substring(0, 4);
    const activeAdsSnap = await db.collection('ad_campaigns')
        .where('status', '==', 'active')
        .where('geohash', '>=', geohashPrefix)
        .where('geohash', '<=', geohashPrefix + '\uf8ff')
        .limit(3)
        .get();
    if (!activeAdsSnap.empty) {
        const topAd = activeAdsSnap.docs[0].data();
        const businessName = topAd.businessName || 'a local business';
        await (0, sender_1.sendPushNotification)(userId, '📍 Nearby Deal', `${businessName} has a promotion near you!`, '/pulse');
        await cooldownRef.set({
            lastNotifiedAt: firestore_2.FieldValue.serverTimestamp(),
            triggeredBy: 'ad_campaign',
            adId: activeAdsSnap.docs[0].id,
        });
        firebase_functions_1.logger.info(`[ProximityPush] Sent ad notification to ${userId}`);
        return;
    }
    // ── Check for nearby saved spots ──
    const savedSpotsSnap = await db.collection('saved_spots')
        .where('userId', '==', userId)
        .where('geohash', '>=', geohashPrefix)
        .where('geohash', '<=', geohashPrefix + '\uf8ff')
        .limit(1)
        .get();
    if (!savedSpotsSnap.empty) {
        const spot = savedSpotsSnap.docs[0].data();
        await (0, sender_1.sendPushNotification)(userId, '⭐ Near a Saved Spot', `You're near ${spot.name || 'one of your saved spots'}!`, '/saved');
        await cooldownRef.set({
            lastNotifiedAt: firestore_2.FieldValue.serverTimestamp(),
            triggeredBy: 'saved_spot',
            spotId: savedSpotsSnap.docs[0].id,
        });
        firebase_functions_1.logger.info(`[ProximityPush] Sent saved spot notification to ${userId}`);
    }
});
