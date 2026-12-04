/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, CrmWorkspaceTemplatesExportOutputTool, IntegrationsExternalToolsConnectionsAutomationUseUpdateOutput, IntegrationsExternalToolsConnectionsToolsImportOutput, IntegrationsExternalToolsConnectionsToolsImportOutputTools, IntegrationsExternalToolsOpenApiSpecsGetOutput, IntegrationsExternalToolsOpenApiSpecsPreviewOutput } from '../shared-types.generated.js';

export type IntegrationsContractMap = {
  "integrations.catalog.list": {
    input: { slugs?: Array<("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ slug: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane"); connected: boolean; problematic: boolean; problemReason: (("fahrplan_attention") | ("stripe_checkout_unavailable") | ("stripe_requirements_due")) | (null); }>; nextCursor: (string) | (null); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "integrations.connectionHealth.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ connectionId: string; provider: string; kind: ("integration") | ("mailbox"); address: (string) | (null); status: ("healthy") | ("degraded") | ("reconnect_required") | ("failing") | ("unknown"); lastSuccessfulSyncAt: (string) | (null); consecutiveFailures: number; reason: (string) | (null); recovery: ({ operation: string; args: Record<string, string>; }) | (null); outreach: ({ webhookState: ("active") | ("disabled") | ("missing"); webhookDisabledDetectedAt: (string) | (null); lastDeliveryAt: (string) | (null); lastVerifiedAt: (string) | (null); lastVerificationFailure: ({ code: string; message: string; occurredAt: string; }) | (null); lastWebhookFailure: ({ code: string; message: string; occurredAt: string; }) | (null); lastWriteBackFailure: ({ code: string; message: string; occurredAt: string; }) | (null); }) | (null); }>; nextCursor: (string) | (null); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "integrations.connections.readiness.get": {
    input: { recipeId: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane") | ("content_instagram") | ("content_linkedin") | ("content_tiktok") | ("content_youtube") | ("content_google_analytics") | ("content_google_search_console") | ("external_mcp") | ("wordpress"); capability: string; connectionId?: string | undefined; resourceId?: string | undefined; };
    output: { recipeId: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane") | ("content_instagram") | ("content_linkedin") | ("content_tiktok") | ("content_youtube") | ("content_google_analytics") | ("content_google_search_console") | ("external_mcp") | ("wordpress"); capability: string; status: ("ready") | ("connected") | ("insufficient_scope") | ("expired") | ("disconnected") | ("resource_required") | ("catalog_changed") | ("account_mismatch") | ("forbidden") | ("unavailable"); usable: boolean; connectionId: (string) | (null); resourceId: (string) | (null); missingScopes: Array<string>; recovery: { kind: ("connect") | ("repair_scope") | ("reconnect") | ("select_resource") | ("refresh_catalog") | ("request_access") | ("verify") | ("retry"); operationId: string; }; verificationCode: (string) | (null); id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONNECTION_RECIPE_NOT_FOUND")>;
  };
  "integrations.connections.recipes.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane") | ("content_instagram") | ("content_linkedin") | ("content_tiktok") | ("content_youtube") | ("content_google_analytics") | ("content_google_search_console") | ("external_mcp") | ("wordpress"); label: string; providerIds: Array<string>; capabilities: Array<string>; requiredScopes: Array<string>; resource: { kind: ("none") | ("account") | ("site") | ("social_profile") | ("mcp_server"); required: boolean; label: string; }; actions: { setup: { kind: ("connect") | ("oauth") | ("pair") | ("select_resource") | ("repair_scope") | ("reconnect") | ("advanced_setup"); operationId: (string) | (null); }; repair: { kind: ("connect") | ("oauth") | ("pair") | ("select_resource") | ("repair_scope") | ("reconnect") | ("advanced_setup"); operationId: (string) | (null); }; select: ({ operationId: string; }) | (null); verify: { operationId: string; }; }; advanced: boolean; family: ("native") | ("content_owned"); statuses: Array<{ recipeId: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane") | ("content_instagram") | ("content_linkedin") | ("content_tiktok") | ("content_youtube") | ("content_google_analytics") | ("content_google_search_console") | ("external_mcp") | ("wordpress"); capability: string; status: ("ready") | ("connected") | ("insufficient_scope") | ("expired") | ("disconnected") | ("resource_required") | ("catalog_changed") | ("account_mismatch") | ("forbidden") | ("unavailable"); usable: boolean; connectionId: (string) | (null); resourceId: (string) | (null); missingScopes: Array<string>; recovery: { kind: ("connect") | ("repair_scope") | ("reconnect") | ("select_resource") | ("refresh_catalog") | ("request_access") | ("verify") | ("retry"); operationId: string; }; verificationCode: (string) | (null); }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "integrations.externalTools.automation.connections.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; displayName: (string) | (null); endpointHost: string; protocol: ("mcp") | ("openapi"); catalogRevision: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "integrations.externalTools.automation.tools.list": {
    input: { connectionId: string; readOnly?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<CrmWorkspaceTemplatesExportOutputTool>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_AUTOMATION_USE_FORBIDDEN") | ("INVALID_CURSOR")>;
  };
  "integrations.externalTools.connections.automationUse.update": {
    input: { connectionId: string; automationUseAllowed: boolean; } & { confirm?: true | undefined; };
    output: IntegrationsExternalToolsConnectionsAutomationUseUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_SHARING_NOT_ENABLED") | ("EXTERNAL_TOOL_CONNECTION_CONFLICT")>;
  };
  "integrations.externalTools.connections.create": {
    input: { connectionId?: (string) | (null) | undefined; endpointUrl: string; displayName?: (string) | (null) | undefined; authMode: ("none") | ("bearer") | ("secret_headers") | ("oauth2"); ownershipMode?: ("personal") | ("shared") | undefined; backgroundUseAllowed?: boolean | undefined; } & { confirm?: true | undefined; };
    output: IntegrationsExternalToolsConnectionsAutomationUseUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_ENDPOINT_UNSAFE") | ("EXTERNAL_TOOL_ENDPOINT_CHANGED") | ("EXTERNAL_TOOL_AUTH_MODE_MISMATCH") | ("EXTERNAL_TOOL_CREDENTIAL_REQUIRED") | ("EXTERNAL_TOOL_CONNECTION_CONFLICT") | ("EXTERNAL_TOOL_ACTIVATION_FAILED")>;
  };
  "integrations.externalTools.connections.delete": {
    input: { connectionId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_CONNECTION_IN_USE")>;
  };
  "integrations.externalTools.connections.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; providerIntegrationId: string; protocol: ("mcp") | ("openapi"); endpointUrl: string; endpointHost: string; displayName: (string) | (null); authMode: ("none") | ("bearer") | ("secret_headers") | ("oauth2") | ("basic") | ("api_key"); issuer: (string) | (null); resourceUri: (string) | (null); serverMetadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<string>)>; ownerUserId: string; createdByUserId: string; ownershipMode: ("personal") | ("shared"); backgroundUseAllowed: boolean; automationUseAllowed: boolean; status: ("pending_auth") | ("connected") | ("paused") | ("reauth_required") | ("disconnected"); revision: number; catalogRevision: number; lastSuccessAt: (string) | (null); lastErrorCode: (string) | (null); disconnectedAt: (string) | (null); createdAt: string; updatedAt: string; capabilities: { owner: boolean; canUse: boolean; canManage: boolean; canManageSharing: boolean; canUseInBackground: boolean; canUseInAutomations: boolean; canManageAutomationUse: boolean; canSelectEndpoints: boolean; }; catalog: { toolCount: number; enabledToolCount: number; pendingReviewCount: number; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "integrations.externalTools.connections.preview": {
    input: { endpointUrl: string; };
    output: { id: string; endpointUrl: string; endpointHost: string; protocolVersion: (string) | (null); serverInfo: { name: (string) | (null); version: (string) | (null); }; capabilities: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; toolCount: (number) | (null); unsupportedFeatures: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_INSPECTION_FAILED")>;
  };
  "integrations.externalTools.connections.status.update": {
    input: { connectionId: string; status: ("paused") | ("connected") | ("disconnected"); } & { confirm?: true | undefined; };
    output: IntegrationsExternalToolsConnectionsAutomationUseUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_CONNECTION_DISCONNECTED") | ("EXTERNAL_TOOL_REAUTH_REQUIRED") | ("EXTERNAL_TOOL_CONNECTION_CONFLICT")>;
  };
  "integrations.externalTools.connections.test": {
    input: { connectionId: string; } & { confirm?: true | undefined; };
    output: { id: string; providerIntegrationId: string; protocol: ("mcp") | ("openapi"); endpointUrl: string; endpointHost: string; displayName: (string) | (null); authMode: ("none") | ("bearer") | ("secret_headers") | ("oauth2") | ("basic") | ("api_key"); issuer: (string) | (null); resourceUri: (string) | (null); serverMetadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<string>)>; ownerUserId: string; createdByUserId: string; ownershipMode: ("personal") | ("shared"); backgroundUseAllowed: boolean; automationUseAllowed: boolean; status: ("pending_auth") | ("connected") | ("paused") | ("reauth_required") | ("disconnected"); revision: number; catalogRevision: number; lastSuccessAt: (string) | (null); lastErrorCode: (string) | (null); disconnectedAt: (string) | (null); createdAt: string; updatedAt: string; healthy: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_CONNECTION_NOT_CONNECTED") | ("EXTERNAL_TOOL_CREDENTIAL_MISSING") | ("EXTERNAL_TOOL_OAUTH_RECONNECT_REQUIRED") | ("EXTERNAL_TOOL_OAUTH_REFRESH_FAILED") | ("EXTERNAL_TOOL_CONNECTION_CONFLICT") | ("EXTERNAL_TOOL_HEALTH_CHECK_FAILED") | ("EXTERNAL_TOOL_CATALOG_PAGE_TOO_LARGE")>;
  };
  "integrations.externalTools.connections.tools.import": {
    input: { connectionId: string; } & { confirm?: true | undefined; };
    output: IntegrationsExternalToolsConnectionsToolsImportOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_CONNECTION_NOT_CONNECTED") | ("EXTERNAL_TOOL_CREDENTIAL_MISSING") | ("EXTERNAL_TOOL_OAUTH_RECONNECT_REQUIRED") | ("EXTERNAL_TOOL_OAUTH_REFRESH_FAILED") | ("EXTERNAL_TOOL_CATALOG_CURSOR_INVALID") | ("EXTERNAL_TOOL_CATALOG_TOO_LARGE") | ("EXTERNAL_TOOL_CONNECTION_CONFLICT") | ("EXTERNAL_TOOL_CATALOG_REFRESH_FAILED") | ("EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL") | ("EXTERNAL_TOOL_CATALOG_REVISION_INVALID") | ("EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH") | ("EXTERNAL_TOOL_DUPLICATE_TOOL_NAME") | ("EXTERNAL_TOOL_PAGE_INVALID") | ("EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD") | ("EXTERNAL_TOOL_SCHEMA_NOT_JSON") | ("EXTERNAL_TOOL_SCHEMA_NOT_OBJECT") | ("EXTERNAL_TOOL_SCHEMA_REQUIRED") | ("EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX") | ("EXTERNAL_TOOL_SCHEMA_TOO_DEEP") | ("EXTERNAL_TOOL_SCHEMA_TOO_LARGE") | ("EXTERNAL_TOOL_SCHEMA_UNSUPPORTED") | ("EXTERNAL_TOOL_DESCRIPTION_INVALID") | ("EXTERNAL_TOOL_NAME_INVALID")>;
  };
  "integrations.externalTools.connections.tools.list": {
    input: { connectionId: string; catalogRevision?: number | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<IntegrationsExternalToolsConnectionsToolsImportOutputTools>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "integrations.externalTools.connections.tools.update": {
    input: { connectionId: string; policy: ("disabled") | ("ask_before_use") | ("allow_automatically"); toolIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; policy: ("disabled") | ("ask_before_use") | ("allow_automatically"); items: Array<IntegrationsExternalToolsConnectionsToolsImportOutputTools>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "integrations.externalTools.connections.update": {
    input: { connectionId: string; } & { confirm?: true | undefined; };
    output: IntegrationsExternalToolsConnectionsAutomationUseUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_RECONNECT_REQUIRED") | ("EXTERNAL_TOOL_CREDENTIAL_MISSING") | ("EXTERNAL_TOOL_OAUTH_RECONNECT_REQUIRED") | ("EXTERNAL_TOOL_OAUTH_REFRESH_FAILED") | ("EXTERNAL_TOOL_CONNECTION_CONFLICT") | ("EXTERNAL_TOOL_RECONNECT_FAILED") | ("EXTERNAL_TOOL_CATALOG_PAGE_TOO_LARGE")>;
  };
  "integrations.externalTools.grants.create": {
    input: { connectionId: string; granteeUserId: string; canUse?: boolean | undefined; canUseInBackground?: boolean | undefined; expiresAt?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: { id: string; connectionId: string; granteeUserId: string; grantedByUserId: string; canUse: boolean; canUseInBackground: boolean; expiresAt: (string) | (null); revokedAt: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_SHARING_NOT_ENABLED") | ("EXTERNAL_TOOL_GRANT_INVALID")>;
  };
  "integrations.externalTools.grants.delete": {
    input: { connectionId: string; grantId: string; } & { confirm?: true | undefined; };
    output: { id: string; connectionId: string; granteeUserId: string; grantedByUserId: string; canUse: boolean; canUseInBackground: boolean; expiresAt: (string) | (null); revokedAt: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "integrations.externalTools.oauth.create": {
    input: { endpointUrl?: string | undefined; issuer?: string | undefined; resourceUri?: string | undefined; authorizationEndpoint?: string | undefined; tokenEndpoint?: string | undefined; revocationEndpoint?: (string) | (null) | undefined; clientStrategy?: ("client_metadata") | ("pre_registered") | ("dynamic_registration") | undefined; clientId?: ApiClientId | undefined; clientMetadataUrl?: (string) | (null) | undefined; authorizationResponseIssParameterSupported?: boolean | undefined; registrationEndpoint?: (string) | (null) | undefined; clientName?: string | undefined; setupDraftId?: (string) | (null) | undefined; connectionId?: (string) | (null) | undefined; scopes?: Array<string> | undefined; continuationId?: string | undefined; returnUrl?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; connectionId: (string) | (null); actorUserId: string; endpointUrl: string; endpointHost: string; issuer: (string) | (null); resourceUri: (string) | (null); authorizationEndpoint: string; tokenEndpoint: string; revocationEndpoint: (string) | (null); redirectUri: string; setupDraftId: (string) | (null); continuationId: (string) | (null); returnUrl: (string) | (null); stateHash: string; codeChallenge: string; codeChallengeMethod: "S256"; clientStrategy: ("client_metadata") | ("pre_registered") | ("dynamic_registration"); clientId: ApiClientId; clientMetadataUrl: (string) | (null); authorizationResponseIssParameterSupported: boolean; expiresAt: string; usedAt: (string) | (null); cancelledAt: (string) | (null); failureCode: (string) | (null); createdAt: string; updatedAt: string; authorizationUrl: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OAUTH_DISCOVERY_FAILED") | ("EXTERNAL_TOOL_OAUTH_METADATA_INVALID") | ("EXTERNAL_TOOL_OAUTH_RESOURCE_MISMATCH") | ("EXTERNAL_TOOL_OAUTH_ISSUER_MISMATCH") | ("EXTERNAL_TOOL_OAUTH_UNSUPPORTED") | ("NOT_FOUND") | ("EXTERNAL_TOOL_OAUTH_METADATA_MISMATCH") | ("EXTERNAL_TOOL_OAUTH_SETUP_REQUIRED") | ("EXTERNAL_TOOL_OAUTH_REGISTRATION_FAILED") | ("EXTERNAL_TOOL_OAUTH_ATTEMPT_INVALID") | ("EXTERNAL_TOOL_OAUTH_REDIRECT_MISMATCH") | ("EXTERNAL_TOOL_OAUTH_BEGIN_FAILED") | ("EXTERNAL_TOOL_OAUTH_CALLBACK_INVALID")>;
  };
  "integrations.externalTools.oauth.preview": {
    input: { endpointUrl: string; expectedResourceUri?: string | undefined; resourceMetadataUrl?: string | undefined; authorizationServer?: string | undefined; };
    output: { id: string; endpointUrl: string; endpointHost: string; resourceUri: string; resourceMetadataUrl: string; authorizationServer: string; authorizationMetadataUrl: string; metadata: { issuer: string; authorizationEndpoint: string; tokenEndpoint: string; revocationEndpoint: (string) | (null); registrationEndpoint: (string) | (null); clientIdMetadataDocumentSupported: boolean; authorizationResponseIssParameterSupported: boolean; codeChallengeMethodsSupported: Array<string>; scopesSupported: Array<string>; }; resourceScopesSupported: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OAUTH_DISCOVERY_FAILED") | ("EXTERNAL_TOOL_OAUTH_METADATA_INVALID") | ("EXTERNAL_TOOL_OAUTH_RESOURCE_MISMATCH") | ("EXTERNAL_TOOL_OAUTH_ISSUER_MISMATCH") | ("EXTERNAL_TOOL_OAUTH_UNSUPPORTED")>;
  };
  "integrations.externalTools.openApi.connections.create": {
    input: { connectionId?: (string) | (null) | undefined; displayName?: (string) | (null) | undefined; source?: ({ kind: "url"; url: string; }) | ({ kind: "document"; document: string; }) | undefined; serverUrl: string; securitySchemeName: (string) | (null); selectedEndpoints?: Array<string> | undefined; ownershipMode?: ("personal") | ("shared") | undefined; backgroundUseAllowed?: boolean | undefined; } & { confirm?: true | undefined; };
    output: IntegrationsExternalToolsConnectionsAutomationUseUpdateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE") | ("EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID") | ("EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNSUPPORTED") | ("EXTERNAL_TOOL_CATALOG_TOO_LARGE") | ("EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL") | ("EXTERNAL_TOOL_CATALOG_REVISION_INVALID") | ("EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH") | ("EXTERNAL_TOOL_DUPLICATE_TOOL_NAME") | ("EXTERNAL_TOOL_PAGE_INVALID") | ("EXTERNAL_TOOL_NAME_INVALID") | ("EXTERNAL_TOOL_DESCRIPTION_INVALID") | ("EXTERNAL_TOOL_SCHEMA_REQUIRED") | ("EXTERNAL_TOOL_SCHEMA_NOT_OBJECT") | ("EXTERNAL_TOOL_SCHEMA_NOT_JSON") | ("EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD") | ("EXTERNAL_TOOL_SCHEMA_UNSUPPORTED") | ("EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX") | ("EXTERNAL_TOOL_SCHEMA_TOO_DEEP") | ("EXTERNAL_TOOL_SCHEMA_TOO_LARGE") | ("NOT_FOUND") | ("EXTERNAL_TOOL_PROTOCOL_MISMATCH") | ("EXTERNAL_TOOL_OPENAPI_SERVER_UNSAFE") | ("EXTERNAL_TOOL_AUTH_MODE_MISMATCH") | ("EXTERNAL_TOOL_CREDENTIAL_REQUIRED") | ("EXTERNAL_TOOL_CONNECTION_CONFLICT")>;
  };
  "integrations.externalTools.openApi.endpoints.list": {
    input: { connectionId: string; query?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ name: string; method: ("get") | ("put") | ("post") | ("delete") | ("options") | ("head") | ("patch") | ("trace"); pathTemplate: string; operationId: (string) | (null); summary: (string) | (null); tags: Array<string>; deprecated: boolean; securitySchemeNames: Array<string>; authOptional: boolean; readOnly: boolean; idempotent: boolean; destructive: boolean; unsupportedReason: (("cookie_parameter_required") | ("parameter_unsupported") | ("request_body_unsupported") | ("too_many_parameters") | ("server_unsupported") | ("path_template_invalid") | ("name_conflict") | ("schema_too_large") | ("schema_unsupported")) | (null); provenance: ("provided") | ("ai_drafted"); selected: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE") | ("EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID") | ("EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNSUPPORTED") | ("EXTERNAL_TOOL_CATALOG_TOO_LARGE") | ("EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL") | ("EXTERNAL_TOOL_CATALOG_REVISION_INVALID") | ("EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH") | ("EXTERNAL_TOOL_DUPLICATE_TOOL_NAME") | ("EXTERNAL_TOOL_PAGE_INVALID") | ("EXTERNAL_TOOL_NAME_INVALID") | ("EXTERNAL_TOOL_DESCRIPTION_INVALID") | ("EXTERNAL_TOOL_SCHEMA_REQUIRED") | ("EXTERNAL_TOOL_SCHEMA_NOT_OBJECT") | ("EXTERNAL_TOOL_SCHEMA_NOT_JSON") | ("EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD") | ("EXTERNAL_TOOL_SCHEMA_UNSUPPORTED") | ("EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX") | ("EXTERNAL_TOOL_SCHEMA_TOO_DEEP") | ("EXTERNAL_TOOL_SCHEMA_TOO_LARGE") | ("NOT_FOUND") | ("EXTERNAL_TOOL_PROTOCOL_MISMATCH") | ("EXTERNAL_TOOL_OPENAPI_SPEC_MISSING") | ("INVALID_CURSOR")>;
  };
  "integrations.externalTools.openApi.specs.get": {
    input: { connectionId: string; };
    output: IntegrationsExternalToolsOpenApiSpecsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("EXTERNAL_TOOL_PROTOCOL_MISMATCH") | ("EXTERNAL_TOOL_OPENAPI_SPEC_MISSING")>;
  };
  "integrations.externalTools.openApi.specs.import": {
    input: { connectionId: string; } & { confirm?: true | undefined; };
    output: IntegrationsExternalToolsConnectionsToolsImportOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE") | ("EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID") | ("EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNSUPPORTED") | ("EXTERNAL_TOOL_CATALOG_TOO_LARGE") | ("EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL") | ("EXTERNAL_TOOL_CATALOG_REVISION_INVALID") | ("EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH") | ("EXTERNAL_TOOL_DUPLICATE_TOOL_NAME") | ("EXTERNAL_TOOL_PAGE_INVALID") | ("EXTERNAL_TOOL_NAME_INVALID") | ("EXTERNAL_TOOL_DESCRIPTION_INVALID") | ("EXTERNAL_TOOL_SCHEMA_REQUIRED") | ("EXTERNAL_TOOL_SCHEMA_NOT_OBJECT") | ("EXTERNAL_TOOL_SCHEMA_NOT_JSON") | ("EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD") | ("EXTERNAL_TOOL_SCHEMA_UNSUPPORTED") | ("EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX") | ("EXTERNAL_TOOL_SCHEMA_TOO_DEEP") | ("EXTERNAL_TOOL_SCHEMA_TOO_LARGE") | ("NOT_FOUND") | ("EXTERNAL_TOOL_PROTOCOL_MISMATCH") | ("EXTERNAL_TOOL_OPENAPI_SPEC_MISSING") | ("EXTERNAL_TOOL_CONNECTION_NOT_CONNECTED") | ("EXTERNAL_TOOL_OPENAPI_SERVER_UNSAFE") | ("EXTERNAL_TOOL_CONNECTION_CONFLICT")>;
  };
  "integrations.externalTools.openApi.specs.preview": {
    input: { source: ({ kind: "url"; url: string; }) | ({ kind: "document"; document: string; }) | ({ kind: "stored"; connectionId: string; }); };
    output: IntegrationsExternalToolsOpenApiSpecsPreviewOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE") | ("EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID") | ("EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE") | ("NOT_FOUND")>;
  };
  "integrations.externalTools.openApi.specs.propose": {
    input: { pageUrls?: Array<string> | undefined; documentationText?: (string) | (null) | undefined; apiName?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: { document: string; provenance: "ai_drafted"; sources: Array<{ kind: ("page") | ("text"); url: (string) | (null); finalUrl: (string) | (null); status: ("read") | ("failed"); failureReason: (string) | (null); characters: number; truncated: boolean; }>; removedServers: Array<{ url: string; reason: ("not_https") | ("address_not_allowed"); }>; removedEndpointServers: number; preview: IntegrationsExternalToolsOpenApiSpecsPreviewOutput; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OPENAPI_DRAFT_SOURCE_EMPTY") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE") | ("EXTERNAL_TOOL_OPENAPI_DRAFT_INVALID") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE") | ("EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID") | ("EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE")>;
  };
  "integrations.externalTools.openApi.specs.update": {
    input: { connectionId: string; selectedEndpoints: Array<string>; } & { confirm?: true | undefined; };
    output: IntegrationsExternalToolsOpenApiSpecsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE") | ("EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID") | ("EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNSUPPORTED") | ("EXTERNAL_TOOL_CATALOG_TOO_LARGE") | ("EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL") | ("EXTERNAL_TOOL_CATALOG_REVISION_INVALID") | ("EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH") | ("EXTERNAL_TOOL_DUPLICATE_TOOL_NAME") | ("EXTERNAL_TOOL_PAGE_INVALID") | ("EXTERNAL_TOOL_NAME_INVALID") | ("EXTERNAL_TOOL_DESCRIPTION_INVALID") | ("EXTERNAL_TOOL_SCHEMA_REQUIRED") | ("EXTERNAL_TOOL_SCHEMA_NOT_OBJECT") | ("EXTERNAL_TOOL_SCHEMA_NOT_JSON") | ("EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD") | ("EXTERNAL_TOOL_SCHEMA_UNSUPPORTED") | ("EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX") | ("EXTERNAL_TOOL_SCHEMA_TOO_DEEP") | ("EXTERNAL_TOOL_SCHEMA_TOO_LARGE") | ("NOT_FOUND") | ("EXTERNAL_TOOL_PROTOCOL_MISMATCH") | ("EXTERNAL_TOOL_OPENAPI_SPEC_MISSING") | ("EXTERNAL_TOOL_OPENAPI_SERVER_UNSAFE") | ("EXTERNAL_TOOL_CONNECTION_CONFLICT")>;
  };
};

export type IntegrationsOperationId = keyof IntegrationsContractMap;

export const integrationsOperationIds = [
  "integrations.catalog.list",
  "integrations.connectionHealth.list",
  "integrations.connections.readiness.get",
  "integrations.connections.recipes.list",
  "integrations.externalTools.automation.connections.list",
  "integrations.externalTools.automation.tools.list",
  "integrations.externalTools.connections.automationUse.update",
  "integrations.externalTools.connections.create",
  "integrations.externalTools.connections.delete",
  "integrations.externalTools.connections.list",
  "integrations.externalTools.connections.preview",
  "integrations.externalTools.connections.status.update",
  "integrations.externalTools.connections.test",
  "integrations.externalTools.connections.tools.import",
  "integrations.externalTools.connections.tools.list",
  "integrations.externalTools.connections.tools.update",
  "integrations.externalTools.connections.update",
  "integrations.externalTools.grants.create",
  "integrations.externalTools.grants.delete",
  "integrations.externalTools.oauth.create",
  "integrations.externalTools.oauth.preview",
  "integrations.externalTools.openApi.connections.create",
  "integrations.externalTools.openApi.endpoints.list",
  "integrations.externalTools.openApi.specs.get",
  "integrations.externalTools.openApi.specs.import",
  "integrations.externalTools.openApi.specs.preview",
  "integrations.externalTools.openApi.specs.propose",
  "integrations.externalTools.openApi.specs.update",
] as const satisfies readonly IntegrationsOperationId[];

export const integrationsOperationMetadata: Readonly<Record<IntegrationsOperationId, PublicApiOperationMetadata>> = {
  "integrations.catalog.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsCatalogList",
    contractUri: "moreflow://operations/integrations.catalog.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.catalog.list/output-schema",
    errors: declaredErrors("integrations.catalog.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "integrations.connectionHealth.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsConnectionHealthList",
    contractUri: "moreflow://operations/integrations.connectionHealth.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.connectionHealth.list/output-schema",
    errors: declaredErrors("integrations.connectionHealth.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "integrations.connections.readiness.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsConnectionsReadinessGet",
    contractUri: "moreflow://operations/integrations.connections.readiness.get/contract",
    outputSchemaUri: "moreflow://operations/integrations.connections.readiness.get/output-schema",
    errors: declaredErrors("integrations.connections.readiness.get", [0,1,2,3,4,5,6,7,8,9,10,11,661])
  },
  "integrations.connections.recipes.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsConnectionsRecipesList",
    contractUri: "moreflow://operations/integrations.connections.recipes.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.connections.recipes.list/output-schema",
    errors: declaredErrors("integrations.connections.recipes.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "integrations.externalTools.automation.connections.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsExternalToolsAutomationConnectionsList",
    contractUri: "moreflow://operations/integrations.externalTools.automation.connections.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.automation.connections.list/output-schema",
    errors: declaredErrors("integrations.externalTools.automation.connections.list", [0,1,2,3,4,5,6,7,8,9,10,11,662])
  },
  "integrations.externalTools.automation.tools.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsExternalToolsAutomationToolsList",
    contractUri: "moreflow://operations/integrations.externalTools.automation.tools.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.automation.tools.list/output-schema",
    errors: declaredErrors("integrations.externalTools.automation.tools.list", [0,1,2,4,5,6,7,8,9,10,11,663,664,665])
  },
  "integrations.externalTools.connections.automationUse.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsConnectionsAutomationUseUpdate",
    contractUri: "moreflow://operations/integrations.externalTools.connections.automationUse.update/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.automationUse.update/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.automationUse.update", [0,1,2,4,5,6,13,14,7,8,9,10,11,663,666,667])
  },
  "integrations.externalTools.connections.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsConnectionsCreate",
    contractUri: "moreflow://operations/integrations.externalTools.connections.create/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.create/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.create", [0,1,2,4,5,6,13,14,7,8,9,10,11,668,669,670,671,672,673,674])
  },
  "integrations.externalTools.connections.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsConnectionsDelete",
    contractUri: "moreflow://operations/integrations.externalTools.connections.delete/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.delete/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.delete", [0,1,2,4,5,6,13,14,7,8,9,10,11,675,676])
  },
  "integrations.externalTools.connections.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsExternalToolsConnectionsList",
    contractUri: "moreflow://operations/integrations.externalTools.connections.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.list/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.list", [0,1,2,3,4,5,6,7,8,9,10,11,677])
  },
  "integrations.externalTools.connections.preview": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsExternalToolsConnectionsPreview",
    contractUri: "moreflow://operations/integrations.externalTools.connections.preview/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.preview/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.preview", [0,1,2,3,4,5,6,7,8,9,10,11,678])
  },
  "integrations.externalTools.connections.status.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsConnectionsStatusUpdate",
    contractUri: "moreflow://operations/integrations.externalTools.connections.status.update/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.status.update/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.status.update", [0,1,2,4,5,6,13,14,7,8,9,10,11,663,679,680,681])
  },
  "integrations.externalTools.connections.test": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsConnectionsTest",
    contractUri: "moreflow://operations/integrations.externalTools.connections.test/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.test/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.test", [0,1,2,4,5,6,13,14,7,8,9,10,11,663,682,683,684,685,686,687,688])
  },
  "integrations.externalTools.connections.tools.import": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsConnectionsToolsImport",
    contractUri: "moreflow://operations/integrations.externalTools.connections.tools.import/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.tools.import/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.tools.import", [0,1,2,4,5,6,13,14,7,8,9,10,11,663,689,690,691,685,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710])
  },
  "integrations.externalTools.connections.tools.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsExternalToolsConnectionsToolsList",
    contractUri: "moreflow://operations/integrations.externalTools.connections.tools.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.tools.list/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.tools.list", [0,1,2,4,5,6,7,8,9,10,11,663,711])
  },
  "integrations.externalTools.connections.tools.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsConnectionsToolsUpdate",
    contractUri: "moreflow://operations/integrations.externalTools.connections.tools.update/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.tools.update/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.tools.update", [0,1,2,4,5,6,13,14,7,8,9,10,11,663])
  },
  "integrations.externalTools.connections.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsConnectionsUpdate",
    contractUri: "moreflow://operations/integrations.externalTools.connections.update/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.connections.update/output-schema",
    errors: declaredErrors("integrations.externalTools.connections.update", [0,1,2,4,5,6,13,14,7,8,9,10,11,663,712,683,684,685,713,714,688])
  },
  "integrations.externalTools.grants.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsGrantsCreate",
    contractUri: "moreflow://operations/integrations.externalTools.grants.create/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.grants.create/output-schema",
    errors: declaredErrors("integrations.externalTools.grants.create", [0,1,2,4,5,6,13,14,7,8,9,10,11,663,715,716])
  },
  "integrations.externalTools.grants.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsGrantsDelete",
    contractUri: "moreflow://operations/integrations.externalTools.grants.delete/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.grants.delete/output-schema",
    errors: declaredErrors("integrations.externalTools.grants.delete", [0,1,2,4,5,6,13,14,7,8,9,10,11,717])
  },
  "integrations.externalTools.oauth.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsOauthCreate",
    contractUri: "moreflow://operations/integrations.externalTools.oauth.create/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.oauth.create/output-schema",
    errors: declaredErrors("integrations.externalTools.oauth.create", [0,1,2,4,5,6,13,14,7,8,9,10,11,718,719,720,721,722,723,724,725,726,727,728,729,730])
  },
  "integrations.externalTools.oauth.preview": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsExternalToolsOauthPreview",
    contractUri: "moreflow://operations/integrations.externalTools.oauth.preview/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.oauth.preview/output-schema",
    errors: declaredErrors("integrations.externalTools.oauth.preview", [0,1,2,3,4,5,6,7,8,9,10,11,718,719,720,721,722])
  },
  "integrations.externalTools.openApi.connections.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsOpenApiConnectionsCreate",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.connections.create/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.connections.create/output-schema",
    errors: declaredErrors("integrations.externalTools.openApi.connections.create", [0,1,2,4,5,6,13,14,7,8,9,10,11,731,732,733,734,735,736,737,738,739,740,741,742,743,744,697,745,746,747,748,749,750,751,752,753,754,755,756,757,663,758,759,760,761,762])
  },
  "integrations.externalTools.openApi.endpoints.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsExternalToolsOpenApiEndpointsList",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.endpoints.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.endpoints.list/output-schema",
    errors: declaredErrors("integrations.externalTools.openApi.endpoints.list", [0,1,2,4,5,6,7,8,9,10,11,731,732,733,734,735,736,737,763,739,740,764,765,766,744,697,745,767,768,769,770,771,772,773,774,775,776,777,778,663,758,779,780])
  },
  "integrations.externalTools.openApi.specs.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsExternalToolsOpenApiSpecsGet",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.specs.get/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.specs.get/output-schema",
    errors: declaredErrors("integrations.externalTools.openApi.specs.get", [0,1,2,4,5,6,7,8,9,10,11,663,758,779])
  },
  "integrations.externalTools.openApi.specs.import": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsOpenApiSpecsImport",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.specs.import/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.specs.import/output-schema",
    errors: declaredErrors("integrations.externalTools.openApi.specs.import", [0,1,2,4,5,6,13,14,7,8,9,10,11,731,732,733,734,735,736,737,781,739,740,782,783,784,744,697,745,785,786,787,788,789,790,791,792,793,794,795,796,663,758,779,797,798,762])
  },
  "integrations.externalTools.openApi.specs.preview": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsExternalToolsOpenApiSpecsPreview",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.specs.preview/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.specs.preview/output-schema",
    errors: declaredErrors("integrations.externalTools.openApi.specs.preview", [0,1,2,4,5,6,7,8,9,10,11,799,800,801,802,803,804,805,806,807])
  },
  "integrations.externalTools.openApi.specs.propose": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsOpenApiSpecsPropose",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.specs.propose/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.specs.propose/output-schema",
    errors: declaredErrors("integrations.externalTools.openApi.specs.propose", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,808,809,810,811,812,813,814,815,816,817,818,819])
  },
  "integrations.externalTools.openApi.specs.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsOpenApiSpecsUpdate",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.specs.update/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.specs.update/output-schema",
    errors: declaredErrors("integrations.externalTools.openApi.specs.update", [0,1,2,4,5,6,13,14,7,8,9,10,11,731,732,733,734,735,736,737,763,739,740,782,783,784,744,697,745,785,786,787,788,789,790,791,792,793,794,795,796,663,758,779,820,821])
  },
};

export interface IntegrationsModuleClient {
  /**
   * Integrations Catalog List.
   *
   * Returns one entry per native app (Stripe, PayPal, Google Ads, Meta Ads, TikTok, WhatsApp,
   * outreach tools, ...) with its stored connection state and credential health, and
   * capabilities.canManage, which says whether the caller may connect or disconnect integrations.
   * Pass `slugs` to limit it to the apps a task needs. It reads stored state only; verify a live
   * connection with integrations.connections.readiness.get, and list setup recipes with
   * integrations.connections.recipes.list.
   *
   * Operation `integrations.catalog.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("integrations.catalog.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `integrations.catalog.list`.
   *
   * @example List all integrations
   * ```ts
   * await moreflow.integrationsCatalogList({});
   * ```
   *
   * @example Check the ad platforms
   * ```ts
   * await moreflow.integrationsCatalogList({
   *   slugs: [
   *     "google_ads",
   *     "meta_ads"
   *   ]
   * });
   * ```
   *
   * @example List integration catalog
   * ```ts
   * await moreflow.integrationsCatalogList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsCatalogList(
    input?: IntegrationsContractMap["integrations.catalog.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.catalog.list"]['output']>;

  /**
   * Integrations Connection Health List.
   *
   * Returns every integration and inbound mailbox in one page with status (healthy, degraded,
   * reconnect_required, failing, unknown), last successful sync, consecutive failures, the reason,
   * and a `recovery` {operation, args} to call; outreach connections add webhook and write-back
   * details. capabilities.canManage says whether the caller may run the repairs. Read-only, active
   * members only.
   *
   * Operation `integrations.connectionHealth.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("integrations.connectionHealth.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `integrations.connectionHealth.list`.
   *
   * @example Read connection health
   * ```ts
   * await moreflow.integrationsConnectionHealthList({});
   * ```
   *
   * @example List integration connection health
   * ```ts
   * await moreflow.integrationsConnectionHealthList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsConnectionHealthList(
    input?: IntegrationsContractMap["integrations.connectionHealth.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.connectionHealth.list"]['output']>;

  /**
   * Connections Readiness Get.
   *
   * Verifies the stored connection of `recipeId` for one of its `capability` values with one
   * harmless provider read and returns usable, status (ready, insufficient_scope, expired,
   * resource_required, disconnected, ...), missing scopes, and a recovery action. Pass
   * `connectionId` to pick a specific connection and `resourceId` when the recipe needs a resource.
   * Get recipe ids and capabilities from integrations.connections.recipes.list.
   *
   * Operation `integrations.connections.readiness.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONNECTION_RECIPE_NOT_FOUND`: The reviewed connection recipe was not found. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Check Google Ads readiness
   * ```ts
   * await moreflow.integrationsConnectionsReadinessGet({
   *   recipeId: "google_ads",
   *   capability: "marketing.google_ads"
   * });
   * ```
   *
   * @example Check WordPress publishing
   * ```ts
   * await moreflow.integrationsConnectionsReadinessGet({
   *   recipeId: "wordpress",
   *   capability: "website.publish",
   *   resourceId: "https://coaching-mueller.de"
   * });
   * ```
   *
   * @example Check integration readiness
   * ```ts
   * await moreflow.integrationsConnectionsReadinessGet({
   *   recipeId: "wordpress",
   *   capability: "website.publish"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsConnectionsReadinessGet(
    input: IntegrationsContractMap["integrations.connections.readiness.get"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.connections.readiness.get"]['output']>;

  /**
   * Connections Recipes List.
   *
   * Returns every curated recipe (provider ids, capabilities, required scopes, resource, setup,
   * repair, and verify actions) plus `statuses` derived from stored connections only; it contacts no
   * provider. Check one capability live with integrations.connections.readiness.get.
   *
   * Operation `integrations.connections.recipes.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("integrations.connections.recipes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `integrations.connections.recipes.list`.
   *
   * @example List connection recipes
   * ```ts
   * await moreflow.integrationsConnectionsRecipesList({});
   * ```
   *
   * @example List integration connection recipes
   * ```ts
   * await moreflow.integrationsConnectionsRecipesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsConnectionsRecipesList(
    input?: IntegrationsContractMap["integrations.connections.recipes.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.connections.recipes.list"]['output']>;

  /**
   * Automation Connections List.
   *
   * List the connected apps automations may call: connected, shared, and allowed for automations.
   *
   * Operation `integrations.externalTools.automation.connections.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("integrations.externalTools.automation.connections.list", input)`
   * walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The connection cursor is malformed or expired. Recovery:
   *   `integrations.externalTools.connections.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.integrationsExternalToolsAutomationConnectionsList({
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsAutomationConnectionsList(
    input?: IntegrationsContractMap["integrations.externalTools.automation.connections.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.automation.connections.list"]['output']>;

  /**
   * Automation Tools List.
   *
   * List the reviewed tools of one connection an automation may call now, each as the step to pin.
   *
   * Operation `integrations.externalTools.automation.tools.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("integrations.externalTools.automation.tools.list", input)` walks
   * every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_AUTOMATION_USE_FORBIDDEN`: The connection is not connected, not shared, or not
   *   allowed for automations. Recovery: `integrations.externalTools.connections.list`.
   * - `INVALID_CURSOR`: The tool cursor is malformed or expired. Recovery:
   *   `integrations.externalTools.connections.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.integrationsExternalToolsAutomationToolsList({
   *   connectionId: "a1b2c3d4-e5f6-4a7b-8c9d-000000000105",
   *   readOnly: true,
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsAutomationToolsList(
    input: IntegrationsContractMap["integrations.externalTools.automation.tools.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.automation.tools.list"]['output']>;

  /**
   * With automationUseAllowed true, automations of the account may call this connection’s tools
   * whose policy is allow_automatically without a signed-in member; false stops them before their
   * next call. Only a shared connection can be lent to automations, and only an integration manager
   * decides it (the canManageAutomationUse capability of
   * integrations.externalTools.connections.list).
   *
   * Operation `integrations.externalTools.connections.automationUse.update` (mutation, stable,
   * contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_SHARING_NOT_ENABLED`: Automations can use only a shared connection. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CONNECTION_CONFLICT`: The connection revision changed during the update.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Let automations use a shared connection
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsAutomationUseUpdate({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c",
   *   automationUseAllowed: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsAutomationUseUpdate(
    input: IntegrationsContractMap["integrations.externalTools.connections.automationUse.update"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.automationUse.update"]['output']>;

  /**
   * Validates that the endpoint is a public HTTPS destination, stores the credential (bearer token
   * or secret headers) in the encrypted provider credential store, and creates the connection with
   * an empty catalog; import its tools with integrations.externalTools.connections.tools.import. A
   * reconnect (connectionId) must keep the reviewed endpoint and authentication mode. OAuth servers
   * are authorized through integrations.externalTools.oauth.create; OpenAPI connections use
   * integrations.externalTools.openApi.connections.create. Integration managers only.
   *
   * Operation `integrations.externalTools.connections.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_ENDPOINT_UNSAFE`: The endpoint is not a permitted public HTTPS destination.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_ENDPOINT_CHANGED`: Reactivation names a different endpoint than the reviewed
   *   connection. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_AUTH_MODE_MISMATCH`: Credentials or the reactivation authentication mode differ
   *   from the reviewed mode. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CREDENTIAL_REQUIRED`: The selected authentication mode requires a credential.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CONNECTION_CONFLICT`: The connection revision changed during activation.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_ACTIVATION_FAILED`: Remote inspection or activation persistence failed. Recovery:
   *   `integrations.externalTools.connections.list`.
   *
   * @example Connect an MCP server that uses a bearer token
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsCreate({
   *   endpointUrl: "https://mcp.beispiel-kalender.de/mcp",
   *   displayName: "Beispiel Kalender",
   *   authMode: "bearer",
   *   ownershipMode: "shared",
   *   backgroundUseAllowed: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsCreate(
    input: IntegrationsContractMap["integrations.externalTools.connections.create"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.create"]['output']>;

  /**
   * Revokes the OAuth token at the provider when it publishes a revocation endpoint (best effort; a
   * provider failure never blocks the delete), revokes the stored credential, and permanently
   * removes the connection with its catalog revisions and tools, its OpenAPI spec, its OAuth client,
   * its grants and its open OAuth attempts. Flow no longer offers its tools. A connection that an
   * automation still calls or polls is not deleted: the error lists those automations; pick another
   * connection in them or remove the step, then delete. Any status can be deleted. Callers who
   * manage the connection only (its owner or an integration manager).
   *
   * Operation `integrations.externalTools.connections.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_CONNECTION_IN_USE`: An automation still calls the connection in an external tool
   *   step or polls it in an API polling trigger; details.automations lists them. Pick another
   *   connection there or remove the step, then delete. Recovery: `automations.list`.
   *
   * @example Delete a connection that is no longer needed
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsDelete({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsDelete(
    input: IntegrationsContractMap["integrations.externalTools.connections.delete"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.delete"]['output']>;

  /**
   * Returns connections the caller owns, manages, or was granted, oldest first, one page at a time.
   * Each item carries the caller’s capabilities (use, manage, sharing, background and automation
   * use) and catalog counts (tools, enabled tools, tools waiting for review). Credentials are never
   * returned.
   *
   * Operation `integrations.externalTools.connections.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("integrations.externalTools.connections.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The connection cursor is malformed or expired. Recovery:
   *   `integrations.externalTools.connections.list`.
   *
   * @example List the connected MCP servers
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsList(
    input?: IntegrationsContractMap["integrations.externalTools.connections.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.list"]['output']>;

  /**
   * Sends an MCP initialize handshake to the HTTPS endpoint without credentials and reports what the
   * server advertises. Nothing is stored. Integration managers only. A server that needs OAuth is
   * inspected with integrations.externalTools.oauth.preview.
   *
   * Operation `integrations.externalTools.connections.preview` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_INSPECTION_FAILED`: The remote endpoint cannot be inspected. Recovery:
   *   `integrations.externalTools.connections.list`.
   *
   * @example Inspect an MCP server before connecting it
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsPreview({
   *   endpointUrl: "https://mcp.beispiel-kalender.de/mcp"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsPreview(
    input: IntegrationsContractMap["integrations.externalTools.connections.preview"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.preview"]['output']>;

  /**
   * paused stops Flow and automations from calling the connection’s tools until it is resumed with
   * connected. disconnected revokes the OAuth token at the provider when possible, deletes the
   * stored credential and cannot be undone by this operation; reconnect it with
   * integrations.externalTools.connections.create or integrations.externalTools.oauth.create. A
   * connection that needs reauthorization cannot be resumed. Callers who manage the connection only.
   *
   * Operation `integrations.externalTools.connections.status.update` (mutation, stable, contract
   * v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_CONNECTION_DISCONNECTED`: A disconnected connection must be reactivated.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_REAUTH_REQUIRED`: A connection requiring reauthorization cannot be resumed.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CONNECTION_CONFLICT`: The connection revision changed during the state update.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Pause a connection
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsStatusUpdate({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsStatusUpdate(
    input: IntegrationsContractMap["integrations.externalTools.connections.status.update"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.status.update"]['output']>;

  /**
   * An MCP connection must answer an initialize handshake with its stored credential; an OpenAPI
   * connection’s base URL must still be a permitted public HTTPS address (no request is sent to the
   * API, since any endpoint may change data). Success records lastSuccessAt; a failure records
   * lastErrorCode and returns a navigational error. The connection must be connected. Callers who
   * manage the connection only.
   *
   * Operation `integrations.externalTools.connections.test` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_CONNECTION_NOT_CONNECTED`: Health checks require a connected server. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CREDENTIAL_MISSING`: The connection has no usable credentials. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_RECONNECT_REQUIRED`: The OAuth grant requires reauthorization. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_REFRESH_FAILED`: OAuth token refresh failed. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CONNECTION_CONFLICT`: The connection changed before the health result was
   *   recorded. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_HEALTH_CHECK_FAILED`: Remote inspection failed. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_PAGE_TOO_LARGE`: The remote server tool page exceeds the supported size.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Check that a connection still answers
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsTest({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsTest(
    input: IntegrationsContractMap["integrations.externalTools.connections.test"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.test"]['output']>;

  /**
   * Reads every tools/list page of the server (at most 20 pages and 1,000 tools) with the stored
   * credential and plans a new catalog revision through the shared review: the first import offers
   * every tool as ask_before_use pending review, a later new tool or a tool whose schema,
   * description or annotations changed is disabled until reviewed, and a tool the server no longer
   * lists is marked removed. Review with integrations.externalTools.connections.tools.update.
   * OpenAPI connections refresh with integrations.externalTools.openApi.specs.import instead.
   * Callers who manage the connection only.
   *
   * Operation `integrations.externalTools.connections.tools.import` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_CONNECTION_NOT_CONNECTED`: Refreshing tools requires a connected server.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CREDENTIAL_MISSING`: The reviewed connection has no usable credentials. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_RECONNECT_REQUIRED`: The OAuth grant must be reauthorized. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_REFRESH_FAILED`: OAuth token refresh failed. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_CURSOR_INVALID`: The remote catalog repeated a page cursor. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_TOO_LARGE`: The remote catalog exceeds the supported tool or page limit.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CONNECTION_CONFLICT`: The connection revision changed during refresh. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_REFRESH_FAILED`: The remote catalog cannot be read or persisted.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL`: The remote catalog renames a tool onto the name
   *   of another existing tool. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_REVISION_INVALID`: The stored catalog revision is not a safe non-negative
   *   integer. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH`: The catalog page belongs to a different connection or
   *   refresh than the one being updated. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_DUPLICATE_TOOL_NAME`: The remote catalog lists two tools with the same name.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_PAGE_INVALID`: A remote catalog page does not contain an array of tools.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD`: A remote tool inputSchema uses a JSON Schema keyword
   *   with an invalid value. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_JSON`: A remote tool inputSchema is not serializable JSON. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_OBJECT`: A remote tool inputSchema is not a JSON object schema.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_SCHEMA_REQUIRED`: A remote tool has no inputSchema. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX`: A remote tool inputSchema has more nodes than supported.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_DEEP`: A remote tool inputSchema is nested too deeply. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_LARGE`: A remote tool inputSchema exceeds the supported size.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_SCHEMA_UNSUPPORTED`: A remote tool inputSchema uses an unsupported JSON Schema
   *   feature. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_DESCRIPTION_INVALID`: A remote tool description is not a string or null, or is
   *   too long. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_NAME_INVALID`: A remote tool name is empty, too long or uses unsupported
   *   characters. Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Refresh the tool catalog of an MCP server
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsToolsImport({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsToolsImport(
    input: IntegrationsContractMap["integrations.externalTools.connections.tools.import"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.import"]['output']>;

  /**
   * Returns the tools of the connection’s current catalog revision (or the given catalogRevision),
   * one page at a time: remote name, description, input and output JSON Schemas, annotations, the
   * request mapping of OpenAPI entries, the use policy, and whether the tool waits for review.
   * Callers who may use or manage the connection.
   *
   * Operation `integrations.externalTools.connections.tools.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("integrations.externalTools.connections.tools.list", input)` walks
   * every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The catalog cursor is malformed or expired. Recovery:
   *   `integrations.externalTools.connections.list`.
   *
   * @example List the reviewed tools of a connection
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsToolsList({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsToolsList(
    input: IntegrationsContractMap["integrations.externalTools.connections.tools.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.list"]['output']>;

  /**
   * Sets the policy of the listed toolIds (or of every tool of the current catalog revision when
   * toolIds is omitted) and marks them reviewed. ask_before_use makes Flow ask the user before each
   * call; allow_automatically lets Flow, and automations of a connection allowed for automation use,
   * call the tool without asking. Callers who manage the connection only.
   *
   * Operation `integrations.externalTools.connections.tools.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * @example Ask before each use of one tool
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsToolsUpdate({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c",
   *   policy: "ask_before_use",
   *   toolIds: [
   *     "external-tool:3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c:list_free_slots"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsToolsUpdate(
    input: IntegrationsContractMap["integrations.externalTools.connections.tools.update"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.update"]['output']>;

  /**
   * Checks the connection the same way as integrations.externalTools.connections.test and, on
   * success, sets it connected again. A failed check marks it reauth_required. A disconnected
   * connection has no credential left and needs a fresh authorization
   * (integrations.externalTools.oauth.create or integrations.externalTools.connections.create).
   * Callers who manage the connection only.
   *
   * Operation `integrations.externalTools.connections.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_RECONNECT_REQUIRED`: A disconnected connection requires a new authorization.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CREDENTIAL_MISSING`: The connection has no usable credentials. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_RECONNECT_REQUIRED`: The OAuth grant requires reauthorization. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_REFRESH_FAILED`: OAuth token refresh failed. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CONNECTION_CONFLICT`: The connection changed during reconnect. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_RECONNECT_FAILED`: Remote inspection failed during reconnect. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_PAGE_TOO_LARGE`: The remote server tool page exceeds the supported size.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Reconnect a connection that needs reauthorization
   * ```ts
   * await moreflow.integrationsExternalToolsConnectionsUpdate({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsConnectionsUpdate(
    input: IntegrationsContractMap["integrations.externalTools.connections.update"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.update"]['output']>;

  /**
   * Creates or updates the member’s grant on a shared connection: canUse lets their Flow sessions
   * call its reviewed tools, canUseInBackground also allows unattended runs, expiresAt ends the
   * grant automatically. The grantee must be an active member and not the owner. Callers who may
   * manage sharing of the connection only; the connection must use shared ownership.
   *
   * Operation `integrations.externalTools.grants.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_SHARING_NOT_ENABLED`: Sharing is available only on a shared connection. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_GRANT_INVALID`: The owner already has access and cannot receive a separate grant.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Let a team member use a shared connection
   * ```ts
   * await moreflow.integrationsExternalToolsGrantsCreate({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c",
   *   granteeUserId: "5f607182-93a4-4b5c-9d6e-7f8091a2b3c4",
   *   canUse: true,
   *   canUseInBackground: false,
   *   expiresAt: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsGrantsCreate(
    input: IntegrationsContractMap["integrations.externalTools.grants.create"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.grants.create"]['output']>;

  /**
   * Marks the grant revoked (revokedAt) so the member can no longer use the connection, in Flow
   * sessions or background runs. The revoked grant is returned. Callers who may manage sharing of
   * the connection only.
   *
   * Operation `integrations.externalTools.grants.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * @example Revoke a team member's access
   * ```ts
   * await moreflow.integrationsExternalToolsGrantsDelete({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c",
   *   grantId: "60718293-a4b5-4c6d-8e7f-8091a2b3c4d5"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsGrantsDelete(
    input: IntegrationsContractMap["integrations.externalTools.grants.delete"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.grants.delete"]['output']>;

  /**
   * A new MCP server passes the metadata from integrations.externalTools.oauth.preview, which is
   * checked against fresh discovery, and a client strategy (client metadata document, pre-registered
   * client id, or dynamic registration). A reconnect passes only connectionId and reuses the stored
   * client; an OpenAPI connection with the authorization code flow is authorized the same way.
   * Returns a short-lived PKCE attempt with authorizationUrl; the provider redirects to the moreflow
   * callback, which stores the tokens and connects the connection. returnUrl sends a mobile app back
   * to its deep link. Integration managers only.
   *
   * Operation `integrations.externalTools.oauth.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_OAUTH_DISCOVERY_FAILED`: OAuth metadata documents cannot be retrieved. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_METADATA_INVALID`: OAuth metadata documents are malformed or omit required
   *   fields. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_RESOURCE_MISMATCH`: The discovered resource differs from the requested MCP
   *   endpoint. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_ISSUER_MISMATCH`: The discovered authorization server issuer does not match
   *   its metadata. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_UNSUPPORTED`: The server does not support the required OAuth discovery or
   *   PKCE contract. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_METADATA_MISMATCH`: OAuth metadata changed since it was inspected.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_SETUP_REQUIRED`: The selected client strategy requires OAuth client setup.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_REGISTRATION_FAILED`: Dynamic OAuth client registration failed. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_ATTEMPT_INVALID`: The authorization attempt binding is invalid. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_REDIRECT_MISMATCH`: The callback URL does not match the authorized
   *   redirect. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_BEGIN_FAILED`: Authorization setup could not be persisted or prepared.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_CALLBACK_INVALID`: The authorization state or callback binding is
   *   malformed; start authorization again. Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Start the authorization of a new MCP server
   * ```ts
   * await moreflow.integrationsExternalToolsOauthCreate({
   *   endpointUrl: "https://mcp.beispiel-kalender.de/mcp",
   *   issuer: "https://auth.beispiel-kalender.de",
   *   resourceUri: "https://mcp.beispiel-kalender.de/mcp",
   *   authorizationEndpoint: "https://auth.beispiel-kalender.de/authorize",
   *   tokenEndpoint: "https://auth.beispiel-kalender.de/token",
   *   revocationEndpoint: "https://auth.beispiel-kalender.de/revoke",
   *   registrationEndpoint: "https://auth.beispiel-kalender.de/register",
   *   clientStrategy: "dynamic_registration",
   *   clientName: "moreflow",
   *   scopes: [
   *     "calendar.read"
   *   ]
   * });
   * ```
   *
   * @example Reauthorize an existing connection
   * ```ts
   * await moreflow.integrationsExternalToolsOauthCreate({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsOauthCreate(
    input?: IntegrationsContractMap["integrations.externalTools.oauth.create"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.oauth.create"]['output']>;

  /**
   * Reads the server’s protected resource metadata and its authorization server metadata (RFC 9728,
   * RFC 8414) and returns the issuer, endpoints, supported scopes, PKCE methods and client
   * registration options. Nothing is stored. Pass the result to
   * integrations.externalTools.oauth.create. Integration managers only.
   *
   * Operation `integrations.externalTools.oauth.preview` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_OAUTH_DISCOVERY_FAILED`: OAuth metadata documents cannot be retrieved. Recovery:
   *   `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_METADATA_INVALID`: OAuth metadata documents are malformed or omit required
   *   fields. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_RESOURCE_MISMATCH`: The discovered resource differs from the requested MCP
   *   endpoint. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_ISSUER_MISMATCH`: The discovered authorization server issuer does not match
   *   its metadata. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OAUTH_UNSUPPORTED`: The server does not support the required OAuth discovery or
   *   PKCE contract. Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Discover the OAuth metadata of an MCP server
   * ```ts
   * await moreflow.integrationsExternalToolsOauthPreview({
   *   endpointUrl: "https://mcp.beispiel-kalender.de/mcp"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsOauthPreview(
    input: IntegrationsContractMap["integrations.externalTools.oauth.preview"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.oauth.preview"]['output']>;

  /**
   * Imports the spec (on a reconnect without `source`, the stored spec is reused as imported), binds
   * the chosen base URL (HTTPS, public address) and security scheme, stores the credential in the
   * encrypted provider credential store, and plans the catalog of the selected endpoints (at most
   * 100) through the shared review: new entries need review before Flow can use them, and a changed
   * path, method, server or schema sends an entry back to review. Bearer tokens, HTTP Basic
   * credentials, API keys sent in a header or the query, and OAuth 2 are supported. An OAuth 2
   * scheme takes a pre-registered client: with the client credentials flow the connection obtains
   * its token on first use (check it with integrations.externalTools.connections.test); with the
   * authorization code flow it stays `pending_auth` until a person consents through
   * integrations.externalTools.oauth.create { connectionId }.
   *
   * Operation `integrations.externalTools.openApi.connections.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID`: The spec is not valid JSON or YAML, has no paths, or
   *   the source URL is not HTTPS. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE`: The spec exceeds the 10 MiB import limit. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED`: The document is neither Swagger 2.0 nor OpenAPI 3.0
   *   / 3.1. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL`: The spec references another document; bundle it into
   *   one file. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID`: An internal $ref points to nothing or to itself.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS`: The spec describes more than 2,000 operations.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE`: The spec URL is not a permitted public HTTPS address.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE`: The spec URL could not be downloaded (network
   *   failure, timeout or an HTTP error status). Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNKNOWN`: The spec declares no security scheme with the
   *   given name. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNSUPPORTED`: The scheme needs OpenID Connect, an OAuth 2
   *   implicit or password flow, cookies or mutual TLS, which a connection cannot use. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNKNOWN`: A selected endpoint name is not in the spec. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNSUPPORTED`: A selected endpoint cannot become a catalog entry,
   *   or more than 100 are selected. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_CATALOG_TOO_LARGE`: The selection holds more entries than one catalog revision
   *   allows. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL`: The stored catalog holds two entries with the
   *   same name. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_REVISION_INVALID`: The stored catalog revision is not a safe non-negative
   *   integer. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH`: A stored catalog entry belongs to another connection.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_DUPLICATE_TOOL_NAME`: Two selected endpoints lower to the same name. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_PAGE_INVALID`: The lowered selection is not a list of entries. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_NAME_INVALID`: An endpoint name is empty or longer than 256 characters. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_DESCRIPTION_INVALID`: An endpoint description is longer than the catalog allows.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_SCHEMA_REQUIRED`: A lowered endpoint has no input schema. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_OBJECT`: A lowered endpoint schema is not a JSON object. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_JSON`: A lowered endpoint schema is not serializable JSON. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD`: A lowered endpoint schema uses a keyword with an invalid
   *   value. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_SCHEMA_UNSUPPORTED`: A lowered endpoint schema uses an unsupported JSON Schema
   *   feature. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX`: A lowered endpoint schema has more nodes than the catalog
   *   allows. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_DEEP`: A lowered endpoint schema is nested too deeply. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_LARGE`: A lowered endpoint schema exceeds the catalog size limit.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_PROTOCOL_MISMATCH`: The connection is an MCP connection; OpenAPI operations apply
   *   only to OpenAPI connections. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OPENAPI_SERVER_UNSAFE`: The base URL, an endpoint's own server, or the token URL
   *   of the chosen OAuth 2 flow is not a permitted public HTTPS address. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_AUTH_MODE_MISMATCH`: The credential kind does not match the chosen security
   *   scheme. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_CREDENTIAL_REQUIRED`: The chosen security scheme needs a credential (the client
   *   credentials flow needs the client secret). Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_CONNECTION_CONFLICT`: The connection changed during the import; reload and retry.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Connect a public pet store API
   * ```ts
   * await moreflow.integrationsExternalToolsOpenApiConnectionsCreate({
   *   displayName: "Pet store",
   *   source: {
   *     kind: "url",
   *     url: "https://api.beispiel-coaching.de/openapi.json"
   *   },
   *   serverUrl: "https://api.beispiel-coaching.de/v1",
   *   securitySchemeName: null,
   *   selectedEndpoints: [
   *     "getPetById"
   *   ],
   *   ownershipMode: "personal",
   *   backgroundUseAllowed: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsOpenApiConnectionsCreate(
    input: IntegrationsContractMap["integrations.externalTools.openApi.connections.create"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.connections.create"]['output']>;

  /**
   * Pages through all operations of the stored spec (up to 2,000) in document order. `selected`
   * marks the enabled endpoints that form the active catalog; change them with
   * integrations.externalTools.openApi.specs.update.
   *
   * Operation `integrations.externalTools.openApi.endpoints.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("integrations.externalTools.openApi.endpoints.list", input)` walks
   * every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID`: The spec is not valid JSON or YAML, has no paths, or
   *   the source URL is not HTTPS. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE`: The spec exceeds the 10 MiB import limit. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED`: The document is neither Swagger 2.0 nor OpenAPI 3.0
   *   / 3.1. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL`: The spec references another document; bundle it into
   *   one file. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID`: An internal $ref points to nothing or to itself.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS`: The spec describes more than 2,000 operations.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE`: The spec URL is not a permitted public HTTPS address.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE`: The spec URL could not be downloaded (network
   *   failure, timeout or an HTTP error status). Recovery:
   *   `integrations.externalTools.openApi.specs.import`.
   * - `EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNKNOWN`: The spec declares no security scheme with the
   *   given name. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNSUPPORTED`: The scheme needs OpenID Connect, an OAuth 2
   *   implicit or password flow, cookies or mutual TLS, which a connection cannot use. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNKNOWN`: A selected endpoint name is not in the spec. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNSUPPORTED`: A selected endpoint cannot become a catalog entry,
   *   or more than 100 are selected. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_CATALOG_TOO_LARGE`: The selection holds more entries than one catalog revision
   *   allows. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL`: The stored catalog holds two entries with the
   *   same name. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_REVISION_INVALID`: The stored catalog revision is not a safe non-negative
   *   integer. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH`: A stored catalog entry belongs to another connection.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_DUPLICATE_TOOL_NAME`: Two selected endpoints lower to the same name. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_PAGE_INVALID`: The lowered selection is not a list of entries. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_NAME_INVALID`: An endpoint name is empty or longer than 256 characters. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_DESCRIPTION_INVALID`: An endpoint description is longer than the catalog allows.
   *   Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_REQUIRED`: A lowered endpoint has no input schema. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_OBJECT`: A lowered endpoint schema is not a JSON object. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_JSON`: A lowered endpoint schema is not serializable JSON. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD`: A lowered endpoint schema uses a keyword with an invalid
   *   value. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_UNSUPPORTED`: A lowered endpoint schema uses an unsupported JSON Schema
   *   feature. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX`: A lowered endpoint schema has more nodes than the catalog
   *   allows. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_DEEP`: A lowered endpoint schema is nested too deeply. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_LARGE`: A lowered endpoint schema exceeds the catalog size limit.
   *   Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_PROTOCOL_MISMATCH`: The connection is an MCP connection; OpenAPI operations apply
   *   only to OpenAPI connections. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OPENAPI_SPEC_MISSING`: The OpenAPI connection has no stored spec; reconnect it.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `INVALID_CURSOR`: The endpoint cursor is malformed or expired. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   *
   * @example List the endpoints of a connected API
   * ```ts
   * await moreflow.integrationsExternalToolsOpenApiEndpointsList({
   *   connectionId: "6f1c2b7e-3d4a-4e8b-9c1d-2a3b4c5d6e7f",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsOpenApiEndpointsList(
    input: IntegrationsContractMap["integrations.externalTools.openApi.endpoints.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.endpoints.list"]['output']>;

  /**
   * Returns the stored spec metadata of one OpenAPI connection. The document itself is not returned;
   * list its endpoints with integrations.externalTools.openApi.endpoints.list.
   *
   * Operation `integrations.externalTools.openApi.specs.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_PROTOCOL_MISMATCH`: The connection is an MCP connection; OpenAPI operations apply
   *   only to OpenAPI connections. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OPENAPI_SPEC_MISSING`: The OpenAPI connection has no stored spec; reconnect it.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Show the imported spec of a connection
   * ```ts
   * await moreflow.integrationsExternalToolsOpenApiSpecsGet({
   *   connectionId: "6f1c2b7e-3d4a-4e8b-9c1d-2a3b4c5d6e7f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsOpenApiSpecsGet(
    input: IntegrationsContractMap["integrations.externalTools.openApi.specs.get"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.get"]['output']>;

  /**
   * Downloads a URL spec again through the guarded outbound fetch (an uploaded spec is re-read from
   * storage), lowers the enabled endpoints again and plans a new catalog revision through the shared
   * review: a changed path, method, server or schema sends an entry back to review, and an endpoint
   * the spec no longer offers leaves the selection and the catalog. A failed download keeps the
   * current catalog.
   *
   * Operation `integrations.externalTools.openApi.specs.import` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID`: The spec is not valid JSON or YAML, has no paths, or
   *   the source URL is not HTTPS. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE`: The spec exceeds the 10 MiB import limit. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED`: The document is neither Swagger 2.0 nor OpenAPI 3.0
   *   / 3.1. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL`: The spec references another document; bundle it into
   *   one file. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID`: An internal $ref points to nothing or to itself.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS`: The spec describes more than 2,000 operations.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE`: The spec URL is not a permitted public HTTPS address.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE`: The spec URL could not be downloaded (network
   *   failure, timeout or an HTTP error status). Recovery:
   *   `integrations.externalTools.openApi.specs.import`.
   * - `EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNKNOWN`: The spec declares no security scheme with the
   *   given name. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNSUPPORTED`: The scheme needs OpenID Connect, an OAuth 2
   *   implicit or password flow, cookies or mutual TLS, which a connection cannot use. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNKNOWN`: A selected endpoint name is not in the spec. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNSUPPORTED`: A selected endpoint cannot become a catalog entry,
   *   or more than 100 are selected. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_CATALOG_TOO_LARGE`: The selection holds more entries than one catalog revision
   *   allows. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL`: The stored catalog holds two entries with the
   *   same name. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_REVISION_INVALID`: The stored catalog revision is not a safe non-negative
   *   integer. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH`: A stored catalog entry belongs to another connection.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_DUPLICATE_TOOL_NAME`: Two selected endpoints lower to the same name. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_PAGE_INVALID`: The lowered selection is not a list of entries. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_NAME_INVALID`: An endpoint name is empty or longer than 256 characters. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_DESCRIPTION_INVALID`: An endpoint description is longer than the catalog allows.
   *   Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_REQUIRED`: A lowered endpoint has no input schema. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_OBJECT`: A lowered endpoint schema is not a JSON object. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_JSON`: A lowered endpoint schema is not serializable JSON. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD`: A lowered endpoint schema uses a keyword with an invalid
   *   value. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_UNSUPPORTED`: A lowered endpoint schema uses an unsupported JSON Schema
   *   feature. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX`: A lowered endpoint schema has more nodes than the catalog
   *   allows. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_DEEP`: A lowered endpoint schema is nested too deeply. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_LARGE`: A lowered endpoint schema exceeds the catalog size limit.
   *   Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_PROTOCOL_MISMATCH`: The connection is an MCP connection; OpenAPI operations apply
   *   only to OpenAPI connections. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OPENAPI_SPEC_MISSING`: The OpenAPI connection has no stored spec; reconnect it.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CONNECTION_NOT_CONNECTED`: The connection is paused, disconnected or needs
   *   reauthorization. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OPENAPI_SERVER_UNSAFE`: An enabled endpoint now uses its own server, which is not
   *   a permitted public HTTPS address. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_CONNECTION_CONFLICT`: The connection changed during the import; reload and retry.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Import the spec of a connected API again
   * ```ts
   * await moreflow.integrationsExternalToolsOpenApiSpecsImport({
   *   connectionId: "6f1c2b7e-3d4a-4e8b-9c1d-2a3b4c5d6e7f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsOpenApiSpecsImport(
    input: IntegrationsContractMap["integrations.externalTools.openApi.specs.import"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.import"]['output']>;

  /**
   * Downloads the spec from an HTTPS URL (public addresses only, 20 s, 10 MiB), reads the uploaded
   * JSON/YAML text, or reads the spec stored on an OpenAPI connection (`stored`, for its reconnect),
   * resolves its internal $refs and lists up to 2,000 endpoints with risk hints and whether each can
   * be enabled. Nothing is stored. External $refs, more than 2,000 operations and unsupported
   * versions are refused with a navigational error.
   *
   * Operation `integrations.externalTools.openApi.specs.preview` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID`: The spec is not valid JSON or YAML, has no paths, or
   *   the source URL is not HTTPS. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE`: The spec exceeds the 10 MiB import limit. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED`: The document is neither Swagger 2.0 nor OpenAPI 3.0
   *   / 3.1. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL`: The spec references another document; bundle it into
   *   one file. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID`: An internal $ref points to nothing or to itself.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS`: The spec describes more than 2,000 operations.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE`: The spec URL is not a permitted public HTTPS address.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE`: The spec URL could not be downloaded (network
   *   failure, timeout or an HTTP error status). Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   *
   * @example Preview the endpoints of a pet store API
   * ```ts
   * await moreflow.integrationsExternalToolsOpenApiSpecsPreview({
   *   source: {
   *     kind: "url",
   *     url: "https://api.beispiel-coaching.de/openapi.json"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsOpenApiSpecsPreview(
    input: IntegrationsContractMap["integrations.externalTools.openApi.specs.preview"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.preview"]['output']>;

  /**
   * Reads up to 5 public HTTPS documentation pages (10 s and 5 MiB each, as readable text) and
   * pasted documentation, asks a model for an OpenAPI 3.1 document, and validates the candidate
   * exactly like integrations.externalTools.openApi.specs.preview: it must parse, fit the import
   * bounds, and keep only servers that are permitted public HTTPS base URLs. Nothing is stored or
   * connected: the result is a draft whose endpoints are all marked `ai_drafted`. Review and edit
   * it, then connect it with integrations.externalTools.openApi.connections.create (source kind
   * `document`). Spends AI credits; an API that publishes its own spec needs none (use
   * specs.preview).
   *
   * Operation `integrations.externalTools.openApi.specs.propose` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_OPENAPI_DRAFT_SOURCE_EMPTY`: No page URL or documentation text was given, or none
   *   of it had readable text (a page rendered by scripts); paste the documentation text. Recovery:
   *   `integrations.externalTools.openApi.specs.propose`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE`: A page URL is not a permitted public HTTPS address.
   *   Recovery: `integrations.externalTools.openApi.specs.propose`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE`: No documentation page could be downloaded (network
   *   failure, timeout or an HTTP error status). Recovery:
   *   `integrations.externalTools.openApi.specs.propose`.
   * - `EXTERNAL_TOOL_OPENAPI_DRAFT_INVALID`: The model's answer is no usable draft: no API described,
   *   no document, Swagger 2 instead of OpenAPI 3, no endpoints, or too large; details.reason names
   *   which. Recovery: `integrations.externalTools.openApi.specs.propose`.
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID`: The drafted document is not valid YAML or JSON, or has
   *   no paths. Recovery: `integrations.externalTools.openApi.specs.propose`.
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE`: The drafted document exceeds the spec size limit.
   *   Recovery: `integrations.externalTools.openApi.specs.propose`.
   * - `EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED`: The drafted document declares no supported OpenAPI
   *   version. Recovery: `integrations.externalTools.openApi.specs.propose`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL`: The drafted document references another document.
   *   Recovery: `integrations.externalTools.openApi.specs.propose`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID`: An internal $ref of the drafted document points to
   *   nothing or to itself. Recovery: `integrations.externalTools.openApi.specs.propose`.
   * - `EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS`: The drafted document describes more than 2,000
   *   operations. Recovery: `integrations.externalTools.openApi.specs.propose`.
   * - `AI_QUOTA_EXCEEDED`: The account has no AI usage left; top it up, or upload the API's own spec
   *   with specs.preview, which needs none. Recovery: `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: No drafting model is configured, or the model call failed or timed out.
   *   Recovery: `integrations.externalTools.openApi.specs.propose`.
   *
   * @example Draft a spec from a booking tool's API documentation
   * ```ts
   * await moreflow.integrationsExternalToolsOpenApiSpecsPropose({
   *   pageUrls: [
   *     "https://docs.beispiel-coaching.de/api"
   *   ],
   *   documentationText: null,
   *   apiName: "Beispiel Booking"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsOpenApiSpecsPropose(
    input?: IntegrationsContractMap["integrations.externalTools.openApi.specs.propose"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.propose"]['output']>;

  /**
   * Replaces the enabled endpoint set and re-plans the catalog from the stored spec without
   * downloading it again: added endpoints are disabled until reviewed, removed ones leave the
   * catalog, and unchanged ones keep their review. Download a newer spec with
   * integrations.externalTools.connections.tools.import.
   *
   * Operation `integrations.externalTools.openApi.specs.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID`: The spec is not valid JSON or YAML, has no paths, or
   *   the source URL is not HTTPS. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE`: The spec exceeds the 10 MiB import limit. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED`: The document is neither Swagger 2.0 nor OpenAPI 3.0
   *   / 3.1. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL`: The spec references another document; bundle it into
   *   one file. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID`: An internal $ref points to nothing or to itself.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS`: The spec describes more than 2,000 operations.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE`: The spec URL is not a permitted public HTTPS address.
   *   Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE`: The spec URL could not be downloaded (network
   *   failure, timeout or an HTTP error status). Recovery:
   *   `integrations.externalTools.openApi.specs.import`.
   * - `EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNKNOWN`: The spec declares no security scheme with the
   *   given name. Recovery: `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNSUPPORTED`: The scheme needs OpenID Connect, an OAuth 2
   *   implicit or password flow, cookies or mutual TLS, which a connection cannot use. Recovery:
   *   `integrations.externalTools.openApi.specs.preview`.
   * - `EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNKNOWN`: A selected endpoint name is not in the spec. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNSUPPORTED`: A selected endpoint cannot become a catalog entry,
   *   or more than 100 are selected. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_CATALOG_TOO_LARGE`: The selection holds more entries than one catalog revision
   *   allows. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL`: The stored catalog holds two entries with the
   *   same name. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_REVISION_INVALID`: The stored catalog revision is not a safe non-negative
   *   integer. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH`: A stored catalog entry belongs to another connection.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_DUPLICATE_TOOL_NAME`: Two selected endpoints lower to the same name. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_PAGE_INVALID`: The lowered selection is not a list of entries. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_NAME_INVALID`: An endpoint name is empty or longer than 256 characters. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_DESCRIPTION_INVALID`: An endpoint description is longer than the catalog allows.
   *   Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_REQUIRED`: A lowered endpoint has no input schema. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_OBJECT`: A lowered endpoint schema is not a JSON object. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_NOT_JSON`: A lowered endpoint schema is not serializable JSON. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD`: A lowered endpoint schema uses a keyword with an invalid
   *   value. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_UNSUPPORTED`: A lowered endpoint schema uses an unsupported JSON Schema
   *   feature. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX`: A lowered endpoint schema has more nodes than the catalog
   *   allows. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_DEEP`: A lowered endpoint schema is nested too deeply. Recovery:
   *   `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_SCHEMA_TOO_LARGE`: A lowered endpoint schema exceeds the catalog size limit.
   *   Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_PROTOCOL_MISMATCH`: The connection is an MCP connection; OpenAPI operations apply
   *   only to OpenAPI connections. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OPENAPI_SPEC_MISSING`: The OpenAPI connection has no stored spec; reconnect it.
   *   Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OPENAPI_SERVER_UNSAFE`: A selected endpoint's own server is not a permitted
   *   public HTTPS address. Recovery: `integrations.externalTools.openApi.endpoints.list`.
   * - `EXTERNAL_TOOL_CONNECTION_CONFLICT`: The connection changed during the update; reload and retry.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Enable two endpoints of a connected API
   * ```ts
   * await moreflow.integrationsExternalToolsOpenApiSpecsUpdate({
   *   connectionId: "6f1c2b7e-3d4a-4e8b-9c1d-2a3b4c5d6e7f",
   *   selectedEndpoints: [
   *     "getPetById",
   *     "listPets"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsExternalToolsOpenApiSpecsUpdate(
    input: IntegrationsContractMap["integrations.externalTools.openApi.specs.update"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.update"]['output']>;
}

export const integrationsMethodEntries: ReadonlyArray<readonly [method: string, operationId: IntegrationsOperationId]> = [
  ["integrationsCatalogList", "integrations.catalog.list"],
  ["integrationsConnectionHealthList", "integrations.connectionHealth.list"],
  ["integrationsConnectionsReadinessGet", "integrations.connections.readiness.get"],
  ["integrationsConnectionsRecipesList", "integrations.connections.recipes.list"],
  ["integrationsExternalToolsAutomationConnectionsList", "integrations.externalTools.automation.connections.list"],
  ["integrationsExternalToolsAutomationToolsList", "integrations.externalTools.automation.tools.list"],
  ["integrationsExternalToolsConnectionsAutomationUseUpdate", "integrations.externalTools.connections.automationUse.update"],
  ["integrationsExternalToolsConnectionsCreate", "integrations.externalTools.connections.create"],
  ["integrationsExternalToolsConnectionsDelete", "integrations.externalTools.connections.delete"],
  ["integrationsExternalToolsConnectionsList", "integrations.externalTools.connections.list"],
  ["integrationsExternalToolsConnectionsPreview", "integrations.externalTools.connections.preview"],
  ["integrationsExternalToolsConnectionsStatusUpdate", "integrations.externalTools.connections.status.update"],
  ["integrationsExternalToolsConnectionsTest", "integrations.externalTools.connections.test"],
  ["integrationsExternalToolsConnectionsToolsImport", "integrations.externalTools.connections.tools.import"],
  ["integrationsExternalToolsConnectionsToolsList", "integrations.externalTools.connections.tools.list"],
  ["integrationsExternalToolsConnectionsToolsUpdate", "integrations.externalTools.connections.tools.update"],
  ["integrationsExternalToolsConnectionsUpdate", "integrations.externalTools.connections.update"],
  ["integrationsExternalToolsGrantsCreate", "integrations.externalTools.grants.create"],
  ["integrationsExternalToolsGrantsDelete", "integrations.externalTools.grants.delete"],
  ["integrationsExternalToolsOauthCreate", "integrations.externalTools.oauth.create"],
  ["integrationsExternalToolsOauthPreview", "integrations.externalTools.oauth.preview"],
  ["integrationsExternalToolsOpenApiConnectionsCreate", "integrations.externalTools.openApi.connections.create"],
  ["integrationsExternalToolsOpenApiEndpointsList", "integrations.externalTools.openApi.endpoints.list"],
  ["integrationsExternalToolsOpenApiSpecsGet", "integrations.externalTools.openApi.specs.get"],
  ["integrationsExternalToolsOpenApiSpecsImport", "integrations.externalTools.openApi.specs.import"],
  ["integrationsExternalToolsOpenApiSpecsPreview", "integrations.externalTools.openApi.specs.preview"],
  ["integrationsExternalToolsOpenApiSpecsPropose", "integrations.externalTools.openApi.specs.propose"],
  ["integrationsExternalToolsOpenApiSpecsUpdate", "integrations.externalTools.openApi.specs.update"],
];

export function createIntegrationsModuleClient(invoker: OperationInvoker): IntegrationsModuleClient {
  return {
    integrationsCatalogList(input = {}, options) {
      return invoker.invokeOperation("integrations.catalog.list", input, options) as Promise<IntegrationsContractMap["integrations.catalog.list"]['output']>;
    },
    integrationsConnectionHealthList(input = {}, options) {
      return invoker.invokeOperation("integrations.connectionHealth.list", input, options) as Promise<IntegrationsContractMap["integrations.connectionHealth.list"]['output']>;
    },
    integrationsConnectionsReadinessGet(input, options) {
      return invoker.invokeOperation("integrations.connections.readiness.get", input, options) as Promise<IntegrationsContractMap["integrations.connections.readiness.get"]['output']>;
    },
    integrationsConnectionsRecipesList(input = {}, options) {
      return invoker.invokeOperation("integrations.connections.recipes.list", input, options) as Promise<IntegrationsContractMap["integrations.connections.recipes.list"]['output']>;
    },
    integrationsExternalToolsAutomationConnectionsList(input = {}, options) {
      return invoker.invokeOperation("integrations.externalTools.automation.connections.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.automation.connections.list"]['output']>;
    },
    integrationsExternalToolsAutomationToolsList(input, options) {
      return invoker.invokeOperation("integrations.externalTools.automation.tools.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.automation.tools.list"]['output']>;
    },
    integrationsExternalToolsConnectionsAutomationUseUpdate(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.automationUse.update", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.automationUse.update"]['output']>;
    },
    integrationsExternalToolsConnectionsCreate(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.create", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.create"]['output']>;
    },
    integrationsExternalToolsConnectionsDelete(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.delete", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.delete"]['output']>;
    },
    integrationsExternalToolsConnectionsList(input = {}, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.list"]['output']>;
    },
    integrationsExternalToolsConnectionsPreview(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.preview", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.preview"]['output']>;
    },
    integrationsExternalToolsConnectionsStatusUpdate(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.status.update", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.status.update"]['output']>;
    },
    integrationsExternalToolsConnectionsTest(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.test", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.test"]['output']>;
    },
    integrationsExternalToolsConnectionsToolsImport(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.tools.import", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.import"]['output']>;
    },
    integrationsExternalToolsConnectionsToolsList(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.tools.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.list"]['output']>;
    },
    integrationsExternalToolsConnectionsToolsUpdate(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.tools.update", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.update"]['output']>;
    },
    integrationsExternalToolsConnectionsUpdate(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.update", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.update"]['output']>;
    },
    integrationsExternalToolsGrantsCreate(input, options) {
      return invoker.invokeOperation("integrations.externalTools.grants.create", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.grants.create"]['output']>;
    },
    integrationsExternalToolsGrantsDelete(input, options) {
      return invoker.invokeOperation("integrations.externalTools.grants.delete", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.grants.delete"]['output']>;
    },
    integrationsExternalToolsOauthCreate(input = {}, options) {
      return invoker.invokeOperation("integrations.externalTools.oauth.create", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.oauth.create"]['output']>;
    },
    integrationsExternalToolsOauthPreview(input, options) {
      return invoker.invokeOperation("integrations.externalTools.oauth.preview", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.oauth.preview"]['output']>;
    },
    integrationsExternalToolsOpenApiConnectionsCreate(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.connections.create", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.connections.create"]['output']>;
    },
    integrationsExternalToolsOpenApiEndpointsList(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.endpoints.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.endpoints.list"]['output']>;
    },
    integrationsExternalToolsOpenApiSpecsGet(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.specs.get", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.get"]['output']>;
    },
    integrationsExternalToolsOpenApiSpecsImport(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.specs.import", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.import"]['output']>;
    },
    integrationsExternalToolsOpenApiSpecsPreview(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.specs.preview", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.preview"]['output']>;
    },
    integrationsExternalToolsOpenApiSpecsPropose(input = {}, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.specs.propose", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.propose"]['output']>;
    },
    integrationsExternalToolsOpenApiSpecsUpdate(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.specs.update", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.update"]['output']>;
    },
  };
}
