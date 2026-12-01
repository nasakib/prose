"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onPlanInvite = void 0;
const firestore_1 = require("firebase-functions/v2/firestore");
const firebase_functions_1 = require("firebase-functions");
const sender_1 = require("./sender");
exports.onPlanInvite = (0, firestore_1.onDocumentCreated)({
    document: 'publicPlans/{planId}/invites/{inviteId}',
    region: 'us-central1',
}, async (event) => {
    const snap = event.data;
    if (!snap)
        return;
    const data = snap.data();
    const { inviteeId, inviterName } = data;
    if (!inviteeId)
        return;
    firebase_functions_1.logger.info(`Sending plan invite notification to ${inviteeId}`);
    await (0, sender_1.sendPushNotification)(inviteeId, 'New Plan Invite', `${inviterName || 'Someone'} invited you to a plan.`, `/planner`);
});
