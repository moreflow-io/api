// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, PowerDialerAccessGetOutputActiveSession, PowerDialerAccessGetOutputCurrentItem, PowerDialerAccessGetOutputSession } from '../shared-types.generated.js';

export type PowerDialerContractMap = {
  "powerDialer.access.get": {
    input: Record<string, never>;
    output: { id: "access"; allowed: boolean; reason: (("inactive_membership") | ("upgrade_required") | ("calling_not_activated") | ("no_assigned_number")) | (null); capabilities: { canStart: boolean; canManageCallingSettings: boolean; canCancelActiveSession: boolean; powerDialer: ({ allowed: boolean; reason: (string) | (null); limit: (number) | (null); current: (number) | (null); remaining: (number) | (null); }) | (null); }; callableNumbers: Array<{ id: string; phoneNumber: string; friendlyName: (string) | (null); }>; defaultFromNumber: (string) | (null); activeSession: (PowerDialerAccessGetOutputActiveSession) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "powerDialer.activeSession.get": {
    input: Record<string, never>;
    output: PowerDialerAccessGetOutputActiveSession;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "powerDialer.completedSessions.get": {
    input: { sessionId: string; };
    output: PowerDialerAccessGetOutputActiveSession;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "powerDialer.queue.preview.get": {
    input: { sourceViewId: string; };
    output: { id: string; sourceViewId: string; totalMatched: number; eligible: number; capped: number; excluded: { deleted: number; blocked: number; missingNumber: number; invalidNumber: number; duplicateNumber: number; wrongNumber: number; }; sample: Array<{ id: string; name: string; phoneNumber: string; normalizedPhoneNumber: string; status: (string) | (null); email: (string) | (null); company: (string) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CLIENT_OWNER_FILTER_INVALID") | ("SOURCE_VIEW_NOT_VISIBLE")>;
  };
  "powerDialer.queueItems.cancel": {
    input: { queueItemId: string; };
    output: { id: string; clientId: ApiClientId; assignedUserId: (string) | (null); priority: ("low") | ("normal") | ("high"); reason: (string) | (null); sourceType: (string) | (null); sourceId: (string) | (null); status: ("queued") | ("claimed") | ("completed") | ("cancelled"); claimedBySessionId: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("QUEUE_ITEM_NOT_FOUND") | ("QUEUE_ITEM_NOT_QUEUED")>;
  };
  "powerDialer.queueItems.create": {
    input: { clientId: ApiClientId; priority?: ("low") | ("normal") | ("high") | undefined; reason?: string | undefined; assignedUserId?: string | undefined; sourceType?: string | undefined; sourceId?: string | undefined; };
    output: { id: string; clientId: ApiClientId; assignedUserId: (string) | (null); priority: ("low") | ("normal") | ("high"); reason: (string) | (null); sourceType: (string) | (null); sourceId: (string) | (null); status: ("queued") | ("claimed") | ("completed") | ("cancelled"); claimedBySessionId: (string) | (null); createdAt: string; updatedAt: string; alreadyQueued: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CLIENT_NOT_FOUND") | ("CLIENT_NOT_CALLABLE") | ("ASSIGNED_USER_NOT_MEMBER")>;
  };
  "powerDialer.queueItems.list": {
    input: { statuses?: Array<("queued") | ("claimed") | ("completed") | ("cancelled")> | undefined; assignedUserId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; clientId: ApiClientId; assignedUserId: (string) | (null); priority: ("low") | ("normal") | ("high"); reason: (string) | (null); sourceType: (string) | (null); sourceId: (string) | (null); status: ("queued") | ("claimed") | ("completed") | ("cancelled"); claimedBySessionId: (string) | (null); createdAt: string; updatedAt: string; client: { name: string; phoneNumber: (string) | (null); company: (string) | (null); email: (string) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "powerDialer.salesCadenceQueue.preview.get": {
    input: { cadenceId?: string | undefined; ownerOnly?: boolean | undefined; };
    output: { totalMatched: number; eligible: number; capped: number; excluded: { deleted: number; blocked: number; missingNumber: number; invalidNumber: number; duplicateNumber: number; wrongNumber: number; }; sample: Array<{ id: string; name: string; phoneNumber: string; normalizedPhoneNumber: string; status: (string) | (null); email: (string) | (null); company: (string) | (null); salesCadenceTask: { enrollmentId: string; cadenceId: string; cadenceName: string; stepOrder: number; followUpId: (string) | (null); title: string; callScript: (string) | (null); source: (("step") | ("engagement")) | (null); }; }>; id: string; queueSource: { kind: "sales_cadence"; cadenceId: (string) | (null); ownerOnly: (boolean) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "powerDialer.sessionQueueItems.list": {
    input: { sessionId: string; limit?: number | undefined; cursor?: string | undefined; before?: number | undefined; after?: number | undefined; };
    output: { items: Array<PowerDialerAccessGetOutputCurrentItem>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "powerDialer.sessionResults.list": {
    input: { sessionId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; sessionId: string; itemId: (string) | (null); clientId: ApiClientId; clientName: (string) | (null); phoneCallId: (string) | (null); disposition: ("connected") | ("interested") | ("not_interested") | ("no_answer") | ("voicemail") | ("busy") | ("wrong_number") | ("callback_requested") | ("callback_later") | ("converted") | ("skipped"); notes: (string) | (null); callDurationSeconds: (number) | (null); callbackAt: (string) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdByActorId: (string) | (null); createdAt: string; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "powerDialer.sessions.create": {
    input: { name?: string | undefined; sourceViewId?: string | undefined; queueSource?: { kind: "sales_cadence"; cadenceId?: string | undefined; ownerOnly?: boolean | undefined; } | undefined; queueItemIds?: Array<string> | undefined; queueOrder?: ("priority") | ("lead_score") | undefined; mode: ("manual") | ("auto"); autoDialDelaySeconds?: number | undefined; fromNumber: string; } & { confirm?: true | undefined; };
    output: PowerDialerAccessGetOutputActiveSession;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CLIENT_OWNER_FILTER_INVALID") | ("EMPTY_QUEUE") | ("PHONE_NUMBER_NOT_ASSIGNED") | ("SOURCE_VIEW_NOT_VISIBLE") | ("QUEUE_ITEM_NOT_QUEUED")>;
  };
  "powerDialer.sessions.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<PowerDialerAccessGetOutputSession>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "powerDialer.sessions.workspace.get": {
    input: { sessionId: string; };
    output: PowerDialerAccessGetOutputActiveSession;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type PowerDialerOperationId = keyof PowerDialerContractMap;

export const powerDialerOperationIds = [
  "powerDialer.access.get",
  "powerDialer.activeSession.get",
  "powerDialer.completedSessions.get",
  "powerDialer.queue.preview.get",
  "powerDialer.queueItems.cancel",
  "powerDialer.queueItems.create",
  "powerDialer.queueItems.list",
  "powerDialer.salesCadenceQueue.preview.get",
  "powerDialer.sessionQueueItems.list",
  "powerDialer.sessionResults.list",
  "powerDialer.sessions.create",
  "powerDialer.sessions.list",
  "powerDialer.sessions.workspace.get",
] as const satisfies readonly PowerDialerOperationId[];

export const powerDialerOperationMetadata: Readonly<Record<PowerDialerOperationId, PublicApiOperationMetadata>> = {
  "powerDialer.access.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "powerDialerAccessGet",
    contractUri: "moreflow://operations/powerDialer.access.get/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.access.get/output-schema",
    get errors() {
      return declaredErrors("powerDialer.access.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "powerDialer.activeSession.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "powerDialerActiveSessionGet",
    contractUri: "moreflow://operations/powerDialer.activeSession.get/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.activeSession.get/output-schema",
    get errors() {
      return declaredErrors("powerDialer.activeSession.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "powerDialer.completedSessions.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "powerDialerCompletedSessionsGet",
    contractUri: "moreflow://operations/powerDialer.completedSessions.get/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.completedSessions.get/output-schema",
    get errors() {
      return declaredErrors("powerDialer.completedSessions.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "powerDialer.queue.preview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "powerDialerQueuePreviewGet",
    contractUri: "moreflow://operations/powerDialer.queue.preview.get/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.queue.preview.get/output-schema",
    get errors() {
      return declaredErrors("powerDialer.queue.preview.get", [22,25,16,0,2,3,4,7,8,9,10,11,1372,1373]);
    }
  },
  "powerDialer.queueItems.cancel": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "powerDialerQueueItemsCancel",
    contractUri: "moreflow://operations/powerDialer.queueItems.cancel/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.queueItems.cancel/output-schema",
    get errors() {
      return declaredErrors("powerDialer.queueItems.cancel", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,1374,1375]);
    }
  },
  "powerDialer.queueItems.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "powerDialerQueueItemsCreate",
    contractUri: "moreflow://operations/powerDialer.queueItems.create/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.queueItems.create/output-schema",
    get errors() {
      return declaredErrors("powerDialer.queueItems.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,1376,1377,1378]);
    }
  },
  "powerDialer.queueItems.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "powerDialerQueueItemsList",
    contractUri: "moreflow://operations/powerDialer.queueItems.list/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.queueItems.list/output-schema",
    get errors() {
      return declaredErrors("powerDialer.queueItems.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "powerDialer.salesCadenceQueue.preview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "powerDialerSalesCadenceQueuePreviewGet",
    contractUri: "moreflow://operations/powerDialer.salesCadenceQueue.preview.get/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.salesCadenceQueue.preview.get/output-schema",
    get errors() {
      return declaredErrors("powerDialer.salesCadenceQueue.preview.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "powerDialer.sessionQueueItems.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "powerDialerSessionQueueItemsList",
    contractUri: "moreflow://operations/powerDialer.sessionQueueItems.list/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.sessionQueueItems.list/output-schema",
    get errors() {
      return declaredErrors("powerDialer.sessionQueueItems.list", [22,25,16,0,2,3,4,7,8,9,10,11,1124]);
    }
  },
  "powerDialer.sessionResults.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "powerDialerSessionResultsList",
    contractUri: "moreflow://operations/powerDialer.sessionResults.list/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.sessionResults.list/output-schema",
    get errors() {
      return declaredErrors("powerDialer.sessionResults.list", [22,25,16,0,2,3,4,7,8,9,10,11,1124]);
    }
  },
  "powerDialer.sessions.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "powerDialerSessionsCreate",
    contractUri: "moreflow://operations/powerDialer.sessions.create/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.sessions.create/output-schema",
    get errors() {
      return declaredErrors("powerDialer.sessions.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1372,1379,1380,1381,1382]);
    }
  },
  "powerDialer.sessions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "powerDialerSessionsList",
    contractUri: "moreflow://operations/powerDialer.sessions.list/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.sessions.list/output-schema",
    get errors() {
      return declaredErrors("powerDialer.sessions.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "powerDialer.sessions.workspace.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "powerDialerSessionsWorkspaceGet",
    contractUri: "moreflow://operations/powerDialer.sessions.workspace.get/contract",
    outputSchemaUri: "moreflow://operations/powerDialer.sessions.workspace.get/output-schema",
    get errors() {
      return declaredErrors("powerDialer.sessions.workspace.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
};

/** `client.powerDialer` and `createPowerDialerClient()`: methods named without the `powerDialer` prefix. */
export interface PowerDialerModuleClient {
  /**
   * Get power dialer access.
   *
   * Returns whether the caller may start a power-dialer session now, and otherwise why:
   * UPGRADE_REQUIRED (plan), CALLING_NOT_ACTIVATED (calling settings), NO_ASSIGNED_NUMBER, or
   * INACTIVE_MEMBERSHIP. Also returns the calling numbers assigned to the caller, the default from
   * number, and any active session. Call it before powerDialer.sessions.create, whose fromNumber
   * must be one of callableNumbers.
   *
   * Operation `powerDialer.access.get` (query, beta, contract v1).
   *
   * @example Check dialer readiness
   * ```ts
   * await moreflow.powerDialer.accessGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialer.accessGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accessGet(
    input?: PowerDialerContractMap["powerDialer.access.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.access.get"]['output']>;

  /**
   * Get power dialer active session.
   *
   * Returns the workspace of the power-dialer session the calling user currently has open: session
   * state, mode, the current queue item with its client, progress counters, and available actions.
   * Returns NOT_FOUND when the user has no active session. Sessions belong to the user who started
   * them.
   *
   * Operation `powerDialer.activeSession.get` (query, beta, contract v1).
   *
   * @example Resume the dialing session after reopening the app
   * ```ts
   * await moreflow.powerDialer.activeSessionGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialer.activeSessionGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  activeSessionGet(
    input?: PowerDialerContractMap["powerDialer.activeSession.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.activeSession.get"]['output']>;

  /**
   * Get power dialer completed session.
   *
   * Returns the workspace snapshot of a completed or stopped session owned by the caller, including
   * final progress counters and outcome totals used for the wrap-up screen. Fails with NOT_FOUND
   * when the session is unknown or belongs to another user.
   *
   * Operation `powerDialer.completedSessions.get` (query, beta, contract v2).
   *
   * @example Show the wrap-up of yesterday’s calling block
   * ```ts
   * await moreflow.powerDialer.completedSessionsGet({
   *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialer.completedSessionsGet({
   *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  completedSessionsGet(
    input: PowerDialerContractMap["powerDialer.completedSessions.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.completedSessions.get"]['output']>;

  /**
   * Get power dialer queue preview.
   *
   * Returns how many contacts of a saved CRM view the dialer would call, in the view sort order, and
   * how many it skips as deleted, blocked, missing, invalid, wrong or duplicate numbers. Read-only;
   * the view must be visible to the caller (SOURCE_VIEW_NOT_VISIBLE otherwise). Start the session
   * with powerDialer.sessions.create using the same view as sourceViewId.
   *
   * Operation `powerDialer.queue.preview.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CLIENT_OWNER_FILTER_INVALID`: The saved CRM view uses an owner filter that is not valid for the
   *   caller. Update the view in the moreflow web app. Recovery: `operations.discovery.get`.
   * - `SOURCE_VIEW_NOT_VISIBLE`: The saved CRM view does not exist or is not visible to the caller.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Preview the queue of a CRM view
   * ```ts
   * await moreflow.powerDialer.queuePreviewGet({
   *   sourceViewId: "9a3d6f1b-4e2c-4b7a-8d5e-0c7f2a1b6e94"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialer.queuePreviewGet({
   *   sourceViewId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  queuePreviewGet(
    input: PowerDialerContractMap["powerDialer.queue.preview.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.queue.preview.get"]['output']>;

  /**
   * Cancel power dialer queue item.
   *
   * Cancels a queued hot-lead queue item so no session reserves it. Only queued items can be
   * cancelled (QUEUE_ITEM_NOT_QUEUED otherwise). The client can be queued again with
   * powerDialer.queueItems.create.
   *
   * Operation `powerDialer.queueItems.cancel` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `QUEUE_ITEM_NOT_FOUND`: The queue item does not exist in this account. Recovery:
   *   `powerDialer.queueItems.list`.
   * - `QUEUE_ITEM_NOT_QUEUED`: The queue item was already claimed by a session, completed or
   *   cancelled. Recovery: `powerDialer.queueItems.list`.
   *
   * @example Cancel a queued hot lead
   * ```ts
   * await moreflow.powerDialer.queueItemsCancel({
   *   queueItemId: "8c1d2e3f-4a5b-4c6d-9e7f-0a1b2c3d4e5f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  queueItemsCancel(
    input: PowerDialerContractMap["powerDialer.queueItems.cancel"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.queueItems.cancel"]['output']>;

  /**
   * Create power dialer queue item.
   *
   * Queues a client for a call without an open dialer session, with an optional priority (low,
   * normal, high), reason, assignee and source reference. The client must be callable: not deleted
   * or blocked, with a valid phone number not marked wrong_number (CLIENT_NOT_CALLABLE otherwise).
   * Idempotent per client: when the client is already queued the existing item is returned with
   * alreadyQueued true. Start calling queued items with powerDialer.sessions.create and
   * queueItemIds.
   *
   * Operation `powerDialer.queueItems.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CLIENT_NOT_FOUND`: The client does not exist in this account. Recovery: `clients.list`.
   * - `CLIENT_NOT_CALLABLE`: The client is deleted, blocked, has no valid phone number, or every
   *   number is marked wrong_number. Add or correct the phone number first. Recovery:
   *   `clients.update`.
   * - `ASSIGNED_USER_NOT_MEMBER`: assignedUserId is not an active member of this account. Recovery:
   *   `users.memberships.list`.
   *
   * @example Queue a hot lead after a video view
   * ```ts
   * await moreflow.powerDialer.queueItemsCreate({
   *   clientId: "5b2f8c1e-7d4a-4f3b-9e6c-1a2b3c4d5e6f",
   *   priority: "high",
   *   reason: "Watched 75% of the video"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  queueItemsCreate(
    input: PowerDialerContractMap["powerDialer.queueItems.create"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.queueItems.create"]['output']>;

  /**
   * List power dialer queue items.
   *
   * Returns hot-lead queue items of the account (by default the queued ones), highest priority first
   * then oldest first, each with the client name, phone number, company and email. Filter by
   * statuses or assignedUserId; page with limit and the nextCursor of the previous page. Start a
   * session from them with powerDialer.sessions.create and queueItemIds.
   *
   * Operation `powerDialer.queueItems.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("powerDialer.queueItems.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `powerDialer.queueItems.list`.
   *
   * @example Show queued hot leads
   * ```ts
   * await moreflow.powerDialer.queueItemsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  queueItemsList(
    input?: PowerDialerContractMap["powerDialer.queueItems.list"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.queueItems.list"]['output']>;

  /**
   * Get power dialer sales cadence queue preview.
   *
   * Returns how many clients with an open sales cadence call task (optionally of one cadence; by
   * default only tasks the caller works, oldest enrollment first) the dialer would call, how many it
   * skips as deleted, blocked, missing, invalid, wrong or duplicate numbers, and the first entries
   * with their cadence, step and rendered call script. Read-only. Start the session with
   * powerDialer.sessions.create and queueSource kind sales_cadence with the same cadenceId and
   * ownerOnly; each call result then completes the cadence task and exits or advances the
   * enrollment.
   *
   * Operation `powerDialer.salesCadenceQueue.preview.get` (query, beta, contract v1).
   *
   * @example Preview my open sales cadence calls
   * ```ts
   * await moreflow.powerDialer.salesCadenceQueuePreviewGet({
   *   ownerOnly: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  salesCadenceQueuePreviewGet(
    input?: PowerDialerContractMap["powerDialer.salesCadenceQueue.preview.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.salesCadenceQueue.preview.get"]['output']>;

  /**
   * List power dialer session queue items.
   *
   * Returns a window of queue items of the given session centered on the current item: up to before
   * items already handled and after items still to call (each 0-100), with client, status, and
   * attempt data. Lets a client render the upcoming and recent calls without loading the whole
   * queue.
   *
   * Operation `powerDialer.sessionQueueItems.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("powerDialer.sessionQueueItems.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `powerDialer.sessionQueueItems.list`.
   *
   * @example Show the last three and next ten calls
   * ```ts
   * await moreflow.powerDialer.sessionQueueItemsList({
   *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e",
   *   before: 3,
   *   after: 10
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialer.sessionQueueItemsList({
   *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sessionQueueItemsList(
    input: PowerDialerContractMap["powerDialer.sessionQueueItems.list"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessionQueueItems.list"]['output']>;

  /**
   * List power dialer session results.
   *
   * Returns the dispositions recorded in the given session (outcome, notes, follow-up decisions, and
   * the client called) as a cursor-paginated list: limit sets the page size (default 50, max 200)
   * and nextCursor continues from the previous page. Fails with NOT_FOUND when the session is not
   * owned by the caller.
   *
   * Operation `powerDialer.sessionResults.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("powerDialer.sessionResults.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `powerDialer.sessionResults.list`.
   *
   * @example Export the outcomes of a finished session
   * ```ts
   * await moreflow.powerDialer.sessionResultsList({
   *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e",
   *   limit: 100
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialer.sessionResultsList({
   *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sessionResultsList(
    input: PowerDialerContractMap["powerDialer.sessionResults.list"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessionResults.list"]['output']>;

  /**
   * Create power dialer session.
   *
   * Creates a dialing session from exactly one source: the eligible contacts of one saved CRM view
   * (sourceViewId); the open sales cadence call tasks (queueSource kind sales_cadence, preview with
   * powerDialer.salesCadenceQueue.preview.get; each call result completes the cadence task and exits
   * or advances the enrollment); or queued hot-lead queue items (queueItemIds from
   * powerDialer.queueItems.list, which the session reserves; QUEUE_ITEM_NOT_QUEUED when one is no
   * longer queued). It dials in manual or auto mode from one of the caller numbers assigned to the
   * user. It places no calls itself, and it consumes one unit of the account power-dialer session
   * allowance once the queue is known to be non-empty. Returns EMPTY_QUEUE when the source has no
   * callable contacts. End a session that should not run in the moreflow web app.
   *
   * Operation `powerDialer.sessions.create` (mutation, beta, contract v3).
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
   * - `CLIENT_OWNER_FILTER_INVALID`: The saved CRM view uses an owner filter that is not valid for the
   *   caller. Update the view in the moreflow web app. Recovery: `operations.discovery.get`.
   * - `EMPTY_QUEUE`: The selected CRM view has no eligible callable contacts. Recovery:
   *   `powerDialer.queue.preview.get`.
   * - `PHONE_NUMBER_NOT_ASSIGNED`: fromNumber is not assigned to the caller. Check eligible numbers or
   *   update assignments in the moreflow web app. Recovery: `phone.outboundCallEligibility.get`.
   * - `SOURCE_VIEW_NOT_VISIBLE`: The saved CRM view does not exist or is not visible to the caller.
   *   Recovery: `powerDialer.queue.preview.get`.
   * - `QUEUE_ITEM_NOT_QUEUED`: A queueItemIds entry does not exist or was already claimed, completed
   *   or cancelled. Recovery: `powerDialer.queueItems.list`.
   *
   * @example Start a manual session for a follow-up view
   * ```ts
   * await moreflow.powerDialer.sessionsCreate({
   *   name: "Nachfassaktion Montag",
   *   sourceViewId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   mode: "manual",
   *   fromNumber: "+493012345678"
   * });
   * ```
   *
   * @example Call the queued hot leads
   * ```ts
   * await moreflow.powerDialer.sessionsCreate({
   *   queueItemIds: [
   *     "8c1d2e3f-4a5b-4c6d-9e7f-0a1b2c3d4e5f"
   *   ],
   *   mode: "manual",
   *   fromNumber: "+493012345678"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialer.sessionsCreate({
   *   sourceViewId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   mode: "manual",
   *   fromNumber: "+4915123456789"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sessionsCreate(
    input: PowerDialerContractMap["powerDialer.sessions.create"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessions.create"]['output']>;

  /**
   * List power dialer sessions.
   *
   * Returns the calling user’s power-dialer sessions, newest first, with status, mode, source CRM
   * view, timing, and progress counters. limit caps the result (default 20, max 100). Only the
   * caller’s own sessions are returned.
   *
   * Operation `powerDialer.sessions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("powerDialer.sessions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `powerDialer.sessions.list`.
   *
   * @example Review the last ten calling sessions
   * ```ts
   * await moreflow.powerDialer.sessionsList({
   *   limit: 10
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialer.sessionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sessionsList(
    input?: PowerDialerContractMap["powerDialer.sessions.list"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessions.list"]['output']>;

  /**
   * Get power dialer sessions workspace.
   *
   * Returns the full workspace for the given sessionId: session status and mode, the current queue
   * item and client, progress counters, and the actions available next. Fails with NOT_FOUND when
   * the session does not exist or belongs to another user.
   *
   * Operation `powerDialer.sessions.workspace.get` (query, beta, contract v2).
   *
   * @example Load a specific dialing session
   * ```ts
   * await moreflow.powerDialer.sessionsWorkspaceGet({
   *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialer.sessionsWorkspaceGet({
   *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sessionsWorkspaceGet(
    input: PowerDialerContractMap["powerDialer.sessions.workspace.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessions.workspace.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface PowerDialerFlatMethods {
  /**
   * Get power dialer access.
   *
   * Returns whether the caller may start a power-dialer session now, and otherwise why:
   * UPGRADE_REQUIRED (plan), CALLING_NOT_ACTIVATED (calling settings), NO_ASSIGNED_NUMBER, or
   * INACTIVE_MEMBERSHIP. Also returns the calling numbers assigned to the caller, the default from
   * number, and any active session. Call it before powerDialer.sessions.create, whose fromNumber
   * must be one of callableNumbers.
   *
   * Operation `powerDialer.access.get` (query, beta, contract v1).
   *
   * @example Check dialer readiness
   * ```ts
   * await moreflow.powerDialerAccessGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialerAccessGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerAccessGet(
    input?: PowerDialerContractMap["powerDialer.access.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.access.get"]['output']>;

  /**
   * Get power dialer active session.
   *
   * Returns the workspace of the power-dialer session the calling user currently has open: session
   * state, mode, the current queue item with its client, progress counters, and available actions.
   * Returns NOT_FOUND when the user has no active session. Sessions belong to the user who started
   * them.
   *
   * Operation `powerDialer.activeSession.get` (query, beta, contract v1).
   *
   * @example Resume the dialing session after reopening the app
   * ```ts
   * await moreflow.powerDialerActiveSessionGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialerActiveSessionGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerActiveSessionGet(
    input?: PowerDialerContractMap["powerDialer.activeSession.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.activeSession.get"]['output']>;

  /**
   * Get power dialer completed session.
   *
   * Returns the workspace snapshot of a completed or stopped session owned by the caller, including
   * final progress counters and outcome totals used for the wrap-up screen. Fails with NOT_FOUND
   * when the session is unknown or belongs to another user.
   *
   * Operation `powerDialer.completedSessions.get` (query, beta, contract v2).
   *
   * @example Show the wrap-up of yesterday’s calling block
   * ```ts
   * await moreflow.powerDialerCompletedSessionsGet({
   *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialerCompletedSessionsGet({
   *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerCompletedSessionsGet(
    input: PowerDialerContractMap["powerDialer.completedSessions.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.completedSessions.get"]['output']>;

  /**
   * Get power dialer queue preview.
   *
   * Returns how many contacts of a saved CRM view the dialer would call, in the view sort order, and
   * how many it skips as deleted, blocked, missing, invalid, wrong or duplicate numbers. Read-only;
   * the view must be visible to the caller (SOURCE_VIEW_NOT_VISIBLE otherwise). Start the session
   * with powerDialer.sessions.create using the same view as sourceViewId.
   *
   * Operation `powerDialer.queue.preview.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CLIENT_OWNER_FILTER_INVALID`: The saved CRM view uses an owner filter that is not valid for the
   *   caller. Update the view in the moreflow web app. Recovery: `operations.discovery.get`.
   * - `SOURCE_VIEW_NOT_VISIBLE`: The saved CRM view does not exist or is not visible to the caller.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Preview the queue of a CRM view
   * ```ts
   * await moreflow.powerDialerQueuePreviewGet({
   *   sourceViewId: "9a3d6f1b-4e2c-4b7a-8d5e-0c7f2a1b6e94"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialerQueuePreviewGet({
   *   sourceViewId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerQueuePreviewGet(
    input: PowerDialerContractMap["powerDialer.queue.preview.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.queue.preview.get"]['output']>;

  /**
   * Cancel power dialer queue item.
   *
   * Cancels a queued hot-lead queue item so no session reserves it. Only queued items can be
   * cancelled (QUEUE_ITEM_NOT_QUEUED otherwise). The client can be queued again with
   * powerDialer.queueItems.create.
   *
   * Operation `powerDialer.queueItems.cancel` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `QUEUE_ITEM_NOT_FOUND`: The queue item does not exist in this account. Recovery:
   *   `powerDialer.queueItems.list`.
   * - `QUEUE_ITEM_NOT_QUEUED`: The queue item was already claimed by a session, completed or
   *   cancelled. Recovery: `powerDialer.queueItems.list`.
   *
   * @example Cancel a queued hot lead
   * ```ts
   * await moreflow.powerDialerQueueItemsCancel({
   *   queueItemId: "8c1d2e3f-4a5b-4c6d-9e7f-0a1b2c3d4e5f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerQueueItemsCancel(
    input: PowerDialerContractMap["powerDialer.queueItems.cancel"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.queueItems.cancel"]['output']>;

  /**
   * Create power dialer queue item.
   *
   * Queues a client for a call without an open dialer session, with an optional priority (low,
   * normal, high), reason, assignee and source reference. The client must be callable: not deleted
   * or blocked, with a valid phone number not marked wrong_number (CLIENT_NOT_CALLABLE otherwise).
   * Idempotent per client: when the client is already queued the existing item is returned with
   * alreadyQueued true. Start calling queued items with powerDialer.sessions.create and
   * queueItemIds.
   *
   * Operation `powerDialer.queueItems.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CLIENT_NOT_FOUND`: The client does not exist in this account. Recovery: `clients.list`.
   * - `CLIENT_NOT_CALLABLE`: The client is deleted, blocked, has no valid phone number, or every
   *   number is marked wrong_number. Add or correct the phone number first. Recovery:
   *   `clients.update`.
   * - `ASSIGNED_USER_NOT_MEMBER`: assignedUserId is not an active member of this account. Recovery:
   *   `users.memberships.list`.
   *
   * @example Queue a hot lead after a video view
   * ```ts
   * await moreflow.powerDialerQueueItemsCreate({
   *   clientId: "5b2f8c1e-7d4a-4f3b-9e6c-1a2b3c4d5e6f",
   *   priority: "high",
   *   reason: "Watched 75% of the video"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerQueueItemsCreate(
    input: PowerDialerContractMap["powerDialer.queueItems.create"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.queueItems.create"]['output']>;

  /**
   * List power dialer queue items.
   *
   * Returns hot-lead queue items of the account (by default the queued ones), highest priority first
   * then oldest first, each with the client name, phone number, company and email. Filter by
   * statuses or assignedUserId; page with limit and the nextCursor of the previous page. Start a
   * session from them with powerDialer.sessions.create and queueItemIds.
   *
   * Operation `powerDialer.queueItems.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("powerDialer.queueItems.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `powerDialer.queueItems.list`.
   *
   * @example Show queued hot leads
   * ```ts
   * await moreflow.powerDialerQueueItemsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerQueueItemsList(
    input?: PowerDialerContractMap["powerDialer.queueItems.list"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.queueItems.list"]['output']>;

  /**
   * Get power dialer sales cadence queue preview.
   *
   * Returns how many clients with an open sales cadence call task (optionally of one cadence; by
   * default only tasks the caller works, oldest enrollment first) the dialer would call, how many it
   * skips as deleted, blocked, missing, invalid, wrong or duplicate numbers, and the first entries
   * with their cadence, step and rendered call script. Read-only. Start the session with
   * powerDialer.sessions.create and queueSource kind sales_cadence with the same cadenceId and
   * ownerOnly; each call result then completes the cadence task and exits or advances the
   * enrollment.
   *
   * Operation `powerDialer.salesCadenceQueue.preview.get` (query, beta, contract v1).
   *
   * @example Preview my open sales cadence calls
   * ```ts
   * await moreflow.powerDialerSalesCadenceQueuePreviewGet({
   *   ownerOnly: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerSalesCadenceQueuePreviewGet(
    input?: PowerDialerContractMap["powerDialer.salesCadenceQueue.preview.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.salesCadenceQueue.preview.get"]['output']>;

  /**
   * List power dialer session queue items.
   *
   * Returns a window of queue items of the given session centered on the current item: up to before
   * items already handled and after items still to call (each 0-100), with client, status, and
   * attempt data. Lets a client render the upcoming and recent calls without loading the whole
   * queue.
   *
   * Operation `powerDialer.sessionQueueItems.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("powerDialer.sessionQueueItems.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `powerDialer.sessionQueueItems.list`.
   *
   * @example Show the last three and next ten calls
   * ```ts
   * await moreflow.powerDialerSessionQueueItemsList({
   *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e",
   *   before: 3,
   *   after: 10
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialerSessionQueueItemsList({
   *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerSessionQueueItemsList(
    input: PowerDialerContractMap["powerDialer.sessionQueueItems.list"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessionQueueItems.list"]['output']>;

  /**
   * List power dialer session results.
   *
   * Returns the dispositions recorded in the given session (outcome, notes, follow-up decisions, and
   * the client called) as a cursor-paginated list: limit sets the page size (default 50, max 200)
   * and nextCursor continues from the previous page. Fails with NOT_FOUND when the session is not
   * owned by the caller.
   *
   * Operation `powerDialer.sessionResults.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("powerDialer.sessionResults.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `powerDialer.sessionResults.list`.
   *
   * @example Export the outcomes of a finished session
   * ```ts
   * await moreflow.powerDialerSessionResultsList({
   *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e",
   *   limit: 100
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialerSessionResultsList({
   *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerSessionResultsList(
    input: PowerDialerContractMap["powerDialer.sessionResults.list"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessionResults.list"]['output']>;

  /**
   * Create power dialer session.
   *
   * Creates a dialing session from exactly one source: the eligible contacts of one saved CRM view
   * (sourceViewId); the open sales cadence call tasks (queueSource kind sales_cadence, preview with
   * powerDialer.salesCadenceQueue.preview.get; each call result completes the cadence task and exits
   * or advances the enrollment); or queued hot-lead queue items (queueItemIds from
   * powerDialer.queueItems.list, which the session reserves; QUEUE_ITEM_NOT_QUEUED when one is no
   * longer queued). It dials in manual or auto mode from one of the caller numbers assigned to the
   * user. It places no calls itself, and it consumes one unit of the account power-dialer session
   * allowance once the queue is known to be non-empty. Returns EMPTY_QUEUE when the source has no
   * callable contacts. End a session that should not run in the moreflow web app.
   *
   * Operation `powerDialer.sessions.create` (mutation, beta, contract v3).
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
   * - `CLIENT_OWNER_FILTER_INVALID`: The saved CRM view uses an owner filter that is not valid for the
   *   caller. Update the view in the moreflow web app. Recovery: `operations.discovery.get`.
   * - `EMPTY_QUEUE`: The selected CRM view has no eligible callable contacts. Recovery:
   *   `powerDialer.queue.preview.get`.
   * - `PHONE_NUMBER_NOT_ASSIGNED`: fromNumber is not assigned to the caller. Check eligible numbers or
   *   update assignments in the moreflow web app. Recovery: `phone.outboundCallEligibility.get`.
   * - `SOURCE_VIEW_NOT_VISIBLE`: The saved CRM view does not exist or is not visible to the caller.
   *   Recovery: `powerDialer.queue.preview.get`.
   * - `QUEUE_ITEM_NOT_QUEUED`: A queueItemIds entry does not exist or was already claimed, completed
   *   or cancelled. Recovery: `powerDialer.queueItems.list`.
   *
   * @example Start a manual session for a follow-up view
   * ```ts
   * await moreflow.powerDialerSessionsCreate({
   *   name: "Nachfassaktion Montag",
   *   sourceViewId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   mode: "manual",
   *   fromNumber: "+493012345678"
   * });
   * ```
   *
   * @example Call the queued hot leads
   * ```ts
   * await moreflow.powerDialerSessionsCreate({
   *   queueItemIds: [
   *     "8c1d2e3f-4a5b-4c6d-9e7f-0a1b2c3d4e5f"
   *   ],
   *   mode: "manual",
   *   fromNumber: "+493012345678"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialerSessionsCreate({
   *   sourceViewId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   mode: "manual",
   *   fromNumber: "+4915123456789"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerSessionsCreate(
    input: PowerDialerContractMap["powerDialer.sessions.create"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessions.create"]['output']>;

  /**
   * List power dialer sessions.
   *
   * Returns the calling user’s power-dialer sessions, newest first, with status, mode, source CRM
   * view, timing, and progress counters. limit caps the result (default 20, max 100). Only the
   * caller’s own sessions are returned.
   *
   * Operation `powerDialer.sessions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("powerDialer.sessions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `powerDialer.sessions.list`.
   *
   * @example Review the last ten calling sessions
   * ```ts
   * await moreflow.powerDialerSessionsList({
   *   limit: 10
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialerSessionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerSessionsList(
    input?: PowerDialerContractMap["powerDialer.sessions.list"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessions.list"]['output']>;

  /**
   * Get power dialer sessions workspace.
   *
   * Returns the full workspace for the given sessionId: session status and mode, the current queue
   * item and client, progress counters, and the actions available next. Fails with NOT_FOUND when
   * the session does not exist or belongs to another user.
   *
   * Operation `powerDialer.sessions.workspace.get` (query, beta, contract v2).
   *
   * @example Load a specific dialing session
   * ```ts
   * await moreflow.powerDialerSessionsWorkspaceGet({
   *   sessionId: "2f6c8e1a-7d3b-4a9c-b5e4-0d1f2a3b4c5e"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.powerDialerSessionsWorkspaceGet({
   *   sessionId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  powerDialerSessionsWorkspaceGet(
    input: PowerDialerContractMap["powerDialer.sessions.workspace.get"]['input'],
    options?: RequestOptions
  ): Promise<PowerDialerContractMap["powerDialer.sessions.workspace.get"]['output']>;
}

export const powerDialerMethodEntries: ReadonlyArray<readonly [method: string, operationId: PowerDialerOperationId]> = [
  ["powerDialerAccessGet", "powerDialer.access.get"],
  ["powerDialerActiveSessionGet", "powerDialer.activeSession.get"],
  ["powerDialerCompletedSessionsGet", "powerDialer.completedSessions.get"],
  ["powerDialerQueuePreviewGet", "powerDialer.queue.preview.get"],
  ["powerDialerQueueItemsCancel", "powerDialer.queueItems.cancel"],
  ["powerDialerQueueItemsCreate", "powerDialer.queueItems.create"],
  ["powerDialerQueueItemsList", "powerDialer.queueItems.list"],
  ["powerDialerSalesCadenceQueuePreviewGet", "powerDialer.salesCadenceQueue.preview.get"],
  ["powerDialerSessionQueueItemsList", "powerDialer.sessionQueueItems.list"],
  ["powerDialerSessionResultsList", "powerDialer.sessionResults.list"],
  ["powerDialerSessionsCreate", "powerDialer.sessions.create"],
  ["powerDialerSessionsList", "powerDialer.sessions.list"],
  ["powerDialerSessionsWorkspaceGet", "powerDialer.sessions.workspace.get"],
];

export function createPowerDialerModuleClient(invoker: OperationInvoker): PowerDialerModuleClient {
  return {
    accessGet(input = {}, options) {
      return invoker.invokeOperation("powerDialer.access.get", input, options) as Promise<PowerDialerContractMap["powerDialer.access.get"]['output']>;
    },
    activeSessionGet(input = {}, options) {
      return invoker.invokeOperation("powerDialer.activeSession.get", input, options) as Promise<PowerDialerContractMap["powerDialer.activeSession.get"]['output']>;
    },
    completedSessionsGet(input, options) {
      return invoker.invokeOperation("powerDialer.completedSessions.get", input, options) as Promise<PowerDialerContractMap["powerDialer.completedSessions.get"]['output']>;
    },
    queuePreviewGet(input, options) {
      return invoker.invokeOperation("powerDialer.queue.preview.get", input, options) as Promise<PowerDialerContractMap["powerDialer.queue.preview.get"]['output']>;
    },
    queueItemsCancel(input, options) {
      return invoker.invokeOperation("powerDialer.queueItems.cancel", input, options) as Promise<PowerDialerContractMap["powerDialer.queueItems.cancel"]['output']>;
    },
    queueItemsCreate(input, options) {
      return invoker.invokeOperation("powerDialer.queueItems.create", input, options) as Promise<PowerDialerContractMap["powerDialer.queueItems.create"]['output']>;
    },
    queueItemsList(input = {}, options) {
      return invoker.invokeOperation("powerDialer.queueItems.list", input, options) as Promise<PowerDialerContractMap["powerDialer.queueItems.list"]['output']>;
    },
    salesCadenceQueuePreviewGet(input = {}, options) {
      return invoker.invokeOperation("powerDialer.salesCadenceQueue.preview.get", input, options) as Promise<PowerDialerContractMap["powerDialer.salesCadenceQueue.preview.get"]['output']>;
    },
    sessionQueueItemsList(input, options) {
      return invoker.invokeOperation("powerDialer.sessionQueueItems.list", input, options) as Promise<PowerDialerContractMap["powerDialer.sessionQueueItems.list"]['output']>;
    },
    sessionResultsList(input, options) {
      return invoker.invokeOperation("powerDialer.sessionResults.list", input, options) as Promise<PowerDialerContractMap["powerDialer.sessionResults.list"]['output']>;
    },
    sessionsCreate(input, options) {
      return invoker.invokeOperation("powerDialer.sessions.create", input, options) as Promise<PowerDialerContractMap["powerDialer.sessions.create"]['output']>;
    },
    sessionsList(input = {}, options) {
      return invoker.invokeOperation("powerDialer.sessions.list", input, options) as Promise<PowerDialerContractMap["powerDialer.sessions.list"]['output']>;
    },
    sessionsWorkspaceGet(input, options) {
      return invoker.invokeOperation("powerDialer.sessions.workspace.get", input, options) as Promise<PowerDialerContractMap["powerDialer.sessions.workspace.get"]['output']>;
    },
  };
}
