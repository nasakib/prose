"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aggregateDemandSignals = void 0;
const scheduler_1 = require("firebase-functions/v2/scheduler");
const firestore_1 = require("firebase-admin/firestore");
const firebase_functions_1 = require("firebase-functions");
/**
 * Nightly demand signal aggregation cron (Day 29).
 * Runs at 3:00 AM UTC daily.
 *
 * Reads raw demand_signals documents and aggregates them into
 * city-level "local_trends" summaries grouped by geohash prefix (4-char).
 *
 * The aggregated data powers the Local Metrics Visualizer and Babel Forge exports.
 */
exports.aggregateDemandSignals = (0, scheduler_1.onSchedule)({
    schedule: '0 3 * * *', // 3:00 AM UTC daily
    region: 'us-central1',
    memory: '512MiB',
    timeoutSeconds: 300,
}, async () => {
    const db = (0, firestore_1.getFirestore)();
    const now = new Date();
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    firebase_functions_1.logger.info('aggregateDemandSignals: starting', {
        period: yesterday.toISOString().split('T')[0],
    });
    // 1. Read all demand_signals docs updated in the last 24 hours
    const signalsSnap = await db
        .collection('demand_signals')
        .where('updatedAt', '>=', yesterday)
        .get();
    if (signalsSnap.empty) {
        firebase_functions_1.logger.info('aggregateDemandSignals: no signals to process');
        return;
    }
    // 2. Aggregate by city-level geohash prefix (first 4 chars)
    const aggregates = {};
    signalsSnap.forEach(doc => {
        const data = doc.data();
        const geohash = data.geohash || '';
        const prefix = geohash.substring(0, 4) || 'unknown';
        if (!aggregates[prefix]) {
            aggregates[prefix] = {
                totalSearches: 0,
                totalClicks: 0,
                totalImpressions: 0,
                uniqueUsers: new Set(),
                cities: new Set(),
            };
        }
        const agg = aggregates[prefix];
        agg.totalSearches += data.searchCount || 0;
        agg.totalClicks += data.clickCount || 0;
        agg.totalImpressions += data.impressionCount || 0;
        if (data.userId)
            agg.uniqueUsers.add(data.userId);
        if (data.city)
            agg.cities.add(data.city);
    });
    // 3. Write aggregated "local_trends" documents
    const batch = db.batch();
    const dateKey = yesterday.toISOString().split('T')[0]; // e.g., "2026-05-01"
    for (const [geohashPrefix, agg] of Object.entries(aggregates)) {
        const trendRef = db.collection('local_trends').doc(`${geohashPrefix}_${dateKey}`);
        batch.set(trendRef, {
            geohashPrefix,
            date: dateKey,
            totalSearches: agg.totalSearches,
            totalClicks: agg.totalClicks,
            totalImpressions: agg.totalImpressions,
            uniqueUserCount: agg.uniqueUsers.size,
            cities: Array.from(agg.cities),
            aggregatedAt: firestore_1.FieldValue.serverTimestamp(),
        }, { merge: true });
    }
    await batch.commit();
    firebase_functions_1.logger.info('aggregateDemandSignals: complete', {
        geohashRegions: Object.keys(aggregates).length,
        totalDocs: signalsSnap.size,
    });
});
