// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, CrmWorkspaceTemplatesExportOutputTool, IntegrationsExternalToolsConnectionsToolsImportOutput, IntegrationsExternalToolsConnectionsToolsImportOutputTools, IntegrationsExternalToolsOpenApiSpecsPreviewOutput, IntegrationsFahrplanClientsCreateOutputClient } from '../shared-types.generated.js';

export type IntegrationsContractMap = {
  "integrations.capabilities.get": {
    input: Record<string, never>;
    output: { id: "capabilities"; canManage: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "integrations.catalog.list": {
    input: { slugs?: Array<("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("bing_webmaster") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ slug: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("bing_webmaster") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane"); connected: boolean; problematic: boolean; problemReason: (("fahrplan_attention") | ("stripe_checkout_unavailable") | ("stripe_requirements_due")) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "integrations.connectionHealth.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ connectionId: string; provider: string; kind: ("integration") | ("mailbox"); address: (string) | (null); status: ("healthy") | ("degraded") | ("reconnect_required") | ("failing") | ("unknown"); lastSuccessfulSyncAt: (string) | (null); consecutiveFailures: number; reason: (string) | (null); recovery: ({ operation: string; args: Record<string, string>; }) | (null); outreach: ({ webhookState: ("active") | ("disabled") | ("missing"); webhookDisabledDetectedAt: (string) | (null); lastDeliveryAt: (string) | (null); lastVerifiedAt: (string) | (null); lastVerificationFailure: ({ code: string; message: string; occurredAt: string; }) | (null); lastWebhookFailure: ({ code: string; message: string; occurredAt: string; }) | (null); lastWriteBackFailure: ({ code: string; message: string; occurredAt: string; }) | (null); }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "integrations.connections.readiness.get": {
    input: { recipeId: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("bing_webmaster") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane") | ("content_instagram") | ("content_linkedin") | ("content_tiktok") | ("content_youtube") | ("content_google_analytics") | ("content_google_search_console") | ("external_mcp") | ("wordpress") | ("calendar") | ("mailbox"); capability: string; connectionId?: string | undefined; resourceId?: string | undefined; };
    output: { recipeId: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("bing_webmaster") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane") | ("content_instagram") | ("content_linkedin") | ("content_tiktok") | ("content_youtube") | ("content_google_analytics") | ("content_google_search_console") | ("external_mcp") | ("wordpress") | ("calendar") | ("mailbox"); capability: string; status: ("ready") | ("connected") | ("insufficient_scope") | ("expired") | ("disconnected") | ("resource_required") | ("catalog_changed") | ("account_mismatch") | ("forbidden") | ("unavailable"); usable: boolean; connectionId: (string) | (null); resourceId: (string) | (null); missingScopes: Array<string>; recovery: { kind: ("connect") | ("repair_scope") | ("reconnect") | ("select_resource") | ("refresh_catalog") | ("request_access") | ("verify") | ("retry"); operationId: string; }; verificationCode: (string) | (null); id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONNECTION_RECIPE_NOT_FOUND")>;
  };
  "integrations.connections.recipes.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("bing_webmaster") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane") | ("content_instagram") | ("content_linkedin") | ("content_tiktok") | ("content_youtube") | ("content_google_analytics") | ("content_google_search_console") | ("external_mcp") | ("wordpress") | ("calendar") | ("mailbox"); label: string; providerIds: Array<string>; capabilities: Array<string>; requiredScopes: Array<string>; resource: { kind: ("none") | ("account") | ("site") | ("social_profile") | ("mcp_server"); required: boolean; label: string; }; actions: { setup: { kind: ("connect") | ("oauth") | ("pair") | ("select_resource") | ("repair_scope") | ("reconnect") | ("advanced_setup"); operationId: (string) | (null); }; repair: { kind: ("connect") | ("oauth") | ("pair") | ("select_resource") | ("repair_scope") | ("reconnect") | ("advanced_setup"); operationId: (string) | (null); }; select: ({ operationId: string; }) | (null); verify: { operationId: string; }; }; advanced: boolean; family: ("native") | ("content_owned"); statuses: Array<{ recipeId: ("stripe") | ("paypal") | ("google_ads") | ("google_search_console") | ("bing_webmaster") | ("github") | ("meta_ads") | ("tiktok") | ("tiktok_ads") | ("openai_ads") | ("fahrplan") | ("learningsuite") | ("whatsapp") | ("instantly") | ("smartlead") | ("pitchlane") | ("content_instagram") | ("content_linkedin") | ("content_tiktok") | ("content_youtube") | ("content_google_analytics") | ("content_google_search_console") | ("external_mcp") | ("wordpress") | ("calendar") | ("mailbox"); capability: string; status: ("ready") | ("connected") | ("insufficient_scope") | ("expired") | ("disconnected") | ("resource_required") | ("catalog_changed") | ("account_mismatch") | ("forbidden") | ("unavailable"); usable: boolean; connectionId: (string) | (null); resourceId: (string) | (null); missingScopes: Array<string>; recovery: { kind: ("connect") | ("repair_scope") | ("reconnect") | ("select_resource") | ("refresh_catalog") | ("request_access") | ("verify") | ("retry"); operationId: string; }; verificationCode: (string) | (null); }>; }>; nextCursor: (string) | (null); };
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
  "integrations.externalTools.oauth.preview": {
    input: { endpointUrl: string; expectedResourceUri?: string | undefined; resourceMetadataUrl?: string | undefined; authorizationServer?: string | undefined; };
    output: { id: string; endpointUrl: string; endpointHost: string; resourceUri: string; resourceMetadataUrl: string; authorizationServer: string; authorizationMetadataUrl: string; metadata: { issuer: string; authorizationEndpoint: string; tokenEndpoint: string; revocationEndpoint: (string) | (null); registrationEndpoint: (string) | (null); clientIdMetadataDocumentSupported: boolean; authorizationResponseIssParameterSupported: boolean; codeChallengeMethodsSupported: Array<string>; scopesSupported: Array<string>; }; resourceScopesSupported: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OAUTH_DISCOVERY_FAILED") | ("EXTERNAL_TOOL_OAUTH_METADATA_INVALID") | ("EXTERNAL_TOOL_OAUTH_RESOURCE_MISMATCH") | ("EXTERNAL_TOOL_OAUTH_ISSUER_MISMATCH") | ("EXTERNAL_TOOL_OAUTH_UNSUPPORTED")>;
  };
  "integrations.externalTools.openApi.endpoints.list": {
    input: { connectionId: string; query?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ name: string; method: ("get") | ("put") | ("post") | ("delete") | ("options") | ("head") | ("patch") | ("trace"); pathTemplate: string; operationId: (string) | (null); summary: (string) | (null); tags: Array<string>; deprecated: boolean; securitySchemeNames: Array<string>; authOptional: boolean; readOnly: boolean; idempotent: boolean; destructive: boolean; unsupportedReason: (("cookie_parameter_required") | ("parameter_unsupported") | ("request_body_unsupported") | ("too_many_parameters") | ("server_unsupported") | ("path_template_invalid") | ("name_conflict") | ("schema_too_large") | ("schema_unsupported")) | (null); provenance: ("provided") | ("ai_drafted"); selected: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_INVALID") | ("EXTERNAL_TOOL_OPENAPI_DOCUMENT_TOO_LARGE") | ("EXTERNAL_TOOL_OPENAPI_VERSION_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_EXTERNAL") | ("EXTERNAL_TOOL_OPENAPI_REFERENCE_INVALID") | ("EXTERNAL_TOOL_OPENAPI_TOO_MANY_OPERATIONS") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNSAFE") | ("EXTERNAL_TOOL_OPENAPI_SOURCE_UNAVAILABLE") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_SECURITY_SCHEME_UNSUPPORTED") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNKNOWN") | ("EXTERNAL_TOOL_OPENAPI_ENDPOINT_UNSUPPORTED") | ("EXTERNAL_TOOL_CATALOG_TOO_LARGE") | ("EXTERNAL_TOOL_CATALOG_DUPLICATE_EXISTING_TOOL") | ("EXTERNAL_TOOL_CATALOG_REVISION_INVALID") | ("EXTERNAL_TOOL_CATALOG_SCOPE_MISMATCH") | ("EXTERNAL_TOOL_DUPLICATE_TOOL_NAME") | ("EXTERNAL_TOOL_PAGE_INVALID") | ("EXTERNAL_TOOL_NAME_INVALID") | ("EXTERNAL_TOOL_DESCRIPTION_INVALID") | ("EXTERNAL_TOOL_SCHEMA_REQUIRED") | ("EXTERNAL_TOOL_SCHEMA_NOT_OBJECT") | ("EXTERNAL_TOOL_SCHEMA_NOT_JSON") | ("EXTERNAL_TOOL_SCHEMA_INVALID_KEYWORD") | ("EXTERNAL_TOOL_SCHEMA_UNSUPPORTED") | ("EXTERNAL_TOOL_SCHEMA_TOO_COMPLEX") | ("EXTERNAL_TOOL_SCHEMA_TOO_DEEP") | ("EXTERNAL_TOOL_SCHEMA_TOO_LARGE") | ("NOT_FOUND") | ("EXTERNAL_TOOL_PROTOCOL_MISMATCH") | ("EXTERNAL_TOOL_OPENAPI_SPEC_MISSING") | ("INVALID_CURSOR")>;
  };
  "integrations.externalTools.openApi.specs.get": {
    input: { connectionId: string; };
    output: { id: string; connectionId: string; sourceKind: ("url") | ("document"); sourceUrl: (string) | (null); format: ("json") | ("yaml"); dialect: ("swagger_2") | ("openapi_3_0") | ("openapi_3_1"); specVersion: string; title: (string) | (null); apiVersion: (string) | (null); fingerprint: string; byteLength: number; endpointCount: number; serverUrl: string; securitySchemeName: (string) | (null); selectedEndpoints: Array<string>; fetchedAt: string; createdAt: string; updatedAt: string; };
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
  "integrations.fahrplan.clients.create": {
    input: { clientId: ApiClientId; } & { confirm?: true | undefined; };
    output: { id: string; client: (IntegrationsFahrplanClientsCreateOutputClient) | (null); notes: Array<IntegrationsFahrplanClientsCreateOutputClient>; payments: Array<IntegrationsFahrplanClientsCreateOutputClient>; files: Array<IntegrationsFahrplanClientsCreateOutputClient>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("FAHRPLAN_NOT_CONNECTED") | ("CLIENT_EMAIL_MISSING")>;
  };
  "integrations.fahrplan.clients.status.get": {
    input: { clientId: ApiClientId; };
    output: { id: string; connected: boolean; coverage: ("sync_rule") | ("manual") | ("none"); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("NOT_FOUND")>;
  };
  "integrations.fahrplan.clients.syncs.create": {
    input: { clientId: ApiClientId; } & { confirm?: true | undefined; };
    output: { id: string; client: (IntegrationsFahrplanClientsCreateOutputClient) | (null); notes: Array<IntegrationsFahrplanClientsCreateOutputClient>; payments: Array<IntegrationsFahrplanClientsCreateOutputClient>; files: Array<IntegrationsFahrplanClientsCreateOutputClient>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("FAHRPLAN_NOT_CONNECTED")>;
  };
};

export type IntegrationsOperationId = keyof IntegrationsContractMap;

export const integrationsOperationIds = [
  "integrations.capabilities.get",
  "integrations.catalog.list",
  "integrations.connectionHealth.list",
  "integrations.connections.readiness.get",
  "integrations.connections.recipes.list",
  "integrations.externalTools.automation.connections.list",
  "integrations.externalTools.automation.tools.list",
  "integrations.externalTools.connections.list",
  "integrations.externalTools.connections.preview",
  "integrations.externalTools.connections.test",
  "integrations.externalTools.connections.tools.import",
  "integrations.externalTools.connections.tools.list",
  "integrations.externalTools.oauth.preview",
  "integrations.externalTools.openApi.endpoints.list",
  "integrations.externalTools.openApi.specs.get",
  "integrations.externalTools.openApi.specs.import",
  "integrations.externalTools.openApi.specs.preview",
  "integrations.externalTools.openApi.specs.propose",
  "integrations.fahrplan.clients.create",
  "integrations.fahrplan.clients.status.get",
  "integrations.fahrplan.clients.syncs.create",
] as const satisfies readonly IntegrationsOperationId[];

export const integrationsOperationMetadata: Readonly<Record<IntegrationsOperationId, PublicApiOperationMetadata>> = {
  "integrations.capabilities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsCapabilitiesGet",
    contractUri: "moreflow://operations/integrations.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/integrations.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("integrations.capabilities.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "integrations.catalog.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsCatalogList",
    contractUri: "moreflow://operations/integrations.catalog.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.catalog.list/output-schema",
    get errors() {
      return declaredErrors("integrations.catalog.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "integrations.connectionHealth.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsConnectionHealthList",
    contractUri: "moreflow://operations/integrations.connectionHealth.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.connectionHealth.list/output-schema",
    get errors() {
      return declaredErrors("integrations.connectionHealth.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "integrations.connections.readiness.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsConnectionsReadinessGet",
    contractUri: "moreflow://operations/integrations.connections.readiness.get/contract",
    outputSchemaUri: "moreflow://operations/integrations.connections.readiness.get/output-schema",
    get errors() {
      return declaredErrors("integrations.connections.readiness.get", [22,25,16,0,2,3,4,7,8,9,10,11,721]);
    }
  },
  "integrations.connections.recipes.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsConnectionsRecipesList",
    contractUri: "moreflow://operations/integrations.connections.recipes.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.connections.recipes.list/output-schema",
    get errors() {
      return declaredErrors("integrations.connections.recipes.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "integrations.externalTools.automation.connections.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsExternalToolsAutomationConnectionsList",
    contractUri: "moreflow://operations/integrations.externalTools.automation.connections.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.automation.connections.list/output-schema",
    get errors() {
      return declaredErrors("integrations.externalTools.automation.connections.list", [22,25,16,0,2,3,4,7,8,9,10,11,722]);
    }
  },
  "integrations.externalTools.automation.tools.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsExternalToolsAutomationToolsList",
    contractUri: "moreflow://operations/integrations.externalTools.automation.tools.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.automation.tools.list/output-schema",
    get errors() {
      return declaredErrors("integrations.externalTools.automation.tools.list", [22,25,16,2,3,4,7,8,9,10,11,723,724,725]);
    }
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
    get errors() {
      return declaredErrors("integrations.externalTools.connections.list", [22,25,16,0,2,3,4,7,8,9,10,11,726]);
    }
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
    get errors() {
      return declaredErrors("integrations.externalTools.connections.preview", [22,25,16,0,2,3,4,7,8,9,10,11,727]);
    }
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
    get errors() {
      return declaredErrors("integrations.externalTools.connections.test", [22,25,16,2,3,4,5,6,7,8,9,10,11,723,728,729,730,731,732,733,734]);
    }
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
    get errors() {
      return declaredErrors("integrations.externalTools.connections.tools.import", [22,25,16,2,3,4,5,6,7,8,9,10,11,723,735,736,737,731,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756]);
    }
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
    get errors() {
      return declaredErrors("integrations.externalTools.connections.tools.list", [22,25,16,2,3,4,7,8,9,10,11,723,757]);
    }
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
    get errors() {
      return declaredErrors("integrations.externalTools.oauth.preview", [22,25,16,0,2,3,4,7,8,9,10,11,758,759,760,761,762]);
    }
  },
  "integrations.externalTools.openApi.endpoints.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "integrationsExternalToolsOpenApiEndpointsList",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.endpoints.list/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.endpoints.list/output-schema",
    get errors() {
      return declaredErrors("integrations.externalTools.openApi.endpoints.list", [22,25,16,2,3,4,7,8,9,10,11,763,764,765,766,767,768,769,770,771,772,773,774,775,776,743,777,778,779,780,781,782,783,784,785,786,787,788,789,723,790,791,792]);
    }
  },
  "integrations.externalTools.openApi.specs.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsExternalToolsOpenApiSpecsGet",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.specs.get/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.specs.get/output-schema",
    get errors() {
      return declaredErrors("integrations.externalTools.openApi.specs.get", [22,25,16,2,3,4,7,8,9,10,11,723,790,791]);
    }
  },
  "integrations.externalTools.openApi.specs.import": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsOpenApiSpecsImport",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.specs.import/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.specs.import/output-schema",
    get errors() {
      return declaredErrors("integrations.externalTools.openApi.specs.import", [22,25,16,2,3,4,5,6,7,8,9,10,11,763,764,765,766,767,768,769,793,771,772,794,795,796,776,743,777,797,798,799,800,801,802,803,804,805,806,807,808,723,790,791,809,810,811]);
    }
  },
  "integrations.externalTools.openApi.specs.preview": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsExternalToolsOpenApiSpecsPreview",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.specs.preview/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.specs.preview/output-schema",
    get errors() {
      return declaredErrors("integrations.externalTools.openApi.specs.preview", [22,25,16,2,3,4,7,8,9,10,11,812,813,814,815,816,817,818,819,820]);
    }
  },
  "integrations.externalTools.openApi.specs.propose": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsExternalToolsOpenApiSpecsPropose",
    contractUri: "moreflow://operations/integrations.externalTools.openApi.specs.propose/contract",
    outputSchemaUri: "moreflow://operations/integrations.externalTools.openApi.specs.propose/output-schema",
    get errors() {
      return declaredErrors("integrations.externalTools.openApi.specs.propose", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,821,822,823,824,825,826,827,828,829,830,831,832]);
    }
  },
  "integrations.fahrplan.clients.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsFahrplanClientsCreate",
    contractUri: "moreflow://operations/integrations.fahrplan.clients.create/contract",
    outputSchemaUri: "moreflow://operations/integrations.fahrplan.clients.create/output-schema",
    get errors() {
      return declaredErrors("integrations.fahrplan.clients.create", [22,16,1,2,3,4,5,6,7,8,9,10,11,833,330,834,835]);
    }
  },
  "integrations.fahrplan.clients.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "integrationsFahrplanClientsStatusGet",
    contractUri: "moreflow://operations/integrations.fahrplan.clients.status.get/contract",
    outputSchemaUri: "moreflow://operations/integrations.fahrplan.clients.status.get/output-schema",
    get errors() {
      return declaredErrors("integrations.fahrplan.clients.status.get", [22,16,2,3,4,7,8,9,10,11,833,330]);
    }
  },
  "integrations.fahrplan.clients.syncs.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "integrationsFahrplanClientsSyncsCreate",
    contractUri: "moreflow://operations/integrations.fahrplan.clients.syncs.create/contract",
    outputSchemaUri: "moreflow://operations/integrations.fahrplan.clients.syncs.create/output-schema",
    get errors() {
      return declaredErrors("integrations.fahrplan.clients.syncs.create", [22,16,1,2,3,4,5,6,7,8,9,10,11,833,330,834]);
    }
  },
};

/** `client.integrations` and `createIntegrationsClient()`: methods named without the `integrations` prefix. */
export interface IntegrationsModuleClient {
  /**
   * Get integrations capabilities.
   *
   * Returns canManage: account owners and administrators may connect, disconnect and repair
   * integrations. The mutations enforce the same rule. integrations.catalog.list lists the
   * integrations with their connection state, and integrations.connectionHealth.list their health
   * and recovery operations.
   *
   * Operation `integrations.capabilities.get` (query, beta, contract v1).
   *
   * @example Integration capabilities
   * ```ts
   * await moreflow.integrations.capabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  capabilitiesGet(
    input?: IntegrationsContractMap["integrations.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.capabilities.get"]['output']>;

  /**
   * List integrations catalog.
   *
   * Returns one entry per native app (Stripe, PayPal, Google Ads, Meta Ads, TikTok, WhatsApp,
   * outreach tools, ...) with its stored connection state and credential health. Whether the caller
   * may connect or disconnect them is integrations.capabilities.get. Pass `slugs` to limit it to the
   * apps a task needs. It reads stored state only; verify a live connection with
   * integrations.connections.readiness.get, and list setup recipes with
   * integrations.connections.recipes.list.
   *
   * Operation `integrations.catalog.list` (query, beta, contract v4).
   * Cursor-paginated: `iterate("integrations.catalog.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `integrations.catalog.list`.
   *
   * @example List all integrations
   * ```ts
   * await moreflow.integrations.catalogList({});
   * ```
   *
   * @example Check the ad platforms
   * ```ts
   * await moreflow.integrations.catalogList({
   *   slugs: [
   *     "google_ads",
   *     "meta_ads"
   *   ]
   * });
   * ```
   *
   * @example List integration catalog
   * ```ts
   * await moreflow.integrations.catalogList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  catalogList(
    input?: IntegrationsContractMap["integrations.catalog.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.catalog.list"]['output']>;

  /**
   * List integrations connection health.
   *
   * Returns every integration and inbound mailbox in one page with status (healthy, degraded,
   * reconnect_required, failing, unknown), last successful sync, consecutive failures, the reason,
   * and a `recovery` {operation, args} to call; outreach connections add webhook and write-back
   * details. integrations.capabilities.get says whether the caller may run the repairs. Read-only,
   * active members only.
   *
   * Operation `integrations.connectionHealth.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("integrations.connectionHealth.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `integrations.connectionHealth.list`.
   *
   * @example Read connection health
   * ```ts
   * await moreflow.integrations.connectionHealthList({});
   * ```
   *
   * @example List integration connection health
   * ```ts
   * await moreflow.integrations.connectionHealthList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  connectionHealthList(
    input?: IntegrationsContractMap["integrations.connectionHealth.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.connectionHealth.list"]['output']>;

  /**
   * Get integrations connections readiness.
   *
   * Verifies the stored connection of `recipeId` for one of its `capability` values with one
   * harmless provider read and returns usable, status (ready, insufficient_scope, expired,
   * resource_required, disconnected, ...), missing scopes, and a recovery action. Pass
   * `connectionId` to pick a specific connection and `resourceId` when the recipe needs a resource.
   * Get recipe ids and capabilities from integrations.connections.recipes.list.
   *
   * Operation `integrations.connections.readiness.get` (query, beta, contract v4).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONNECTION_RECIPE_NOT_FOUND`: The reviewed connection recipe was not found. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Check Google Ads readiness
   * ```ts
   * await moreflow.integrations.connectionsReadinessGet({
   *   recipeId: "google_ads",
   *   capability: "marketing.google_ads"
   * });
   * ```
   *
   * @example Check WordPress publishing
   * ```ts
   * await moreflow.integrations.connectionsReadinessGet({
   *   recipeId: "wordpress",
   *   capability: "website.publish",
   *   resourceId: "https://coaching-mueller.de"
   * });
   * ```
   *
   * @example Check integration readiness
   * ```ts
   * await moreflow.integrations.connectionsReadinessGet({
   *   recipeId: "wordpress",
   *   capability: "website.publish"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  connectionsReadinessGet(
    input: IntegrationsContractMap["integrations.connections.readiness.get"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.connections.readiness.get"]['output']>;

  /**
   * List integrations connections recipes.
   *
   * Returns every curated recipe (provider ids, capabilities, required scopes, resource, setup,
   * repair, and verify actions) plus `statuses` derived from stored connections only; it contacts no
   * provider. Check one capability live with integrations.connections.readiness.get.
   *
   * Operation `integrations.connections.recipes.list` (query, beta, contract v4).
   * Cursor-paginated: `iterate("integrations.connections.recipes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `integrations.connections.recipes.list`.
   *
   * @example List connection recipes
   * ```ts
   * await moreflow.integrations.connectionsRecipesList({});
   * ```
   *
   * @example List integration connection recipes
   * ```ts
   * await moreflow.integrations.connectionsRecipesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  connectionsRecipesList(
    input?: IntegrationsContractMap["integrations.connections.recipes.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.connections.recipes.list"]['output']>;

  /**
   * List integrations external tools automation connections.
   *
   * Returns the external-tool connections an automation step may use: connected, shared with the
   * account, and allowed for automations, with their provider and status. Pick a connection here,
   * then list its callable tools with integrations.externalTools.automation.tools.list. Read-only.
   *
   * Operation `integrations.externalTools.automation.connections.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("integrations.externalTools.automation.connections.list", input)`
   * walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The connection cursor is malformed or expired. Recovery:
   *   `integrations.externalTools.connections.list`.
   *
   * @example Typical request
   * ```ts
   * await moreflow.integrations.externalToolsAutomationConnectionsList({
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsAutomationConnectionsList(
    input?: IntegrationsContractMap["integrations.externalTools.automation.connections.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.automation.connections.list"]['output']>;

  /**
   * List integrations external tools automation tools.
   *
   * Returns the reviewed tools of one automation-enabled connection that an automation may call
   * right now, each shaped as the step to pin in an automation graph with its input schema. Tools
   * that are unreviewed, disabled or changed since review are left out. Read-only.
   *
   * Operation `integrations.externalTools.automation.tools.list` (query, beta, contract v2).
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
   * await moreflow.integrations.externalToolsAutomationToolsList({
   *   connectionId: "a1b2c3d4-e5f6-4a7b-8c9d-000000000105",
   *   readOnly: true,
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsAutomationToolsList(
    input: IntegrationsContractMap["integrations.externalTools.automation.tools.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.automation.tools.list"]['output']>;

  /**
   * List integrations external tools connections.
   *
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
   * await moreflow.integrations.externalToolsConnectionsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsConnectionsList(
    input?: IntegrationsContractMap["integrations.externalTools.connections.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.list"]['output']>;

  /**
   * Preview integrations external tools connection.
   *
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
   * await moreflow.integrations.externalToolsConnectionsPreview({
   *   endpointUrl: "https://mcp.beispiel-kalender.de/mcp"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsConnectionsPreview(
    input: IntegrationsContractMap["integrations.externalTools.connections.preview"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.preview"]['output']>;

  /**
   * Test integrations external tools connection.
   *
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
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * await moreflow.integrations.externalToolsConnectionsTest({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsConnectionsTest(
    input: IntegrationsContractMap["integrations.externalTools.connections.test"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.test"]['output']>;

  /**
   * Import integrations external tools connections tools.
   *
   * Reads every tools/list page of the server (at most 20 pages and 1,000 tools) with the stored
   * credential and plans a new catalog revision through the shared review: the first import offers
   * every tool as ask_before_use pending review, a later new tool or a tool whose schema,
   * description or annotations changed is disabled until reviewed, and a tool the server no longer
   * lists is marked removed. A signed-in integration manager reviews them in moreflow’s integration
   * settings. OpenAPI connections refresh with integrations.externalTools.openApi.specs.import
   * instead. Callers who manage the connection only.
   *
   * Operation `integrations.externalTools.connections.tools.import` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * await moreflow.integrations.externalToolsConnectionsToolsImport({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsConnectionsToolsImport(
    input: IntegrationsContractMap["integrations.externalTools.connections.tools.import"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.import"]['output']>;

  /**
   * List integrations external tools connections tools.
   *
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
   * await moreflow.integrations.externalToolsConnectionsToolsList({
   *   connectionId: "3d4e5f60-7182-4a93-8b0c-1d2e3f4a5b6c",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsConnectionsToolsList(
    input: IntegrationsContractMap["integrations.externalTools.connections.tools.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.list"]['output']>;

  /**
   * Preview integrations external tools OAuth.
   *
   * Reads the server’s protected resource metadata and its authorization server metadata (RFC 9728,
   * RFC 8414) and returns the issuer, endpoints, supported scopes, PKCE methods and client
   * registration options. Nothing is stored. A signed-in integration manager starts the
   * authorization with it in moreflow’s integration settings. Integration managers only.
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
   * await moreflow.integrations.externalToolsOauthPreview({
   *   endpointUrl: "https://mcp.beispiel-kalender.de/mcp"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsOauthPreview(
    input: IntegrationsContractMap["integrations.externalTools.oauth.preview"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.oauth.preview"]['output']>;

  /**
   * List integrations external tools open API endpoints.
   *
   * Pages through all operations of the stored spec (up to 2,000) in document order. `selected`
   * marks the enabled endpoints that form the active catalog; a signed-in integration manager
   * changes them in moreflow’s integration settings.
   *
   * Operation `integrations.externalTools.openApi.endpoints.list` (query, beta, contract v3).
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
   * await moreflow.integrations.externalToolsOpenApiEndpointsList({
   *   connectionId: "6f1c2b7e-3d4a-4e8b-9c1d-2a3b4c5d6e7f",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsOpenApiEndpointsList(
    input: IntegrationsContractMap["integrations.externalTools.openApi.endpoints.list"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.endpoints.list"]['output']>;

  /**
   * Get integrations external tools open API spec.
   *
   * Returns the stored spec metadata of one OpenAPI connection. The document itself is not returned;
   * list its endpoints with integrations.externalTools.openApi.endpoints.list.
   *
   * Operation `integrations.externalTools.openApi.specs.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EXTERNAL_TOOL_PROTOCOL_MISMATCH`: The connection is an MCP connection; OpenAPI operations apply
   *   only to OpenAPI connections. Recovery: `integrations.externalTools.connections.list`.
   * - `EXTERNAL_TOOL_OPENAPI_SPEC_MISSING`: The OpenAPI connection has no stored spec; reconnect it.
   *   Recovery: `integrations.externalTools.connections.list`.
   *
   * @example Show the imported spec of a connection
   * ```ts
   * await moreflow.integrations.externalToolsOpenApiSpecsGet({
   *   connectionId: "6f1c2b7e-3d4a-4e8b-9c1d-2a3b4c5d6e7f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsOpenApiSpecsGet(
    input: IntegrationsContractMap["integrations.externalTools.openApi.specs.get"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.get"]['output']>;

  /**
   * Import integrations external tools open API specs.
   *
   * Downloads a URL spec again through the guarded outbound fetch (an uploaded spec is re-read from
   * storage), lowers the enabled endpoints again and plans a new catalog revision through the shared
   * review: a changed path, method, server or schema sends an entry back to review, and an endpoint
   * the spec no longer offers leaves the selection and the catalog. A failed download keeps the
   * current catalog.
   *
   * Operation `integrations.externalTools.openApi.specs.import` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * await moreflow.integrations.externalToolsOpenApiSpecsImport({
   *   connectionId: "6f1c2b7e-3d4a-4e8b-9c1d-2a3b4c5d6e7f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsOpenApiSpecsImport(
    input: IntegrationsContractMap["integrations.externalTools.openApi.specs.import"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.import"]['output']>;

  /**
   * Preview integrations external tools open API spec.
   *
   * Downloads the spec from an HTTPS URL (public addresses only, 20 s, 10 MiB), reads the uploaded
   * JSON/YAML text, or reads the spec stored on an OpenAPI connection (`stored`, for its reconnect),
   * resolves its internal $refs and lists up to 2,000 endpoints with risk hints and whether each can
   * be enabled. Nothing is stored. External $refs, more than 2,000 operations and unsupported
   * versions are refused with a navigational error.
   *
   * Operation `integrations.externalTools.openApi.specs.preview` (query, beta, contract v3).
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
   * await moreflow.integrations.externalToolsOpenApiSpecsPreview({
   *   source: {
   *     kind: "url",
   *     url: "https://api.beispiel-coaching.de/openapi.json"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalToolsOpenApiSpecsPreview(
    input: IntegrationsContractMap["integrations.externalTools.openApi.specs.preview"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.preview"]['output']>;

  /**
   * Propose integrations external tools open API spec.
   *
   * Reads up to 5 public HTTPS documentation pages (10 s and 5 MiB each, as readable text) and
   * pasted documentation, asks a model for an OpenAPI 3.1 document, and validates the candidate
   * exactly like integrations.externalTools.openApi.specs.preview: it must parse, fit the import
   * bounds, and keep only servers that are permitted public HTTPS base URLs. Nothing is stored or
   * connected: the result is a draft whose endpoints are all marked `ai_drafted`. Review and edit
   * it; a signed-in integration manager then connects it in moreflow’s integration settings (source
   * kind `document`). Spends AI credits; an API that publishes its own spec needs none (use
   * specs.preview).
   *
   * Operation `integrations.externalTools.openApi.specs.propose` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * await moreflow.integrations.externalToolsOpenApiSpecsPropose({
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
  externalToolsOpenApiSpecsPropose(
    input?: IntegrationsContractMap["integrations.externalTools.openApi.specs.propose"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.propose"]['output']>;

  /**
   * Add client to Fahrplan.
   *
   * Use it to onboard a new coaching client into Fahrplan when the account sync rule does not cover
   * them (integrations.fahrplan.clients.status.get coverage none). The client needs an email
   * address. The manual add is durable: later changes to the client keep syncing. Returns the queued
   * deliveries.
   *
   * Operation `integrations.fahrplan.clients.create` (mutation, beta, contract v1).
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
   * - `FAHRPLAN_NOT_CONNECTED`: The account has no active Fahrplan connection. Recovery:
   *   `integrations.fahrplan.clients.status.get`.
   * - `CLIENT_EMAIL_MISSING`: The client has no email address, which Fahrplan needs. Recovery:
   *   `clients.update`.
   *
   * @example Onboard a new client into Fahrplan
   * ```ts
   * await moreflow.integrations.fahrplanClientsCreate({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  fahrplanClientsCreate(
    input: IntegrationsContractMap["integrations.fahrplan.clients.create"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.fahrplan.clients.create"]['output']>;

  /**
   * Get Fahrplan client status.
   *
   * Read-only. coverage is sync_rule when the account sync rule already sends the client, manual
   * when it was added by hand, and none otherwise. Use integrations.fahrplan.clients.create for a
   * none client and integrations.fahrplan.clients.syncs.create for any other; capabilities.canManage
   * tells whether the caller may do either.
   *
   * Operation `integrations.fahrplan.clients.status.get` (query, beta, contract v1).
   *
   * @example Check whether a new client reaches Fahrplan
   * ```ts
   * await moreflow.integrations.fahrplanClientsStatusGet({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  fahrplanClientsStatusGet(
    input: IntegrationsContractMap["integrations.fahrplan.clients.status.get"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.fahrplan.clients.status.get"]['output']>;

  /**
   * Sync client to Fahrplan.
   *
   * Queues one delivery for the client and one for each note, succeeded payment and file; the
   * deliveries are sent asynchronously and are idempotent on the Fahrplan side. Respects the sync
   * rule: a client neither the rule nor a manual add covers gets client null. Returns the queued
   * deliveries.
   *
   * Operation `integrations.fahrplan.clients.syncs.create` (mutation, beta, contract v1).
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
   * - `FAHRPLAN_NOT_CONNECTED`: The account has no active Fahrplan connection. Recovery:
   *   `integrations.fahrplan.clients.status.get`.
   *
   * @example Resync one client after editing their data
   * ```ts
   * await moreflow.integrations.fahrplanClientsSyncsCreate({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  fahrplanClientsSyncsCreate(
    input: IntegrationsContractMap["integrations.fahrplan.clients.syncs.create"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.fahrplan.clients.syncs.create"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface IntegrationsFlatMethods {
  /**
   * Get integrations capabilities.
   *
   * Returns canManage: account owners and administrators may connect, disconnect and repair
   * integrations. The mutations enforce the same rule. integrations.catalog.list lists the
   * integrations with their connection state, and integrations.connectionHealth.list their health
   * and recovery operations.
   *
   * Operation `integrations.capabilities.get` (query, beta, contract v1).
   *
   * @example Integration capabilities
   * ```ts
   * await moreflow.integrationsCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsCapabilitiesGet(
    input?: IntegrationsContractMap["integrations.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.capabilities.get"]['output']>;

  /**
   * List integrations catalog.
   *
   * Returns one entry per native app (Stripe, PayPal, Google Ads, Meta Ads, TikTok, WhatsApp,
   * outreach tools, ...) with its stored connection state and credential health. Whether the caller
   * may connect or disconnect them is integrations.capabilities.get. Pass `slugs` to limit it to the
   * apps a task needs. It reads stored state only; verify a live connection with
   * integrations.connections.readiness.get, and list setup recipes with
   * integrations.connections.recipes.list.
   *
   * Operation `integrations.catalog.list` (query, beta, contract v4).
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
   * List integrations connection health.
   *
   * Returns every integration and inbound mailbox in one page with status (healthy, degraded,
   * reconnect_required, failing, unknown), last successful sync, consecutive failures, the reason,
   * and a `recovery` {operation, args} to call; outreach connections add webhook and write-back
   * details. integrations.capabilities.get says whether the caller may run the repairs. Read-only,
   * active members only.
   *
   * Operation `integrations.connectionHealth.list` (query, beta, contract v3).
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
   * Get integrations connections readiness.
   *
   * Verifies the stored connection of `recipeId` for one of its `capability` values with one
   * harmless provider read and returns usable, status (ready, insufficient_scope, expired,
   * resource_required, disconnected, ...), missing scopes, and a recovery action. Pass
   * `connectionId` to pick a specific connection and `resourceId` when the recipe needs a resource.
   * Get recipe ids and capabilities from integrations.connections.recipes.list.
   *
   * Operation `integrations.connections.readiness.get` (query, beta, contract v4).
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
   * List integrations connections recipes.
   *
   * Returns every curated recipe (provider ids, capabilities, required scopes, resource, setup,
   * repair, and verify actions) plus `statuses` derived from stored connections only; it contacts no
   * provider. Check one capability live with integrations.connections.readiness.get.
   *
   * Operation `integrations.connections.recipes.list` (query, beta, contract v4).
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
   * List integrations external tools automation connections.
   *
   * Returns the external-tool connections an automation step may use: connected, shared with the
   * account, and allowed for automations, with their provider and status. Pick a connection here,
   * then list its callable tools with integrations.externalTools.automation.tools.list. Read-only.
   *
   * Operation `integrations.externalTools.automation.connections.list` (query, beta, contract v2).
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
   * List integrations external tools automation tools.
   *
   * Returns the reviewed tools of one automation-enabled connection that an automation may call
   * right now, each shaped as the step to pin in an automation graph with its input schema. Tools
   * that are unreviewed, disabled or changed since review are left out. Read-only.
   *
   * Operation `integrations.externalTools.automation.tools.list` (query, beta, contract v2).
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
   * List integrations external tools connections.
   *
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
   * Preview integrations external tools connection.
   *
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
   * Test integrations external tools connection.
   *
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
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Import integrations external tools connections tools.
   *
   * Reads every tools/list page of the server (at most 20 pages and 1,000 tools) with the stored
   * credential and plans a new catalog revision through the shared review: the first import offers
   * every tool as ask_before_use pending review, a later new tool or a tool whose schema,
   * description or annotations changed is disabled until reviewed, and a tool the server no longer
   * lists is marked removed. A signed-in integration manager reviews them in moreflow’s integration
   * settings. OpenAPI connections refresh with integrations.externalTools.openApi.specs.import
   * instead. Callers who manage the connection only.
   *
   * Operation `integrations.externalTools.connections.tools.import` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * List integrations external tools connections tools.
   *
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
   * Preview integrations external tools OAuth.
   *
   * Reads the server’s protected resource metadata and its authorization server metadata (RFC 9728,
   * RFC 8414) and returns the issuer, endpoints, supported scopes, PKCE methods and client
   * registration options. Nothing is stored. A signed-in integration manager starts the
   * authorization with it in moreflow’s integration settings. Integration managers only.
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
   * List integrations external tools open API endpoints.
   *
   * Pages through all operations of the stored spec (up to 2,000) in document order. `selected`
   * marks the enabled endpoints that form the active catalog; a signed-in integration manager
   * changes them in moreflow’s integration settings.
   *
   * Operation `integrations.externalTools.openApi.endpoints.list` (query, beta, contract v3).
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
   * Get integrations external tools open API spec.
   *
   * Returns the stored spec metadata of one OpenAPI connection. The document itself is not returned;
   * list its endpoints with integrations.externalTools.openApi.endpoints.list.
   *
   * Operation `integrations.externalTools.openApi.specs.get` (query, beta, contract v3).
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
   * Import integrations external tools open API specs.
   *
   * Downloads a URL spec again through the guarded outbound fetch (an uploaded spec is re-read from
   * storage), lowers the enabled endpoints again and plans a new catalog revision through the shared
   * review: a changed path, method, server or schema sends an entry back to review, and an endpoint
   * the spec no longer offers leaves the selection and the catalog. A failed download keeps the
   * current catalog.
   *
   * Operation `integrations.externalTools.openApi.specs.import` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Preview integrations external tools open API spec.
   *
   * Downloads the spec from an HTTPS URL (public addresses only, 20 s, 10 MiB), reads the uploaded
   * JSON/YAML text, or reads the spec stored on an OpenAPI connection (`stored`, for its reconnect),
   * resolves its internal $refs and lists up to 2,000 endpoints with risk hints and whether each can
   * be enabled. Nothing is stored. External $refs, more than 2,000 operations and unsupported
   * versions are refused with a navigational error.
   *
   * Operation `integrations.externalTools.openApi.specs.preview` (query, beta, contract v3).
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
   * Propose integrations external tools open API spec.
   *
   * Reads up to 5 public HTTPS documentation pages (10 s and 5 MiB each, as readable text) and
   * pasted documentation, asks a model for an OpenAPI 3.1 document, and validates the candidate
   * exactly like integrations.externalTools.openApi.specs.preview: it must parse, fit the import
   * bounds, and keep only servers that are permitted public HTTPS base URLs. Nothing is stored or
   * connected: the result is a draft whose endpoints are all marked `ai_drafted`. Review and edit
   * it; a signed-in integration manager then connects it in moreflow’s integration settings (source
   * kind `document`). Spends AI credits; an API that publishes its own spec needs none (use
   * specs.preview).
   *
   * Operation `integrations.externalTools.openApi.specs.propose` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
   * Add client to Fahrplan.
   *
   * Use it to onboard a new coaching client into Fahrplan when the account sync rule does not cover
   * them (integrations.fahrplan.clients.status.get coverage none). The client needs an email
   * address. The manual add is durable: later changes to the client keep syncing. Returns the queued
   * deliveries.
   *
   * Operation `integrations.fahrplan.clients.create` (mutation, beta, contract v1).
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
   * - `FAHRPLAN_NOT_CONNECTED`: The account has no active Fahrplan connection. Recovery:
   *   `integrations.fahrplan.clients.status.get`.
   * - `CLIENT_EMAIL_MISSING`: The client has no email address, which Fahrplan needs. Recovery:
   *   `clients.update`.
   *
   * @example Onboard a new client into Fahrplan
   * ```ts
   * await moreflow.integrationsFahrplanClientsCreate({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsFahrplanClientsCreate(
    input: IntegrationsContractMap["integrations.fahrplan.clients.create"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.fahrplan.clients.create"]['output']>;

  /**
   * Get Fahrplan client status.
   *
   * Read-only. coverage is sync_rule when the account sync rule already sends the client, manual
   * when it was added by hand, and none otherwise. Use integrations.fahrplan.clients.create for a
   * none client and integrations.fahrplan.clients.syncs.create for any other; capabilities.canManage
   * tells whether the caller may do either.
   *
   * Operation `integrations.fahrplan.clients.status.get` (query, beta, contract v1).
   *
   * @example Check whether a new client reaches Fahrplan
   * ```ts
   * await moreflow.integrationsFahrplanClientsStatusGet({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsFahrplanClientsStatusGet(
    input: IntegrationsContractMap["integrations.fahrplan.clients.status.get"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.fahrplan.clients.status.get"]['output']>;

  /**
   * Sync client to Fahrplan.
   *
   * Queues one delivery for the client and one for each note, succeeded payment and file; the
   * deliveries are sent asynchronously and are idempotent on the Fahrplan side. Respects the sync
   * rule: a client neither the rule nor a manual add covers gets client null. Returns the queued
   * deliveries.
   *
   * Operation `integrations.fahrplan.clients.syncs.create` (mutation, beta, contract v1).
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
   * - `FAHRPLAN_NOT_CONNECTED`: The account has no active Fahrplan connection. Recovery:
   *   `integrations.fahrplan.clients.status.get`.
   *
   * @example Resync one client after editing their data
   * ```ts
   * await moreflow.integrationsFahrplanClientsSyncsCreate({
   *   clientId: "d4b7f2e1-8c3a-4d9e-b6f5-1a2c3e4d5f60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  integrationsFahrplanClientsSyncsCreate(
    input: IntegrationsContractMap["integrations.fahrplan.clients.syncs.create"]['input'],
    options?: RequestOptions
  ): Promise<IntegrationsContractMap["integrations.fahrplan.clients.syncs.create"]['output']>;
}

export const integrationsMethodEntries: ReadonlyArray<readonly [method: string, operationId: IntegrationsOperationId]> = [
  ["integrationsCapabilitiesGet", "integrations.capabilities.get"],
  ["integrationsCatalogList", "integrations.catalog.list"],
  ["integrationsConnectionHealthList", "integrations.connectionHealth.list"],
  ["integrationsConnectionsReadinessGet", "integrations.connections.readiness.get"],
  ["integrationsConnectionsRecipesList", "integrations.connections.recipes.list"],
  ["integrationsExternalToolsAutomationConnectionsList", "integrations.externalTools.automation.connections.list"],
  ["integrationsExternalToolsAutomationToolsList", "integrations.externalTools.automation.tools.list"],
  ["integrationsExternalToolsConnectionsList", "integrations.externalTools.connections.list"],
  ["integrationsExternalToolsConnectionsPreview", "integrations.externalTools.connections.preview"],
  ["integrationsExternalToolsConnectionsTest", "integrations.externalTools.connections.test"],
  ["integrationsExternalToolsConnectionsToolsImport", "integrations.externalTools.connections.tools.import"],
  ["integrationsExternalToolsConnectionsToolsList", "integrations.externalTools.connections.tools.list"],
  ["integrationsExternalToolsOauthPreview", "integrations.externalTools.oauth.preview"],
  ["integrationsExternalToolsOpenApiEndpointsList", "integrations.externalTools.openApi.endpoints.list"],
  ["integrationsExternalToolsOpenApiSpecsGet", "integrations.externalTools.openApi.specs.get"],
  ["integrationsExternalToolsOpenApiSpecsImport", "integrations.externalTools.openApi.specs.import"],
  ["integrationsExternalToolsOpenApiSpecsPreview", "integrations.externalTools.openApi.specs.preview"],
  ["integrationsExternalToolsOpenApiSpecsPropose", "integrations.externalTools.openApi.specs.propose"],
  ["integrationsFahrplanClientsCreate", "integrations.fahrplan.clients.create"],
  ["integrationsFahrplanClientsStatusGet", "integrations.fahrplan.clients.status.get"],
  ["integrationsFahrplanClientsSyncsCreate", "integrations.fahrplan.clients.syncs.create"],
];

export function createIntegrationsModuleClient(invoker: OperationInvoker): IntegrationsModuleClient {
  return {
    capabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("integrations.capabilities.get", input, options) as Promise<IntegrationsContractMap["integrations.capabilities.get"]['output']>;
    },
    catalogList(input = {}, options) {
      return invoker.invokeOperation("integrations.catalog.list", input, options) as Promise<IntegrationsContractMap["integrations.catalog.list"]['output']>;
    },
    connectionHealthList(input = {}, options) {
      return invoker.invokeOperation("integrations.connectionHealth.list", input, options) as Promise<IntegrationsContractMap["integrations.connectionHealth.list"]['output']>;
    },
    connectionsReadinessGet(input, options) {
      return invoker.invokeOperation("integrations.connections.readiness.get", input, options) as Promise<IntegrationsContractMap["integrations.connections.readiness.get"]['output']>;
    },
    connectionsRecipesList(input = {}, options) {
      return invoker.invokeOperation("integrations.connections.recipes.list", input, options) as Promise<IntegrationsContractMap["integrations.connections.recipes.list"]['output']>;
    },
    externalToolsAutomationConnectionsList(input = {}, options) {
      return invoker.invokeOperation("integrations.externalTools.automation.connections.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.automation.connections.list"]['output']>;
    },
    externalToolsAutomationToolsList(input, options) {
      return invoker.invokeOperation("integrations.externalTools.automation.tools.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.automation.tools.list"]['output']>;
    },
    externalToolsConnectionsList(input = {}, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.list"]['output']>;
    },
    externalToolsConnectionsPreview(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.preview", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.preview"]['output']>;
    },
    externalToolsConnectionsTest(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.test", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.test"]['output']>;
    },
    externalToolsConnectionsToolsImport(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.tools.import", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.import"]['output']>;
    },
    externalToolsConnectionsToolsList(input, options) {
      return invoker.invokeOperation("integrations.externalTools.connections.tools.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.connections.tools.list"]['output']>;
    },
    externalToolsOauthPreview(input, options) {
      return invoker.invokeOperation("integrations.externalTools.oauth.preview", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.oauth.preview"]['output']>;
    },
    externalToolsOpenApiEndpointsList(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.endpoints.list", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.endpoints.list"]['output']>;
    },
    externalToolsOpenApiSpecsGet(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.specs.get", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.get"]['output']>;
    },
    externalToolsOpenApiSpecsImport(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.specs.import", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.import"]['output']>;
    },
    externalToolsOpenApiSpecsPreview(input, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.specs.preview", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.preview"]['output']>;
    },
    externalToolsOpenApiSpecsPropose(input = {}, options) {
      return invoker.invokeOperation("integrations.externalTools.openApi.specs.propose", input, options) as Promise<IntegrationsContractMap["integrations.externalTools.openApi.specs.propose"]['output']>;
    },
    fahrplanClientsCreate(input, options) {
      return invoker.invokeOperation("integrations.fahrplan.clients.create", input, options) as Promise<IntegrationsContractMap["integrations.fahrplan.clients.create"]['output']>;
    },
    fahrplanClientsStatusGet(input, options) {
      return invoker.invokeOperation("integrations.fahrplan.clients.status.get", input, options) as Promise<IntegrationsContractMap["integrations.fahrplan.clients.status.get"]['output']>;
    },
    fahrplanClientsSyncsCreate(input, options) {
      return invoker.invokeOperation("integrations.fahrplan.clients.syncs.create", input, options) as Promise<IntegrationsContractMap["integrations.fahrplan.clients.syncs.create"]['output']>;
    },
  };
}
