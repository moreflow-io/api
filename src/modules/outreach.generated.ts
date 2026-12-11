// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, OutreachConnectionsGetOutput, OutreachSettingsGetOutputSettings } from '../shared-types.generated.js';

export type OutreachContractMap = {
  "outreach.campaigns.list": {
    input: { connectionId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; status: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MISSING_SCOPES") | ("NOT_CONNECTED") | ("PROVIDER_AUTH_FAILED") | ("PROVIDER_CAPABILITY_UNAVAILABLE") | ("PROVIDER_CREDENTIAL_MISSING") | ("PROVIDER_ERROR") | ("PROVIDER_NOT_CONFIGURED") | ("PROVIDER_PLAN_REQUIRED") | ("PROVIDER_RATE_LIMITED") | ("PROVIDER_UNREACHABLE") | ("INVALID_CURSOR")>;
  };
  "outreach.capabilities.get": {
    input: Record<string, never>;
    output: { id: "capabilities"; canManage: boolean; providers: Array<{ provider: ("instantly") | ("smartlead") | ("pitchlane"); available: boolean; capabilities: { replies: boolean; leadStatusWriteBack: boolean; videoEngagement: boolean; historyBackfill: boolean; }; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "outreach.connections.get": {
    input: { connectionId: string; };
    output: OutreachConnectionsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MISSING_SCOPES") | ("NOT_CONNECTED") | ("PROVIDER_AUTH_FAILED") | ("PROVIDER_CAPABILITY_UNAVAILABLE") | ("PROVIDER_CREDENTIAL_MISSING") | ("PROVIDER_ERROR") | ("PROVIDER_NOT_CONFIGURED") | ("PROVIDER_PLAN_REQUIRED") | ("PROVIDER_RATE_LIMITED") | ("PROVIDER_UNREACHABLE")>;
  };
  "outreach.connections.list": {
    input: { includeDisconnected?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; connectionId: string; provider: ("instantly") | ("smartlead") | ("pitchlane"); label: (string) | (null); workspaceName: (string) | (null); status: ("connected") | ("needs_attention") | ("disconnected"); providerCapabilities: { replies: boolean; leadStatusWriteBack: boolean; videoEngagement: boolean; historyBackfill: boolean; }; webhook: { registeredCount: number; lastDeliveryAt: (string) | (null); lastFailure: ({ code: string; message: string; occurredAt: string; }) | (null); disabledDetectedAt: (string) | (null); }; lastVerifiedAt: (string) | (null); lastVerificationFailure: ({ code: string; message: string; occurredAt: string; }) | (null); connectedAt: string; disconnectedAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "outreach.connections.verifications.create": {
    input: { connectionId: string; } & { confirm?: true | undefined; };
    output: OutreachConnectionsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MISSING_SCOPES") | ("NOT_CONNECTED") | ("PROVIDER_AUTH_FAILED") | ("PROVIDER_CAPABILITY_UNAVAILABLE") | ("PROVIDER_CREDENTIAL_MISSING") | ("PROVIDER_ERROR") | ("PROVIDER_NOT_CONFIGURED") | ("PROVIDER_PLAN_REQUIRED") | ("PROVIDER_RATE_LIMITED") | ("PROVIDER_UNREACHABLE")>;
  };
  "outreach.settings.get": {
    input: { connectionId: string; };
    output: { id: string; connectionId: string; provider: ("instantly") | ("smartlead") | ("pitchlane"); settings: OutreachSettingsGetOutputSettings; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "outreach.settings.update": {
    input: { connectionId: string; settings: { dealCreation: { mode: ("never") | ("on_interested_or_meeting") | ("on_any_engagement"); pipelineId?: string | undefined; stageId?: string | undefined; }; followUpTaskOnFirstVideoView: { enabled: boolean; dueInDays: 0; }; ownerUserId?: string | undefined; writeBack: { enabled: boolean; statusMapping: Partial<Record<"interested" | "not_interested" | "meeting_booked" | "meeting_completed" | "deal_won" | "deal_lost", string>>; }; engagedSignals: { reply: boolean; positiveLabel: boolean; meetingBooked: boolean; videoView: boolean; linkClick: boolean; }; syncedCampaigns: { campaignIds: Array<string>; }; }; } & { confirm?: true | undefined; };
    output: { id: string; connectionId: string; provider: ("instantly") | ("smartlead") | ("pitchlane"); settings: OutreachSettingsGetOutputSettings; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type OutreachOperationId = keyof OutreachContractMap;

export const outreachOperationIds = [
  "outreach.campaigns.list",
  "outreach.capabilities.get",
  "outreach.connections.get",
  "outreach.connections.list",
  "outreach.connections.verifications.create",
  "outreach.settings.get",
  "outreach.settings.update",
] as const satisfies readonly OutreachOperationId[];

export const outreachOperationMetadata: Readonly<Record<OutreachOperationId, PublicApiOperationMetadata>> = {
  "outreach.campaigns.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "outreachCampaignsList",
    contractUri: "moreflow://operations/outreach.campaigns.list/contract",
    outputSchemaUri: "moreflow://operations/outreach.campaigns.list/output-schema",
    get errors() {
      return declaredErrors("outreach.campaigns.list", [22,25,16,0,2,3,4,7,8,9,10,11,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285,1286]);
    }
  },
  "outreach.capabilities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "outreachCapabilitiesGet",
    contractUri: "moreflow://operations/outreach.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/outreach.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("outreach.capabilities.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "outreach.connections.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "outreachConnectionsGet",
    contractUri: "moreflow://operations/outreach.connections.get/contract",
    outputSchemaUri: "moreflow://operations/outreach.connections.get/output-schema",
    get errors() {
      return declaredErrors("outreach.connections.get", [22,25,16,0,2,3,4,7,8,9,10,11,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285]);
    }
  },
  "outreach.connections.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "outreachConnectionsList",
    contractUri: "moreflow://operations/outreach.connections.list/contract",
    outputSchemaUri: "moreflow://operations/outreach.connections.list/output-schema",
    get errors() {
      return declaredErrors("outreach.connections.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "outreach.connections.verifications.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "outreachConnectionsVerificationsCreate",
    contractUri: "moreflow://operations/outreach.connections.verifications.create/contract",
    outputSchemaUri: "moreflow://operations/outreach.connections.verifications.create/output-schema",
    get errors() {
      return declaredErrors("outreach.connections.verifications.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,1276,1277,1278,1279,1280,1281,1282,1283,1284,1285]);
    }
  },
  "outreach.settings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "outreachSettingsGet",
    contractUri: "moreflow://operations/outreach.settings.get/contract",
    outputSchemaUri: "moreflow://operations/outreach.settings.get/output-schema",
    get errors() {
      return declaredErrors("outreach.settings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "outreach.settings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "outreachSettingsUpdate",
    contractUri: "moreflow://operations/outreach.settings.update/contract",
    outputSchemaUri: "moreflow://operations/outreach.settings.update/output-schema",
    get errors() {
      return declaredErrors("outreach.settings.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
};

/** `client.outreach` and `createOutreachClient()`: methods named without the `outreach` prefix. */
export interface OutreachModuleClient {
  /**
   * List outreach campaigns.
   *
   * Reads the campaigns of the connected Instantly, Smartlead or Pitchlane workspace, for choosing
   * which campaigns sync (outreach.settings.update settings.syncedCampaigns).
   * outreach.connections.list finds the connection id.
   *
   * Operation `outreach.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("outreach.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MISSING_SCOPES`: The outreach provider API key lacks required scopes. Recovery:
   *   `operations.discovery.get`.
   * - `NOT_CONNECTED`: The outreach connection is disconnected. Recovery: `operations.discovery.get`.
   * - `PROVIDER_AUTH_FAILED`: The outreach provider rejected the API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_CAPABILITY_UNAVAILABLE`: The outreach provider does not support this capability.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_CREDENTIAL_MISSING`: The outreach connection has no stored API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The outreach provider returned an unexpected error. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: The outreach provider is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_PLAN_REQUIRED`: The outreach provider plan does not include this feature. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The outreach provider rate-limited the request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_UNREACHABLE`: The outreach provider could not be reached. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `outreach.campaigns.list`.
   *
   * @example List campaigns of a workspace
   * ```ts
   * await moreflow.outreach.campaignsList({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07"
   * });
   * ```
   *
   * @example List outreach campaigns
   * ```ts
   * await moreflow.outreach.campaignsList({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  campaignsList(
    input: OutreachContractMap["outreach.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.campaigns.list"]['output']>;

  /**
   * Get outreach capabilities.
   *
   * Returns canManage (owners and administrators may connect, configure, re-key and disconnect) and,
   * for Instantly, Smartlead and Pitchlane, whether moreflow can connect the tool now and what it
   * supports (replies, lead status write-back, video engagement, history backfill). The mutations
   * enforce the same rules. outreach.connections.list lists the connected workspaces.
   *
   * Operation `outreach.capabilities.get` (query, beta, contract v1).
   *
   * @example Outreach capabilities
   * ```ts
   * await moreflow.outreach.capabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  capabilitiesGet(
    input?: OutreachContractMap["outreach.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.capabilities.get"]['output']>;

  /**
   * Get outreach connection.
   *
   * One outreach connection with its status, provider capabilities, webhook health and last
   * verification. outreach.connections.list finds the connection id.
   *
   * Operation `outreach.connections.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MISSING_SCOPES`: The outreach provider API key lacks required scopes. Recovery:
   *   `operations.discovery.get`.
   * - `NOT_CONNECTED`: The outreach connection is disconnected. Recovery: `operations.discovery.get`.
   * - `PROVIDER_AUTH_FAILED`: The outreach provider rejected the API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_CAPABILITY_UNAVAILABLE`: The outreach provider does not support this capability.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_CREDENTIAL_MISSING`: The outreach connection has no stored API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The outreach provider returned an unexpected error. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: The outreach provider is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_PLAN_REQUIRED`: The outreach provider plan does not include this feature. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The outreach provider rate-limited the request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_UNREACHABLE`: The outreach provider could not be reached. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Read an Instantly connection
   * ```ts
   * await moreflow.outreach.connectionsGet({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07"
   * });
   * ```
   *
   * @example Get outreach connection
   * ```ts
   * await moreflow.outreach.connectionsGet({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  connectionsGet(
    input: OutreachContractMap["outreach.connections.get"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.connections.get"]['output']>;

  /**
   * List outreach connections.
   *
   * Every outreach connection of the account, oldest first, with its provider, label, status
   * (connected, needs_attention, disconnected), what the provider supports, webhook health and the
   * last verification. Disconnected connections only with includeDisconnected. The API key is never
   * returned. outreach.capabilities.get tells whether the caller may connect, change or disconnect
   * and which tools can be connected.
   *
   * Operation `outreach.connections.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("outreach.connections.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `outreach.connections.list`.
   *
   * @example List outreach connections
   * ```ts
   * await moreflow.outreach.connectionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  connectionsList(
    input?: OutreachContractMap["outreach.connections.list"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.connections.list"]['output']>;

  /**
   * Create outreach connections verification.
   *
   * Re-runs the provider key check and inspects the registered webhooks, then records the result on
   * the connection. A failed key check is returned as a navigational error and stored, so
   * outreach.connections.list shows needs_attention. Changes nothing at the provider.
   *
   * Operation `outreach.connections.verifications.create` (mutation, beta, contract v2).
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
   * - `MISSING_SCOPES`: The outreach provider API key lacks required scopes. Recovery:
   *   `operations.discovery.get`.
   * - `NOT_CONNECTED`: The outreach connection is disconnected. Recovery: `operations.discovery.get`.
   * - `PROVIDER_AUTH_FAILED`: The outreach provider rejected the API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_CAPABILITY_UNAVAILABLE`: The outreach provider does not support this capability.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_CREDENTIAL_MISSING`: The outreach connection has no stored API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The outreach provider returned an unexpected error. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: The outreach provider is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_PLAN_REQUIRED`: The outreach provider plan does not include this feature. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The outreach provider rate-limited the request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_UNREACHABLE`: The outreach provider could not be reached. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Verify a Smartlead connection
   * ```ts
   * await moreflow.outreach.connectionsVerificationsCreate({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07"
   * });
   * ```
   *
   * @example Verify outreach connection
   * ```ts
   * await moreflow.outreach.connectionsVerificationsCreate({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  connectionsVerificationsCreate(
    input: OutreachContractMap["outreach.connections.verifications.create"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.connections.verifications.create"]['output']>;

  /**
   * Get outreach settings.
   *
   * Which campaigns sync, which signals make a prospect engaged, when a deal is created and in which
   * pipeline and stage, the follow-up task on the first video view, the owner, and the status
   * write-back mapping. Change them with outreach.settings.update.
   *
   * Operation `outreach.settings.get` (query, beta, contract v2).
   *
   * @example Read outreach settings
   * ```ts
   * await moreflow.outreach.settingsGet({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07"
   * });
   * ```
   *
   * @example Get outreach settings
   * ```ts
   * await moreflow.outreach.settingsGet({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  settingsGet(
    input: OutreachContractMap["outreach.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.settings.get"]['output']>;

  /**
   * Update outreach settings.
   *
   * Replaces the connection's settings. The pipeline and stage must belong to the account
   * (deals.pipelines.list), the stage to the pipeline, and the owner must be an active member
   * (users.memberships.list); otherwise a navigational error names the field. Requires an owner or
   * administrator. outreach.settings.get reads the current settings first.
   *
   * Operation `outreach.settings.update` (mutation, beta, contract v2).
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
   * @example Sync two campaigns and create deals on any engagement
   * ```ts
   * await moreflow.outreach.settingsUpdate({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07",
   *   settings: {
   *     syncedCampaigns: {
   *       campaignIds: [
   *         "c7f1d2a4-9b3e-4c58-a6d0-2e8b5f1c4a97",
   *         "e2a9b6c3-1d74-4f08-8b5e-7c3a0d9f6e12"
   *       ]
   *     },
   *     engagedSignals: {
   *       reply: true,
   *       positiveLabel: true,
   *       meetingBooked: true,
   *       videoView: true,
   *       linkClick: true
   *     },
   *     dealCreation: {
   *       mode: "on_any_engagement",
   *       pipelineId: "8f3a6d21-4b9c-4e75-a0d8-6c2e1b7f9a54",
   *       stageId: "d5b2e8f7-3a61-4c09-9e4d-b7a1c6f2e830"
   *     },
   *     followUpTaskOnFirstVideoView: {
   *       enabled: true,
   *       dueInDays: 0
   *     },
   *     writeBack: {
   *       enabled: true,
   *       statusMapping: {
   *         interested: "1",
   *         meeting_booked: "2",
   *         not_interested: "-1"
   *       }
   *     }
   *   }
   * });
   * ```
   *
   * @example Update outreach settings
   * ```ts
   * await moreflow.outreach.settingsUpdate({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b",
   *   settings: {
   *     syncedCampaigns: {
   *       campaignIds: []
   *     },
   *     engagedSignals: {
   *       reply: true,
   *       positiveLabel: true,
   *       meetingBooked: true,
   *       videoView: true,
   *       linkClick: false
   *     },
   *     dealCreation: {
   *       mode: "on_interested_or_meeting"
   *     },
   *     followUpTaskOnFirstVideoView: {
   *       enabled: true,
   *       dueInDays: 0
   *     },
   *     writeBack: {
   *       enabled: true,
   *       statusMapping: {
   *         interested: "1",
   *         meeting_booked: "2",
   *         meeting_completed: "3",
   *         deal_won: "4",
   *         not_interested: "-1",
   *         deal_lost: "-3"
   *       }
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  settingsUpdate(
    input: OutreachContractMap["outreach.settings.update"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.settings.update"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface OutreachFlatMethods {
  /**
   * List outreach campaigns.
   *
   * Reads the campaigns of the connected Instantly, Smartlead or Pitchlane workspace, for choosing
   * which campaigns sync (outreach.settings.update settings.syncedCampaigns).
   * outreach.connections.list finds the connection id.
   *
   * Operation `outreach.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("outreach.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MISSING_SCOPES`: The outreach provider API key lacks required scopes. Recovery:
   *   `operations.discovery.get`.
   * - `NOT_CONNECTED`: The outreach connection is disconnected. Recovery: `operations.discovery.get`.
   * - `PROVIDER_AUTH_FAILED`: The outreach provider rejected the API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_CAPABILITY_UNAVAILABLE`: The outreach provider does not support this capability.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_CREDENTIAL_MISSING`: The outreach connection has no stored API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The outreach provider returned an unexpected error. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: The outreach provider is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_PLAN_REQUIRED`: The outreach provider plan does not include this feature. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The outreach provider rate-limited the request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_UNREACHABLE`: The outreach provider could not be reached. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `outreach.campaigns.list`.
   *
   * @example List campaigns of a workspace
   * ```ts
   * await moreflow.outreachCampaignsList({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07"
   * });
   * ```
   *
   * @example List outreach campaigns
   * ```ts
   * await moreflow.outreachCampaignsList({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  outreachCampaignsList(
    input: OutreachContractMap["outreach.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.campaigns.list"]['output']>;

  /**
   * Get outreach capabilities.
   *
   * Returns canManage (owners and administrators may connect, configure, re-key and disconnect) and,
   * for Instantly, Smartlead and Pitchlane, whether moreflow can connect the tool now and what it
   * supports (replies, lead status write-back, video engagement, history backfill). The mutations
   * enforce the same rules. outreach.connections.list lists the connected workspaces.
   *
   * Operation `outreach.capabilities.get` (query, beta, contract v1).
   *
   * @example Outreach capabilities
   * ```ts
   * await moreflow.outreachCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  outreachCapabilitiesGet(
    input?: OutreachContractMap["outreach.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.capabilities.get"]['output']>;

  /**
   * Get outreach connection.
   *
   * One outreach connection with its status, provider capabilities, webhook health and last
   * verification. outreach.connections.list finds the connection id.
   *
   * Operation `outreach.connections.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `MISSING_SCOPES`: The outreach provider API key lacks required scopes. Recovery:
   *   `operations.discovery.get`.
   * - `NOT_CONNECTED`: The outreach connection is disconnected. Recovery: `operations.discovery.get`.
   * - `PROVIDER_AUTH_FAILED`: The outreach provider rejected the API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_CAPABILITY_UNAVAILABLE`: The outreach provider does not support this capability.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_CREDENTIAL_MISSING`: The outreach connection has no stored API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The outreach provider returned an unexpected error. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: The outreach provider is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_PLAN_REQUIRED`: The outreach provider plan does not include this feature. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The outreach provider rate-limited the request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_UNREACHABLE`: The outreach provider could not be reached. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Read an Instantly connection
   * ```ts
   * await moreflow.outreachConnectionsGet({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07"
   * });
   * ```
   *
   * @example Get outreach connection
   * ```ts
   * await moreflow.outreachConnectionsGet({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  outreachConnectionsGet(
    input: OutreachContractMap["outreach.connections.get"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.connections.get"]['output']>;

  /**
   * List outreach connections.
   *
   * Every outreach connection of the account, oldest first, with its provider, label, status
   * (connected, needs_attention, disconnected), what the provider supports, webhook health and the
   * last verification. Disconnected connections only with includeDisconnected. The API key is never
   * returned. outreach.capabilities.get tells whether the caller may connect, change or disconnect
   * and which tools can be connected.
   *
   * Operation `outreach.connections.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("outreach.connections.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `outreach.connections.list`.
   *
   * @example List outreach connections
   * ```ts
   * await moreflow.outreachConnectionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  outreachConnectionsList(
    input?: OutreachContractMap["outreach.connections.list"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.connections.list"]['output']>;

  /**
   * Create outreach connections verification.
   *
   * Re-runs the provider key check and inspects the registered webhooks, then records the result on
   * the connection. A failed key check is returned as a navigational error and stored, so
   * outreach.connections.list shows needs_attention. Changes nothing at the provider.
   *
   * Operation `outreach.connections.verifications.create` (mutation, beta, contract v2).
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
   * - `MISSING_SCOPES`: The outreach provider API key lacks required scopes. Recovery:
   *   `operations.discovery.get`.
   * - `NOT_CONNECTED`: The outreach connection is disconnected. Recovery: `operations.discovery.get`.
   * - `PROVIDER_AUTH_FAILED`: The outreach provider rejected the API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_CAPABILITY_UNAVAILABLE`: The outreach provider does not support this capability.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_CREDENTIAL_MISSING`: The outreach connection has no stored API key. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The outreach provider returned an unexpected error. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_NOT_CONFIGURED`: The outreach provider is not configured. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_PLAN_REQUIRED`: The outreach provider plan does not include this feature. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_RATE_LIMITED`: The outreach provider rate-limited the request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_UNREACHABLE`: The outreach provider could not be reached. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Verify a Smartlead connection
   * ```ts
   * await moreflow.outreachConnectionsVerificationsCreate({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07"
   * });
   * ```
   *
   * @example Verify outreach connection
   * ```ts
   * await moreflow.outreachConnectionsVerificationsCreate({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  outreachConnectionsVerificationsCreate(
    input: OutreachContractMap["outreach.connections.verifications.create"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.connections.verifications.create"]['output']>;

  /**
   * Get outreach settings.
   *
   * Which campaigns sync, which signals make a prospect engaged, when a deal is created and in which
   * pipeline and stage, the follow-up task on the first video view, the owner, and the status
   * write-back mapping. Change them with outreach.settings.update.
   *
   * Operation `outreach.settings.get` (query, beta, contract v2).
   *
   * @example Read outreach settings
   * ```ts
   * await moreflow.outreachSettingsGet({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07"
   * });
   * ```
   *
   * @example Get outreach settings
   * ```ts
   * await moreflow.outreachSettingsGet({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  outreachSettingsGet(
    input: OutreachContractMap["outreach.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.settings.get"]['output']>;

  /**
   * Update outreach settings.
   *
   * Replaces the connection's settings. The pipeline and stage must belong to the account
   * (deals.pipelines.list), the stage to the pipeline, and the owner must be an active member
   * (users.memberships.list); otherwise a navigational error names the field. Requires an owner or
   * administrator. outreach.settings.get reads the current settings first.
   *
   * Operation `outreach.settings.update` (mutation, beta, contract v2).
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
   * @example Sync two campaigns and create deals on any engagement
   * ```ts
   * await moreflow.outreachSettingsUpdate({
   *   connectionId: "4a7c2e91-8d3b-4f60-b5a2-1e9d6c8f3b07",
   *   settings: {
   *     syncedCampaigns: {
   *       campaignIds: [
   *         "c7f1d2a4-9b3e-4c58-a6d0-2e8b5f1c4a97",
   *         "e2a9b6c3-1d74-4f08-8b5e-7c3a0d9f6e12"
   *       ]
   *     },
   *     engagedSignals: {
   *       reply: true,
   *       positiveLabel: true,
   *       meetingBooked: true,
   *       videoView: true,
   *       linkClick: true
   *     },
   *     dealCreation: {
   *       mode: "on_any_engagement",
   *       pipelineId: "8f3a6d21-4b9c-4e75-a0d8-6c2e1b7f9a54",
   *       stageId: "d5b2e8f7-3a61-4c09-9e4d-b7a1c6f2e830"
   *     },
   *     followUpTaskOnFirstVideoView: {
   *       enabled: true,
   *       dueInDays: 0
   *     },
   *     writeBack: {
   *       enabled: true,
   *       statusMapping: {
   *         interested: "1",
   *         meeting_booked: "2",
   *         not_interested: "-1"
   *       }
   *     }
   *   }
   * });
   * ```
   *
   * @example Update outreach settings
   * ```ts
   * await moreflow.outreachSettingsUpdate({
   *   connectionId: "a6d2f8b4-3c1e-4e9a-b7d5-2f8c0e6a1d3b",
   *   settings: {
   *     syncedCampaigns: {
   *       campaignIds: []
   *     },
   *     engagedSignals: {
   *       reply: true,
   *       positiveLabel: true,
   *       meetingBooked: true,
   *       videoView: true,
   *       linkClick: false
   *     },
   *     dealCreation: {
   *       mode: "on_interested_or_meeting"
   *     },
   *     followUpTaskOnFirstVideoView: {
   *       enabled: true,
   *       dueInDays: 0
   *     },
   *     writeBack: {
   *       enabled: true,
   *       statusMapping: {
   *         interested: "1",
   *         meeting_booked: "2",
   *         meeting_completed: "3",
   *         deal_won: "4",
   *         not_interested: "-1",
   *         deal_lost: "-3"
   *       }
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  outreachSettingsUpdate(
    input: OutreachContractMap["outreach.settings.update"]['input'],
    options?: RequestOptions
  ): Promise<OutreachContractMap["outreach.settings.update"]['output']>;
}

export const outreachMethodEntries: ReadonlyArray<readonly [method: string, operationId: OutreachOperationId]> = [
  ["outreachCampaignsList", "outreach.campaigns.list"],
  ["outreachCapabilitiesGet", "outreach.capabilities.get"],
  ["outreachConnectionsGet", "outreach.connections.get"],
  ["outreachConnectionsList", "outreach.connections.list"],
  ["outreachConnectionsVerificationsCreate", "outreach.connections.verifications.create"],
  ["outreachSettingsGet", "outreach.settings.get"],
  ["outreachSettingsUpdate", "outreach.settings.update"],
];

export function createOutreachModuleClient(invoker: OperationInvoker): OutreachModuleClient {
  return {
    campaignsList(input, options) {
      return invoker.invokeOperation("outreach.campaigns.list", input, options) as Promise<OutreachContractMap["outreach.campaigns.list"]['output']>;
    },
    capabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("outreach.capabilities.get", input, options) as Promise<OutreachContractMap["outreach.capabilities.get"]['output']>;
    },
    connectionsGet(input, options) {
      return invoker.invokeOperation("outreach.connections.get", input, options) as Promise<OutreachContractMap["outreach.connections.get"]['output']>;
    },
    connectionsList(input = {}, options) {
      return invoker.invokeOperation("outreach.connections.list", input, options) as Promise<OutreachContractMap["outreach.connections.list"]['output']>;
    },
    connectionsVerificationsCreate(input, options) {
      return invoker.invokeOperation("outreach.connections.verifications.create", input, options) as Promise<OutreachContractMap["outreach.connections.verifications.create"]['output']>;
    },
    settingsGet(input, options) {
      return invoker.invokeOperation("outreach.settings.get", input, options) as Promise<OutreachContractMap["outreach.settings.get"]['output']>;
    },
    settingsUpdate(input, options) {
      return invoker.invokeOperation("outreach.settings.update", input, options) as Promise<OutreachContractMap["outreach.settings.update"]['output']>;
    },
  };
}
