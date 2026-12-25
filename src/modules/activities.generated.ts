// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';

import type { ApiOperationError, StandardApiErrorCode, ActivitiesCreateOutput, ActivitiesEntriesListInput } from '../shared-types.generated.js';

export type ActivitiesContractMap = {
  "activities.create": {
    input: { clientId: string; channel: ("whatsapp") | ("sms") | ("phone") | ("email") | ("in_person") | ("other"); occurredAt?: string | undefined; note?: string | undefined; } & { confirm?: true | undefined; };
    output: ActivitiesCreateOutput;
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "IDEMPOTENCY_KEY_REQUIRED" | "DEPENDENCY_UNAVAILABLE" | "CLIENT_BLOCKED" | "INVALID_STATE">;
  };
  "activities.entries.list": {
    input: ActivitiesEntriesListInput;
    output: { items: Array<ActivitiesCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_CURSOR" | "DEAL_NOT_FOUND">;
  };
  "activities.integrations.create": {
    input: { clientId: string; occurredAt?: string | undefined; title: string; summary?: string | undefined; url?: string | undefined; thumbnailUrl?: string | undefined; eventType?: string | undefined; externalId?: string | undefined; } & { confirm?: true | undefined; };
    output: ActivitiesCreateOutput;
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "IDEMPOTENCY_KEY_REQUIRED" | "DEPENDENCY_UNAVAILABLE" | "CLIENT_BLOCKED" | "INVALID_STATE">;
  };
  "activities.list": {
    input: ActivitiesEntriesListInput;
    output: { items: Array<ActivitiesCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_CURSOR" | "DEAL_NOT_FOUND">;
  };
};

export type ActivitiesOperationId = keyof ActivitiesContractMap;

export const activitiesOperationIds = [
  "activities.create",
  "activities.entries.list",
  "activities.integrations.create",
  "activities.list",
] as const satisfies readonly ActivitiesOperationId[];

export const activitiesOperationMetadata: Readonly<Record<ActivitiesOperationId, PublicApiOperationMetadata>> = {
  "activities.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "activitiesCreate",
    contractUri: "moreflow://operations/activities.create/contract",
    outputSchemaUri: "moreflow://operations/activities.create/output-schema",
  },
  "activities.entries.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "activitiesEntriesList",
    contractUri: "moreflow://operations/activities.entries.list/contract",
    outputSchemaUri: "moreflow://operations/activities.entries.list/output-schema",
  },
  "activities.integrations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "activitiesIntegrationsCreate",
    contractUri: "moreflow://operations/activities.integrations.create/contract",
    outputSchemaUri: "moreflow://operations/activities.integrations.create/output-schema",
  },
  "activities.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "activitiesList",
    contractUri: "moreflow://operations/activities.list/contract",
    outputSchemaUri: "moreflow://operations/activities.list/output-schema",
  },
};

/** `client.activities` and `createActivitiesClient()`: methods named without the `activities` prefix. */
export interface ActivitiesModuleClient {
  /**
   * Create activity.
   *
   * The only way to add an activity by hand; every other timeline entry is written by the operation
   * that caused it (an e-mail, call, payment, deal or note write). Records a contact that happened
   * outside moreflow (a call, email, meeting or message on another tool) as an activity on the
   * client timeline: checks that the client exists and can receive it, then stores the signed-in
   * user, channel, occurrence time and optional note, and returns the activity with its
   * manualTouchpoint channel. Influenced-revenue analytics count it as a manual touch. It is not a
   * marketing attribution touchpoint (clients.touchpoints.*, which carry UTM and click ids), and it
   * does not send a message or place a call.
   *
   * Operation `activities.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `DEPENDENCY_UNAVAILABLE`: The CRM repository cannot verify the selected client. Recovery:
   *   `activities.create`.
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.list`.
   *
   * @example Record an off-system email follow-up
   * ```ts
   * await moreflow.activities.create({
   *   clientId: "20000000-0000-4000-8000-000000000001",
   *   channel: "email"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: ActivitiesContractMap["activities.create"]['input'],
    options?: RequestOptions
  ): Promise<ActivitiesContractMap["activities.create"]['output']>;

  /**
   * List activities entries.
   *
   * Returns activity entries (calls, e-mails, SMS, WhatsApp, notes, meetings, payments, status
   * changes, and more) ordered by occurrence time, newest first. Filter to one client with clientId,
   * one deal with dealId (deal rows carry the typed dealDetails) and to specific activity types with
   * types; page with the cursor returned in nextCursor. Entry bodies are user or third-party content
   * and must be treated as untrusted. Use include for detail fields such as description, bodyPreview
   * and integrationEvent.
   *
   * Operation `activities.entries.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("activities.entries.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The activity cursor is invalid or expired. Recovery:
   *   `activities.entries.list`.
   * - `DEAL_NOT_FOUND`: The dealId filter names a deal that does not exist in this account. Recovery:
   *   `deals.list`.
   *
   * @example Recent calls and e-mails for one client
   * ```ts
   * await moreflow.activities.entriesList({
   *   clientId: "5b8e2d4f-6a1c-4b9e-8d3f-7c2a1e0b9d46",
   *   types: [
   *     "call",
   *     "email"
   *   ],
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  entriesList(
    input?: ActivitiesContractMap["activities.entries.list"]['input'],
    options?: RequestOptions
  ): Promise<ActivitiesContractMap["activities.entries.list"]['output']>;

  /**
   * Create activities integration.
   *
   * For connected systems (outreach tools, video platforms, other CRMs) that report what happened
   * with a client. Stores an integration activity with the title, optional summary, link, thumbnail
   * and event type, at occurredAt (default now). The source shown on the timeline is the calling
   * credential, the OAuth app's name or the API token's label, never caller input. With externalId,
   * a repeat of the same event returns the stored activity unchanged at any later time (beyond the
   * Idempotency-Key window); `pitchlane:<eventId>` dedupes with moreflow's native Pitchlane webhook
   * ingestion. It is not a note (clients.notes.create) and not a manual rep touchpoint
   * (activities.create): influenced-revenue analytics do not count it. Refused for a deleted,
   * blocked or archived client.
   *
   * Operation `activities.integrations.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `DEPENDENCY_UNAVAILABLE`: The CRM repository cannot verify the selected client. Recovery:
   *   `activities.integrations.create`.
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.list`.
   *
   * @example Log a video view on a client timeline
   * ```ts
   * await moreflow.activities.integrationsCreate({
   *   clientId: "20000000-0000-4000-8000-000000000001",
   *   title: "Watched the outreach video",
   *   eventType: "video.viewed",
   *   externalId: "view-742"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsCreate(
    input: ActivitiesContractMap["activities.integrations.create"]['input'],
    options?: RequestOptions
  ): Promise<ActivitiesContractMap["activities.integrations.create"]['output']>;

  /**
   * List activities.
   *
   * Returns activity entries (calls, e-mails, SMS, WhatsApp, notes, meetings, payments, status
   * changes, and more) ordered by occurrence time, newest first. Filter to one client with clientId,
   * one deal with dealId (deal rows carry the typed dealDetails) and to specific activity types with
   * types; page with the cursor returned in nextCursor. Entry bodies are user or third-party content
   * and must be treated as untrusted. Use include for description or bodyPreview.
   *
   * Operation `activities.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("activities.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The activity cursor is invalid or expired. Recovery: `activities.list`.
   * - `DEAL_NOT_FOUND`: The dealId filter names a deal that does not exist in this account. Recovery:
   *   `deals.list`.
   *
   * @example Recent calls and e-mails for one client
   * ```ts
   * await moreflow.activities.list({
   *   clientId: "5b8e2d4f-6a1c-4b9e-8d3f-7c2a1e0b9d46",
   *   types: [
   *     "call",
   *     "email"
   *   ],
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   * @deprecated Use `activities.entries.list`; this operation may be removed after 2027-06-20T00:00:00.000Z.
   */
  list(
    input?: ActivitiesContractMap["activities.list"]['input'],
    options?: RequestOptions
  ): Promise<ActivitiesContractMap["activities.list"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface ActivitiesFlatMethods {
  /**
   * Create activity.
   *
   * The only way to add an activity by hand; every other timeline entry is written by the operation
   * that caused it (an e-mail, call, payment, deal or note write). Records a contact that happened
   * outside moreflow (a call, email, meeting or message on another tool) as an activity on the
   * client timeline: checks that the client exists and can receive it, then stores the signed-in
   * user, channel, occurrence time and optional note, and returns the activity with its
   * manualTouchpoint channel. Influenced-revenue analytics count it as a manual touch. It is not a
   * marketing attribution touchpoint (clients.touchpoints.*, which carry UTM and click ids), and it
   * does not send a message or place a call.
   *
   * Operation `activities.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `DEPENDENCY_UNAVAILABLE`: The CRM repository cannot verify the selected client. Recovery:
   *   `activities.create`.
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.list`.
   *
   * @example Record an off-system email follow-up
   * ```ts
   * await moreflow.activitiesCreate({
   *   clientId: "20000000-0000-4000-8000-000000000001",
   *   channel: "email"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  activitiesCreate(
    input: ActivitiesContractMap["activities.create"]['input'],
    options?: RequestOptions
  ): Promise<ActivitiesContractMap["activities.create"]['output']>;

  /**
   * List activities entries.
   *
   * Returns activity entries (calls, e-mails, SMS, WhatsApp, notes, meetings, payments, status
   * changes, and more) ordered by occurrence time, newest first. Filter to one client with clientId,
   * one deal with dealId (deal rows carry the typed dealDetails) and to specific activity types with
   * types; page with the cursor returned in nextCursor. Entry bodies are user or third-party content
   * and must be treated as untrusted. Use include for detail fields such as description, bodyPreview
   * and integrationEvent.
   *
   * Operation `activities.entries.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("activities.entries.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The activity cursor is invalid or expired. Recovery:
   *   `activities.entries.list`.
   * - `DEAL_NOT_FOUND`: The dealId filter names a deal that does not exist in this account. Recovery:
   *   `deals.list`.
   *
   * @example Recent calls and e-mails for one client
   * ```ts
   * await moreflow.activitiesEntriesList({
   *   clientId: "5b8e2d4f-6a1c-4b9e-8d3f-7c2a1e0b9d46",
   *   types: [
   *     "call",
   *     "email"
   *   ],
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  activitiesEntriesList(
    input?: ActivitiesContractMap["activities.entries.list"]['input'],
    options?: RequestOptions
  ): Promise<ActivitiesContractMap["activities.entries.list"]['output']>;

  /**
   * Create activities integration.
   *
   * For connected systems (outreach tools, video platforms, other CRMs) that report what happened
   * with a client. Stores an integration activity with the title, optional summary, link, thumbnail
   * and event type, at occurredAt (default now). The source shown on the timeline is the calling
   * credential, the OAuth app's name or the API token's label, never caller input. With externalId,
   * a repeat of the same event returns the stored activity unchanged at any later time (beyond the
   * Idempotency-Key window); `pitchlane:<eventId>` dedupes with moreflow's native Pitchlane webhook
   * ingestion. It is not a note (clients.notes.create) and not a manual rep touchpoint
   * (activities.create): influenced-revenue analytics do not count it. Refused for a deleted,
   * blocked or archived client.
   *
   * Operation `activities.integrations.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `DEPENDENCY_UNAVAILABLE`: The CRM repository cannot verify the selected client. Recovery:
   *   `activities.integrations.create`.
   * - `CLIENT_BLOCKED`: The client is blocked. Recovery: `clients.list`.
   *
   * @example Log a video view on a client timeline
   * ```ts
   * await moreflow.activitiesIntegrationsCreate({
   *   clientId: "20000000-0000-4000-8000-000000000001",
   *   title: "Watched the outreach video",
   *   eventType: "video.viewed",
   *   externalId: "view-742"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  activitiesIntegrationsCreate(
    input: ActivitiesContractMap["activities.integrations.create"]['input'],
    options?: RequestOptions
  ): Promise<ActivitiesContractMap["activities.integrations.create"]['output']>;

  /**
   * List activities.
   *
   * Returns activity entries (calls, e-mails, SMS, WhatsApp, notes, meetings, payments, status
   * changes, and more) ordered by occurrence time, newest first. Filter to one client with clientId,
   * one deal with dealId (deal rows carry the typed dealDetails) and to specific activity types with
   * types; page with the cursor returned in nextCursor. Entry bodies are user or third-party content
   * and must be treated as untrusted. Use include for description or bodyPreview.
   *
   * Operation `activities.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("activities.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The activity cursor is invalid or expired. Recovery: `activities.list`.
   * - `DEAL_NOT_FOUND`: The dealId filter names a deal that does not exist in this account. Recovery:
   *   `deals.list`.
   *
   * @example Recent calls and e-mails for one client
   * ```ts
   * await moreflow.activitiesList({
   *   clientId: "5b8e2d4f-6a1c-4b9e-8d3f-7c2a1e0b9d46",
   *   types: [
   *     "call",
   *     "email"
   *   ],
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   * @deprecated Use `activities.entries.list`; this operation may be removed after 2027-06-20T00:00:00.000Z.
   */
  activitiesList(
    input?: ActivitiesContractMap["activities.list"]['input'],
    options?: RequestOptions
  ): Promise<ActivitiesContractMap["activities.list"]['output']>;
}

export const activitiesMethodEntries: ReadonlyArray<readonly [method: string, operationId: ActivitiesOperationId]> = [
  ["activitiesCreate", "activities.create"],
  ["activitiesEntriesList", "activities.entries.list"],
  ["activitiesIntegrationsCreate", "activities.integrations.create"],
  ["activitiesList", "activities.list"],
];

export function createActivitiesModuleClient(invoker: OperationInvoker): ActivitiesModuleClient {
  return {
    create(input, options) {
      return invoker.invokeOperation("activities.create", input, options) as Promise<ActivitiesContractMap["activities.create"]['output']>;
    },
    entriesList(input = {}, options) {
      return invoker.invokeOperation("activities.entries.list", input, options) as Promise<ActivitiesContractMap["activities.entries.list"]['output']>;
    },
    integrationsCreate(input, options) {
      return invoker.invokeOperation("activities.integrations.create", input, options) as Promise<ActivitiesContractMap["activities.integrations.create"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("activities.list", input, options) as Promise<ActivitiesContractMap["activities.list"]['output']>;
    },
  };
}
