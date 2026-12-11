// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, WebhooksDeliveriesGetOutput, WebhooksEndpointsCreateOutput, WebhooksEndpointsEnabledUpdateOutput } from '../shared-types.generated.js';

export type WebhooksContractMap = {
  "webhooks.capabilities.get": {
    input: Record<string, never>;
    output: { canManage: boolean; canCreate: boolean; canEnable: boolean; canRedeliver: boolean; id: "capabilities"; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "webhooks.deliveries.get": {
    input: { deliveryId: string; };
    output: WebhooksDeliveriesGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "webhooks.deliveries.list": {
    input: { endpointId?: string | undefined; eventId?: string | undefined; statuses?: Array<("queued") | ("retrying") | ("delivered") | ("failed") | ("exhausted")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; endpointId: string; eventId: string; attempt: number; status: ("queued") | ("retrying") | ("delivered") | ("failed") | ("exhausted"); httpStatus: (number) | (null); durationMs: (number) | (null); requestExcerpt: (string) | (null); responseExcerpt: (string) | (null); error: (string) | (null); nextAttemptAt: string; leaseExpiresAt: (string) | (null); completedAt: (string) | (null); createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "webhooks.deliveries.redeliver": {
    input: { deliveryId: string; } & { confirm?: true | undefined; };
    output: WebhooksDeliveriesGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("CONFLICT")>;
  };
  "webhooks.endpoints.create": {
    input: { name: string; url: string; subscriptions: Array<{ type: string; version?: number | undefined; }>; } & { confirm?: true | undefined; };
    output: WebhooksEndpointsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("CONFIGURATION_ERROR") | ("UPGRADE_REQUIRED")>;
  };
  "webhooks.endpoints.delete": {
    input: { endpointId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT")>;
  };
  "webhooks.endpoints.enabled.update": {
    input: { endpointId: string; enabled: boolean; } & { confirm?: true | undefined; };
    output: WebhooksEndpointsEnabledUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("UPGRADE_REQUIRED")>;
  };
  "webhooks.endpoints.get": {
    input: { endpointId: string; };
    output: WebhooksEndpointsEnabledUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "webhooks.endpoints.list": {
    input: { statuses?: Array<("active") | ("disabled") | ("auto_disabled")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; url: string; subscriptions: Array<{ type: string; version: number; }>; status: ("active") | ("disabled") | ("auto_disabled"); failureStreak: number; lastSuccessAt: (string) | (null); lastFailureAt: (string) | (null); disabledReason: (string) | (null); createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "webhooks.endpoints.rotateSecret": {
    input: { endpointId: string; overlapMs?: number | undefined; } & { confirm?: true | undefined; };
    output: WebhooksEndpointsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFIGURATION_ERROR") | ("CONFLICT")>;
  };
  "webhooks.endpoints.test": {
    input: { endpointId: string; eventType?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; type: string; occurrenceKey: string; occurredAt: string; capabilities: { canManage: boolean; canCreate: boolean; canEnable: boolean; canRedeliver: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE") | ("VALIDATION_ERROR")>;
  };
  "webhooks.endpoints.update": {
    input: { endpointId: string; name?: string | undefined; url?: string | undefined; subscriptions?: Array<{ type: string; version?: number | undefined; }> | undefined; } & { confirm?: true | undefined; };
    output: WebhooksEndpointsEnabledUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR")>;
  };
  "webhooks.events.list": {
    input: { level?: (1) | (2) | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; type: string; version: number; supportedVersions: Array<number>; entityType: ("client") | ("note") | ("follow_up") | ("tag") | ("message") | ("form_submission") | ("contract") | ("payment") | ("offer") | ("invoice") | ("meeting") | ("call") | ("deal") | ("agent_approval") | ("studio_export") | ("site_deployment") | ("site_audit") | ("video") | ("lead_research"); summary: string; occurrenceKey: string; payloadSchema: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
};

export type WebhooksOperationId = keyof WebhooksContractMap;

export const webhooksOperationIds = [
  "webhooks.capabilities.get",
  "webhooks.deliveries.get",
  "webhooks.deliveries.list",
  "webhooks.deliveries.redeliver",
  "webhooks.endpoints.create",
  "webhooks.endpoints.delete",
  "webhooks.endpoints.enabled.update",
  "webhooks.endpoints.get",
  "webhooks.endpoints.list",
  "webhooks.endpoints.rotateSecret",
  "webhooks.endpoints.test",
  "webhooks.endpoints.update",
  "webhooks.events.list",
] as const satisfies readonly WebhooksOperationId[];

export const webhooksOperationMetadata: Readonly<Record<WebhooksOperationId, PublicApiOperationMetadata>> = {
  "webhooks.capabilities.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "webhooksCapabilitiesGet",
    contractUri: "moreflow://operations/webhooks.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/webhooks.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("webhooks.capabilities.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "webhooks.deliveries.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "webhooksDeliveriesGet",
    contractUri: "moreflow://operations/webhooks.deliveries.get/contract",
    outputSchemaUri: "moreflow://operations/webhooks.deliveries.get/output-schema",
    get errors() {
      return declaredErrors("webhooks.deliveries.get", [22,25,16,2,3,4,7,8,9,10,11,2138]);
    }
  },
  "webhooks.deliveries.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "webhooksDeliveriesList",
    contractUri: "moreflow://operations/webhooks.deliveries.list/contract",
    outputSchemaUri: "moreflow://operations/webhooks.deliveries.list/output-schema",
    get errors() {
      return declaredErrors("webhooks.deliveries.list", [22,25,16,0,2,3,4,7,8,9,10,11,24]);
    }
  },
  "webhooks.deliveries.redeliver": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "webhooksDeliveriesRedeliver",
    contractUri: "moreflow://operations/webhooks.deliveries.redeliver/contract",
    outputSchemaUri: "moreflow://operations/webhooks.deliveries.redeliver/output-schema",
    get errors() {
      return declaredErrors("webhooks.deliveries.redeliver", [22,25,16,1,2,3,4,6,7,8,9,10,11,2139,2140,2141]);
    }
  },
  "webhooks.endpoints.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "webhooksEndpointsCreate",
    contractUri: "moreflow://operations/webhooks.endpoints.create/contract",
    outputSchemaUri: "moreflow://operations/webhooks.endpoints.create/output-schema",
    get errors() {
      return declaredErrors("webhooks.endpoints.create", [22,25,0,1,2,3,4,5,6,8,9,10,11,2142,2143,2144]);
    }
  },
  "webhooks.endpoints.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "webhooksEndpointsDelete",
    contractUri: "moreflow://operations/webhooks.endpoints.delete/contract",
    outputSchemaUri: "moreflow://operations/webhooks.endpoints.delete/output-schema",
    get errors() {
      return declaredErrors("webhooks.endpoints.delete", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,2145,2146]);
    }
  },
  "webhooks.endpoints.enabled.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "webhooksEndpointsEnabledUpdate",
    contractUri: "moreflow://operations/webhooks.endpoints.enabled.update/contract",
    outputSchemaUri: "moreflow://operations/webhooks.endpoints.enabled.update/output-schema",
    get errors() {
      return declaredErrors("webhooks.endpoints.enabled.update", [22,25,16,1,2,3,4,5,6,8,9,10,11,2145,2144]);
    }
  },
  "webhooks.endpoints.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "webhooksEndpointsGet",
    contractUri: "moreflow://operations/webhooks.endpoints.get/contract",
    outputSchemaUri: "moreflow://operations/webhooks.endpoints.get/output-schema",
    get errors() {
      return declaredErrors("webhooks.endpoints.get", [22,25,16,2,3,4,7,8,9,10,11,2145]);
    }
  },
  "webhooks.endpoints.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "webhooksEndpointsList",
    contractUri: "moreflow://operations/webhooks.endpoints.list/contract",
    outputSchemaUri: "moreflow://operations/webhooks.endpoints.list/output-schema",
    get errors() {
      return declaredErrors("webhooks.endpoints.list", [22,25,16,0,2,3,4,7,8,9,10,11,24]);
    }
  },
  "webhooks.endpoints.rotateSecret": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "webhooksEndpointsRotateSecret",
    contractUri: "moreflow://operations/webhooks.endpoints.rotateSecret/contract",
    outputSchemaUri: "moreflow://operations/webhooks.endpoints.rotateSecret/output-schema",
    get errors() {
      return declaredErrors("webhooks.endpoints.rotateSecret", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,2145,2143,2147]);
    }
  },
  "webhooks.endpoints.test": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "webhooksEndpointsTest",
    contractUri: "moreflow://operations/webhooks.endpoints.test/contract",
    outputSchemaUri: "moreflow://operations/webhooks.endpoints.test/output-schema",
    get errors() {
      return declaredErrors("webhooks.endpoints.test", [22,25,1,2,3,4,6,7,8,9,10,11,2145,2148,2149]);
    }
  },
  "webhooks.endpoints.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "webhooksEndpointsUpdate",
    contractUri: "moreflow://operations/webhooks.endpoints.update/contract",
    outputSchemaUri: "moreflow://operations/webhooks.endpoints.update/output-schema",
    get errors() {
      return declaredErrors("webhooks.endpoints.update", [22,25,1,2,3,4,5,6,7,8,9,10,11,2145,2150]);
    }
  },
  "webhooks.events.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "webhooksEventsList",
    contractUri: "moreflow://operations/webhooks.events.list/contract",
    outputSchemaUri: "moreflow://operations/webhooks.events.list/output-schema",
    get errors() {
      return declaredErrors("webhooks.events.list", [22,25,16,0,2,3,4,7,8,9,10,11,24]);
    }
  },
};

/** `client.webhooks` and `createWebhooksClient()`: methods named without the `webhooks` prefix. */
export interface WebhooksModuleClient {
  /**
   * Get webhooks capabilities.
   *
   * Returns canManage, canCreate, canEnable and canRedeliver for the caller in this account;
   * creating or enabling also needs a plan that includes webhooks. Any member may read it;
   * integration tokens count as managers. Check it before webhooks.endpoints.create or
   * webhooks.endpoints.enabled.update.
   *
   * Operation `webhooks.capabilities.get` (query, stable, contract v1).
   *
   * @example Whether the caller may manage, create, enable and redeliver webhooks.
   * ```ts
   * await moreflow.webhooks.capabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  capabilitiesGet(
    input?: WebhooksContractMap["webhooks.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.capabilities.get"]['output']>;

  /**
   * Get webhooks delivery.
   *
   * Returns one delivery attempt with its status, response diagnostics and
   * capabilities.canRedeliver, which is true for the latest failed or exhausted attempt of an active
   * endpoint when the caller may manage integrations. Signing secrets are never returned.
   *
   * Operation `webhooks.deliveries.get` (query, stable, contract v1).
   *
   * @example Get a webhook delivery attempt and its safe diagnostics.
   * ```ts
   * await moreflow.webhooks.deliveriesGet({
   *   deliveryId: "ce04f214-d96d-4d94-a3ac-21e86346847e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  deliveriesGet(
    input: WebhooksContractMap["webhooks.deliveries.get"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.deliveries.get"]['output']>;

  /**
   * List webhooks deliveries.
   *
   * Returns one page of delivery attempts with status and safe diagnostics, filtered by endpointId,
   * eventId or statuses. Pass nextCursor back as cursor for the next page; read one attempt with
   * webhooks.deliveries.get or retry a failed one with webhooks.deliveries.redeliver.
   *
   * Operation `webhooks.deliveries.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("webhooks.deliveries.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `webhooks.deliveries.list`.
   *
   * @example List asynchronous webhook delivery attempts.
   * ```ts
   * await moreflow.webhooks.deliveriesList({
   *   endpointId: "cd760a14-6026-4e16-a239-9dfa0117a5f3",
   *   eventId: "1c1253b4-16f8-493f-9a3c-19087af4ea55",
   *   statuses: [
   *     "queued"
   *   ],
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  deliveriesList(
    input?: WebhooksContractMap["webhooks.deliveries.list"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.deliveries.list"]['output']>;

  /**
   * Redeliver webhooks delivery.
   *
   * Queues a new attempt of the same event for the latest failed or exhausted delivery and returns
   * the new attempt. The endpoint must be active; other states fail with INVALID_STATE. Requires
   * permission to manage integrations; check webhooks.deliveries.get capabilities.canRedeliver
   * first.
   *
   * Operation `webhooks.deliveries.redeliver` (mutation, stable, contract v1).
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
   * - `CONFLICT`: A newer delivery attempt exists or the attempt changed during redelivery admission.
   *   Recovery: `webhooks.deliveries.list`.
   *
   * @example Queue a new attempt for a prior webhook delivery.
   * ```ts
   * await moreflow.webhooks.deliveriesRedeliver({
   *   deliveryId: "d44dbfee-fa8b-49b8-ab63-5abc51ef5598"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  deliveriesRedeliver(
    input: WebhooksContractMap["webhooks.deliveries.redeliver"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.deliveries.redeliver"]['output']>;

  /**
   * Create webhooks endpoint.
   *
   * Validates the URL against the endpoint URL policy and the subscribed event types (see
   * webhooks.events.list), then creates an active endpoint and returns its signing secret, shown
   * only in this response. Requires permission to manage integrations and a plan that includes
   * webhooks. Verify delivery afterwards with webhooks.endpoints.test.
   *
   * Operation `webhooks.endpoints.create` (mutation, stable, contract v1).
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
   * - `CONFIGURATION_ERROR`: Signing-secret encryption is unavailable; an operator must configure it.
   *
   * @example Create an active webhook endpoint and reveal its signing secret once.
   * ```ts
   * await moreflow.webhooks.endpointsCreate({
   *   name: "Anna Schmidt",
   *   url: "https://beispiel-coaching.de/seite",
   *   subscriptions: [
   *     {
   *       type: "client.created",
   *       version: 1
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  endpointsCreate(
    input: WebhooksContractMap["webhooks.endpoints.create"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.create"]['output']>;

  /**
   * Delete webhooks endpoint.
   *
   * Permanently removes the endpoint and its queued deliveries; this cannot be undone. Returns
   * CONFLICT while delivery audit outcomes are still being recorded, so retry later. Requires
   * permission to manage integrations; to pause deliveries instead, call
   * webhooks.endpoints.enabled.update with enabled false.
   *
   * Operation `webhooks.endpoints.delete` (mutation, stable, contract v1).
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
   * - `CONFLICT`: Delivery audit outcomes are pending reconciliation; retry deletion after
   *   reconciliation. Recovery: `webhooks.endpoints.get`.
   *
   * @example Delete a webhook endpoint and its pending deliveries.
   * ```ts
   * await moreflow.webhooks.endpointsDelete({
   *   endpointId: "48dc9685-79fb-4955-886d-5da0fdd0b8a7"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  endpointsDelete(
    input: WebhooksContractMap["webhooks.endpoints.delete"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.delete"]['output']>;

  /**
   * Update webhooks endpoints enabled.
   *
   * Sets the endpoint to active (enabled true) or disabled (enabled false); a disabled endpoint
   * receives no deliveries. Enabling needs a plan that includes webhooks, disabling does not.
   * Requires permission to manage integrations.
   *
   * Operation `webhooks.endpoints.enabled.update` (mutation, stable, contract v1).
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
   *
   * @example Enable or disable a webhook endpoint; only enabling requires Pro.
   * ```ts
   * await moreflow.webhooks.endpointsEnabledUpdate({
   *   endpointId: "d8408155-5a46-469e-ac7c-1d822d6ac7dc",
   *   enabled: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  endpointsEnabledUpdate(
    input: WebhooksContractMap["webhooks.endpoints.enabled.update"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.enabled.update"]['output']>;

  /**
   * Get webhooks endpoint.
   *
   * Returns one endpoint with its URL, subscriptions, status and the webhook capabilities of the
   * caller; the signing secret is never returned. Fails with NOT_FOUND for an unknown endpointId;
   * find ids with webhooks.endpoints.list.
   *
   * Operation `webhooks.endpoints.get` (query, stable, contract v1).
   *
   * @example Get one webhook endpoint without exposing its secret.
   * ```ts
   * await moreflow.webhooks.endpointsGet({
   *   endpointId: "55fb6462-4163-4cae-bb4e-a69a849c7494"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  endpointsGet(
    input: WebhooksContractMap["webhooks.endpoints.get"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.get"]['output']>;

  /**
   * List webhooks endpoints.
   *
   * Returns one page of the webhook endpoints of the account with URL, subscriptions and status,
   * optionally filtered by statuses; signing secrets are never returned. Pass nextCursor back as
   * cursor for the next page. Any account member may read it.
   *
   * Operation `webhooks.endpoints.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("webhooks.endpoints.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `webhooks.endpoints.list`.
   *
   * @example List webhook endpoints (capabilities: webhooks.capabilities.get).
   * ```ts
   * await moreflow.webhooks.endpointsList({
   *   statuses: [
   *     "active"
   *   ],
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  endpointsList(
    input?: WebhooksContractMap["webhooks.endpoints.list"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.list"]['output']>;

  /**
   * Rotate webhooks endpoint secret.
   *
   * Issues a new signing secret, returned only in this response, and keeps the previous one valid
   * for overlapMs (default one hour) so receivers can switch over. Requires permission to manage
   * integrations; a concurrent rotation fails with CONFLICT, then read the endpoint with
   * webhooks.endpoints.get and retry.
   *
   * Operation `webhooks.endpoints.rotateSecret` (mutation, stable, contract v1).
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
   * - `CONFIGURATION_ERROR`: Signing-secret encryption is unavailable; an operator must configure it.
   * - `CONFLICT`: The endpoint changed during signing-secret rotation. Recovery:
   *   `webhooks.endpoints.get`.
   *
   * @example Rotate an endpoint signing secret and reveal the replacement once.
   * ```ts
   * await moreflow.webhooks.endpointsRotateSecret({
   *   endpointId: "b364ba12-d188-4799-99b6-df8759344bfd",
   *   overlapMs: 60000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  endpointsRotateSecret(
    input: WebhooksContractMap["webhooks.endpoints.rotateSecret"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.rotateSecret"]['output']>;

  /**
   * Test webhooks endpoint.
   *
   * Queues one synthetic test event of eventType (default: the first subscription) for an active
   * endpoint and returns the queued event; the dispatcher sends it shortly after. The event type
   * must be one of the endpoint subscriptions. Follow the result with webhooks.deliveries.list
   * filtered by endpointId.
   *
   * Operation `webhooks.endpoints.test` (mutation, stable, contract v1).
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
   *
   * @example Queue one synthetic subscribed event; the dispatcher sends it asynchronously.
   * ```ts
   * await moreflow.webhooks.endpointsTest({
   *   endpointId: "6fc64b69-284e-4f50-ab4c-867174d8bdf1",
   *   eventType: "client.created"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  endpointsTest(
    input: WebhooksContractMap["webhooks.endpoints.test"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.test"]['output']>;

  /**
   * Update webhooks endpoint.
   *
   * Changes only the fields you pass: name, url (checked against the endpoint URL policy) or the
   * full subscriptions list. Status and the signing secret stay as they are; use
   * webhooks.endpoints.enabled.update and webhooks.endpoints.rotateSecret for those. Requires
   * permission to manage integrations.
   *
   * Operation `webhooks.endpoints.update` (mutation, stable, contract v1).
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
   *
   * @example Update an endpoint name, URL, or subscribed event types.
   * ```ts
   * await moreflow.webhooks.endpointsUpdate({
   *   endpointId: "b68e3619-5341-4539-9897-4d10e49602c0",
   *   name: "Anna Schmidt",
   *   url: "https://beispiel-coaching.de/seite",
   *   subscriptions: [
   *     {
   *       type: "client.created",
   *       version: 1
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  endpointsUpdate(
    input: WebhooksContractMap["webhooks.endpoints.update"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.update"]['output']>;

  /**
   * List webhooks events.
   *
   * Returns one page of the supported outbound event types with versions, summaries and occurrence
   * keys; level 2 adds each payload JSON schema. Use the type ids as subscriptions in
   * webhooks.endpoints.create or webhooks.endpoints.update. Pass nextCursor back as cursor.
   *
   * Operation `webhooks.events.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("webhooks.events.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `webhooks.events.list`.
   *
   * @example Discover per-event webhook versions, summaries, occurrence keys, and Level-2 payload schemas.
   * ```ts
   * await moreflow.webhooks.eventsList({
   *   level: 1,
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  eventsList(
    input?: WebhooksContractMap["webhooks.events.list"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.events.list"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface WebhooksFlatMethods {
  /**
   * Get webhooks capabilities.
   *
   * Returns canManage, canCreate, canEnable and canRedeliver for the caller in this account;
   * creating or enabling also needs a plan that includes webhooks. Any member may read it;
   * integration tokens count as managers. Check it before webhooks.endpoints.create or
   * webhooks.endpoints.enabled.update.
   *
   * Operation `webhooks.capabilities.get` (query, stable, contract v1).
   *
   * @example Whether the caller may manage, create, enable and redeliver webhooks.
   * ```ts
   * await moreflow.webhooksCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksCapabilitiesGet(
    input?: WebhooksContractMap["webhooks.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.capabilities.get"]['output']>;

  /**
   * Get webhooks delivery.
   *
   * Returns one delivery attempt with its status, response diagnostics and
   * capabilities.canRedeliver, which is true for the latest failed or exhausted attempt of an active
   * endpoint when the caller may manage integrations. Signing secrets are never returned.
   *
   * Operation `webhooks.deliveries.get` (query, stable, contract v1).
   *
   * @example Get a webhook delivery attempt and its safe diagnostics.
   * ```ts
   * await moreflow.webhooksDeliveriesGet({
   *   deliveryId: "ce04f214-d96d-4d94-a3ac-21e86346847e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksDeliveriesGet(
    input: WebhooksContractMap["webhooks.deliveries.get"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.deliveries.get"]['output']>;

  /**
   * List webhooks deliveries.
   *
   * Returns one page of delivery attempts with status and safe diagnostics, filtered by endpointId,
   * eventId or statuses. Pass nextCursor back as cursor for the next page; read one attempt with
   * webhooks.deliveries.get or retry a failed one with webhooks.deliveries.redeliver.
   *
   * Operation `webhooks.deliveries.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("webhooks.deliveries.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `webhooks.deliveries.list`.
   *
   * @example List asynchronous webhook delivery attempts.
   * ```ts
   * await moreflow.webhooksDeliveriesList({
   *   endpointId: "cd760a14-6026-4e16-a239-9dfa0117a5f3",
   *   eventId: "1c1253b4-16f8-493f-9a3c-19087af4ea55",
   *   statuses: [
   *     "queued"
   *   ],
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksDeliveriesList(
    input?: WebhooksContractMap["webhooks.deliveries.list"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.deliveries.list"]['output']>;

  /**
   * Redeliver webhooks delivery.
   *
   * Queues a new attempt of the same event for the latest failed or exhausted delivery and returns
   * the new attempt. The endpoint must be active; other states fail with INVALID_STATE. Requires
   * permission to manage integrations; check webhooks.deliveries.get capabilities.canRedeliver
   * first.
   *
   * Operation `webhooks.deliveries.redeliver` (mutation, stable, contract v1).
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
   * - `CONFLICT`: A newer delivery attempt exists or the attempt changed during redelivery admission.
   *   Recovery: `webhooks.deliveries.list`.
   *
   * @example Queue a new attempt for a prior webhook delivery.
   * ```ts
   * await moreflow.webhooksDeliveriesRedeliver({
   *   deliveryId: "d44dbfee-fa8b-49b8-ab63-5abc51ef5598"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksDeliveriesRedeliver(
    input: WebhooksContractMap["webhooks.deliveries.redeliver"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.deliveries.redeliver"]['output']>;

  /**
   * Create webhooks endpoint.
   *
   * Validates the URL against the endpoint URL policy and the subscribed event types (see
   * webhooks.events.list), then creates an active endpoint and returns its signing secret, shown
   * only in this response. Requires permission to manage integrations and a plan that includes
   * webhooks. Verify delivery afterwards with webhooks.endpoints.test.
   *
   * Operation `webhooks.endpoints.create` (mutation, stable, contract v1).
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
   * - `CONFIGURATION_ERROR`: Signing-secret encryption is unavailable; an operator must configure it.
   *
   * @example Create an active webhook endpoint and reveal its signing secret once.
   * ```ts
   * await moreflow.webhooksEndpointsCreate({
   *   name: "Anna Schmidt",
   *   url: "https://beispiel-coaching.de/seite",
   *   subscriptions: [
   *     {
   *       type: "client.created",
   *       version: 1
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksEndpointsCreate(
    input: WebhooksContractMap["webhooks.endpoints.create"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.create"]['output']>;

  /**
   * Delete webhooks endpoint.
   *
   * Permanently removes the endpoint and its queued deliveries; this cannot be undone. Returns
   * CONFLICT while delivery audit outcomes are still being recorded, so retry later. Requires
   * permission to manage integrations; to pause deliveries instead, call
   * webhooks.endpoints.enabled.update with enabled false.
   *
   * Operation `webhooks.endpoints.delete` (mutation, stable, contract v1).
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
   * - `CONFLICT`: Delivery audit outcomes are pending reconciliation; retry deletion after
   *   reconciliation. Recovery: `webhooks.endpoints.get`.
   *
   * @example Delete a webhook endpoint and its pending deliveries.
   * ```ts
   * await moreflow.webhooksEndpointsDelete({
   *   endpointId: "48dc9685-79fb-4955-886d-5da0fdd0b8a7"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksEndpointsDelete(
    input: WebhooksContractMap["webhooks.endpoints.delete"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.delete"]['output']>;

  /**
   * Update webhooks endpoints enabled.
   *
   * Sets the endpoint to active (enabled true) or disabled (enabled false); a disabled endpoint
   * receives no deliveries. Enabling needs a plan that includes webhooks, disabling does not.
   * Requires permission to manage integrations.
   *
   * Operation `webhooks.endpoints.enabled.update` (mutation, stable, contract v1).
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
   *
   * @example Enable or disable a webhook endpoint; only enabling requires Pro.
   * ```ts
   * await moreflow.webhooksEndpointsEnabledUpdate({
   *   endpointId: "d8408155-5a46-469e-ac7c-1d822d6ac7dc",
   *   enabled: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksEndpointsEnabledUpdate(
    input: WebhooksContractMap["webhooks.endpoints.enabled.update"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.enabled.update"]['output']>;

  /**
   * Get webhooks endpoint.
   *
   * Returns one endpoint with its URL, subscriptions, status and the webhook capabilities of the
   * caller; the signing secret is never returned. Fails with NOT_FOUND for an unknown endpointId;
   * find ids with webhooks.endpoints.list.
   *
   * Operation `webhooks.endpoints.get` (query, stable, contract v1).
   *
   * @example Get one webhook endpoint without exposing its secret.
   * ```ts
   * await moreflow.webhooksEndpointsGet({
   *   endpointId: "55fb6462-4163-4cae-bb4e-a69a849c7494"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksEndpointsGet(
    input: WebhooksContractMap["webhooks.endpoints.get"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.get"]['output']>;

  /**
   * List webhooks endpoints.
   *
   * Returns one page of the webhook endpoints of the account with URL, subscriptions and status,
   * optionally filtered by statuses; signing secrets are never returned. Pass nextCursor back as
   * cursor for the next page. Any account member may read it.
   *
   * Operation `webhooks.endpoints.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("webhooks.endpoints.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `webhooks.endpoints.list`.
   *
   * @example List webhook endpoints (capabilities: webhooks.capabilities.get).
   * ```ts
   * await moreflow.webhooksEndpointsList({
   *   statuses: [
   *     "active"
   *   ],
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksEndpointsList(
    input?: WebhooksContractMap["webhooks.endpoints.list"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.list"]['output']>;

  /**
   * Rotate webhooks endpoint secret.
   *
   * Issues a new signing secret, returned only in this response, and keeps the previous one valid
   * for overlapMs (default one hour) so receivers can switch over. Requires permission to manage
   * integrations; a concurrent rotation fails with CONFLICT, then read the endpoint with
   * webhooks.endpoints.get and retry.
   *
   * Operation `webhooks.endpoints.rotateSecret` (mutation, stable, contract v1).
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
   * - `CONFIGURATION_ERROR`: Signing-secret encryption is unavailable; an operator must configure it.
   * - `CONFLICT`: The endpoint changed during signing-secret rotation. Recovery:
   *   `webhooks.endpoints.get`.
   *
   * @example Rotate an endpoint signing secret and reveal the replacement once.
   * ```ts
   * await moreflow.webhooksEndpointsRotateSecret({
   *   endpointId: "b364ba12-d188-4799-99b6-df8759344bfd",
   *   overlapMs: 60000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksEndpointsRotateSecret(
    input: WebhooksContractMap["webhooks.endpoints.rotateSecret"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.rotateSecret"]['output']>;

  /**
   * Test webhooks endpoint.
   *
   * Queues one synthetic test event of eventType (default: the first subscription) for an active
   * endpoint and returns the queued event; the dispatcher sends it shortly after. The event type
   * must be one of the endpoint subscriptions. Follow the result with webhooks.deliveries.list
   * filtered by endpointId.
   *
   * Operation `webhooks.endpoints.test` (mutation, stable, contract v1).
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
   *
   * @example Queue one synthetic subscribed event; the dispatcher sends it asynchronously.
   * ```ts
   * await moreflow.webhooksEndpointsTest({
   *   endpointId: "6fc64b69-284e-4f50-ab4c-867174d8bdf1",
   *   eventType: "client.created"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksEndpointsTest(
    input: WebhooksContractMap["webhooks.endpoints.test"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.test"]['output']>;

  /**
   * Update webhooks endpoint.
   *
   * Changes only the fields you pass: name, url (checked against the endpoint URL policy) or the
   * full subscriptions list. Status and the signing secret stay as they are; use
   * webhooks.endpoints.enabled.update and webhooks.endpoints.rotateSecret for those. Requires
   * permission to manage integrations.
   *
   * Operation `webhooks.endpoints.update` (mutation, stable, contract v1).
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
   *
   * @example Update an endpoint name, URL, or subscribed event types.
   * ```ts
   * await moreflow.webhooksEndpointsUpdate({
   *   endpointId: "b68e3619-5341-4539-9897-4d10e49602c0",
   *   name: "Anna Schmidt",
   *   url: "https://beispiel-coaching.de/seite",
   *   subscriptions: [
   *     {
   *       type: "client.created",
   *       version: 1
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksEndpointsUpdate(
    input: WebhooksContractMap["webhooks.endpoints.update"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.endpoints.update"]['output']>;

  /**
   * List webhooks events.
   *
   * Returns one page of the supported outbound event types with versions, summaries and occurrence
   * keys; level 2 adds each payload JSON schema. Use the type ids as subscriptions in
   * webhooks.endpoints.create or webhooks.endpoints.update. Pass nextCursor back as cursor.
   *
   * Operation `webhooks.events.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("webhooks.events.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `webhooks.events.list`.
   *
   * @example Discover per-event webhook versions, summaries, occurrence keys, and Level-2 payload schemas.
   * ```ts
   * await moreflow.webhooksEventsList({
   *   level: 1,
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webhooksEventsList(
    input?: WebhooksContractMap["webhooks.events.list"]['input'],
    options?: RequestOptions
  ): Promise<WebhooksContractMap["webhooks.events.list"]['output']>;
}

export const webhooksMethodEntries: ReadonlyArray<readonly [method: string, operationId: WebhooksOperationId]> = [
  ["webhooksCapabilitiesGet", "webhooks.capabilities.get"],
  ["webhooksDeliveriesGet", "webhooks.deliveries.get"],
  ["webhooksDeliveriesList", "webhooks.deliveries.list"],
  ["webhooksDeliveriesRedeliver", "webhooks.deliveries.redeliver"],
  ["webhooksEndpointsCreate", "webhooks.endpoints.create"],
  ["webhooksEndpointsDelete", "webhooks.endpoints.delete"],
  ["webhooksEndpointsEnabledUpdate", "webhooks.endpoints.enabled.update"],
  ["webhooksEndpointsGet", "webhooks.endpoints.get"],
  ["webhooksEndpointsList", "webhooks.endpoints.list"],
  ["webhooksEndpointsRotateSecret", "webhooks.endpoints.rotateSecret"],
  ["webhooksEndpointsTest", "webhooks.endpoints.test"],
  ["webhooksEndpointsUpdate", "webhooks.endpoints.update"],
  ["webhooksEventsList", "webhooks.events.list"],
];

export function createWebhooksModuleClient(invoker: OperationInvoker): WebhooksModuleClient {
  return {
    capabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("webhooks.capabilities.get", input, options) as Promise<WebhooksContractMap["webhooks.capabilities.get"]['output']>;
    },
    deliveriesGet(input, options) {
      return invoker.invokeOperation("webhooks.deliveries.get", input, options) as Promise<WebhooksContractMap["webhooks.deliveries.get"]['output']>;
    },
    deliveriesList(input = {}, options) {
      return invoker.invokeOperation("webhooks.deliveries.list", input, options) as Promise<WebhooksContractMap["webhooks.deliveries.list"]['output']>;
    },
    deliveriesRedeliver(input, options) {
      return invoker.invokeOperation("webhooks.deliveries.redeliver", input, options) as Promise<WebhooksContractMap["webhooks.deliveries.redeliver"]['output']>;
    },
    endpointsCreate(input, options) {
      return invoker.invokeOperation("webhooks.endpoints.create", input, options) as Promise<WebhooksContractMap["webhooks.endpoints.create"]['output']>;
    },
    endpointsDelete(input, options) {
      return invoker.invokeOperation("webhooks.endpoints.delete", input, options) as Promise<WebhooksContractMap["webhooks.endpoints.delete"]['output']>;
    },
    endpointsEnabledUpdate(input, options) {
      return invoker.invokeOperation("webhooks.endpoints.enabled.update", input, options) as Promise<WebhooksContractMap["webhooks.endpoints.enabled.update"]['output']>;
    },
    endpointsGet(input, options) {
      return invoker.invokeOperation("webhooks.endpoints.get", input, options) as Promise<WebhooksContractMap["webhooks.endpoints.get"]['output']>;
    },
    endpointsList(input = {}, options) {
      return invoker.invokeOperation("webhooks.endpoints.list", input, options) as Promise<WebhooksContractMap["webhooks.endpoints.list"]['output']>;
    },
    endpointsRotateSecret(input, options) {
      return invoker.invokeOperation("webhooks.endpoints.rotateSecret", input, options) as Promise<WebhooksContractMap["webhooks.endpoints.rotateSecret"]['output']>;
    },
    endpointsTest(input, options) {
      return invoker.invokeOperation("webhooks.endpoints.test", input, options) as Promise<WebhooksContractMap["webhooks.endpoints.test"]['output']>;
    },
    endpointsUpdate(input, options) {
      return invoker.invokeOperation("webhooks.endpoints.update", input, options) as Promise<WebhooksContractMap["webhooks.endpoints.update"]['output']>;
    },
    eventsList(input = {}, options) {
      return invoker.invokeOperation("webhooks.events.list", input, options) as Promise<WebhooksContractMap["webhooks.events.list"]['output']>;
    },
  };
}
