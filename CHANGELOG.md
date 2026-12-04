# Changelog

All notable changes to `@moreflow/api` are documented in this file.

Contract-change bullets are generated from the public operation snapshot diff at
release time.

## Unreleased

## 0.3.1

### Release notes: v1 re-freeze (2026-11-18)

This release changes the v1 contract once, on purpose, and freezes it again.
API URLs are unversioned: the `/v1` and `/api` prefixes answer
`410 LEGACY_API_PATH_RETIRED` with the replacement path. From now on stable operations change additively only, and
a breaking change ships as a new operation. Update your integration with the
steps below before you upgrade `@moreflow/api`, `@moreflow/forms` or
`@moreflow/meetings`.

#### Versions and stability

- `contractVersion` is a number (`1`), not a string (`"1"`), in discovery,
  OpenAPI (`x-moreflow-contract-version`) and the SDK. It restarts at `1` for
  every operation. The `X-Moreflow-Contract-Version` response header still
  carries it as text.
- Every operation is `stable` or `beta` on purpose; read `stability` from
  discovery or OpenAPI (`x-moreflow-stability`). Marketing SEO, media,
  sites and repositories, live meeting rooms and the anonymous booking and
  checkout operations are beta; the rest is stable.
- `audience` is `integration` for every token-callable operation and `public`
  for the anonymous form operations and discovery.
- Every operation documents at least one input and output example.

#### Lists

- Every list returns exactly `{ items, nextCursor }` and pages with `limit`
  and `cursor`. Offsets, page numbers and other envelope keys are gone.
- Filters use one grammar: `filters: [{ field, operator, value }]` with
  `logicalOperator`, and sorting uses `orderBy: "<field> asc|desc"`.
- Cursors are signed. A cursor from before this release fails with
  `INVALID_CURSOR`: start again from the first page.

#### Responses and fields

- Success bodies are the resource itself, never `{ success, data, meta }`.
- Every documented output key is present: an absent value is `null`, an
  absent list is `[]` (or `null` when the list cannot be empty).
- Field names follow one standard: lowerCamelCase keys, `*At` RFC 3339 UTC
  instants, `*Date` calendar dates, integer `*Cents` amounts with their
  `currency`, lower snake_case enum values, and `id` on every resource.
- Long-running work returns one job resource with the status
  `queued | running | succeeded | failed | cancelled`.

#### Errors

- One error envelope: `{ error: { category, code, message, recovery, details, requestId } }`.
  The HTTP status follows `category` (400, 401, 403, 404, 409, 429, 503, 500);
  only `LEGACY_API_PATH_RETIRED` (410) and `MOBILE_APP_UPDATE_REQUIRED` (426)
  keep a fixed status. Synonym codes were merged into one code per failure;
  branch on `code` and fall back to `category`.
- `INVALID_ARGUMENT` lists `details.fieldViolations`.

#### Idempotency

- Send the key only as the `Idempotency-Key` header; it is required on every
  mutation and every job. A replayed response carries
  `Idempotency-Replayed: true`. The same key with a different payload fails
  with `IDEMPOTENCY_CONFLICT`.
- Jobs replay like mutations: a retry with the same key and body returns the
  original job instead of starting a second one.
- A call without the header fails with `IDEMPOTENCY_KEY_REQUIRED` (HTTP 400),
  not `VALIDATION_ERROR`.
- `IDEMPOTENCY_IN_PROGRESS` is HTTP 409 (not 425), with `Retry-After` giving
  the delay before retrying the identical request with the same key.
- A JSON body `idempotencyKey` is ignored on the public API.

#### Authentication and scopes

- `Authorization: Bearer <token>` is the only credential header;
  `X-Integration-Token` is no longer read.
- New tokens look like `mfo_live_…` / `mfo_test_…` with a checksum. Tokens you
  already have keep working until you rotate them.
- Tokens and OAuth grants hold scope bundles (for example `clients:read`), so
  renamed operations keep their access.

#### Webhooks

- Deliveries use Standard Webhooks headers `webhook-id`, `webhook-timestamp`
  and `webhook-signature` (`v1,<base64>` over `id.timestamp.body`) instead of
  `x-moreflow-*`. `@moreflow/api` exports `verifyWebhook`.
- Endpoints take `subscriptions: [{ type, version }]` instead of
  `events: string[]`. Without `version` a subscription pins the event's
  current version, so later versions never change your payloads.

#### Renamed and removed operations

- Operations were renamed to one module taxonomy (for example
  `analytics.savedInsights.*` → `analytics.insights.*`, `analytics.sites.*` →
  `analytics.properties.*` with `propertyId`, `api.tokens.agent.*` →
  `account.apiTokens.*`, `meetingTypes.*` → `meetings.types.*`). Old ids answer
  `NOT_FOUND`. The full map is in the per-operation entries below.
- Deprecated operations and aliases were removed.

#### Audit changes (2026-11-18)

A final audit before the freeze removed duplicate paths and uneven names.
Old ids answer `NOT_FOUND`; tokens, OAuth grants and saved automations were
migrated to the new ids.

- One operation per effect:
  - `clients.search` → `clients.list` (relevance mode with `query`).
  - `clients.followUps.upcoming.list` and `clients.followUps.ownership.list`
    → `clients.followUps.list` filters (`status`, `followUpStartAt`,
    `assignedToUserId`).
  - `sites.seo.plans.latest.get` → `sites.seo.plans.list` with
    `limit: 1`.
  - `communications.messages.schedule` → `communications.messages.scheduled.create`.
  - `analytics.personalizationTests.start` is no longer public; use
    `analytics.experiments.start`.
- Explicit lifecycle verbs instead of `*.status.update`:
  - `offers.status.update` → `offers.cancel`, `offers.decline`, `offers.expire`.
  - `invoices.status.update` → `invoices.send`, `invoices.pay`, `invoices.cancel`.
  - `contracts.status.update` → `contracts.send`, `contracts.cancel`,
    `contracts.withdraw`, `contracts.sign`, `contracts.decline`,
    `contracts.expire`.
  - `automations.status.update` → `automations.pause`, `automations.resume`,
    `automations.delete`.
- Deals:
  - `deals.owner.update` and `deals.source.update` → `deals.update`.
  - `deals.archive.update` → `deals.archive` / `deals.unarchive`.
  - `deals.{owner,stage,outcome,archive}.batchUpdate` → `deals.batchUpdate`
    (`action`: `move_stage`, `set_owner`, `set_outcome`, `archive`, `unarchive`).
  - `deals.stage.update` and `deals.outcome.update` stay.
- One resource per concept:
  - `deals.activities.list` → `activities.list` (`dealId` filter);
    `activities.manualTouchpoints.create` → `activities.create` (manual
    entries only).
  - `analytics.personalizations.create` → `analytics.experiments.winners.publish`,
    `analytics.personalizations.propose` → `analytics.flags.propose`,
    `analytics.personalizations.retirement.get` → `analytics.flags.retirement.get`,
    `analytics.growthExperiments.list` → `analytics.experiments.ledger.list`.
  - `analytics.traffic.funnel.get` → `analytics.traffic.conversionSteps.get`.
  - `sites.seo.context.get` → `sites.seo.overview.get`.
  - Identifiers: `sites.*` `analyticsSiteId` → `propertyId`; the SEO site key
    (`siteId`, `siteUrl`, `contextId`) → `seoSiteId`.
- Uniform patterns:
  - Archive without a way back is delete: `clients.archive` → `clients.delete`
    (with `clients.restore`), `analytics.{dashboards,flags,goals,insights,properties,segments}.archive`
    → `.delete`; `sites.deployments.restore` and
    `studio.videos.versions.restore` → `.rollback`.
  - `payments.stats.get` → `payments.summary.get`,
    `automations.runs.stats.get` → `automations.runs.summary.get`,
    `meetings.types.publishReadiness.get` → `meetings.types.readiness.get`,
    `revenueJourney.get` → `clients.revenueJourney.get`.
  - SEO resources are nested: `sites.seo.localGridRuns.*` →
    `sites.seo.local.gridRuns.*` (likewise `localKeywords`,
    `localLocations`), `pageSpeedChecks`/`pageSpeedResults` →
    `pageSpeed.checks`/`pageSpeed.results`, `aiAnswers.*` → `ai.answers.*`,
    `aiVisibilityMatrix.get` → `ai.visibilityMatrix.get`,
    `researchFunnel`/`researchHistory`/`researchOpportunities` →
    `research.funnel`/`research.history`/`research.opportunities`,
    `opportunities.assignKeyword` → `opportunities.keyword.assign`.
- External tools: `flow.mcp.*` → `integrations.externalTools.*` (for example
  `flow.mcp.connections.list` → `integrations.externalTools.connections.list`)
  and `FLOW_MCP_*` error codes → `EXTERNAL_TOOL_*`.
- Internal plumbing left the public surface: no public operation accepts
  webhook signatures or payloads, executor fields or provider message ids,
  and no public output carries `accountId` (the account comes from your
  token). `sites.seo.publications.reconcile` no longer takes webhook
  fields.

#### Booking and checkout

- Use `meetings.public.reservations.*` to hold a slot and
  `meetings.public.slots.list` / `meetings.public.slots.summary.get` for
  availability. The older `meetings.public.bookings.*` operations stay
  callable while deprecated; `@moreflow/meetings` 0.3 uses the new ones.

No public API contract changes in this release.

- Add the `@moreflow/api/transport` entry point: `MoreflowOperationTransport` calls any operation by id with the client's bearer auth, idempotency key, retries and structured errors, without loading the generated catalog. `MoreflowApiClient` is built on it and behaves as before.

## 0.3.0

### Release notes: v1 re-freeze (2026-11-18)

This release changes the v1 contract once, on purpose, and freezes it again.
API URLs are unversioned: the `/v1` and `/api` prefixes answer
`410 LEGACY_API_PATH_RETIRED` with the replacement path. From now on stable operations change additively only, and
a breaking change ships as a new operation. Update your integration with the
steps below before you upgrade `@moreflow/api`, `@moreflow/forms` or
`@moreflow/meetings`.

#### Versions and stability

- `contractVersion` is a number (`1`), not a string (`"1"`), in discovery,
  OpenAPI (`x-moreflow-contract-version`) and the SDK. It restarts at `1` for
  every operation. The `X-Moreflow-Contract-Version` response header still
  carries it as text.
- Every operation is `stable` or `beta` on purpose; read `stability` from
  discovery or OpenAPI (`x-moreflow-stability`). Marketing SEO, media,
  sites and repositories, live meeting rooms and the anonymous booking and
  checkout operations are beta; the rest is stable.
- `audience` is `integration` for every token-callable operation and `public`
  for the anonymous form operations and discovery.
- Every operation documents at least one input and output example.

#### Lists

- Every list returns exactly `{ items, nextCursor }` and pages with `limit`
  and `cursor`. Offsets, page numbers and other envelope keys are gone.
- Filters use one grammar: `filters: [{ field, operator, value }]` with
  `logicalOperator`, and sorting uses `orderBy: "<field> asc|desc"`.
- Cursors are signed. A cursor from before this release fails with
  `INVALID_CURSOR`: start again from the first page.

#### Responses and fields

- Success bodies are the resource itself, never `{ success, data, meta }`.
- Every documented output key is present: an absent value is `null`, an
  absent list is `[]` (or `null` when the list cannot be empty).
- Field names follow one standard: lowerCamelCase keys, `*At` RFC 3339 UTC
  instants, `*Date` calendar dates, integer `*Cents` amounts with their
  `currency`, lower snake_case enum values, and `id` on every resource.
- Long-running work returns one job resource with the status
  `queued | running | succeeded | failed | cancelled`.

#### Errors

- One error envelope: `{ error: { category, code, message, recovery, details, requestId } }`.
  The HTTP status follows `category` (400, 401, 403, 404, 409, 429, 503, 500);
  only `LEGACY_API_PATH_RETIRED` (410) and `MOBILE_APP_UPDATE_REQUIRED` (426)
  keep a fixed status. Synonym codes were merged into one code per failure;
  branch on `code` and fall back to `category`.
- `INVALID_ARGUMENT` lists `details.fieldViolations`.

#### Idempotency

- Send the key only as the `Idempotency-Key` header; it is required on every
  mutation and every job. A replayed response carries
  `Idempotency-Replayed: true`. The same key with a different payload fails
  with `IDEMPOTENCY_CONFLICT`.
- Jobs replay like mutations: a retry with the same key and body returns the
  original job instead of starting a second one.
- A call without the header fails with `IDEMPOTENCY_KEY_REQUIRED` (HTTP 400),
  not `VALIDATION_ERROR`.
- `IDEMPOTENCY_IN_PROGRESS` is HTTP 409 (not 425), with `Retry-After` giving
  the delay before retrying the identical request with the same key.
- A JSON body `idempotencyKey` is ignored on the public API.

#### Authentication and scopes

- `Authorization: Bearer <token>` is the only credential header;
  `X-Integration-Token` is no longer read.
- New tokens look like `mfo_live_…` / `mfo_test_…` with a checksum. Tokens you
  already have keep working until you rotate them.
- Tokens and OAuth grants hold scope bundles (for example `clients:read`), so
  renamed operations keep their access.

#### Webhooks

- Deliveries use Standard Webhooks headers `webhook-id`, `webhook-timestamp`
  and `webhook-signature` (`v1,<base64>` over `id.timestamp.body`) instead of
  `x-moreflow-*`. `@moreflow/api` exports `verifyWebhook`.
- Endpoints take `subscriptions: [{ type, version }]` instead of
  `events: string[]`. Without `version` a subscription pins the event's
  current version, so later versions never change your payloads.

#### Renamed and removed operations

- Operations were renamed to one module taxonomy (for example
  `analytics.savedInsights.*` → `analytics.insights.*`, `analytics.sites.*` →
  `analytics.properties.*` with `propertyId`, `api.tokens.agent.*` →
  `account.apiTokens.*`, `meetingTypes.*` → `meetings.types.*`). Old ids answer
  `NOT_FOUND`. The full map is in the per-operation entries below.
- Deprecated operations and aliases were removed.

#### Audit changes (2026-11-18)

A final audit before the freeze removed duplicate paths and uneven names.
Old ids answer `NOT_FOUND`; tokens, OAuth grants and saved automations were
migrated to the new ids.

- One operation per effect:
  - `clients.search` → `clients.list` (relevance mode with `query`).
  - `clients.followUps.upcoming.list` and `clients.followUps.ownership.list`
    → `clients.followUps.list` filters (`status`, `followUpStartAt`,
    `assignedToUserId`).
  - `marketing.seo.plans.latest.get` → `sites.seo.plans.list` with
    `limit: 1`.
  - `communications.messages.schedule` → `communications.messages.scheduled.create`.
  - `analytics.personalizationTests.start` is no longer public; use
    `analytics.experiments.start`.
- Explicit lifecycle verbs instead of `*.status.update`:
  - `offers.status.update` → `offers.cancel`, `offers.decline`, `offers.expire`.
  - `invoices.status.update` → `invoices.send`, `invoices.pay`, `invoices.cancel`.
  - `contracts.status.update` → `contracts.send`, `contracts.cancel`,
    `contracts.withdraw`, `contracts.sign`, `contracts.decline`,
    `contracts.expire`.
  - `automations.status.update` → `automations.pause`, `automations.resume`,
    `automations.delete`.
- Deals:
  - `deals.owner.update` and `deals.source.update` → `deals.update`.
  - `deals.archive.update` → `deals.archive` / `deals.unarchive`.
  - `deals.{owner,stage,outcome,archive}.batchUpdate` → `deals.batchUpdate`
    (`action`: `move_stage`, `set_owner`, `set_outcome`, `archive`, `unarchive`).
  - `deals.stage.update` and `deals.outcome.update` stay.
- One resource per concept:
  - `deals.activities.list` → `activities.list` (`dealId` filter);
    `activities.manualTouchpoints.create` → `activities.create` (manual
    entries only).
  - `analytics.personalizations.create` → `analytics.experiments.winners.publish`,
    `analytics.personalizations.propose` → `analytics.flags.propose`,
    `analytics.personalizations.retirement.get` → `analytics.flags.retirement.get`,
    `analytics.growthExperiments.list` → `analytics.experiments.ledger.list`.
  - `analytics.traffic.funnel.get` → `analytics.traffic.conversionSteps.get`.
  - `marketing.seo.context.get` → `sites.seo.overview.get`.
  - Identifiers: `sites.*` `analyticsSiteId` → `propertyId`; the SEO site key
    (`siteId`, `siteUrl`, `contextId`) → `seoSiteId`.
- Uniform patterns:
  - Archive without a way back is delete: `clients.archive` → `clients.delete`
    (with `clients.restore`), `analytics.{dashboards,flags,goals,insights,properties,segments}.archive`
    → `.delete`; `sites.deployments.restore` and
    `studio.videos.versions.restore` → `.rollback`.
  - `payments.stats.get` → `payments.summary.get`,
    `automations.runs.stats.get` → `automations.runs.summary.get`,
    `meetings.types.publishReadiness.get` → `meetings.types.readiness.get`,
    `revenueJourney.get` → `clients.revenueJourney.get`.
  - SEO resources are nested: `marketing.seo.localGridRuns.*` →
    `marketing.seo.local.gridRuns.*` (likewise `localKeywords`,
    `localLocations`), `pageSpeedChecks`/`pageSpeedResults` →
    `pageSpeed.checks`/`pageSpeed.results`, `aiAnswers.*` → `ai.answers.*`,
    `aiVisibilityMatrix.get` → `ai.visibilityMatrix.get`,
    `researchFunnel`/`researchHistory`/`researchOpportunities` →
    `research.funnel`/`research.history`/`research.opportunities`,
    `opportunities.assignKeyword` → `opportunities.keyword.assign`.
- External tools: `flow.mcp.*` → `integrations.externalTools.*` (for example
  `flow.mcp.connections.list` → `integrations.externalTools.connections.list`)
  and `FLOW_MCP_*` error codes → `EXTERNAL_TOOL_*`.
- Internal plumbing left the public surface: no public operation accepts
  webhook signatures or payloads, executor fields or provider message ids,
  and no public output carries `accountId` (the account comes from your
  token). `sites.seo.publications.reconcile` no longer takes webhook
  fields.

#### Booking and checkout

- Use `meetings.public.reservations.*` to hold a slot and
  `meetings.public.slots.list` / `meetings.public.slots.summary.get` for
  availability. The older `meetings.public.bookings.*` operations stay
  callable while deprecated; `@moreflow/meetings` 0.3 uses the new ones.

No public API contract changes in this release.

- The client calls `/operations/<operationId>` instead of `/v1/operations/<operationId>`: the unversioned URL is the API contract (moreflow-o5t0ga.33). The server has retired the `/v1` prefix and answers `410` for it, so this release is required: every older version gets `410` responses until it is updated.

This release follows the v1 re-freeze of the moreflow API (2026-11-18): every breaking contract change ships at once, then the contract is frozen again. The generated per-operation entries list each operation; these are the changes to make in your code.

- **Breaking — contract metadata:** `contractVersion` in `operationMetadata`, discovery and OpenAPI is a number (`1`) instead of a string (`"1"`), restarted at `1` for every operation. Compare it as a number. `stability` is set on every operation from a reviewed list; beta covers marketing SEO, media, sites and repositories, live meeting rooms and the anonymous booking and checkout operations.
- **Breaking — lists:** every list method takes `limit` and `cursor` and returns exactly `{ items, nextCursor }`; filters use `filters: [{ field, operator, value }]` with `logicalOperator`, sorting `orderBy: '<field> asc|desc'`. Cursors are signed: a cursor saved before this release fails with `INVALID_CURSOR`, so restart from the first page. `iteratePages()` and `iterate()` follow `nextCursor`.
- **Breaking — outputs:** every documented key is present; read `null` (or `[]` for lists) where a key used to be missing. A list that cannot be empty is `null` when absent. Success bodies are the resource itself (no `{ success, data, meta }`).
- **Breaking — field names and types:** lowerCamelCase keys, `*At` RFC 3339 UTC instants, `*Date` calendar dates, integer `*Cents` with `currency`, lower snake_case enum values and `id` on every resource. Long-running methods return the job resource with `queued | running | succeeded | failed | cancelled`.
- **Breaking — errors:** `MoreflowApiError` carries one code per failure (synonyms such as `AUTH_ERROR`/`UNAUTHORIZED` were merged) and the HTTP status follows `category`. Branch on `code`, fall back to `category`; `INVALID_ARGUMENT` lists `details.fieldViolations`.
- **Breaking — idempotency:** mutations send the key only as the `Idempotency-Key` header and every mutation requires one; the client sends a fresh key per call unless you pass `{ idempotencyKey }`. Replays are marked by `Idempotency-Replayed: true`.
- **Breaking — authentication:** only `Authorization: Bearer <token>` is read (`X-Integration-Token` is gone). New tokens are `mfo_live_…`/`mfo_test_…` with a checksum; existing tokens keep working until rotated. Token scopes are bundles such as `clients:read`.
- **Breaking — renamed operations and methods:** operations moved to one module taxonomy (for example `analytics.savedInsights.*` → `analytics.insights.*`, `analytics.sites.*` → `analytics.properties.*` with `propertyId`, `api.tokens.agent.*` → `account.apiTokens.*`, `meetingTypes.*` → `meetings.types.*`); the generated methods follow the new ids and deprecated operations were removed. Replace each old method with the one named in the generated entries.
- **Breaking — booking:** use `meetings.public.reservations.*`, `meetings.public.slots.list` and `meetings.public.slots.summary.get`; `meetings.public.bookings.*` stay only while deprecated.

- **Breaking:** webhook endpoints take and return `subscriptions: [{ type, version }]` instead of `events: string[]`. A subscription without `version` pins the event type's current version. Event type names are open strings (`webhooks.endpoints.test`, `webhooks.events.list`), so new event types are not breaking; the catalog adds `supportedVersions`.
- **Breaking:** webhook deliveries use Standard Webhooks headers `webhook-id` (the event id), `webhook-timestamp` and `webhook-signature` (`v1,<base64>`, signed over `id.timestamp.body`) instead of `x-moreflow-*`. Add `verifyWebhook({ payload, headers, secret })` (Web Crypto) to verify them.
- **Breaking:** remove the deprecated `withIdempotency()` helper; pass `{ idempotencyKey }` as the request options instead.
- The type declarations are about 40 % smaller: object types that several operations share and the error envelope (`OperationError<Id>`) are declared once. Every operation's input, output and error type is unchanged.

## 0.2.0

- **Breaking:** the `media.*` video operations and `contentLibrary.search` are removed. Video work moves to the `studio.*` operations: `studio.projects.*`, `studio.videos.*` (including versions, takes and scene retries), `studio.generations.*`, `studio.exports.*`, `studio.ideas.*`, `studio.research.*`, `studio.characters.*`, `studio.posts.*`, `studio.settings.get` and `studio.socialAccounts.list`.
- Add `account.auditLog.list`, `ai.models.list`, `ai.models.get`, `automations.runs.summary.get`, and scheduled messages: `communications.messages.schedule` and `communications.messages.scheduled.list`, `.get`, `.update`, `.cancel`.

## 0.1.0

- **Breaking — requires the next minor release:** use only `token` for a static bearer or OAuth access token; remove `bearerToken`, `accessToken`, `oauthToken`, `oauthAccessToken`, and `oauth: { accessToken }`. Replace `fetch` with `fetchImpl`. No deprecated aliases remain.
- Accept `baseUrl: ''` for custom `fetchImpl` transports that resolve relative URLs; the default Node fetch still requires an absolute origin. Document that `@moreflow/api` is SERVER-ONLY: never ship a token in browser code.

- **Breaking — requires the next minor release:** align request errors with the browser SDKs. Migrate `REQUEST_ABORTED` checks to `ABORTED`, and `API_REQUEST_ERROR` / `API_SERVER_ERROR` checks to `REQUEST_FAILED` (no aliases). Replace `status === 0` with `status === undefined` for failures without a response. Read normalized structured context from top-level `details` (`{}` when absent); `code`, `status`, `retryable`, `recovery`, `requestId` and `responseBody` follow the shared SDK error contract. HTTP 408/425 and server-declared retryable failures now follow the shared retry rule; timeouts remain retryable.
- Export `isMoreflowError(error)` using `Symbol.for('moreflow.error')` so one catch handler recognizes errors from separately bundled public SDKs. Prefer this guard for shared fields; retain `instanceof MoreflowApiError` for API-specific fields. Document the common error table.

First published release. Earlier 0.1.0 and 2.0.0 entries were repository
artifacts that were never published to npm.

- Generated from the frozen public API v1 catalog (365 operations, every
  snapshot at `contractVersion` 1 with an explicit `stable` or `beta` tier),
  following the [public API design standard](https://api.moreflow.io/v1/operations/docs/guide).
- Canonical operation IDs only (`<domain>.<resource>.<method>`); renamed IDs
  keep resolving server-side as former-id aliases but are not generated.
- The account comes from the credential: no method accepts `accountId`.
- Lists return `{ items, nextCursor }`; get/create/update return the resource
  directly; outputs carry no `trace` (request ids are in the `X-Request-Id`
  header).
- Failures use the standard error object with `category`, uppercase `code`,
  `message`, `recovery`, `details` and `requestId`; each operation declares its
  domain codes once, with the operation-specific recovery.
- Enum values and filter operator tokens are lower snake_case; booleans are
  adjectives or `can*` capabilities.
- Idempotency keys travel only in the `Idempotency-Key` header (pass
  `options.idempotencyKey`), and stay in the body only when the operation input
  declares the field, so strict inputs no longer reject them. Operations that
  require a key get a generated one; `withIdempotency()` is deprecated.
- `maxRetries` (default 2) retries 429, 5xx, `IDEMPOTENCY_IN_PROGRESS`,
  timeouts and network failures with backoff that honours `Retry-After`,
  reusing the same idempotency key; `timeoutMs` bounds each attempt.
- Method documentation comes from the operation description, examples,
  operation-specific errors and stability.
- `iterate` and `iteratePages` require the input when the operation has
  required fields. `MoreflowApiError.category` is an `ApiErrorCategory`, and
  `code` includes the client codes `NETWORK_ERROR`, `REQUEST_TIMEOUT`,
  `ABORTED` and `REQUEST_FAILED`.
