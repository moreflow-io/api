import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError, OutreachConnectionsGetOutput, OutreachSettingsGetOutputSettings } from '../shared-types.generated.js';
export type OutreachContractMap = {
    "outreach.campaigns.list": {
        input: {
            connectionId: string;
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<{
                id: string;
                name: string;
                status: (string) | (null);
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MISSING_SCOPES") | ("NOT_CONNECTED") | ("PROVIDER_AUTH_FAILED") | ("PROVIDER_CAPABILITY_UNAVAILABLE") | ("PROVIDER_CREDENTIAL_MISSING") | ("PROVIDER_ERROR") | ("PROVIDER_NOT_CONFIGURED") | ("PROVIDER_PLAN_REQUIRED") | ("PROVIDER_RATE_LIMITED") | ("PROVIDER_UNREACHABLE") | ("INVALID_CURSOR")>;
    };
    "outreach.connections.get": {
        input: {
            connectionId: string;
        };
        output: OutreachConnectionsGetOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MISSING_SCOPES") | ("NOT_CONNECTED") | ("PROVIDER_AUTH_FAILED") | ("PROVIDER_CAPABILITY_UNAVAILABLE") | ("PROVIDER_CREDENTIAL_MISSING") | ("PROVIDER_ERROR") | ("PROVIDER_NOT_CONFIGURED") | ("PROVIDER_PLAN_REQUIRED") | ("PROVIDER_RATE_LIMITED") | ("PROVIDER_UNREACHABLE")>;
    };
    "outreach.connections.list": {
        input: {
            includeDisconnected?: boolean | undefined;
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<{
                id: string;
                connectionId: string;
                provider: ("instantly") | ("smartlead") | ("pitchlane");
                label: (string) | (null);
                workspaceName: (string) | (null);
                status: ("connected") | ("needs_attention") | ("disconnected");
                providerCapabilities: {
                    replies: boolean;
                    leadStatusWriteBack: boolean;
                    videoEngagement: boolean;
                    historyBackfill: boolean;
                };
                webhook: {
                    registeredCount: number;
                    lastDeliveryAt: (string) | (null);
                    lastFailure: ({
                        code: string;
                        message: string;
                        occurredAt: string;
                    }) | (null);
                    disabledDetectedAt: (string) | (null);
                };
                lastVerifiedAt: (string) | (null);
                lastVerificationFailure: ({
                    code: string;
                    message: string;
                    occurredAt: string;
                }) | (null);
                connectedAt: string;
                disconnectedAt: (string) | (null);
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "outreach.connections.verifications.create": {
        input: {
            connectionId: string;
        } & {
            confirm?: true | undefined;
        };
        output: OutreachConnectionsGetOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MISSING_SCOPES") | ("NOT_CONNECTED") | ("PROVIDER_AUTH_FAILED") | ("PROVIDER_CAPABILITY_UNAVAILABLE") | ("PROVIDER_CREDENTIAL_MISSING") | ("PROVIDER_ERROR") | ("PROVIDER_NOT_CONFIGURED") | ("PROVIDER_PLAN_REQUIRED") | ("PROVIDER_RATE_LIMITED") | ("PROVIDER_UNREACHABLE")>;
    };
    "outreach.settings.get": {
        input: {
            connectionId: string;
        };
        output: {
            id: string;
            connectionId: string;
            provider: ("instantly") | ("smartlead") | ("pitchlane");
            settings: OutreachSettingsGetOutputSettings;
            capabilities: {
                canManage: boolean;
            };
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "outreach.settings.update": {
        input: {
            connectionId: string;
            settings: {
                dealCreation: {
                    mode: ("never") | ("on_interested_or_meeting") | ("on_any_engagement");
                    pipelineId?: string | undefined;
                    stageId?: string | undefined;
                };
                followUpTaskOnFirstVideoView: {
                    enabled: boolean;
                    dueInDays: 0;
                };
                ownerUserId?: string | undefined;
                writeBack: {
                    enabled: boolean;
                    statusMapping: Record<string, string>;
                };
                engagedSignals: {
                    reply: boolean;
                    positiveLabel: boolean;
                    meetingBooked: boolean;
                    videoView: boolean;
                    linkClick: boolean;
                };
                syncedCampaigns: {
                    campaignIds: Array<string>;
                };
            };
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            connectionId: string;
            provider: ("instantly") | ("smartlead") | ("pitchlane");
            settings: OutreachSettingsGetOutputSettings;
            capabilities: {
                canManage: boolean;
            };
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
};
export type OutreachOperationId = keyof OutreachContractMap;
export declare const outreachOperationIds: readonly ["outreach.campaigns.list", "outreach.connections.get", "outreach.connections.list", "outreach.connections.verifications.create", "outreach.settings.get", "outreach.settings.update"];
export declare const outreachOperationMetadata: Readonly<Record<OutreachOperationId, PublicApiOperationMetadata>>;
export interface OutreachModuleClient {
    /**
     * Outreach Campaigns List.
     *
     * Reads the campaigns of the connected Instantly, Smartlead or Pitchlane workspace, for choosing
     * which campaigns sync (outreach.settings.update settings.syncedCampaigns).
     * outreach.connections.list finds the connection id.
     *
     * Operation `outreach.campaigns.list` (query, beta, contract v1).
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
    outreachCampaignsList(input: OutreachContractMap["outreach.campaigns.list"]['input'], options?: RequestOptions): Promise<OutreachContractMap["outreach.campaigns.list"]['output']>;
    /**
     * Outreach Connections Get.
     *
     * One outreach connection with its status, provider capabilities, webhook health and last
     * verification. outreach.connections.list finds the connection id.
     *
     * Operation `outreach.connections.get` (query, beta, contract v1).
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
    outreachConnectionsGet(input: OutreachContractMap["outreach.connections.get"]['input'], options?: RequestOptions): Promise<OutreachContractMap["outreach.connections.get"]['output']>;
    /**
     * Outreach Connections List.
     *
     * Every outreach connection of the account, oldest first, with its provider, label, status
     * (connected, needs_attention, disconnected), what the provider supports, webhook health and the
     * last verification. Disconnected connections only with includeDisconnected. The API key is never
     * returned. capabilities.canManage tells whether the caller may connect, change or disconnect.
     *
     * Operation `outreach.connections.list` (query, beta, contract v1).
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
    outreachConnectionsList(input?: OutreachContractMap["outreach.connections.list"]['input'], options?: RequestOptions): Promise<OutreachContractMap["outreach.connections.list"]['output']>;
    /**
     * Connections Verifications Create.
     *
     * Re-runs the provider key check and inspects the registered webhooks, then records the result on
     * the connection. A failed key check is returned as a navigational error and stored, so
     * outreach.connections.list shows needs_attention. Changes nothing at the provider.
     *
     * Operation `outreach.connections.verifications.create` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
     *   `operations.discovery.get`.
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
    outreachConnectionsVerificationsCreate(input: OutreachContractMap["outreach.connections.verifications.create"]['input'], options?: RequestOptions): Promise<OutreachContractMap["outreach.connections.verifications.create"]['output']>;
    /**
     * Outreach Settings Get.
     *
     * Which campaigns sync, which signals make a prospect engaged, when a deal is created and in which
     * pipeline and stage, the follow-up task on the first video view, the owner, and the status
     * write-back mapping. Change them with outreach.settings.update.
     *
     * Operation `outreach.settings.get` (query, beta, contract v1).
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
    outreachSettingsGet(input: OutreachContractMap["outreach.settings.get"]['input'], options?: RequestOptions): Promise<OutreachContractMap["outreach.settings.get"]['output']>;
    /**
     * Outreach Settings Update.
     *
     * Replaces the connection's settings. The pipeline and stage must belong to the account
     * (deals.pipelines.list), the stage to the pipeline, and the owner must be an active member
     * (users.memberships.list); otherwise a navigational error names the field. Requires an owner or
     * administrator. outreach.settings.get reads the current settings first.
     *
     * Operation `outreach.settings.update` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
     *   `operations.discovery.get`.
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
    outreachSettingsUpdate(input: OutreachContractMap["outreach.settings.update"]['input'], options?: RequestOptions): Promise<OutreachContractMap["outreach.settings.update"]['output']>;
}
export declare const outreachMethodEntries: ReadonlyArray<readonly [method: string, operationId: OutreachOperationId]>;
export declare function createOutreachModuleClient(invoker: OperationInvoker): OutreachModuleClient;
