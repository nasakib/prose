# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `social`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetPulse*](#getpulse)
  - [*GetFollowingPulse*](#getfollowingpulse)
  - [*GetActorPosts*](#getactorposts)
  - [*GetChatThreads*](#getchatthreads)
  - [*GetChatMessages*](#getchatmessages)
- [**Mutations**](#mutations)
  - [*CreatePost*](#createpost)
  - [*LikePost*](#likepost)
  - [*UnlikePost*](#unlikepost)
  - [*RepostPost*](#repostpost)
  - [*AddComment*](#addcomment)
  - [*FollowActor*](#followactor)
  - [*UnfollowActor*](#unfollowactor)
  - [*CreateChatThread*](#createchatthread)
  - [*AddChatParticipant*](#addchatparticipant)
  - [*SendChatMessage*](#sendchatmessage)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `social`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/social-generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/social-generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/social-generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `social` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetPulse
You can execute the `GetPulse` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
getPulse(vars?: GetPulseVariables, options?: ExecuteQueryOptions): QueryPromise<GetPulseData, GetPulseVariables>;

interface GetPulseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetPulseVariables): QueryRef<GetPulseData, GetPulseVariables>;
}
export const getPulseRef: GetPulseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPulse(dc: DataConnect, vars?: GetPulseVariables, options?: ExecuteQueryOptions): QueryPromise<GetPulseData, GetPulseVariables>;

interface GetPulseRef {
  ...
  (dc: DataConnect, vars?: GetPulseVariables): QueryRef<GetPulseData, GetPulseVariables>;
}
export const getPulseRef: GetPulseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPulseRef:
```typescript
const name = getPulseRef.operationName;
console.log(name);
```

### Variables
The `GetPulse` query has an optional argument of type `GetPulseVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPulseVariables {
  limit?: number | null;
}
```
### Return Type
Recall that executing the `GetPulse` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPulseData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetPulse`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPulse, GetPulseVariables } from '@dataconnect/social-generated';

// The `GetPulse` query has an optional argument of type `GetPulseVariables`:
const getPulseVars: GetPulseVariables = {
  limit: ..., // optional
};

// Call the `getPulse()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPulse(getPulseVars);
// Variables can be defined inline as well.
const { data } = await getPulse({ limit: ..., });
// Since all variables are optional for this query, you can omit the `GetPulseVariables` argument.
const { data } = await getPulse();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPulse(dataConnect, getPulseVars);

console.log(data.posts);

// Or, you can use the `Promise` API.
getPulse(getPulseVars).then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

### Using `GetPulse`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPulseRef, GetPulseVariables } from '@dataconnect/social-generated';

// The `GetPulse` query has an optional argument of type `GetPulseVariables`:
const getPulseVars: GetPulseVariables = {
  limit: ..., // optional
};

// Call the `getPulseRef()` function to get a reference to the query.
const ref = getPulseRef(getPulseVars);
// Variables can be defined inline as well.
const ref = getPulseRef({ limit: ..., });
// Since all variables are optional for this query, you can omit the `GetPulseVariables` argument.
const ref = getPulseRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPulseRef(dataConnect, getPulseVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.posts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

## GetFollowingPulse
You can execute the `GetFollowingPulse` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
getFollowingPulse(vars: GetFollowingPulseVariables, options?: ExecuteQueryOptions): QueryPromise<GetFollowingPulseData, GetFollowingPulseVariables>;

interface GetFollowingPulseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFollowingPulseVariables): QueryRef<GetFollowingPulseData, GetFollowingPulseVariables>;
}
export const getFollowingPulseRef: GetFollowingPulseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getFollowingPulse(dc: DataConnect, vars: GetFollowingPulseVariables, options?: ExecuteQueryOptions): QueryPromise<GetFollowingPulseData, GetFollowingPulseVariables>;

interface GetFollowingPulseRef {
  ...
  (dc: DataConnect, vars: GetFollowingPulseVariables): QueryRef<GetFollowingPulseData, GetFollowingPulseVariables>;
}
export const getFollowingPulseRef: GetFollowingPulseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getFollowingPulseRef:
```typescript
const name = getFollowingPulseRef.operationName;
console.log(name);
```

### Variables
The `GetFollowingPulse` query requires an argument of type `GetFollowingPulseVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetFollowingPulseVariables {
  userId: string;
  limit?: number | null;
}
```
### Return Type
Recall that executing the `GetFollowingPulse` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetFollowingPulseData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetFollowingPulse`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getFollowingPulse, GetFollowingPulseVariables } from '@dataconnect/social-generated';

// The `GetFollowingPulse` query requires an argument of type `GetFollowingPulseVariables`:
const getFollowingPulseVars: GetFollowingPulseVariables = {
  userId: ..., 
  limit: ..., // optional
};

// Call the `getFollowingPulse()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getFollowingPulse(getFollowingPulseVars);
// Variables can be defined inline as well.
const { data } = await getFollowingPulse({ userId: ..., limit: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getFollowingPulse(dataConnect, getFollowingPulseVars);

console.log(data.posts);

// Or, you can use the `Promise` API.
getFollowingPulse(getFollowingPulseVars).then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

### Using `GetFollowingPulse`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getFollowingPulseRef, GetFollowingPulseVariables } from '@dataconnect/social-generated';

// The `GetFollowingPulse` query requires an argument of type `GetFollowingPulseVariables`:
const getFollowingPulseVars: GetFollowingPulseVariables = {
  userId: ..., 
  limit: ..., // optional
};

// Call the `getFollowingPulseRef()` function to get a reference to the query.
const ref = getFollowingPulseRef(getFollowingPulseVars);
// Variables can be defined inline as well.
const ref = getFollowingPulseRef({ userId: ..., limit: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getFollowingPulseRef(dataConnect, getFollowingPulseVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.posts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

## GetActorPosts
You can execute the `GetActorPosts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
getActorPosts(vars?: GetActorPostsVariables, options?: ExecuteQueryOptions): QueryPromise<GetActorPostsData, GetActorPostsVariables>;

interface GetActorPostsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetActorPostsVariables): QueryRef<GetActorPostsData, GetActorPostsVariables>;
}
export const getActorPostsRef: GetActorPostsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getActorPosts(dc: DataConnect, vars?: GetActorPostsVariables, options?: ExecuteQueryOptions): QueryPromise<GetActorPostsData, GetActorPostsVariables>;

interface GetActorPostsRef {
  ...
  (dc: DataConnect, vars?: GetActorPostsVariables): QueryRef<GetActorPostsData, GetActorPostsVariables>;
}
export const getActorPostsRef: GetActorPostsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getActorPostsRef:
```typescript
const name = getActorPostsRef.operationName;
console.log(name);
```

### Variables
The `GetActorPosts` query has an optional argument of type `GetActorPostsVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetActorPostsVariables {
  userId?: string | null;
  businessPageId?: string | null;
}
```
### Return Type
Recall that executing the `GetActorPosts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetActorPostsData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetActorPosts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getActorPosts, GetActorPostsVariables } from '@dataconnect/social-generated';

// The `GetActorPosts` query has an optional argument of type `GetActorPostsVariables`:
const getActorPostsVars: GetActorPostsVariables = {
  userId: ..., // optional
  businessPageId: ..., // optional
};

// Call the `getActorPosts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getActorPosts(getActorPostsVars);
// Variables can be defined inline as well.
const { data } = await getActorPosts({ userId: ..., businessPageId: ..., });
// Since all variables are optional for this query, you can omit the `GetActorPostsVariables` argument.
const { data } = await getActorPosts();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getActorPosts(dataConnect, getActorPostsVars);

console.log(data.posts);

// Or, you can use the `Promise` API.
getActorPosts(getActorPostsVars).then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

### Using `GetActorPosts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getActorPostsRef, GetActorPostsVariables } from '@dataconnect/social-generated';

// The `GetActorPosts` query has an optional argument of type `GetActorPostsVariables`:
const getActorPostsVars: GetActorPostsVariables = {
  userId: ..., // optional
  businessPageId: ..., // optional
};

// Call the `getActorPostsRef()` function to get a reference to the query.
const ref = getActorPostsRef(getActorPostsVars);
// Variables can be defined inline as well.
const ref = getActorPostsRef({ userId: ..., businessPageId: ..., });
// Since all variables are optional for this query, you can omit the `GetActorPostsVariables` argument.
const ref = getActorPostsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getActorPostsRef(dataConnect, getActorPostsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.posts);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.posts);
});
```

## GetChatThreads
You can execute the `GetChatThreads` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
getChatThreads(vars?: GetChatThreadsVariables, options?: ExecuteQueryOptions): QueryPromise<GetChatThreadsData, GetChatThreadsVariables>;

interface GetChatThreadsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: GetChatThreadsVariables): QueryRef<GetChatThreadsData, GetChatThreadsVariables>;
}
export const getChatThreadsRef: GetChatThreadsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getChatThreads(dc: DataConnect, vars?: GetChatThreadsVariables, options?: ExecuteQueryOptions): QueryPromise<GetChatThreadsData, GetChatThreadsVariables>;

interface GetChatThreadsRef {
  ...
  (dc: DataConnect, vars?: GetChatThreadsVariables): QueryRef<GetChatThreadsData, GetChatThreadsVariables>;
}
export const getChatThreadsRef: GetChatThreadsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getChatThreadsRef:
```typescript
const name = getChatThreadsRef.operationName;
console.log(name);
```

### Variables
The `GetChatThreads` query has an optional argument of type `GetChatThreadsVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetChatThreadsVariables {
  userId?: string | null;
  businessPageId?: string | null;
}
```
### Return Type
Recall that executing the `GetChatThreads` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetChatThreadsData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetChatThreads`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getChatThreads, GetChatThreadsVariables } from '@dataconnect/social-generated';

// The `GetChatThreads` query has an optional argument of type `GetChatThreadsVariables`:
const getChatThreadsVars: GetChatThreadsVariables = {
  userId: ..., // optional
  businessPageId: ..., // optional
};

// Call the `getChatThreads()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getChatThreads(getChatThreadsVars);
// Variables can be defined inline as well.
const { data } = await getChatThreads({ userId: ..., businessPageId: ..., });
// Since all variables are optional for this query, you can omit the `GetChatThreadsVariables` argument.
const { data } = await getChatThreads();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getChatThreads(dataConnect, getChatThreadsVars);

console.log(data.chatThreads);

// Or, you can use the `Promise` API.
getChatThreads(getChatThreadsVars).then((response) => {
  const data = response.data;
  console.log(data.chatThreads);
});
```

### Using `GetChatThreads`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getChatThreadsRef, GetChatThreadsVariables } from '@dataconnect/social-generated';

// The `GetChatThreads` query has an optional argument of type `GetChatThreadsVariables`:
const getChatThreadsVars: GetChatThreadsVariables = {
  userId: ..., // optional
  businessPageId: ..., // optional
};

// Call the `getChatThreadsRef()` function to get a reference to the query.
const ref = getChatThreadsRef(getChatThreadsVars);
// Variables can be defined inline as well.
const ref = getChatThreadsRef({ userId: ..., businessPageId: ..., });
// Since all variables are optional for this query, you can omit the `GetChatThreadsVariables` argument.
const ref = getChatThreadsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getChatThreadsRef(dataConnect, getChatThreadsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.chatThreads);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.chatThreads);
});
```

## GetChatMessages
You can execute the `GetChatMessages` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
getChatMessages(vars: GetChatMessagesVariables, options?: ExecuteQueryOptions): QueryPromise<GetChatMessagesData, GetChatMessagesVariables>;

interface GetChatMessagesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetChatMessagesVariables): QueryRef<GetChatMessagesData, GetChatMessagesVariables>;
}
export const getChatMessagesRef: GetChatMessagesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getChatMessages(dc: DataConnect, vars: GetChatMessagesVariables, options?: ExecuteQueryOptions): QueryPromise<GetChatMessagesData, GetChatMessagesVariables>;

interface GetChatMessagesRef {
  ...
  (dc: DataConnect, vars: GetChatMessagesVariables): QueryRef<GetChatMessagesData, GetChatMessagesVariables>;
}
export const getChatMessagesRef: GetChatMessagesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getChatMessagesRef:
```typescript
const name = getChatMessagesRef.operationName;
console.log(name);
```

### Variables
The `GetChatMessages` query requires an argument of type `GetChatMessagesVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetChatMessagesVariables {
  threadId: string;
  limit?: number | null;
}
```
### Return Type
Recall that executing the `GetChatMessages` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetChatMessagesData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `GetChatMessages`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getChatMessages, GetChatMessagesVariables } from '@dataconnect/social-generated';

// The `GetChatMessages` query requires an argument of type `GetChatMessagesVariables`:
const getChatMessagesVars: GetChatMessagesVariables = {
  threadId: ..., 
  limit: ..., // optional
};

// Call the `getChatMessages()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getChatMessages(getChatMessagesVars);
// Variables can be defined inline as well.
const { data } = await getChatMessages({ threadId: ..., limit: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getChatMessages(dataConnect, getChatMessagesVars);

console.log(data.chatMessages);

// Or, you can use the `Promise` API.
getChatMessages(getChatMessagesVars).then((response) => {
  const data = response.data;
  console.log(data.chatMessages);
});
```

### Using `GetChatMessages`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getChatMessagesRef, GetChatMessagesVariables } from '@dataconnect/social-generated';

// The `GetChatMessages` query requires an argument of type `GetChatMessagesVariables`:
const getChatMessagesVars: GetChatMessagesVariables = {
  threadId: ..., 
  limit: ..., // optional
};

// Call the `getChatMessagesRef()` function to get a reference to the query.
const ref = getChatMessagesRef(getChatMessagesVars);
// Variables can be defined inline as well.
const ref = getChatMessagesRef({ threadId: ..., limit: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getChatMessagesRef(dataConnect, getChatMessagesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.chatMessages);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.chatMessages);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `social` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreatePost
You can execute the `CreatePost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
createPost(vars: CreatePostVariables): MutationPromise<CreatePostData, CreatePostVariables>;

interface CreatePostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreatePostVariables): MutationRef<CreatePostData, CreatePostVariables>;
}
export const createPostRef: CreatePostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createPost(dc: DataConnect, vars: CreatePostVariables): MutationPromise<CreatePostData, CreatePostVariables>;

interface CreatePostRef {
  ...
  (dc: DataConnect, vars: CreatePostVariables): MutationRef<CreatePostData, CreatePostVariables>;
}
export const createPostRef: CreatePostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createPostRef:
```typescript
const name = createPostRef.operationName;
console.log(name);
```

### Variables
The `CreatePost` mutation requires an argument of type `CreatePostVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreatePostVariables {
  content: string;
  authorUserId?: string | null;
  authorBusinessPageId?: string | null;
  tribeId?: string | null;
  googlePlaceId?: string | null;
  locationName?: string | null;
}
```
### Return Type
Recall that executing the `CreatePost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreatePostData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreatePostData {
  post_insert: Post_Key;
}
```
### Using `CreatePost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createPost, CreatePostVariables } from '@dataconnect/social-generated';

// The `CreatePost` mutation requires an argument of type `CreatePostVariables`:
const createPostVars: CreatePostVariables = {
  content: ..., 
  authorUserId: ..., // optional
  authorBusinessPageId: ..., // optional
  tribeId: ..., // optional
  googlePlaceId: ..., // optional
  locationName: ..., // optional
};

// Call the `createPost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createPost(createPostVars);
// Variables can be defined inline as well.
const { data } = await createPost({ content: ..., authorUserId: ..., authorBusinessPageId: ..., tribeId: ..., googlePlaceId: ..., locationName: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createPost(dataConnect, createPostVars);

console.log(data.post_insert);

// Or, you can use the `Promise` API.
createPost(createPostVars).then((response) => {
  const data = response.data;
  console.log(data.post_insert);
});
```

### Using `CreatePost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createPostRef, CreatePostVariables } from '@dataconnect/social-generated';

// The `CreatePost` mutation requires an argument of type `CreatePostVariables`:
const createPostVars: CreatePostVariables = {
  content: ..., 
  authorUserId: ..., // optional
  authorBusinessPageId: ..., // optional
  tribeId: ..., // optional
  googlePlaceId: ..., // optional
  locationName: ..., // optional
};

// Call the `createPostRef()` function to get a reference to the mutation.
const ref = createPostRef(createPostVars);
// Variables can be defined inline as well.
const ref = createPostRef({ content: ..., authorUserId: ..., authorBusinessPageId: ..., tribeId: ..., googlePlaceId: ..., locationName: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createPostRef(dataConnect, createPostVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.post_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.post_insert);
});
```

## LikePost
You can execute the `LikePost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
likePost(vars: LikePostVariables): MutationPromise<LikePostData, LikePostVariables>;

interface LikePostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: LikePostVariables): MutationRef<LikePostData, LikePostVariables>;
}
export const likePostRef: LikePostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
likePost(dc: DataConnect, vars: LikePostVariables): MutationPromise<LikePostData, LikePostVariables>;

interface LikePostRef {
  ...
  (dc: DataConnect, vars: LikePostVariables): MutationRef<LikePostData, LikePostVariables>;
}
export const likePostRef: LikePostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the likePostRef:
```typescript
const name = likePostRef.operationName;
console.log(name);
```

### Variables
The `LikePost` mutation requires an argument of type `LikePostVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface LikePostVariables {
  postId: number;
  userId: string;
}
```
### Return Type
Recall that executing the `LikePost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `LikePostData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface LikePostData {
  postLike_insert: PostLike_Key;
}
```
### Using `LikePost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, likePost, LikePostVariables } from '@dataconnect/social-generated';

// The `LikePost` mutation requires an argument of type `LikePostVariables`:
const likePostVars: LikePostVariables = {
  postId: ..., 
  userId: ..., 
};

// Call the `likePost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await likePost(likePostVars);
// Variables can be defined inline as well.
const { data } = await likePost({ postId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await likePost(dataConnect, likePostVars);

console.log(data.postLike_insert);

// Or, you can use the `Promise` API.
likePost(likePostVars).then((response) => {
  const data = response.data;
  console.log(data.postLike_insert);
});
```

### Using `LikePost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, likePostRef, LikePostVariables } from '@dataconnect/social-generated';

// The `LikePost` mutation requires an argument of type `LikePostVariables`:
const likePostVars: LikePostVariables = {
  postId: ..., 
  userId: ..., 
};

// Call the `likePostRef()` function to get a reference to the mutation.
const ref = likePostRef(likePostVars);
// Variables can be defined inline as well.
const ref = likePostRef({ postId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = likePostRef(dataConnect, likePostVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.postLike_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.postLike_insert);
});
```

## UnlikePost
You can execute the `UnlikePost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
unlikePost(vars: UnlikePostVariables): MutationPromise<UnlikePostData, UnlikePostVariables>;

interface UnlikePostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UnlikePostVariables): MutationRef<UnlikePostData, UnlikePostVariables>;
}
export const unlikePostRef: UnlikePostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
unlikePost(dc: DataConnect, vars: UnlikePostVariables): MutationPromise<UnlikePostData, UnlikePostVariables>;

interface UnlikePostRef {
  ...
  (dc: DataConnect, vars: UnlikePostVariables): MutationRef<UnlikePostData, UnlikePostVariables>;
}
export const unlikePostRef: UnlikePostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the unlikePostRef:
```typescript
const name = unlikePostRef.operationName;
console.log(name);
```

### Variables
The `UnlikePost` mutation requires an argument of type `UnlikePostVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UnlikePostVariables {
  postId: number;
  userId: string;
}
```
### Return Type
Recall that executing the `UnlikePost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UnlikePostData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UnlikePostData {
  postLike_delete?: PostLike_Key | null;
}
```
### Using `UnlikePost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, unlikePost, UnlikePostVariables } from '@dataconnect/social-generated';

// The `UnlikePost` mutation requires an argument of type `UnlikePostVariables`:
const unlikePostVars: UnlikePostVariables = {
  postId: ..., 
  userId: ..., 
};

// Call the `unlikePost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await unlikePost(unlikePostVars);
// Variables can be defined inline as well.
const { data } = await unlikePost({ postId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await unlikePost(dataConnect, unlikePostVars);

console.log(data.postLike_delete);

// Or, you can use the `Promise` API.
unlikePost(unlikePostVars).then((response) => {
  const data = response.data;
  console.log(data.postLike_delete);
});
```

### Using `UnlikePost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, unlikePostRef, UnlikePostVariables } from '@dataconnect/social-generated';

// The `UnlikePost` mutation requires an argument of type `UnlikePostVariables`:
const unlikePostVars: UnlikePostVariables = {
  postId: ..., 
  userId: ..., 
};

// Call the `unlikePostRef()` function to get a reference to the mutation.
const ref = unlikePostRef(unlikePostVars);
// Variables can be defined inline as well.
const ref = unlikePostRef({ postId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = unlikePostRef(dataConnect, unlikePostVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.postLike_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.postLike_delete);
});
```

## RepostPost
You can execute the `RepostPost` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
repostPost(vars: RepostPostVariables): MutationPromise<RepostPostData, RepostPostVariables>;

interface RepostPostRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RepostPostVariables): MutationRef<RepostPostData, RepostPostVariables>;
}
export const repostPostRef: RepostPostRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
repostPost(dc: DataConnect, vars: RepostPostVariables): MutationPromise<RepostPostData, RepostPostVariables>;

interface RepostPostRef {
  ...
  (dc: DataConnect, vars: RepostPostVariables): MutationRef<RepostPostData, RepostPostVariables>;
}
export const repostPostRef: RepostPostRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the repostPostRef:
```typescript
const name = repostPostRef.operationName;
console.log(name);
```

### Variables
The `RepostPost` mutation requires an argument of type `RepostPostVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RepostPostVariables {
  postId: number;
  userId?: string | null;
  businessPageId?: string | null;
}
```
### Return Type
Recall that executing the `RepostPost` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RepostPostData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RepostPostData {
  repost_insert: Repost_Key;
}
```
### Using `RepostPost`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, repostPost, RepostPostVariables } from '@dataconnect/social-generated';

// The `RepostPost` mutation requires an argument of type `RepostPostVariables`:
const repostPostVars: RepostPostVariables = {
  postId: ..., 
  userId: ..., // optional
  businessPageId: ..., // optional
};

// Call the `repostPost()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await repostPost(repostPostVars);
// Variables can be defined inline as well.
const { data } = await repostPost({ postId: ..., userId: ..., businessPageId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await repostPost(dataConnect, repostPostVars);

console.log(data.repost_insert);

// Or, you can use the `Promise` API.
repostPost(repostPostVars).then((response) => {
  const data = response.data;
  console.log(data.repost_insert);
});
```

### Using `RepostPost`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, repostPostRef, RepostPostVariables } from '@dataconnect/social-generated';

// The `RepostPost` mutation requires an argument of type `RepostPostVariables`:
const repostPostVars: RepostPostVariables = {
  postId: ..., 
  userId: ..., // optional
  businessPageId: ..., // optional
};

// Call the `repostPostRef()` function to get a reference to the mutation.
const ref = repostPostRef(repostPostVars);
// Variables can be defined inline as well.
const ref = repostPostRef({ postId: ..., userId: ..., businessPageId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = repostPostRef(dataConnect, repostPostVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.repost_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.repost_insert);
});
```

## AddComment
You can execute the `AddComment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
addComment(vars: AddCommentVariables): MutationPromise<AddCommentData, AddCommentVariables>;

interface AddCommentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddCommentVariables): MutationRef<AddCommentData, AddCommentVariables>;
}
export const addCommentRef: AddCommentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addComment(dc: DataConnect, vars: AddCommentVariables): MutationPromise<AddCommentData, AddCommentVariables>;

interface AddCommentRef {
  ...
  (dc: DataConnect, vars: AddCommentVariables): MutationRef<AddCommentData, AddCommentVariables>;
}
export const addCommentRef: AddCommentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addCommentRef:
```typescript
const name = addCommentRef.operationName;
console.log(name);
```

### Variables
The `AddComment` mutation requires an argument of type `AddCommentVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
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
```
### Return Type
Recall that executing the `AddComment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddCommentData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddCommentData {
  comment_insert: Comment_Key;
}
```
### Using `AddComment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addComment, AddCommentVariables } from '@dataconnect/social-generated';

// The `AddComment` mutation requires an argument of type `AddCommentVariables`:
const addCommentVars: AddCommentVariables = {
  postId: ..., 
  content: ..., 
  authorUserId: ..., // optional
  authorBusinessPageId: ..., // optional
  parentId: ..., // optional
  googlePlaceId: ..., // optional
  locationName: ..., // optional
  planId: ..., // optional
  mediaUrls: ..., // optional
  mediaType: ..., // optional
  latitude: ..., // optional
  longitude: ..., // optional
  city: ..., // optional
  state: ..., // optional
};

// Call the `addComment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addComment(addCommentVars);
// Variables can be defined inline as well.
const { data } = await addComment({ postId: ..., content: ..., authorUserId: ..., authorBusinessPageId: ..., parentId: ..., googlePlaceId: ..., locationName: ..., planId: ..., mediaUrls: ..., mediaType: ..., latitude: ..., longitude: ..., city: ..., state: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addComment(dataConnect, addCommentVars);

console.log(data.comment_insert);

// Or, you can use the `Promise` API.
addComment(addCommentVars).then((response) => {
  const data = response.data;
  console.log(data.comment_insert);
});
```

### Using `AddComment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addCommentRef, AddCommentVariables } from '@dataconnect/social-generated';

// The `AddComment` mutation requires an argument of type `AddCommentVariables`:
const addCommentVars: AddCommentVariables = {
  postId: ..., 
  content: ..., 
  authorUserId: ..., // optional
  authorBusinessPageId: ..., // optional
  parentId: ..., // optional
  googlePlaceId: ..., // optional
  locationName: ..., // optional
  planId: ..., // optional
  mediaUrls: ..., // optional
  mediaType: ..., // optional
  latitude: ..., // optional
  longitude: ..., // optional
  city: ..., // optional
  state: ..., // optional
};

// Call the `addCommentRef()` function to get a reference to the mutation.
const ref = addCommentRef(addCommentVars);
// Variables can be defined inline as well.
const ref = addCommentRef({ postId: ..., content: ..., authorUserId: ..., authorBusinessPageId: ..., parentId: ..., googlePlaceId: ..., locationName: ..., planId: ..., mediaUrls: ..., mediaType: ..., latitude: ..., longitude: ..., city: ..., state: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addCommentRef(dataConnect, addCommentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.comment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.comment_insert);
});
```

## FollowActor
You can execute the `FollowActor` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
followActor(vars?: FollowActorVariables): MutationPromise<FollowActorData, FollowActorVariables>;

interface FollowActorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: FollowActorVariables): MutationRef<FollowActorData, FollowActorVariables>;
}
export const followActorRef: FollowActorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
followActor(dc: DataConnect, vars?: FollowActorVariables): MutationPromise<FollowActorData, FollowActorVariables>;

interface FollowActorRef {
  ...
  (dc: DataConnect, vars?: FollowActorVariables): MutationRef<FollowActorData, FollowActorVariables>;
}
export const followActorRef: FollowActorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the followActorRef:
```typescript
const name = followActorRef.operationName;
console.log(name);
```

### Variables
The `FollowActor` mutation has an optional argument of type `FollowActorVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface FollowActorVariables {
  followerUserId?: string | null;
  followerBusinessPageId?: string | null;
  followingUserId?: string | null;
  followingBusinessPageId?: string | null;
}
```
### Return Type
Recall that executing the `FollowActor` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `FollowActorData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface FollowActorData {
  connection_insert: Connection_Key;
}
```
### Using `FollowActor`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, followActor, FollowActorVariables } from '@dataconnect/social-generated';

// The `FollowActor` mutation has an optional argument of type `FollowActorVariables`:
const followActorVars: FollowActorVariables = {
  followerUserId: ..., // optional
  followerBusinessPageId: ..., // optional
  followingUserId: ..., // optional
  followingBusinessPageId: ..., // optional
};

// Call the `followActor()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await followActor(followActorVars);
// Variables can be defined inline as well.
const { data } = await followActor({ followerUserId: ..., followerBusinessPageId: ..., followingUserId: ..., followingBusinessPageId: ..., });
// Since all variables are optional for this mutation, you can omit the `FollowActorVariables` argument.
const { data } = await followActor();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await followActor(dataConnect, followActorVars);

console.log(data.connection_insert);

// Or, you can use the `Promise` API.
followActor(followActorVars).then((response) => {
  const data = response.data;
  console.log(data.connection_insert);
});
```

### Using `FollowActor`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, followActorRef, FollowActorVariables } from '@dataconnect/social-generated';

// The `FollowActor` mutation has an optional argument of type `FollowActorVariables`:
const followActorVars: FollowActorVariables = {
  followerUserId: ..., // optional
  followerBusinessPageId: ..., // optional
  followingUserId: ..., // optional
  followingBusinessPageId: ..., // optional
};

// Call the `followActorRef()` function to get a reference to the mutation.
const ref = followActorRef(followActorVars);
// Variables can be defined inline as well.
const ref = followActorRef({ followerUserId: ..., followerBusinessPageId: ..., followingUserId: ..., followingBusinessPageId: ..., });
// Since all variables are optional for this mutation, you can omit the `FollowActorVariables` argument.
const ref = followActorRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = followActorRef(dataConnect, followActorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.connection_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.connection_insert);
});
```

## UnfollowActor
You can execute the `UnfollowActor` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
unfollowActor(vars?: UnfollowActorVariables): MutationPromise<UnfollowActorData, UnfollowActorVariables>;

interface UnfollowActorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UnfollowActorVariables): MutationRef<UnfollowActorData, UnfollowActorVariables>;
}
export const unfollowActorRef: UnfollowActorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
unfollowActor(dc: DataConnect, vars?: UnfollowActorVariables): MutationPromise<UnfollowActorData, UnfollowActorVariables>;

interface UnfollowActorRef {
  ...
  (dc: DataConnect, vars?: UnfollowActorVariables): MutationRef<UnfollowActorData, UnfollowActorVariables>;
}
export const unfollowActorRef: UnfollowActorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the unfollowActorRef:
```typescript
const name = unfollowActorRef.operationName;
console.log(name);
```

### Variables
The `UnfollowActor` mutation has an optional argument of type `UnfollowActorVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UnfollowActorVariables {
  followerUserId?: string | null;
  followerBusinessPageId?: string | null;
  followingUserId?: string | null;
  followingBusinessPageId?: string | null;
}
```
### Return Type
Recall that executing the `UnfollowActor` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UnfollowActorData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UnfollowActorData {
  connection_deleteMany: number;
}
```
### Using `UnfollowActor`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, unfollowActor, UnfollowActorVariables } from '@dataconnect/social-generated';

// The `UnfollowActor` mutation has an optional argument of type `UnfollowActorVariables`:
const unfollowActorVars: UnfollowActorVariables = {
  followerUserId: ..., // optional
  followerBusinessPageId: ..., // optional
  followingUserId: ..., // optional
  followingBusinessPageId: ..., // optional
};

// Call the `unfollowActor()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await unfollowActor(unfollowActorVars);
// Variables can be defined inline as well.
const { data } = await unfollowActor({ followerUserId: ..., followerBusinessPageId: ..., followingUserId: ..., followingBusinessPageId: ..., });
// Since all variables are optional for this mutation, you can omit the `UnfollowActorVariables` argument.
const { data } = await unfollowActor();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await unfollowActor(dataConnect, unfollowActorVars);

console.log(data.connection_deleteMany);

// Or, you can use the `Promise` API.
unfollowActor(unfollowActorVars).then((response) => {
  const data = response.data;
  console.log(data.connection_deleteMany);
});
```

### Using `UnfollowActor`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, unfollowActorRef, UnfollowActorVariables } from '@dataconnect/social-generated';

// The `UnfollowActor` mutation has an optional argument of type `UnfollowActorVariables`:
const unfollowActorVars: UnfollowActorVariables = {
  followerUserId: ..., // optional
  followerBusinessPageId: ..., // optional
  followingUserId: ..., // optional
  followingBusinessPageId: ..., // optional
};

// Call the `unfollowActorRef()` function to get a reference to the mutation.
const ref = unfollowActorRef(unfollowActorVars);
// Variables can be defined inline as well.
const ref = unfollowActorRef({ followerUserId: ..., followerBusinessPageId: ..., followingUserId: ..., followingBusinessPageId: ..., });
// Since all variables are optional for this mutation, you can omit the `UnfollowActorVariables` argument.
const ref = unfollowActorRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = unfollowActorRef(dataConnect, unfollowActorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.connection_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.connection_deleteMany);
});
```

## CreateChatThread
You can execute the `CreateChatThread` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
createChatThread(vars: CreateChatThreadVariables): MutationPromise<CreateChatThreadData, CreateChatThreadVariables>;

interface CreateChatThreadRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateChatThreadVariables): MutationRef<CreateChatThreadData, CreateChatThreadVariables>;
}
export const createChatThreadRef: CreateChatThreadRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createChatThread(dc: DataConnect, vars: CreateChatThreadVariables): MutationPromise<CreateChatThreadData, CreateChatThreadVariables>;

interface CreateChatThreadRef {
  ...
  (dc: DataConnect, vars: CreateChatThreadVariables): MutationRef<CreateChatThreadData, CreateChatThreadVariables>;
}
export const createChatThreadRef: CreateChatThreadRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createChatThreadRef:
```typescript
const name = createChatThreadRef.operationName;
console.log(name);
```

### Variables
The `CreateChatThread` mutation requires an argument of type `CreateChatThreadVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateChatThreadVariables {
  id: string;
  type: string;
  tribeId?: string | null;
}
```
### Return Type
Recall that executing the `CreateChatThread` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateChatThreadData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateChatThreadData {
  chatThread_insert: ChatThread_Key;
}
```
### Using `CreateChatThread`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createChatThread, CreateChatThreadVariables } from '@dataconnect/social-generated';

// The `CreateChatThread` mutation requires an argument of type `CreateChatThreadVariables`:
const createChatThreadVars: CreateChatThreadVariables = {
  id: ..., 
  type: ..., 
  tribeId: ..., // optional
};

// Call the `createChatThread()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createChatThread(createChatThreadVars);
// Variables can be defined inline as well.
const { data } = await createChatThread({ id: ..., type: ..., tribeId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createChatThread(dataConnect, createChatThreadVars);

console.log(data.chatThread_insert);

// Or, you can use the `Promise` API.
createChatThread(createChatThreadVars).then((response) => {
  const data = response.data;
  console.log(data.chatThread_insert);
});
```

### Using `CreateChatThread`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createChatThreadRef, CreateChatThreadVariables } from '@dataconnect/social-generated';

// The `CreateChatThread` mutation requires an argument of type `CreateChatThreadVariables`:
const createChatThreadVars: CreateChatThreadVariables = {
  id: ..., 
  type: ..., 
  tribeId: ..., // optional
};

// Call the `createChatThreadRef()` function to get a reference to the mutation.
const ref = createChatThreadRef(createChatThreadVars);
// Variables can be defined inline as well.
const ref = createChatThreadRef({ id: ..., type: ..., tribeId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createChatThreadRef(dataConnect, createChatThreadVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.chatThread_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.chatThread_insert);
});
```

## AddChatParticipant
You can execute the `AddChatParticipant` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
addChatParticipant(vars: AddChatParticipantVariables): MutationPromise<AddChatParticipantData, AddChatParticipantVariables>;

interface AddChatParticipantRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddChatParticipantVariables): MutationRef<AddChatParticipantData, AddChatParticipantVariables>;
}
export const addChatParticipantRef: AddChatParticipantRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addChatParticipant(dc: DataConnect, vars: AddChatParticipantVariables): MutationPromise<AddChatParticipantData, AddChatParticipantVariables>;

interface AddChatParticipantRef {
  ...
  (dc: DataConnect, vars: AddChatParticipantVariables): MutationRef<AddChatParticipantData, AddChatParticipantVariables>;
}
export const addChatParticipantRef: AddChatParticipantRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addChatParticipantRef:
```typescript
const name = addChatParticipantRef.operationName;
console.log(name);
```

### Variables
The `AddChatParticipant` mutation requires an argument of type `AddChatParticipantVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddChatParticipantVariables {
  threadId: string;
  userId?: string | null;
  businessPageId?: string | null;
}
```
### Return Type
Recall that executing the `AddChatParticipant` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddChatParticipantData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddChatParticipantData {
  chatParticipant_insert: ChatParticipant_Key;
}
```
### Using `AddChatParticipant`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addChatParticipant, AddChatParticipantVariables } from '@dataconnect/social-generated';

// The `AddChatParticipant` mutation requires an argument of type `AddChatParticipantVariables`:
const addChatParticipantVars: AddChatParticipantVariables = {
  threadId: ..., 
  userId: ..., // optional
  businessPageId: ..., // optional
};

// Call the `addChatParticipant()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addChatParticipant(addChatParticipantVars);
// Variables can be defined inline as well.
const { data } = await addChatParticipant({ threadId: ..., userId: ..., businessPageId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addChatParticipant(dataConnect, addChatParticipantVars);

console.log(data.chatParticipant_insert);

// Or, you can use the `Promise` API.
addChatParticipant(addChatParticipantVars).then((response) => {
  const data = response.data;
  console.log(data.chatParticipant_insert);
});
```

### Using `AddChatParticipant`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addChatParticipantRef, AddChatParticipantVariables } from '@dataconnect/social-generated';

// The `AddChatParticipant` mutation requires an argument of type `AddChatParticipantVariables`:
const addChatParticipantVars: AddChatParticipantVariables = {
  threadId: ..., 
  userId: ..., // optional
  businessPageId: ..., // optional
};

// Call the `addChatParticipantRef()` function to get a reference to the mutation.
const ref = addChatParticipantRef(addChatParticipantVars);
// Variables can be defined inline as well.
const ref = addChatParticipantRef({ threadId: ..., userId: ..., businessPageId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addChatParticipantRef(dataConnect, addChatParticipantVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.chatParticipant_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.chatParticipant_insert);
});
```

## SendChatMessage
You can execute the `SendChatMessage` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-social-generated/index.d.ts](./index.d.ts):
```typescript
sendChatMessage(vars: SendChatMessageVariables): MutationPromise<SendChatMessageData, SendChatMessageVariables>;

interface SendChatMessageRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SendChatMessageVariables): MutationRef<SendChatMessageData, SendChatMessageVariables>;
}
export const sendChatMessageRef: SendChatMessageRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
sendChatMessage(dc: DataConnect, vars: SendChatMessageVariables): MutationPromise<SendChatMessageData, SendChatMessageVariables>;

interface SendChatMessageRef {
  ...
  (dc: DataConnect, vars: SendChatMessageVariables): MutationRef<SendChatMessageData, SendChatMessageVariables>;
}
export const sendChatMessageRef: SendChatMessageRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the sendChatMessageRef:
```typescript
const name = sendChatMessageRef.operationName;
console.log(name);
```

### Variables
The `SendChatMessage` mutation requires an argument of type `SendChatMessageVariables`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SendChatMessageVariables {
  threadId: string;
  content: string;
  authorUserId?: string | null;
  authorBusinessPageId?: string | null;
  replyToId?: number | null;
}
```
### Return Type
Recall that executing the `SendChatMessage` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SendChatMessageData`, which is defined in [dataconnect-social-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SendChatMessageData {
  chatMessage_insert: ChatMessage_Key;
}
```
### Using `SendChatMessage`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, sendChatMessage, SendChatMessageVariables } from '@dataconnect/social-generated';

// The `SendChatMessage` mutation requires an argument of type `SendChatMessageVariables`:
const sendChatMessageVars: SendChatMessageVariables = {
  threadId: ..., 
  content: ..., 
  authorUserId: ..., // optional
  authorBusinessPageId: ..., // optional
  replyToId: ..., // optional
};

// Call the `sendChatMessage()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await sendChatMessage(sendChatMessageVars);
// Variables can be defined inline as well.
const { data } = await sendChatMessage({ threadId: ..., content: ..., authorUserId: ..., authorBusinessPageId: ..., replyToId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await sendChatMessage(dataConnect, sendChatMessageVars);

console.log(data.chatMessage_insert);

// Or, you can use the `Promise` API.
sendChatMessage(sendChatMessageVars).then((response) => {
  const data = response.data;
  console.log(data.chatMessage_insert);
});
```

### Using `SendChatMessage`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, sendChatMessageRef, SendChatMessageVariables } from '@dataconnect/social-generated';

// The `SendChatMessage` mutation requires an argument of type `SendChatMessageVariables`:
const sendChatMessageVars: SendChatMessageVariables = {
  threadId: ..., 
  content: ..., 
  authorUserId: ..., // optional
  authorBusinessPageId: ..., // optional
  replyToId: ..., // optional
};

// Call the `sendChatMessageRef()` function to get a reference to the mutation.
const ref = sendChatMessageRef(sendChatMessageVars);
// Variables can be defined inline as well.
const ref = sendChatMessageRef({ threadId: ..., content: ..., authorUserId: ..., authorBusinessPageId: ..., replyToId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = sendChatMessageRef(dataConnect, sendChatMessageVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.chatMessage_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.chatMessage_insert);
});
```

