"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onModerationReportCreated = void 0;
const firestore_1 = require("firebase-functions/v2/firestore");
const firebase_functions_1 = require("firebase-functions");
const firestore_2 = require("firebase-admin/firestore");
const shared_1 = require("./shared");
exports.onModerationReportCreated = (0, firestore_1.onDocumentCreated)({
    document: 'tribes/{tribeId}/reports/{reportId}',
    region: 'us-central1',
    memory: '256MiB',
    timeoutSeconds: 30,
    retry: false,
}, async (event) => {
    const snap = event.data;
    if (!snap)
        return;
    const reportData = snap.data();
    const tribeId = event.params.tribeId;
    const reportId = event.params.reportId;
    const targetId = typeof reportData.targetId === 'string' ? reportData.targetId : '';
    const targetType = reportData.targetType === 'comment' ? 'comment' : 'post';
    const reporterId = typeof reportData.reporterId === 'string' ? reportData.reporterId : undefined;
    if (!tribeId || !targetId)
        return;
    const db = (0, firestore_2.getFirestore)();
    try {
        if (targetType === 'comment') {
            await (0, shared_1.appendCommentEscalationDecision)({
                db,
                tribeId,
                reportId,
                targetId,
                reason: typeof reportData.reason === 'string' ? reportData.reason : '',
                reporterId,
            });
            return;
        }
        const postSnap = await db.collection('social_posts').doc(targetId).get();
        if (!postSnap.exists) {
            firebase_functions_1.logger.warn('[Moderation] Report target not found', { tribeId, reportId, targetId });
            return;
        }
        await (0, shared_1.evaluateTribePostModeration)({
            db,
            tribeId,
            postId: targetId,
            postData: postSnap.data() || {},
            triggerSource: 'report',
            relatedReportId: reportId,
        });
    }
    catch (error) {
        firebase_functions_1.logger.error('[Moderation] Error processing report trigger', {
            error,
            tribeId,
            reportId,
            targetId,
        });
    }
});
