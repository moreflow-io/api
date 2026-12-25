# `@moreflow/api`

The generated, typed ESM client for moreflow's public operations API. The
client covers selected developer modules, including the credential
management operations selected by the admin scope. It derives input, output,
stability, idempotency, pagination, and error types from the reviewed contract
snapshots, and each method's editor documentation comes from the operation's
registry description, examples, and declared errors.

- [API guide](https://docs.moreflow.io/): credentials,
  scopes, errors, idempotency, and the design standard.
- [Quickstart](https://docs.moreflow.io/quickstart.md)
- [OpenAPI document](https://api.moreflow.io/operations/openapi.json)
- [Changelog](CHANGELOG.md)
- [SDK overview](https://docs.moreflow.io/api/sdks): the
  browser SDKs for forms, booking, chatbots, and tracking, and the agent plugins.

**SERVER-ONLY:** use this package in a trusted server runtime. Never ship the
API token or OAuth access token in browser code, a client bundle, or page source.
Use the public browser SDKs for embeds.

## Quickstart

```ts
import { createMoreflowApiClient } from '@moreflow/api';

const moreflow = createMoreflowApiClient({
  // A static bearer token or an OAuth access token is sent as Bearer auth.
  token: process.env.MOREFLOW_API_TOKEN
});

const clients = await moreflow.clientsList({ query: 'Weber', limit: 25 });
const created = await moreflow.clientsCreate({ firstName: 'Ada', lastName: 'Lovelace' });

for await (const client of moreflow.iterate('clients.list', { status: 'lead' })) {
  console.log(client.id);
}
```

### One module only

Each operation module is also its own package entry, `@moreflow/api/<module>`
(for example `@moreflow/api/clients` or `@moreflow/api/invoices`), so a
function that needs one or two modules loads only their code. An entry exports
the module's operation types and metadata, `MoreflowApiErrorBase`, and a client
for that module that takes the same options as `createMoreflowApiClient`:

```ts
import { createClientsClient } from '@moreflow/api/clients';

const clients = createClientsClient({ token: process.env.MOREFLOW_API_TOKEN });
await clients.get({ clientId });
```

Successful calls return the operation output directly. For example,
`clientsList()` returns `{ items, nextCursor }` at the top level; the API does
not add an `{ success: true, data }` envelope. Each operation is also available
through the generic `invoke(operationId, input, options)` method. The full
client keeps flat, module-prefixed methods (`moreflow.clientsList()`), and each
module namespace drops the redundant prefix (`moreflow.clients.list()`,
`moreflow.clients.notesCreate()`), as does a `create<Module>Client()` entry client.

### Calling an operation without the generated catalog

`@moreflow/api/transport` exports the transport the client is built on. It sends
`POST /operations/<id>` for any operation id with the same bearer auth,
idempotency key, retries and structured errors, and loads none of the generated
methods and types, so it also reaches operations newer than the installed
package. You state what the generated client would read from the contract:

```ts
import { MoreflowOperationTransport } from '@moreflow/api/transport';

const transport = new MoreflowOperationTransport({ token: process.env.MOREFLOW_API_TOKEN });
const page = await transport.callOperation(
  'clients.list',
  { limit: 25 },
  { idempotencyRequired: false, replaySafe: true }
);
```

Set `replaySafe` to `true` for a read, and for a write only when you send an
idempotency key. The output is untyped; use `MoreflowApiClient` for typed calls.

## Credentials and scopes

Create an account-bound integration token on the
[API token settings page](https://app.moreflow.io/settings/integrations/api-key)
(Settings → Integrations → API tokens). Choose a read or write scope bundle,
review its operation picker, and create the token. A token stores the bundle
ids it was granted (or an exact operation id for a narrower scope), never
prefixes or wildcards. Each request expands a stored bundle against the live
operation catalog, so an operation added to a bundle later becomes callable by
every existing token and OAuth grant that holds the bundle. Use the transport to call
`operations.discovery.list` and `operations.discovery.get` to discover what a token may call.

The token selects the account: no method accepts `accountId`. To act in
another account the credential's user is an authorized member of, pass
`targetAccountId`, for every call on the client or for one call:

```ts
const moreflow = createMoreflowApiClient({ token, targetAccountId: 'acc_partner' });
await moreflow.clientsList({}, { targetAccountId: 'acc_other' }); // this call only
```

Omit it to act in the credential's own account. Headless agents can mint narrower tokens with
`accountApiTokensCreate()` from a credential that holds the `admin:tokens` bundle;
scopes never widen. Hosted clients can use OAuth 2.1 with PKCE instead and pass
the access token.

Pass either credential through `token`; it is sent as an HTTP
`Authorization: Bearer` token. A long-running process on an OAuth grant can
pass a function instead (`ApiTokenProvider`): the client calls it before every
request, every page and every retry, so it can return a refreshed access token.
An error the function throws reaches the caller unchanged.

```ts
const moreflow = createMoreflowApiClient({ token: async () => (await session.freshAccessToken()) });
```

Pass `fetchImpl` to use a custom runtime or a
local test server. These are the only credential and fetch option names.

## Environments

The client calls production, `https://api.moreflow.io`, by default. Pass
`baseUrl` for another environment:

```ts
const development = createMoreflowApiClient({
  baseUrl: 'https://dev-api.moreflow.io',
  token: process.env.MOREFLOW_DEV_API_TOKEN
});
```

`baseUrl: ''` produces relative `/operations/...` URLs, consistent with the
browser SDKs. A server has no page origin: use this only with a custom
`fetchImpl` that resolves relative URLs to a trusted origin. The default Node
`fetch` needs an absolute base URL.

## Errors and recovery

Failed calls throw `MoreflowApiError`:

```ts
import { MoreflowApiError } from '@moreflow/api';

try {
  await moreflow.dealsUpdate({ dealId, expectedVersion: 3, amountCents: 520000 });
} catch (error) {
  if (!(error instanceof MoreflowApiError)) throw error;
  error.status;           // HTTP status, or undefined when no response arrived
  error.category;         // ApiErrorCategory, e.g. 'ABORTED'
  error.code;             // the operation's declared codes, e.g. 'VERSION_CONFLICT'
  error.requestId;        // quote it when contacting support
  error.recovery;         // { operation: 'deals.get', args } — the next call to make
  error.retryable;        // whether the same request may succeed later
}
```

`error.error` is the typed error body of that operation:
`{ category, code, message, recovery, details, requestId }`. `recovery` names
the operation and arguments the server suggests for resolving the failure.
When the server supplies instructions instead, read `error.nextAction`.
Both fields are optional.

`isOperationError(error, operationId)` narrows a caught value to the error of
one operation, so `error.code` and `error.error.details` keep that operation's
types. `error.fieldViolations` lists the fields a `VALIDATION_ERROR` names
(`field`, `code`, `description`). A violation can include a specific `reason`,
`correction`, expected shape or constraint (`expected`), `validFields`, `allowedValues`,
an `optionalSuggestion` and a JSON-encoded field `example`. Review suggestions
against your intent before editing the original request. The server returns up
to ten violations and eight names or choices per list. Use
`operations.discovery.get` with the operation ID for the full contract.

```ts
import { isOperationError } from '@moreflow/api';

try {
  await moreflow.clientsCreate({ firstName: 'Ada', email: 'not-an-email' });
} catch (error) {
  if (!isOperationError(error, 'clients.create')) throw error;
  for (const violation of error.fieldViolations) form.setError(violation.field, violation.description);
}
```

`isMoreflowError(error)`, exported by this package, recognizes the shared `Symbol.for('moreflow.error')` brand across separately bundled `@moreflow/forms`, `@moreflow/chatbots`, `@moreflow/meetings` and `@moreflow/api`. It narrows a caught value to the common error shape below. Use `instanceof MoreflowApiError` when you also need API-specific fields such as `operationId`, `category`, `error`, `response`, `nextAction` or `retryAfterSeconds`.

| Field | Type | Meaning |
| --- | --- | --- |
| `code` | `string` | Stable failure code; branch on this, including newer server codes. |
| `message` | `string` | Developer explanation, using the server's message when available. |
| `status` | `number \| undefined` | HTTP status; `undefined` when no response arrived. |
| `retryable` | `boolean` | Whether the same request may succeed later: HTTP 408, 425, 429, 5xx, network failures or a server-declared retryable failure. Caller cancellation (`ABORTED`) is not retryable. |
| `recovery` | `{ operation, args?, requiredFields? } \| undefined` | The operation that resolves the failure, its known arguments and input still needed. |
| `details` | `Record<string, unknown>` | Structured server context; `{}` when absent. Operation `context` is merged into it. |
| `requestId` | `string \| undefined` | Server request id to quote when contacting support. |
| `responseBody` | `unknown` | Raw response body, unchanged. |

When no structured error body was received, the client reports `NETWORK_ERROR`, `REQUEST_TIMEOUT`, `ABORTED` (caller cancellation), or `REQUEST_FAILED` (an HTTP error without a code). `REQUEST_TIMEOUT` is also retryable.

## Response metadata

`invoke` and the generated methods return the operation output only. When you
also need what the response headers say, call `invokeWithMetadata` (or, on the
catalog-free transport, `callOperationWithMetadata`). Both return
`{ body, metadata }`, where `body` is the typed output:

```ts
const { body, metadata } = await client.invokeWithMetadata('deals.update', input, { idempotencyKey });
if (metadata.deprecation) console.warn(`deals.update is deprecated; sunset ${metadata.sunset ?? 'unset'}`);
```

`metadata` (`ApiResponseMetadata`) holds:

| Field | Header | Value |
| --- | --- | --- |
| `status` | | HTTP status of the response that answered (after any retry) |
| `requestId` | `X-Request-Id` | Include it when reporting a response to support |
| `traceId` | `X-Trace-Id` | Distributed trace id |
| `contractVersion` | `X-Moreflow-Contract-Version` | Integer contract revision |
| `idempotencyReplayed` | `Idempotency-Replayed` | `true` when the stored result of an earlier call with the same key was replayed |
| `deprecation` | `Deprecation` | Deprecation date; `undefined` while the operation is current |
| `sunset` | `Sunset` | HTTP date after which a deprecated operation may be removed |
| `rateLimit` | `RateLimit`, `RateLimit-Policy` | `{ policy, remaining, resetSeconds, quota, windowSeconds }` of the limiting bucket, e.g. `"caller";r=0;t=41` and `"caller";q=120;w=60`; `undefined` when neither header is sent |

A missing or malformed header leaves its field `undefined`. `callOperation` and
`invoke` keep returning only the body.

## Retries and timeouts

The client retries up to `maxRetries` times (default 2) after HTTP 408, 425, 429, 5xx,
`IDEMPOTENCY_IN_PROGRESS`, a timeout, a network failure, or a server-declared retryable failure. It waits for
`Retry-After` when the API sends it, otherwise for an exponential backoff with
jitter; a requested wait above 60 seconds is returned to you as the error
instead. Queries and writes that require an idempotency key are retried with
the same key, so the API replays a completed write instead of running it again. The few writes without a
required key are retried only after a 429, which the API answers before running
the operation.

`timeoutMs` bounds each attempt. Omit it for no client timeout. Both the client
and per-call options accept integer milliseconds from 0 through 2,147,483,647.
Invalid values raise a `RangeError` before any request. Zero schedules an
immediate timeout and does not disable the timer. A `signal` you
pass cancels the request and any pending retry delay. All three can be set on
the client and overridden per call:

```ts
const moreflow = createMoreflowApiClient({ token, maxRetries: 3, timeoutMs: 30_000 });
await moreflow.clientsList({}, { maxRetries: 0, timeoutMs: 5_000, signal });
```

## Idempotency

Operations with `publicApiOperationMetadata[operationId].idempotencyRequired`
need an idempotency key. The client generates one per call when you pass none
and sends it as the `Idempotency-Key` header. Pass your own key when a retry
from your side (after a crash, or from a queue) must replay the stored result
instead of repeating the write:

```ts
await moreflow.dealsUpdate(
  { dealId, expectedVersion: 3, amountCents: 520000 },
  { idempotencyKey: `deal-update:${dealId}:3` }
);
```

Reusing a key with a different request returns `IDEMPOTENCY_CONFLICT`. The key
is sent only as a header; it stays in the JSON body only when the operation's
input schema declares an `idempotencyKey` field.

A secret that is shown only once, such as a new API token or a webhook signing
secret, is never stored for replay. Repeating such a call with the same key
creates nothing and returns `IDEMPOTENCY_CONFLICT`; `recovery.operation` names
the operation that issues a new secret.

## Pagination

List operations return `{ items, nextCursor }`. Pass `nextCursor` back as
`cursor` for the next page, or let the client follow it:

```ts
for await (const page of moreflow.iteratePages('clients.list', { limit: 100 })) {
  console.log(page.items.length);
}

for await (const note of moreflow.iterate('clients.notes.list', { clientId })) {
  console.log(note.id);
}
```

`iterate` and `iteratePages` require the input when the operation has required
fields (here `clientId`). Cursors are opaque; a malformed or expired cursor
returns `INVALID_CURSOR`.

## Confirmation

Some writes declare that a person must approve them. Set `confirm: true` only
after explicit user confirmation, when a prior call returned
`CONFIRMATION_REQUIRED`.

An OAuth agent cannot confirm a gated write itself: the person who connected
the agent approves it. The `CONFIRMATION_REQUIRED` error then exposes
`error.agentApproval` with the `approvalToken` and where to review it
(`reviewUrl`, or the app-relative `reviewPath`). Once they approve, retry the
same input with the same idempotency key and the token, which the client sends
in the `x-moreflow-agent-approval` header (exported as `agentApprovalHeader`
from `@moreflow/api/transport`):

```ts
try {
  await moreflow.clientsCreate(input, { idempotencyKey });
} catch (error) {
  const approval = error instanceof MoreflowApiError ? error.agentApproval : undefined;
  if (!approval) throw error;
  // Hand approval.reviewUrl ?? approval.reviewPath to the person; after they approve:
  await moreflow.clientsCreate(input, { idempotencyKey, approvalToken: approval.approvalToken });
}
```

## Webhooks

`verifyWebhook` checks that a delivery really came from moreflow and is not a replay.
Pass the raw request body, before any JSON parsing, and the endpoint's signing secret:

```ts
import { verifyWebhook } from '@moreflow/api';

export async function POST(request: Request) {
  const payload = await request.text();
  const secret = process.env.MOREFLOW_WEBHOOK_SECRET ?? '';
  if (!(await verifyWebhook({ payload, headers: request.headers, secret }))) {
    return new Response('Invalid signature', { status: 401 });
  }
  const event = JSON.parse(payload);
  // `webhook-id` is the same on every retry: skip the ids you already handled.
  console.log(request.headers.get('webhook-id'), event.type);
  return new Response(null, { status: 204 });
}
```

This is a complete Next.js route handler, and the same function runs in Node.js, Deno, Bun
and edge runtimes. While you rotate a secret, pass both: `secret: [current, previous]`.
Create endpoints with `webhooksEndpointsCreate`; see the
[webhooks guide](https://docs.moreflow.io/api/webhooks) for events and retries. A plain
Node.js server is in [`examples/webhook-receiver.mjs`](examples/webhook-receiver.mjs).

## Issues and contributing

Bug reports and feature requests are welcome in [this repository's issue
tracker](https://github.com/moreflow-io/api/issues). The published source is
generated in the moreflow monorepo from the public operation registry and its
committed contract snapshots.

## Stable v1

The client is generated from the v1 contract freeze. Integrations use
`/operations/<operationId>`. Each entry in `publicApiOperationMetadata`
publishes stability and contract version. Stable operations have a 180-day
deprecation window; beta operations have 30 days.
