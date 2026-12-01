"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeAiModerationSignal = normalizeAiModerationSignal;
exports.parseAiModerationResponse = parseAiModerationResponse;
exports.evaluateTribePostModeration = evaluateTribePostModeration;
exports.appendCommentEscalationDecision = appendCommentEscalationDecision;
const firestore_1 = require("firebase-admin/firestore");
const firebase_functions_1 = require("firebase-functions");
const policy_1 = require("./policy");
const evaluator_1 = require("./evaluator");
const COLLECTIONS = {
    BUSINESSES: 'businesses',
    TRIBES: 'tribes',
    SOCIAL_POSTS: 'social_posts',
    USERS: 'users',
};
const SUBCOLLECTIONS = {
    MEMBERS: 'members',
    MODERATION_DECISIONS: 'moderation_decisions',
    REPORTS: 'reports',
};
function getPostRef(db, postId) {
    return db.collection(COLLECTIONS.SOCIAL_POSTS).doc(postId);
}
function getTribeRef(db, tribeId) {
    return db.collection(COLLECTIONS.TRIBES).doc(tribeId);
}
function trimPreview(value, maxLength = 220) {
    if (typeof value !== 'string')
        return undefined;
    const trimmed = value.trim();
    if (!trimmed)
        return undefined;
    return trimmed.length > maxLength ? `${trimmed.slice(0, maxLength - 1)}…` : trimmed;
}
function normalizeAiModerationSignal(raw) {
    if (!raw)
        return null;
    const safe = Boolean(raw.safe);
    const category = typeof raw.category === 'string'
        ? raw.category
        : safe
            ? 'safe'
            : 'unsafe';
    return {
        safe,
        category,
        reason: typeof raw.reason === 'string' ? raw.reason : '',
        confidence: (0, policy_1.clampModerationConfidence)(typeof raw.confidence === 'number' ? raw.confidence : null),
    };
}
function parseAiModerationResponse(responseText) {
    try {
        const cleaned = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const parsed = JSON.parse(cleaned);
        return normalizeAiModerationSignal(parsed);
    }
    catch {
        return null;
    }
}
async function getTribeContext(db, tribeId) {
    const tribeRef = getTribeRef(db, tribeId);
    const tribeSnap = await tribeRef.get();
    if (!tribeSnap.exists) {
        throw new Error(`Tribe ${tribeId} not found.`);
    }
    const tribeData = (tribeSnap.data() || {});
    const policy = (0, policy_1.normalizeTribeModerationPolicy)(tribeData.moderationPolicy);
    if (!tribeData.moderationPolicy) {
        await tribeRef.set({ moderationPolicy: (0, policy_1.getDefaultTribeModerationPolicy)() }, { merge: true }).catch(() => { });
    }
    return {
        tribeData,
        policy,
    };
}
async function buildReportSnapshot(db, tribeId, targetId) {
    const reportsSnap = await getTribeRef(db, tribeId)
        .collection(SUBCOLLECTIONS.REPORTS)
        .where('targetId', '==', targetId)
        .where('targetType', '==', 'post')
        .get();
    const activeReports = reportsSnap.docs.filter((doc) => doc.data().status !== 'dismissed');
    const uniqueReporterIds = Array.from(new Set(activeReports
        .map((doc) => doc.data().reporterId)
        .filter((reporterId) => typeof reporterId === 'string' && reporterId.length > 0)));
    if (uniqueReporterIds.length === 0) {
        return {
            reportCount: activeReports.length,
            uniqueReporterCount: 0,
            weightedReportCount: activeReports.length,
            reasons: activeReports
                .map((doc) => doc.data().reason)
                .filter((reason) => typeof reason === 'string' && reason.length > 0)
                .slice(0, 5),
            latestReportId: activeReports[activeReports.length - 1]?.id,
        };
    }
    const tribeRef = getTribeRef(db, tribeId);
    const memberRefs = uniqueReporterIds.map((reporterId) => tribeRef.collection(SUBCOLLECTIONS.MEMBERS).doc(reporterId));
    const userRefs = uniqueReporterIds.map((reporterId) => db.collection(COLLECTIONS.USERS).doc(reporterId));
    const docs = await db.getAll(...memberRefs, ...userRefs);
    const memberDocs = docs.slice(0, memberRefs.length);
    const userDocs = docs.slice(memberRefs.length);
    const memberByReporter = new Map(uniqueReporterIds.map((reporterId, index) => [reporterId, memberDocs[index]]));
    const userByReporter = new Map(uniqueReporterIds.map((reporterId, index) => [reporterId, userDocs[index]]));
    const weightedReportCount = uniqueReporterIds.reduce((total, reporterId) => {
        const memberRole = memberByReporter.get(reporterId)?.data()?.role;
        const authTier = Number(userByReporter.get(reporterId)?.data()?.authTier ?? 0);
        let multiplier = 1;
        if (memberRole && (0, policy_1.isTribeModeratorRole)(memberRole)) {
            multiplier = String(memberRole).toUpperCase() === 'ADMIN' ? 1.6 : 1.4;
        }
        else if (authTier >= 3) {
            multiplier = 1.2;
        }
        return total + multiplier;
    }, 0);
    return {
        reportCount: activeReports.length,
        uniqueReporterCount: uniqueReporterIds.length,
        weightedReportCount,
        reasons: activeReports
            .map((doc) => doc.data().reason)
            .filter((reason) => typeof reason === 'string' && reason.length > 0)
            .slice(0, 5),
        latestReportId: activeReports[activeReports.length - 1]?.id,
    };
}
async function isHighTrustActor(db, tribeId, tribeData, postData) {
    const authorUserId = typeof postData.authorUserId === 'string' ? postData.authorUserId : null;
    if (!authorUserId)
        return false;
    if (tribeData.creatorId === authorUserId)
        return true;
    if (Array.isArray(tribeData.coCreatorIds) && tribeData.coCreatorIds.includes(authorUserId))
        return true;
    const memberSnap = await getTribeRef(db, tribeId)
        .collection(SUBCOLLECTIONS.MEMBERS)
        .doc(authorUserId)
        .get();
    if ((0, policy_1.isTribeModeratorRole)(memberSnap.data()?.role)) {
        return true;
    }
    const userSnap = await db.collection(COLLECTIONS.USERS).doc(authorUserId).get();
    return Number(userSnap.data()?.authTier ?? 0) >= 3;
}
async function appendDecisionRecord(db, input) {
    const ref = getTribeRef(db, input.tribeId)
        .collection(SUBCOLLECTIONS.MODERATION_DECISIONS)
        .doc();
    await ref.set({
        ...input,
        aiLabel: input.aiLabel ?? null,
        aiConfidence: input.aiConfidence ?? null,
        aiReason: input.aiReason ?? null,
        contentPreview: input.contentPreview ?? null,
        reportedActorId: input.reportedActorId ?? null,
        targetPath: input.targetPath ?? null,
        relatedReportId: input.relatedReportId ?? null,
        createdAt: firestore_1.FieldValue.serverTimestamp(),
    });
    return ref.id;
}
async function evaluateTribePostModeration(input) {
    const db = input.db ?? (0, firestore_1.getFirestore)();
    const { tribeData, policy } = await getTribeContext(db, input.tribeId);
    const postRef = getPostRef(db, input.postId);
    const postData = input.postData;
    const aiSignal = input.aiSignal ?? normalizeAiModerationSignal(postData.aiModeration ?? null);
    const reportSnapshot = await buildReportSnapshot(db, input.tribeId, input.postId);
    const evaluation = (0, evaluator_1.evaluateTribeModeration)({
        policy,
        aiLabel: aiSignal?.safe ? 'safe' : aiSignal?.category,
        aiConfidence: aiSignal?.safe ? 0 : aiSignal?.confidence,
        reportCount: reportSnapshot.reportCount,
        uniqueReporterCount: reportSnapshot.uniqueReporterCount,
        weightedReportCount: reportSnapshot.weightedReportCount,
        isHighTrustActor: await isHighTrustActor(db, input.tribeId, tribeData, postData),
    });
    const effectiveAction = (0, evaluator_1.getEffectiveAutomaticAction)(evaluation.action, {
        hidden: postData.hidden,
        commentsLocked: postData.commentsLocked,
        quarantined: postData.quarantined,
    });
    if (effectiveAction === 'no_action') {
        await postRef.set({
            moderationState: {
                latestAction: 'no_action',
                decisionMode: 'automatic',
                triggerSource: input.triggerSource,
                reasonSummary: evaluation.reasonSummary,
                reportCount: reportSnapshot.reportCount,
                uniqueReporterCount: reportSnapshot.uniqueReporterCount,
                weightedReportCount: reportSnapshot.weightedReportCount,
                aiLabel: aiSignal?.category ?? null,
                aiConfidence: aiSignal?.safe ? 0 : aiSignal?.confidence ?? null,
                updatedAt: firestore_1.FieldValue.serverTimestamp(),
            },
        }, { merge: true });
        return;
    }
    const nextState = (0, evaluator_1.applyTribeModerationAction)(effectiveAction, {
        hidden: postData.hidden,
        commentsLocked: postData.commentsLocked,
        quarantined: postData.quarantined,
    });
    const decisionId = await appendDecisionRecord(db, {
        tribeId: input.tribeId,
        sourceContentId: input.postId,
        sourceContentType: 'post',
        action: effectiveAction,
        decisionMode: 'automatic',
        triggerSource: input.triggerSource,
        reasonSummary: evaluation.reasonSummary,
        reportCount: reportSnapshot.reportCount,
        uniqueReporterCount: reportSnapshot.uniqueReporterCount,
        weightedReportCount: reportSnapshot.weightedReportCount,
        aiLabel: aiSignal?.category ?? null,
        aiConfidence: aiSignal?.safe ? 0 : aiSignal?.confidence ?? null,
        aiReason: aiSignal?.reason ?? null,
        contentPreview: trimPreview(postData.content),
        reportedActorId: typeof postData.authorUserId === 'string'
            ? postData.authorUserId
            : typeof postData.authorBusinessPageId === 'string'
                ? postData.authorBusinessPageId
                : null,
        targetPath: postRef.path,
        relatedReportId: input.relatedReportId ?? reportSnapshot.latestReportId,
    });
    await postRef.set({
        hidden: nextState.hidden,
        commentsLocked: nextState.commentsLocked,
        quarantined: nextState.quarantined,
        moderationFlag: aiSignal && !aiSignal.safe ? aiSignal.category : null,
        moderationReason: evaluation.reasonSummary,
        moderatedAt: firestore_1.FieldValue.serverTimestamp(),
        moderationState: {
            latestAction: effectiveAction,
            latestDecisionId: decisionId,
            decisionMode: 'automatic',
            triggerSource: input.triggerSource,
            reasonSummary: evaluation.reasonSummary,
            reportCount: reportSnapshot.reportCount,
            uniqueReporterCount: reportSnapshot.uniqueReporterCount,
            weightedReportCount: reportSnapshot.weightedReportCount,
            aiLabel: aiSignal?.category ?? null,
            aiConfidence: aiSignal?.safe ? 0 : aiSignal?.confidence ?? null,
            updatedAt: firestore_1.FieldValue.serverTimestamp(),
        },
    }, { merge: true });
    firebase_functions_1.logger.info('[Moderation] Decision recorded', {
        tribeId: input.tribeId,
        postId: input.postId,
        action: effectiveAction,
        triggerSource: input.triggerSource,
    });
}
async function appendCommentEscalationDecision(input) {
    const db = input.db ?? (0, firestore_1.getFirestore)();
    await appendDecisionRecord(db, {
        tribeId: input.tribeId,
        sourceContentId: input.targetId,
        sourceContentType: 'comment',
        action: 'escalate',
        decisionMode: 'automatic',
        triggerSource: 'report',
        reasonSummary: 'Comment reports route to human review until parent-path metadata is available.',
        reportCount: 1,
        uniqueReporterCount: input.reporterId ? 1 : 0,
        weightedReportCount: input.reporterId ? 1 : 0,
        contentPreview: trimPreview(input.reason),
        relatedReportId: input.reportId,
    });
}
