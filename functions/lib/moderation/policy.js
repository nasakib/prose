"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.clampModerationConfidence = clampModerationConfidence;
exports.normalizeTribeModerationPolicy = normalizeTribeModerationPolicy;
exports.getDefaultTribeModerationPolicy = getDefaultTribeModerationPolicy;
exports.isTribeModeratorRole = isTribeModeratorRole;
const DEFAULT_POLICY = {
    autoHide: {
        minAiConfidence: 0.92,
        minReports: 3,
        minUniqueReporters: 2,
    },
    autoLock: {
        minAiConfidence: 0.78,
        minReports: 2,
        minUniqueReporters: 2,
    },
    escalateToHuman: {
        minAiConfidence: 0.55,
        minReports: 1,
        minUniqueReporters: 1,
    },
    reporterWeights: {
        verifiedUserMultiplier: 1.2,
        moderatorMultiplier: 1.4,
        adminMultiplier: 1.6,
    },
};
function clampThresholds(raw, fallback) {
    return {
        minAiConfidence: clampModerationConfidence(raw?.minAiConfidence ?? fallback.minAiConfidence),
        minReports: Math.max(0, Math.floor(raw?.minReports ?? fallback.minReports)),
        minUniqueReporters: Math.max(0, Math.floor(raw?.minUniqueReporters ?? fallback.minUniqueReporters)),
    };
}
function clampReporterWeights(raw, fallback) {
    return {
        verifiedUserMultiplier: Math.max(1, raw?.verifiedUserMultiplier ?? fallback.verifiedUserMultiplier),
        moderatorMultiplier: Math.max(1, raw?.moderatorMultiplier ?? fallback.moderatorMultiplier),
        adminMultiplier: Math.max(1, raw?.adminMultiplier ?? fallback.adminMultiplier),
    };
}
function clampModerationConfidence(value) {
    if (typeof value !== 'number' || Number.isNaN(value)) {
        return 0;
    }
    if (value < 0)
        return 0;
    if (value > 1)
        return 1;
    return value;
}
function normalizeTribeModerationPolicy(raw) {
    return {
        autoHide: clampThresholds(raw?.autoHide, DEFAULT_POLICY.autoHide),
        autoLock: clampThresholds(raw?.autoLock, DEFAULT_POLICY.autoLock),
        escalateToHuman: clampThresholds(raw?.escalateToHuman, DEFAULT_POLICY.escalateToHuman),
        reporterWeights: clampReporterWeights(raw?.reporterWeights, DEFAULT_POLICY.reporterWeights),
    };
}
function getDefaultTribeModerationPolicy() {
    return normalizeTribeModerationPolicy(DEFAULT_POLICY);
}
function isTribeModeratorRole(role) {
    if (typeof role !== 'string')
        return false;
    const normalizedRole = role.toUpperCase();
    return normalizedRole === 'ADMIN' || normalizedRole === 'MODERATOR';
}
