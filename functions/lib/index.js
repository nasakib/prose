"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onModerationReportCreated = exports.moderateTribePost = exports.onLocationUpdate = exports.indexNewPost = exports.onNewComment = exports.onNearbyDeal = exports.onPlanInvite = exports.onNewFollower = exports.aggregateDemandSignals = exports.cleanupExpiredStatuses = exports.onPostCreated = void 0;
const app_1 = require("firebase-admin/app");
const firestore_1 = require("firebase-functions/v2/firestore");
const firebase_functions_1 = require("firebase-functions");
const vectorizePost_1 = require("./pinecone/vectorizePost");
const client_1 = require("./pinecone/client");
(0, app_1.initializeApp)();
/**
 * onPostCreated
 * -------------
 * Fires for every new document in `social_posts`. Delegates to
 * `vectorizePost`, which itself enforces the E2E privacy boundary
 * (private_e2e posts are dropped before any external call is made).
 *
 * The handler always resolves successfully so a transient Pinecone
 * error does not put the function into a retry loop that could amplify
 * cost or leak partial data.
 */
exports.onPostCreated = (0, firestore_1.onDocumentCreated)({
    document: 'social_posts/{postId}',
    region: 'us-central1',
    secrets: [client_1.PINECONE_API_KEY],
    // No retries — failures are recorded on the doc for backfill instead.
    retry: false,
    memory: '512MiB',
    timeoutSeconds: 60,
}, async (event) => {
    const snap = event.data;
    if (!snap) {
        firebase_functions_1.logger.warn('onPostCreated: event.data is undefined');
        return;
    }
    const result = await (0, vectorizePost_1.vectorizePost)(event.params.postId, snap.data());
    firebase_functions_1.logger.info('onPostCreated: done', { postId: event.params.postId, ...result });
});
// ── Scheduled cleanup ──
var cleanup_expired_statuses_1 = require("./cleanup-expired-statuses");
Object.defineProperty(exports, "cleanupExpiredStatuses", { enumerable: true, get: function () { return cleanup_expired_statuses_1.cleanupExpiredStatuses; } });
// ── Demand aggregation (nightly cron) ──
var demand_aggregator_1 = require("./demand-aggregator");
Object.defineProperty(exports, "aggregateDemandSignals", { enumerable: true, get: function () { return demand_aggregator_1.aggregateDemandSignals; } });
// ── Notifications ──
var onNewFollower_1 = require("./notifications/onNewFollower");
Object.defineProperty(exports, "onNewFollower", { enumerable: true, get: function () { return onNewFollower_1.onNewFollower; } });
var onPlanInvite_1 = require("./notifications/onPlanInvite");
Object.defineProperty(exports, "onPlanInvite", { enumerable: true, get: function () { return onPlanInvite_1.onPlanInvite; } });
var onNearbyDeal_1 = require("./notifications/onNearbyDeal");
Object.defineProperty(exports, "onNearbyDeal", { enumerable: true, get: function () { return onNearbyDeal_1.onNearbyDeal; } });
var onNewComment_1 = require("./notifications/onNewComment");
Object.defineProperty(exports, "onNewComment", { enumerable: true, get: function () { return onNewComment_1.onNewComment; } });
var indexNewPost_1 = require("./notifications/indexNewPost");
Object.defineProperty(exports, "indexNewPost", { enumerable: true, get: function () { return indexNewPost_1.indexNewPost; } });
var onLocationUpdate_1 = require("./notifications/onLocationUpdate");
Object.defineProperty(exports, "onLocationUpdate", { enumerable: true, get: function () { return onLocationUpdate_1.onLocationUpdate; } });
// ── AI Moderation ──
var moderateTribePost_1 = require("./moderation/moderateTribePost");
Object.defineProperty(exports, "moderateTribePost", { enumerable: true, get: function () { return moderateTribePost_1.moderateTribePost; } });
var onModerationReportCreated_1 = require("./moderation/onModerationReportCreated");
Object.defineProperty(exports, "onModerationReportCreated", { enumerable: true, get: function () { return onModerationReportCreated_1.onModerationReportCreated; } });
