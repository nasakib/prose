import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddChatParticipantData {
  chatParticipant_insert: ChatParticipant_Key;
}

export interface AddChatParticipantVariables {
  threadId: string;
  userId?: string | null;
  businessPageId?: string | null;
}

export interface AddCommentData {
  comment_insert: Comment_Key;
}

export interface AddCommentVariables {
  postId: number;
  content: string;
  authorUserId?: string | null;
  authorBusinessPageId?: string | null;
  parentId?: number | null;
  googlePlaceId?: string | null;
  locationName?: string | null;
  planId?: string | null;
  mediaUrls?: string[] | null;
  mediaType?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  city?: string | null;
  state?: string | null;
}

export interface BusinessPage_Key {
  id: string;
  __typename?: 'BusinessPage_Key';
}

export interface BusinessRole_Key {
  id: number;
  __typename?: 'BusinessRole_Key';
}

export interface ChatMessage_Key {
  id: number;
  __typename?: 'ChatMessage_Key';
}

export interface ChatParticipant_Key {
  id: number;
  __typename?: 'ChatParticipant_Key';
}

export interface ChatThread_Key {
  id: string;
  __typename?: 'ChatThread_Key';
}

export interface Comment_Key {
  id: number;
  __typename?: 'Comment_Key';
}

export interface Connection_Key {
  id: number;
  __typename?: 'Connection_Key';
}

export interface CreateChatThreadData {
  chatThread_insert: ChatThread_Key;
}

export interface CreateChatThreadVariables {
  id: string;
  type: string;
  tribeId?: string | null;
}

export interface CreatePostData {
  post_insert: Post_Key;
}

export interface CreatePostVariables {
  content: string;
  authorUserId?: string | null;
  authorBusinessPageId?: string | null;
  tribeId?: string | null;
  googlePlaceId?: string | null;
  locationName?: string | null;
}

export interface FollowActorData {
  connection_insert: Connection_Key;
}

export interface FollowActorVariables {
  followerUserId?: string | null;
  followerBusinessPageId?: string | null;
  followingUserId?: string | null;
  followingBusinessPageId?: string | null;
}

export interface GetActorPostsData {
  posts: ({
    id: number;
    content: string;
    createdAt: TimestampString;
    likes: ({
      userId: string;
    })[];
  } & Post_Key)[];
}

export interface GetActorPostsVariables {
  userId?: string | null;
  businessPageId?: string | null;
}

export interface GetChatMessagesData {
  chatMessages: ({
    id: number;
    content: string;
    createdAt: TimestampString;
    authorUserId?: string | null;
    authorBusinessPageId?: string | null;
    replyToId?: number | null;
    user?: {
      name?: string | null;
    };
      businessPage?: {
        name: string;
      };
        replyTo?: {
          id: number;
          content: string;
          user?: {
            name?: string | null;
          };
            businessPage?: {
              name: string;
            };
        } & ChatMessage_Key;
  } & ChatMessage_Key)[];
}

export interface GetChatMessagesVariables {
  threadId: string;
  limit?: number | null;
}

export interface GetChatThreadsData {
  chatThreads: ({
    id: string;
    type: string;
    updatedAt: TimestampString;
    participants: ({
      userId?: string | null;
      businessPageId?: string | null;
      user?: {
        name?: string | null;
        username?: string | null;
        authTier?: number | null;
      };
        businessPage?: {
          name: string;
          username?: string | null;
          authTier?: number | null;
        };
    })[];
      messages: ({
        content: string;
        createdAt: TimestampString;
      })[];
  } & ChatThread_Key)[];
}

export interface GetChatThreadsVariables {
  userId?: string | null;
  businessPageId?: string | null;
}

export interface GetFollowingPulseData {
  posts: ({
    id: number;
    content: string;
    createdAt: TimestampString;
    authorUserId?: string | null;
    authorBusinessPageId?: string | null;
    user?: {
      id: string;
      name?: string | null;
      username?: string | null;
      authTier?: number | null;
    } & User_Key;
      likes: ({
        userId: string;
      })[];
        reposts: ({
          id: number;
        } & Repost_Key)[];
          comments: ({
            id: number;
          } & Comment_Key)[];
  } & Post_Key)[];
}

export interface GetFollowingPulseVariables {
  userId: string;
  limit?: number | null;
}

export interface GetPulseData {
  posts: ({
    id: number;
    content: string;
    createdAt: TimestampString;
    authorUserId?: string | null;
    authorBusinessPageId?: string | null;
    googlePlaceId?: string | null;
    locationName?: string | null;
    user?: {
      id: string;
      name?: string | null;
      username?: string | null;
      authTier?: number | null;
    } & User_Key;
      businessPage?: {
        id: string;
        name: string;
        username?: string | null;
        authTier?: number | null;
      } & BusinessPage_Key;
        tribe?: {
          id: string;
          name: string;
        } & Tribe_Key;
          likes: ({
            userId: string;
          })[];
            reposts: ({
              id: number;
              userId?: string | null;
              businessPageId?: string | null;
            } & Repost_Key)[];
              comments: ({
                id: number;
                content: string;
                createdAt: TimestampString;
                authorUserId?: string | null;
                authorBusinessPageId?: string | null;
                parentId?: number | null;
                user?: {
                  name?: string | null;
                  username?: string | null;
                  authTier?: number | null;
                };
                  businessPage?: {
                    name: string;
                    username?: string | null;
                    authTier?: number | null;
                  };
              } & Comment_Key)[];
  } & Post_Key)[];
}

export interface GetPulseVariables {
  limit?: number | null;
}

export interface LikePostData {
  postLike_insert: PostLike_Key;
}

export interface LikePostVariables {
  postId: number;
  userId: string;
}

export interface Listing_Key {
  id: number;
  __typename?: 'Listing_Key';
}

export interface PostLike_Key {
  postId: number;
  userId: string;
  __typename?: 'PostLike_Key';
}

export interface Post_Key {
  id: number;
  __typename?: 'Post_Key';
}

export interface RepostPostData {
  repost_insert: Repost_Key;
}

export interface RepostPostVariables {
  postId: number;
  userId?: string | null;
  businessPageId?: string | null;
}

export interface Repost_Key {
  id: number;
  __typename?: 'Repost_Key';
}

export interface SendChatMessageData {
  chatMessage_insert: ChatMessage_Key;
}

export interface SendChatMessageVariables {
  threadId: string;
  content: string;
  authorUserId?: string | null;
  authorBusinessPageId?: string | null;
  replyToId?: number | null;
}

export interface Spot_Key {
  id: number;
  __typename?: 'Spot_Key';
}

export interface Tribe_Key {
  id: string;
  __typename?: 'Tribe_Key';
}

export interface UnfollowActorData {
  connection_deleteMany: number;
}

export interface UnfollowActorVariables {
  followerUserId?: string | null;
  followerBusinessPageId?: string | null;
  followingUserId?: string | null;
  followingBusinessPageId?: string | null;
}

export interface UnlikePostData {
  postLike_delete?: PostLike_Key | null;
}

export interface UnlikePostVariables {
  postId: number;
  userId: string;
}

export interface User_Key {
  id: string;
  __typename?: 'User_Key';
}

interface CreatePostRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreatePostVariables): MutationRef<CreatePostData, CreatePostVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreatePostVariables): MutationRef<CreatePostData, CreatePostVariables>;
  operationName: string;
}
export const createPostRef: CreatePostRef;

export function createPost(vars: CreatePostVariables): MutationPromise<CreatePostData, CreatePostVariables>;
export function createPost(dc: DataConnect, vars: CreatePostVariables): MutationPromise<CreatePostData, CreatePostVariables>;

interface LikePostRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: LikePostVariables): MutationRef<LikePostData, LikePostVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: LikePostVariables): MutationRef<LikePostData, LikePostVariables>;
  operationName: string;
}
export const likePostRef: LikePostRef;

export function likePost(vars: LikePostVariables): MutationPromise<LikePostData, LikePostVariables>;
export function likePost(dc: DataConnect, vars: LikePostVariables): MutationPromise<LikePostData, LikePostVariables>;

interface UnlikePostRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UnlikePostVariables): MutationRef<UnlikePostData, UnlikePostVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UnlikePostVariables): MutationRef<UnlikePostData, UnlikePostVariables>;
  operationName: string;
}
export const unlikePostRef: UnlikePostRef;

export function unlikePost(vars: UnlikePostVariables): MutationPromise<UnlikePostData, UnlikePostVariables>;
export function unlikePost(dc: DataConnect, vars: UnlikePostVariables): MutationPromise<UnlikePostData, UnlikePostVariables>;

interface RepostPostRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: RepostPostVariables): MutationRef<RepostPostData, RepostPostVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: RepostPostVariables): MutationRef<RepostPostData, RepostPostVariables>;
  operationName: string;
}
export const repostPostRef: RepostPostRef;

export function repostPost(vars: RepostPostVariables): MutationPromise<RepostPostData, RepostPostVariables>;
export function repostPost(dc: DataConnect, vars: RepostPostVariables): MutationPromise<RepostPostData, RepostPostVariables>;

interface AddCommentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddCommentVariables): MutationRef<AddCommentData, AddCommentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddCommentVariables): MutationRef<AddCommentData, AddCommentVariables>;
  operationName: string;
}
export const addCommentRef: AddCommentRef;

export function addComment(vars: AddCommentVariables): MutationPromise<AddCommentData, AddCommentVariables>;
export function addComment(dc: DataConnect, vars: AddCommentVariables): MutationPromise<AddCommentData, AddCommentVariables>;

interface FollowActorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: FollowActorVariables): MutationRef<FollowActorData, FollowActorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: FollowActorVariables): MutationRef<FollowActorData, FollowActorVariables>;
  operationName: string;
}
export const followActorRef: FollowActorRef;

export function followActor(vars?: FollowActorVariables): MutationPromise<FollowActorData, FollowActorVariables>;
export function followActor(dc: DataConnect, vars?: FollowActorVariables): MutationPromise<FollowActorData, FollowActorVariables>;

interface UnfollowActorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UnfollowActorVariables): MutationRef<UnfollowActorData, UnfollowActorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: UnfollowActorVariables): MutationRef<UnfollowActorData, UnfollowActorVariables>;
  operationName: string;
}
export const unfollowActorRef: UnfollowActorRef;

export function unfollowActor(vars?: UnfollowActorVariables): MutationPromise<UnfollowActorData, UnfollowActorVariables>;
export function unfollowActor(dc: DataConnect, vars?: UnfollowActorVariables): MutationPromise<UnfollowActorData, UnfollowActorVariables>;

interface CreateChatThreadRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateChatThreadVariables): MutationRef<CreateChatThreadData, CreateChatThreadVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateChatThreadVariables): MutationRef<CreateChatThreadData, CreateChatThreadVariables>;
  operationName: string;
}
export const createChatThreadRef: CreateChatThreadRef;

export function createChatThread(vars: CreateChatThreadVariables): MutationPromise<CreateChatThreadData, CreateChatThreadVariables>;
export function createChatThread(dc: DataConnect, vars: CreateChatThreadVariables): MutationPromise<CreateChatThreadData, CreateChatThreadVariables>;

interface AddChatParticipantRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddChatParticipantVariables): MutationRef<AddChatParticipantData, AddChatParticipantVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddChatParticipantVariables): MutationRef<AddChatParticipantData, AddChatParticipantVariables>;
  operationName: string;
}
export const addChatParticipantRef: AddChatParticipantRef;

export function addChatParticipant(vars: AddChatParticipantVariables): MutationPromise<AddChatParticipantData, AddChatParticipantVariables>;
export function addChatParticipant(dc: DataConnect, vars: AddChatParticipantVariables): MutationPromise<AddChatParticipantData, AddChatParticipantVariables>;

interface SendChatMessageRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: SendChatMessageVariables): MutationRef<SendChatMessageData, SendChatMessageVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: SendChatMessageVariables): MutationRef<SendChatMessageData, SendChatMessageVariables>;
  operationName: string;
}
export const sendChatMessageRef: SendChatMessageRef;

export function sendChatMessage(vars: SendChatMessageVariables): MutationPromise<SendChatMessageData, SendChatMessageVariables>;
export function sendChatMessage(dc: DataConnect, vars: SendChatMessageVariables): MutationPromise<SendChatMessageData, SendChatMessageVariables>;

interface GetPulseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetPulseVariables): QueryRef<GetPulseData, GetPulseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: GetPulseVariables): QueryRef<GetPulseData, GetPulseVariables>;
  operationName: string;
}
export const getPulseRef: GetPulseRef;

export function getPulse(vars?: GetPulseVariables, options?: ExecuteQueryOptions): QueryPromise<GetPulseData, GetPulseVariables>;
export function getPulse(dc: DataConnect, vars?: GetPulseVariables, options?: ExecuteQueryOptions): QueryPromise<GetPulseData, GetPulseVariables>;

interface GetFollowingPulseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFollowingPulseVariables): QueryRef<GetFollowingPulseData, GetFollowingPulseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetFollowingPulseVariables): QueryRef<GetFollowingPulseData, GetFollowingPulseVariables>;
  operationName: string;
}
export const getFollowingPulseRef: GetFollowingPulseRef;

export function getFollowingPulse(vars: GetFollowingPulseVariables, options?: ExecuteQueryOptions): QueryPromise<GetFollowingPulseData, GetFollowingPulseVariables>;
export function getFollowingPulse(dc: DataConnect, vars: GetFollowingPulseVariables, options?: ExecuteQueryOptions): QueryPromise<GetFollowingPulseData, GetFollowingPulseVariables>;

interface GetActorPostsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetActorPostsVariables): QueryRef<GetActorPostsData, GetActorPostsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: GetActorPostsVariables): QueryRef<GetActorPostsData, GetActorPostsVariables>;
  operationName: string;
}
export const getActorPostsRef: GetActorPostsRef;

export function getActorPosts(vars?: GetActorPostsVariables, options?: ExecuteQueryOptions): QueryPromise<GetActorPostsData, GetActorPostsVariables>;
export function getActorPosts(dc: DataConnect, vars?: GetActorPostsVariables, options?: ExecuteQueryOptions): QueryPromise<GetActorPostsData, GetActorPostsVariables>;

interface GetChatThreadsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetChatThreadsVariables): QueryRef<GetChatThreadsData, GetChatThreadsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: GetChatThreadsVariables): QueryRef<GetChatThreadsData, GetChatThreadsVariables>;
  operationName: string;
}
export const getChatThreadsRef: GetChatThreadsRef;

export function getChatThreads(vars?: GetChatThreadsVariables, options?: ExecuteQueryOptions): QueryPromise<GetChatThreadsData, GetChatThreadsVariables>;
export function getChatThreads(dc: DataConnect, vars?: GetChatThreadsVariables, options?: ExecuteQueryOptions): QueryPromise<GetChatThreadsData, GetChatThreadsVariables>;

interface GetChatMessagesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetChatMessagesVariables): QueryRef<GetChatMessagesData, GetChatMessagesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetChatMessagesVariables): QueryRef<GetChatMessagesData, GetChatMessagesVariables>;
  operationName: string;
}
export const getChatMessagesRef: GetChatMessagesRef;

export function getChatMessages(vars: GetChatMessagesVariables, options?: ExecuteQueryOptions): QueryPromise<GetChatMessagesData, GetChatMessagesVariables>;
export function getChatMessages(dc: DataConnect, vars: GetChatMessagesVariables, options?: ExecuteQueryOptions): QueryPromise<GetChatMessagesData, GetChatMessagesVariables>;


