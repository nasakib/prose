# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createPost, likePost, unlikePost, repostPost, addComment, followActor, unfollowActor, createChatThread, addChatParticipant, sendChatMessage } from '@dataconnect/social-generated';


// Operation CreatePost:  For variables, look at type CreatePostVars in ../index.d.ts
const { data } = await CreatePost(dataConnect, createPostVars);

// Operation LikePost:  For variables, look at type LikePostVars in ../index.d.ts
const { data } = await LikePost(dataConnect, likePostVars);

// Operation UnlikePost:  For variables, look at type UnlikePostVars in ../index.d.ts
const { data } = await UnlikePost(dataConnect, unlikePostVars);

// Operation RepostPost:  For variables, look at type RepostPostVars in ../index.d.ts
const { data } = await RepostPost(dataConnect, repostPostVars);

// Operation AddComment:  For variables, look at type AddCommentVars in ../index.d.ts
const { data } = await AddComment(dataConnect, addCommentVars);

// Operation FollowActor:  For variables, look at type FollowActorVars in ../index.d.ts
const { data } = await FollowActor(dataConnect, followActorVars);

// Operation UnfollowActor:  For variables, look at type UnfollowActorVars in ../index.d.ts
const { data } = await UnfollowActor(dataConnect, unfollowActorVars);

// Operation CreateChatThread:  For variables, look at type CreateChatThreadVars in ../index.d.ts
const { data } = await CreateChatThread(dataConnect, createChatThreadVars);

// Operation AddChatParticipant:  For variables, look at type AddChatParticipantVars in ../index.d.ts
const { data } = await AddChatParticipant(dataConnect, addChatParticipantVars);

// Operation SendChatMessage:  For variables, look at type SendChatMessageVars in ../index.d.ts
const { data } = await SendChatMessage(dataConnect, sendChatMessageVars);


```