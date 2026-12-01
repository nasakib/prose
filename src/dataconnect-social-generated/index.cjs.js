const { queryRef, executeQuery, validateArgsWithOptions, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'social',
  service: 'studio',
  location: 'us-east1'
};
exports.connectorConfig = connectorConfig;

const createPostRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreatePost', inputVars);
}
createPostRef.operationName = 'CreatePost';
exports.createPostRef = createPostRef;

exports.createPost = function createPost(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createPostRef(dcInstance, inputVars));
}
;

const likePostRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'LikePost', inputVars);
}
likePostRef.operationName = 'LikePost';
exports.likePostRef = likePostRef;

exports.likePost = function likePost(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(likePostRef(dcInstance, inputVars));
}
;

const unlikePostRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UnlikePost', inputVars);
}
unlikePostRef.operationName = 'UnlikePost';
exports.unlikePostRef = unlikePostRef;

exports.unlikePost = function unlikePost(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(unlikePostRef(dcInstance, inputVars));
}
;

const repostPostRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'RepostPost', inputVars);
}
repostPostRef.operationName = 'RepostPost';
exports.repostPostRef = repostPostRef;

exports.repostPost = function repostPost(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(repostPostRef(dcInstance, inputVars));
}
;

const addCommentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddComment', inputVars);
}
addCommentRef.operationName = 'AddComment';
exports.addCommentRef = addCommentRef;

exports.addComment = function addComment(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(addCommentRef(dcInstance, inputVars));
}
;

const followActorRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'FollowActor', inputVars);
}
followActorRef.operationName = 'FollowActor';
exports.followActorRef = followActorRef;

exports.followActor = function followActor(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars);
  return executeMutation(followActorRef(dcInstance, inputVars));
}
;

const unfollowActorRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UnfollowActor', inputVars);
}
unfollowActorRef.operationName = 'UnfollowActor';
exports.unfollowActorRef = unfollowActorRef;

exports.unfollowActor = function unfollowActor(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars);
  return executeMutation(unfollowActorRef(dcInstance, inputVars));
}
;

const createChatThreadRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateChatThread', inputVars);
}
createChatThreadRef.operationName = 'CreateChatThread';
exports.createChatThreadRef = createChatThreadRef;

exports.createChatThread = function createChatThread(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(createChatThreadRef(dcInstance, inputVars));
}
;

const addChatParticipantRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddChatParticipant', inputVars);
}
addChatParticipantRef.operationName = 'AddChatParticipant';
exports.addChatParticipantRef = addChatParticipantRef;

exports.addChatParticipant = function addChatParticipant(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(addChatParticipantRef(dcInstance, inputVars));
}
;

const sendChatMessageRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'SendChatMessage', inputVars);
}
sendChatMessageRef.operationName = 'SendChatMessage';
exports.sendChatMessageRef = sendChatMessageRef;

exports.sendChatMessage = function sendChatMessage(dcOrVars, vars) {
  const { dc: dcInstance, vars: inputVars } = validateArgs(connectorConfig, dcOrVars, vars, true);
  return executeMutation(sendChatMessageRef(dcInstance, inputVars));
}
;

const getPulseRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetPulse', inputVars);
}
getPulseRef.operationName = 'GetPulse';
exports.getPulseRef = getPulseRef;

exports.getPulse = function getPulse(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, false);
  return executeQuery(getPulseRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getFollowingPulseRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetFollowingPulse', inputVars);
}
getFollowingPulseRef.operationName = 'GetFollowingPulse';
exports.getFollowingPulseRef = getFollowingPulseRef;

exports.getFollowingPulse = function getFollowingPulse(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getFollowingPulseRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getActorPostsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetActorPosts', inputVars);
}
getActorPostsRef.operationName = 'GetActorPosts';
exports.getActorPostsRef = getActorPostsRef;

exports.getActorPosts = function getActorPosts(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, false);
  return executeQuery(getActorPostsRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getChatThreadsRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetChatThreads', inputVars);
}
getChatThreadsRef.operationName = 'GetChatThreads';
exports.getChatThreadsRef = getChatThreadsRef;

exports.getChatThreads = function getChatThreads(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, false);
  return executeQuery(getChatThreadsRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;

const getChatMessagesRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetChatMessages', inputVars);
}
getChatMessagesRef.operationName = 'GetChatMessages';
exports.getChatMessagesRef = getChatMessagesRef;

exports.getChatMessages = function getChatMessages(dcOrVars, varsOrOptions, options) {
  
  const { dc: dcInstance, vars: inputVars, options: inputOpts } = validateArgsWithOptions(connectorConfig, dcOrVars, varsOrOptions, options, true, true);
  return executeQuery(getChatMessagesRef(dcInstance, inputVars), inputOpts && inputOpts.fetchPolicy);
}
;
