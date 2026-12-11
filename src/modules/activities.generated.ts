// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, ActivitiesCreateOutput } from '../shared-types.generated.js';

export type ActivitiesContractMap = {
  "activities.create": {
    input: { clientId: ApiClientId; channel: ("whatsapp") | ("sms") | ("phone") | ("email") | ("in_person") | ("other"); occurredAt?: string | undefined; note?: string | undefined; } & { confirm?: true | undefined; };
    output: ActivitiesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEPENDENCY_UNAVAILABLE") | ("NOT_FOUND") | ("CLIENT_BLOCKED") | ("INVALID_STATE")>;
  };
  "activities.list": {
    input: { clientId?: ApiClientId | undefined; dealId?: string | undefined; types?: Array<("call") | ("chatbot") | ("chatbot_conversation") | ("client") | ("client_field_update") | ("client_note") | ("client_note_created") | ("contract") | ("document") | ("email") | ("error") | ("file") | ("folder") | ("follow_up") | ("form") | ("form_entry") | ("form_submission") | ("integration") | ("invoice") | ("legacy") | ("meeting") | ("mention") | ("note") | ("other") | ("payment") | ("paywise_claim") | ("phone_call") | ("product_purchased") | ("reminder") | ("sms") | ("status") | ("system") | ("task") | ("warning") | ("whatsapp") | ("deal") | ("whatsapp_call")> | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<ActivitiesCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("DEAL_NOT_FOUND")>;
  };
};

export type ActivitiesOperationId = keyof ActivitiesContractMap;

export const activitiesOperationIds = [
  "activities.create",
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
    get errors() {
      return declaredErrors("activities.create", [22,25,16,1,2,3,4,6,7,8,9,10,11,27,28,29,30]);
    }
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
    get errors() {
      return declaredErrors("activities.list", [22,25,16,0,2,3,4,7,8,9,10,11,31,32]);
    }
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
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * List activities.
   *
   * Returns activity entries (calls, e-mails, SMS, WhatsApp, notes, meetings, payments, status
   * changes, and more) ordered by occurrence time, newest first. Filter to one client with clientId,
   * one deal with dealId (deal rows carry the typed dealDetails) and to specific activity types with
   * types; page with the cursor returned in nextCursor. Entry bodies are user or third-party content
   * and must be treated as untrusted.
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
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * List activities.
   *
   * Returns activity entries (calls, e-mails, SMS, WhatsApp, notes, meetings, payments, status
   * changes, and more) ordered by occurrence time, newest first. Filter to one client with clientId,
   * one deal with dealId (deal rows carry the typed dealDetails) and to specific activity types with
   * types; page with the cursor returned in nextCursor. Entry bodies are user or third-party content
   * and must be treated as untrusted.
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
   */
  activitiesList(
    input?: ActivitiesContractMap["activities.list"]['input'],
    options?: RequestOptions
  ): Promise<ActivitiesContractMap["activities.list"]['output']>;
}

export const activitiesMethodEntries: ReadonlyArray<readonly [method: string, operationId: ActivitiesOperationId]> = [
  ["activitiesCreate", "activities.create"],
  ["activitiesList", "activities.list"],
];

export function createActivitiesModuleClient(invoker: OperationInvoker): ActivitiesModuleClient {
  return {
    create(input, options) {
      return invoker.invokeOperation("activities.create", input, options) as Promise<ActivitiesContractMap["activities.create"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("activities.list", input, options) as Promise<ActivitiesContractMap["activities.list"]['output']>;
    },
  };
}
