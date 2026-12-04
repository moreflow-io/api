/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, AccountApiTokensListOutputItems, AccountApiTokensUsageGetOutput, AccountCompanyGetOutputCompany, AccountGetOutputAccount } from '../shared-types.generated.js';

export type AccountContractMap = {
  "account.apiTokens.capabilities.get": {
    input: Record<string, never>;
    output: { id: string; canManageTokens: boolean; canCreateToken: boolean; tokenLimit: (number) | (null); activeTokenCount: number; defaultExpiryDays: number; staleAfterDays: number; nextTokenReadOnly: boolean; nextTokenRateLimited: boolean; scopeBundles: Array<{ id: string; module: string; access: ("read") | ("write") | ("admin"); operationIds: Array<string>; }>; apiRequests: { allowed: boolean; reason: (string) | (null); limit: (number) | (null); current: number; remaining: (number) | (null); }; endpoints: { mcpUrl: string; guideUrl: string; quickstartUrl: string; apiReferenceUrl: string; openApiUrl: string; install: { serverName: "moreflow"; tokenPlaceholder: string; clients: Array<{ id: ("claude") | ("claude-code") | ("chatgpt") | ("cursor") | ("vscode"); auth: ("oauth") | ("bearer"); kind: ("url") | ("command") | ("config"); value: string; deepLink: (string) | (null); }>; }; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "account.apiTokens.create": {
    input: { label: string; scopes: Array<string>; expiresAt?: string | undefined; allowedDomains?: Array<string> | undefined; allowedFormIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; label: string; tokenPrefix: string; scopes: Array<string>; grantedScopes: Array<string>; allowedDomains: Array<string>; allowedFormIds: Array<string>; enabled: boolean; readOnly: boolean; rateLimited: boolean; createdBy: (string) | (null); origin: { kind: ("session") | ("api_token") | ("oauth_grant"); credentialId: (string) | (null); credentialLabel: (string) | (null); }; createdAt: string; expiresAt: (string) | (null); revokedAt: (string) | (null); lastUsedAt: (string) | (null); stale: boolean; token: string; };
    error: ApiOperationError<("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("API_TOKEN_LIMIT_REACHED")>;
  };
  "account.apiTokens.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<AccountApiTokensListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("FORBIDDEN") | ("INVALID_CURSOR")>;
  };
  "account.apiTokens.revoke": {
    input: { tokenId: string; } & { confirm?: true | undefined; };
    output: AccountApiTokensListOutputItems;
    error: ApiOperationError<("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("INVALID_STATE")>;
  };
  "account.apiTokens.rotate": {
    input: { tokenId: string; overlapSeconds?: number | undefined; } & { confirm?: true | undefined; };
    output: { id: string; label: string; tokenPrefix: string; scopes: Array<string>; grantedScopes: Array<string>; allowedDomains: Array<string>; allowedFormIds: Array<string>; enabled: boolean; readOnly: boolean; rateLimited: boolean; createdBy: (string) | (null); origin: { kind: ("session") | ("api_token") | ("oauth_grant"); credentialId: (string) | (null); credentialLabel: (string) | (null); }; createdAt: string; expiresAt: (string) | (null); revokedAt: (string) | (null); lastUsedAt: (string) | (null); stale: boolean; token: string; replacedTokenId: string; };
    error: ApiOperationError<("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("INVALID_STATE") | ("CONFLICT")>;
  };
  "account.apiTokens.usage.get": {
    input: { tokenId: string; };
    output: AccountApiTokensUsageGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "account.apiTokens.usage.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; tokenIds: Array<string>; };
    output: { items: Array<AccountApiTokensUsageGetOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "account.auditLog.capabilities.get": {
    input: Record<string, never>;
    output: { id: "capabilities"; canExport: boolean; retentionDays: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN")>;
  };
  "account.auditLog.list": {
    input: { actorType?: ("user") | ("api_token") | ("oauth_client") | ("flow") | ("automation") | ("operator") | ("system") | undefined; actorId?: string | undefined; actions?: Array<("member_invited") | ("member_invite_revoked") | ("member_role_changed") | ("member_removed") | ("member_deactivated") | ("member_reactivated") | ("member_sessions_revoked") | ("account_ownership_transferred") | ("account_deletion_requested") | ("client_deleted") | ("client_purged") | ("clients_trash_emptied") | ("clients_merged") | ("data_export_requested") | ("api_token_created") | ("api_token_rotated") | ("api_token_revoked") | ("oauth_grant_created") | ("oauth_grant_reduced") | ("oauth_grant_revoked") | ("webhook_endpoint_created") | ("webhook_endpoint_updated") | ("webhook_endpoint_enabled_changed") | ("webhook_endpoint_secret_rotated") | ("webhook_endpoint_deleted") | ("integration_connected") | ("integration_disconnected") | ("billing_plan_changed") | ("billing_plan_change_cancelled") | ("billing_subscription_cancelled") | ("billing_subscription_reactivated") | ("billing_payment_method_changed") | ("billing_addon_changed") | ("automation_published") | ("automation_status_changed") | ("automation_deleted") | ("flow_objective_paused") | ("flow_objective_resumed") | ("partner_collaboration_requested") | ("partner_collaboration_approved") | ("partner_collaboration_declined") | ("partner_collaboration_role_changed") | ("partner_collaboration_ended") | ("partner_collaboration_expired") | ("partner_collaboration_agent_access_changed") | ("collaborator_request_code_rotated") | ("client_transfer_created") | ("client_transfer_offered") | ("client_transfer_owner_changed") | ("client_transfer_cancelled") | ("client_transfer_expired") | ("client_transfer_accepted")> | undefined; targetType?: ("account") | ("member") | ("client") | ("data_export") | ("api_token") | ("oauth_client") | ("oauth_connection") | ("webhook_endpoint") | ("integration") | ("subscription") | ("automation") | ("flow_objective") | ("partner_collaboration") | undefined; targetId?: string | undefined; occurredStartAt?: string | undefined; occurredEndAt?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; action: ("member_invited") | ("member_invite_revoked") | ("member_role_changed") | ("member_removed") | ("member_deactivated") | ("member_reactivated") | ("member_sessions_revoked") | ("account_ownership_transferred") | ("account_deletion_requested") | ("client_deleted") | ("client_purged") | ("clients_trash_emptied") | ("clients_merged") | ("data_export_requested") | ("api_token_created") | ("api_token_rotated") | ("api_token_revoked") | ("oauth_grant_created") | ("oauth_grant_reduced") | ("oauth_grant_revoked") | ("webhook_endpoint_created") | ("webhook_endpoint_updated") | ("webhook_endpoint_enabled_changed") | ("webhook_endpoint_secret_rotated") | ("webhook_endpoint_deleted") | ("integration_connected") | ("integration_disconnected") | ("billing_plan_changed") | ("billing_plan_change_cancelled") | ("billing_subscription_cancelled") | ("billing_subscription_reactivated") | ("billing_payment_method_changed") | ("billing_addon_changed") | ("automation_published") | ("automation_status_changed") | ("automation_deleted") | ("flow_objective_paused") | ("flow_objective_resumed") | ("partner_collaboration_requested") | ("partner_collaboration_approved") | ("partner_collaboration_declined") | ("partner_collaboration_role_changed") | ("partner_collaboration_ended") | ("partner_collaboration_expired") | ("partner_collaboration_agent_access_changed") | ("collaborator_request_code_rotated") | ("client_transfer_created") | ("client_transfer_offered") | ("client_transfer_owner_changed") | ("client_transfer_cancelled") | ("client_transfer_expired") | ("client_transfer_accepted"); occurredAt: string; operationId: string; surface: (string) | (null); actor: { type: ("user") | ("api_token") | ("oauth_client") | ("flow") | ("automation") | ("operator") | ("system"); id: (string) | (null); userId: (ApiUserId) | (null); displayName: (string) | (null); oauthClientName: (string) | (null); partner: ({ partnerAccountId: string; name: (string) | (null); }) | (null); }; target: { type: ("account") | ("member") | ("client") | ("data_export") | ("api_token") | ("oauth_client") | ("oauth_connection") | ("webhook_endpoint") | ("integration") | ("subscription") | ("automation") | ("flow_objective") | ("partner_collaboration"); id: (string) | (null); displayName: (string) | (null); available: (boolean) | (null); }; changes: Record<string, (string) | (number) | (boolean) | (null) | (Array<string>)>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("INVALID_CURSOR")>;
  };
  "account.company.get": {
    input: Record<string, never>;
    output: { id: string; company: (AccountCompanyGetOutputCompany) | (null); capabilities: { canEditCompany: boolean; canDeleteAccount: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "account.company.update": {
    input: { firstName?: string | undefined; lastName?: string | undefined; companyName?: string | undefined; brandName?: string | undefined; address?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; taxId?: string | undefined; companyMail?: string | undefined; bookkeepingMail?: string | undefined; phone?: string | undefined; website?: string | undefined; imprintUrl?: string | undefined; dataPrivacyUrl?: string | undefined; termsOfServiceUrl?: string | undefined; noInvoice?: (boolean) | (null) | undefined; thankYouPage?: (boolean) | (null) | undefined; thankYouPageUrl?: string | undefined; logoStorageId?: string | undefined; circleLogoStorageId?: string | undefined; imageUrl?: string | undefined; ustId?: string | undefined; legalForm?: string | undefined; commercialRegisterNumber?: string | undefined; districtCourt?: string | undefined; industry?: ("it") | ("finance") | ("healthcare") | ("education") | ("manufacturing") | ("retail") | ("automotive") | ("energy") | ("construction") | ("media") | ("logistics") | ("agriculture") | ("tourism") | ("consulting") | ("coaching") | ("realestate") | ("other") | undefined; niche?: (("business_coach") | ("life_coach") | ("health_fitness_coach") | ("career_coach") | ("relationship_coach") | ("other")) | (null) | undefined; legalRepresentatives?: Array<({ name?: string | undefined; type?: string | undefined; }) & (Record<string, ApiJsonValue>)> | undefined; legalFormCategory?: ("kapitalgesellschaft") | ("personengesellschaft") | ("einzelunternehmen") | ("sonstige") | undefined; bankName?: (string) | (null) | undefined; iban?: (string) | (null) | undefined; bic?: (string) | (null) | undefined; workspaceIconBgColor?: string | undefined; primaryColor?: (string) | (null) | undefined; accentColor?: (string) | (null) | undefined; workspaceIconPath?: string | undefined; shortDescription?: string | undefined; socialLinks?: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>> | undefined; portalImageStorageId?: string | undefined; };
    output: { id: string; company: AccountCompanyGetOutputCompany; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PROVIDER_UNAVAILABLE")>;
  };
  "account.externalAgents.settings.get": {
    input: Record<string, never>;
    output: { id: string; enabled: boolean; maximumAutonomyTier: ("read_only") | ("confirm_all") | ("assist") | ("act_independently") | ("full_auto"); updatedAt: (string) | (null); canManage: boolean; operatorCeiling: { ceiling: ("read_only") | ("confirm_all") | ("assist") | ("act_independently") | ("full_auto"); tiers: Array<{ tier: ("read_only") | ("confirm_all") | ("assist") | ("act_independently") | ("full_auto"); allowed: boolean; }>; lockedTiers: Array<("read_only") | ("confirm_all") | ("assist") | ("act_independently") | ("full_auto")>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "account.get": {
    input: Record<string, never>;
    output: { id: string; account: AccountGetOutputAccount; capabilities: { canUpdateSettings: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "account.oauthClients.access.revoke": {
    input: { connectionId: string; } & { confirm?: true | undefined; };
    output: { connectionId: string; revokedAt: string; revision: number; requiresReauthorization: true; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "account.oauthClients.activity.list": {
    input: { clientId: ApiClientId; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; operationId: string; actorType: ("integration") | ("service"); actorId: string; transport: ("http") | ("mcp"); oauthClientId: (string) | (null); oauthGrantingUserId: (string) | (null); mcpToolName: (string) | (null); confirmationDecision: ("not_required") | ("accepted") | ("rejected"); confirmationMethod: (("explicit_confirm") | ("elicitation")) | (null); outcome: ("succeeded") | ("rejected") | ("failed"); status: number; errorCode: (string) | (null); durationMs: number; requestId: string; occurredAt: string; expiresAt: string; targetAccount: ({ id: string; name: (string) | (null); }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "account.oauthClients.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ clientId: ApiClientId; name: string; uri: (string) | (null); icon: (string) | (null); grantingUserId: string; grantingUserName: (string) | (null); scopeBundleId: string; scopes: Array<string>; createdAt: string; lastUsedAt: (string) | (null); connectionId: (string) | (null); areas: Array<string>; autonomy: (("read_only") | ("assist") | ("act_independently") | ("full_auto")) | (null); revision: (number) | (null); status: (("active") | ("revoked")) | (null); account: ({ id: string; name: (string) | (null); }) | (null); agent: ({ id: string; name: (string) | (null); }) | (null); broadAreas: Array<string>; autonomyPreset: (("read_only") | ("assist") | ("act_independently") | ("full_auto")) | (null); accessPreview: ({ summary: string; items: Array<{ label: string; description: (string) | (null); }>; }) | (null); approvalRequired: ({ required: boolean; summary: string; }) | (null); accessStatus: (string) | (null); effectiveAutonomy: ({ rung: ("read_only") | ("confirm_all") | ("assist") | ("act_independently") | ("full_auto"); limitedBy: ("grant_preset") | ("account_external_agents") | ("operator") | ("member_trust") | ("client_agent_access") | ("client_external_agents") | ("client_operator"); disabledReason: (("account_external_agents_disabled") | ("client_external_agents_disabled") | ("client_agent_access_off")) | (null); presets: Array<{ id: ("read_only") | ("assist") | ("act_independently") | ("full_auto"); allowed: boolean; }>; }) | (null); capabilities: { canRevoke: boolean; canReduce: boolean; canViewActivity: boolean; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "account.oauthClients.revoke": {
    input: { clientId: ApiClientId; } & { confirm?: true | undefined; };
    output: { clientId: ApiClientId; revokedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "account.settings.update": {
    input: { timezone?: string | undefined; language?: (("de") | ("en")) | (null) | undefined; contractSignatureMode?: ("consent") | ("typed") | ("drawn") | undefined; };
    output: { id: string; account: AccountGetOutputAccount; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type AccountOperationId = keyof AccountContractMap;

export const accountOperationIds = [
  "account.apiTokens.capabilities.get",
  "account.apiTokens.create",
  "account.apiTokens.list",
  "account.apiTokens.revoke",
  "account.apiTokens.rotate",
  "account.apiTokens.usage.get",
  "account.apiTokens.usage.list",
  "account.auditLog.capabilities.get",
  "account.auditLog.list",
  "account.company.get",
  "account.company.update",
  "account.externalAgents.settings.get",
  "account.get",
  "account.oauthClients.access.revoke",
  "account.oauthClients.activity.list",
  "account.oauthClients.list",
  "account.oauthClients.revoke",
  "account.settings.update",
] as const satisfies readonly AccountOperationId[];

export const accountOperationMetadata: Readonly<Record<AccountOperationId, PublicApiOperationMetadata>> = {
  "account.apiTokens.capabilities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "accountApiTokensCapabilitiesGet",
    contractUri: "moreflow://operations/account.apiTokens.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/account.apiTokens.capabilities.get/output-schema",
    errors: declaredErrors("account.apiTokens.capabilities.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "account.apiTokens.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "accountApiTokensCreate",
    contractUri: "moreflow://operations/account.apiTokens.create/contract",
    outputSchemaUri: "moreflow://operations/account.apiTokens.create/output-schema",
    errors: declaredErrors("account.apiTokens.create", [3,12,4,5,6,13,14,7,8,9,10,11,15,16,17,18])
  },
  "account.apiTokens.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "accountApiTokensList",
    contractUri: "moreflow://operations/account.apiTokens.list/contract",
    outputSchemaUri: "moreflow://operations/account.apiTokens.list/output-schema",
    errors: declaredErrors("account.apiTokens.list", [2,3,4,5,6,7,8,9,10,11,15,16,19])
  },
  "account.apiTokens.revoke": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "accountApiTokensRevoke",
    contractUri: "moreflow://operations/account.apiTokens.revoke/contract",
    outputSchemaUri: "moreflow://operations/account.apiTokens.revoke/output-schema",
    errors: declaredErrors("account.apiTokens.revoke", [2,12,4,5,6,14,7,8,9,10,11,15,16,20,21])
  },
  "account.apiTokens.rotate": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "accountApiTokensRotate",
    contractUri: "moreflow://operations/account.apiTokens.rotate/contract",
    outputSchemaUri: "moreflow://operations/account.apiTokens.rotate/output-schema",
    errors: declaredErrors("account.apiTokens.rotate", [2,12,4,5,6,14,7,8,9,10,11,15,16,20,22,23])
  },
  "account.apiTokens.usage.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "accountApiTokensUsageGet",
    contractUri: "moreflow://operations/account.apiTokens.usage.get/contract",
    outputSchemaUri: "moreflow://operations/account.apiTokens.usage.get/output-schema",
    errors: declaredErrors("account.apiTokens.usage.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "account.apiTokens.usage.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "accountApiTokensUsageList",
    contractUri: "moreflow://operations/account.apiTokens.usage.list/contract",
    outputSchemaUri: "moreflow://operations/account.apiTokens.usage.list/output-schema",
    errors: declaredErrors("account.apiTokens.usage.list", [0,1,2,3,4,5,6,7,8,9,10,11,24])
  },
  "account.auditLog.capabilities.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "accountAuditLogCapabilitiesGet",
    contractUri: "moreflow://operations/account.auditLog.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/account.auditLog.capabilities.get/output-schema",
    errors: declaredErrors("account.auditLog.capabilities.get", [0,2,3,4,5,6,7,8,9,10,11,25])
  },
  "account.auditLog.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "accountAuditLogList",
    contractUri: "moreflow://operations/account.auditLog.list/contract",
    outputSchemaUri: "moreflow://operations/account.auditLog.list/output-schema",
    errors: declaredErrors("account.auditLog.list", [0,2,3,4,5,6,7,8,9,10,11,25,26])
  },
  "account.company.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "accountCompanyGet",
    contractUri: "moreflow://operations/account.company.get/contract",
    outputSchemaUri: "moreflow://operations/account.company.get/output-schema",
    errors: declaredErrors("account.company.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "account.company.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "accountCompanyUpdate",
    contractUri: "moreflow://operations/account.company.update/contract",
    outputSchemaUri: "moreflow://operations/account.company.update/output-schema",
    errors: declaredErrors("account.company.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,27])
  },
  "account.externalAgents.settings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "accountExternalAgentsSettingsGet",
    contractUri: "moreflow://operations/account.externalAgents.settings.get/contract",
    outputSchemaUri: "moreflow://operations/account.externalAgents.settings.get/output-schema",
    errors: declaredErrors("account.externalAgents.settings.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "account.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "accountGet",
    contractUri: "moreflow://operations/account.get/contract",
    outputSchemaUri: "moreflow://operations/account.get/output-schema",
    errors: declaredErrors("account.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "account.oauthClients.access.revoke": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "accountOauthClientsAccessRevoke",
    contractUri: "moreflow://operations/account.oauthClients.access.revoke/contract",
    outputSchemaUri: "moreflow://operations/account.oauthClients.access.revoke/output-schema",
    errors: declaredErrors("account.oauthClients.access.revoke", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
  "account.oauthClients.activity.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "accountOauthClientsActivityList",
    contractUri: "moreflow://operations/account.oauthClients.activity.list/contract",
    outputSchemaUri: "moreflow://operations/account.oauthClients.activity.list/output-schema",
    errors: declaredErrors("account.oauthClients.activity.list", [0,1,2,3,4,5,6,7,8,9,10,11,28])
  },
  "account.oauthClients.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "accountOauthClientsList",
    contractUri: "moreflow://operations/account.oauthClients.list/contract",
    outputSchemaUri: "moreflow://operations/account.oauthClients.list/output-schema",
    errors: declaredErrors("account.oauthClients.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "account.oauthClients.revoke": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "accountOauthClientsRevoke",
    contractUri: "moreflow://operations/account.oauthClients.revoke/contract",
    outputSchemaUri: "moreflow://operations/account.oauthClients.revoke/output-schema",
    errors: declaredErrors("account.oauthClients.revoke", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
  "account.settings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "accountSettingsUpdate",
    contractUri: "moreflow://operations/account.settings.update/contract",
    outputSchemaUri: "moreflow://operations/account.settings.update/output-schema",
    errors: declaredErrors("account.settings.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
};

export interface AccountModuleClient {
  /**
   * Api Tokens Capabilities Get.
   *
   * The authenticated account selects the tenant; callers never supply an account id.
   *
   * Operation `account.apiTokens.capabilities.get` (query, beta, contract v1).
   *
   * @example current account
   * ```ts
   * await moreflow.accountApiTokensCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountApiTokensCapabilitiesGet(
    input?: AccountContractMap["account.apiTokens.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.capabilities.get"]['output']>;

  /**
   * The token persists the requested scope bundles and exact operation ids; bundles are expanded
   * against the live catalog on every request. A session owner or admin may grant any grantable
   * bundle or public operation; an integration credential may delegate a bundle only when its own
   * token holds that bundle, an exact id only when it can call it, and origins, forms and a lifetime
   * only within its own, and is recorded as the origin of the token. The expiry defaults to 90 days.
   *
   * Operation `account.apiTokens.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `API_TOKEN_LIMIT_REACHED`: The account already holds the maximum number of active API tokens (a
   *   security limit equal for every plan); revoke a token no integration uses any more. Recovery:
   *   `account.apiTokens.revoke`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.accountApiTokensCreate({
   *   label: "Nightly sync agent",
   *   scopes: [
   *     "clients.list"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountApiTokensCreate(
    input: AccountContractMap["account.apiTokens.create"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.create"]['output']>;

  /**
   * Returns every API token of the account, including revoked ones, with the credential or session
   * that minted each; secrets are never returned.
   *
   * Operation `account.apiTokens.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("account.apiTokens.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `account.apiTokens.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.accountApiTokensList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountApiTokensList(
    input?: AccountContractMap["account.apiTokens.list"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.list"]['output']>;

  /**
   * Any API token of the account can be revoked, except that an integration credential cannot revoke
   * itself. Revocation is idempotent.
   *
   * Operation `account.apiTokens.revoke` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.accountApiTokensRevoke({
   *   tokenId: "11111111-1111-4111-8111-111111111111"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountApiTokensRevoke(
    input: AccountContractMap["account.apiTokens.revoke"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.revoke"]['output']>;

  /**
   * The replacement keeps the predecessor’s scopes and restrictions and expires 90 days after
   * rotation, regardless of the predecessor’s expiry (including no expiry). An integration
   * credential must hold every scope of the target, cannot rotate itself, and is recorded as the
   * origin of the replacement.
   *
   * Operation `account.apiTokens.rotate` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The target token is revoked, or it was revoked or changed before rotation completed.
   *   Recovery: `account.apiTokens.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.accountApiTokensRotate({
   *   tokenId: "11111111-1111-4111-8111-111111111111",
   *   overlapSeconds: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountApiTokensRotate(
    input: AccountContractMap["account.apiTokens.rotate"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.rotate"]['output']>;

  /**
   * Api Tokens Usage Get.
   *
   * The authenticated account selects the tenant; callers receive no token secret.
   *
   * Operation `account.apiTokens.usage.get` (query, beta, contract v1).
   *
   * @example one token
   * ```ts
   * await moreflow.accountApiTokensUsageGet({
   *   tokenId: "11111111-1111-4111-8111-111111111111"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountApiTokensUsageGet(
    input: AccountContractMap["account.apiTokens.usage.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.usage.get"]['output']>;

  /**
   * Api Tokens Usage List.
   *
   * The authenticated account selects the tenant; callers receive no token secrets.
   *
   * Operation `account.apiTokens.usage.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("account.apiTokens.usage.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `account.apiTokens.usage.list`.
   *
   * @example multiple tokens
   * ```ts
   * await moreflow.accountApiTokensUsageList({
   *   tokenIds: [
   *     "11111111-1111-4111-8111-111111111111",
   *     "22222222-2222-4222-8222-222222222222"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountApiTokensUsageList(
    input: AccountContractMap["account.apiTokens.usage.list"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.usage.list"]['output']>;

  /**
   * Get account audit log capabilities.
   *
   * Owners and admins read and export the audit log; entries are kept for 730 days.
   *
   * Operation `account.auditLog.capabilities.get` (query, stable, contract v1).
   *
   * @example Audit log capabilities
   * ```ts
   * await moreflow.accountAuditLogCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountAuditLogCapabilitiesGet(
    input?: AccountContractMap["account.auditLog.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.auditLog.capabilities.get"]['output']>;

  /**
   * List account audit log.
   *
   * Returns sensitive account actions (team changes, client deletion, data exports, API tokens and
   * connected agents, webhooks, integrations, billing, automations) with actor, time, target, and a
   * secret-free change summary. Owners and admins only, who may also export it; entries are kept for
   * 730 days.
   *
   * Operation `account.auditLog.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("account.auditLog.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `account.auditLog.list`.
   *
   * @example latest entries
   * ```ts
   * await moreflow.accountAuditLogList({
   *   limit: 50
   * });
   * ```
   *
   * @example API token changes
   * ```ts
   * await moreflow.accountAuditLogList({
   *   actions: [
   *     "api_token_created",
   *     "api_token_revoked"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountAuditLogList(
    input?: AccountContractMap["account.auditLog.list"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.auditLog.list"]['output']>;

  /**
   * Account Company Get.
   *
   * Returns the account's company profile (legal name, address, tax ids, bank details, branding) or
   * null when none exists, plus capabilities stating whether the caller may edit the company and
   * whether they may delete the account. Requires membership in the account.
   *
   * Operation `account.company.get` (query, beta, contract v1).
   *
   * @example Open the company settings page
   * ```ts
   * await moreflow.accountCompanyGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountCompanyGet(
    input?: AccountContractMap["account.company.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.company.get"]['output']>;

  /**
   * Account Company Update.
   *
   * Updates company profile fields such as legal name, address, tax ids, bank details, and branding.
   * Requires owner or admin role.
   *
   * Operation `account.company.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PROVIDER_UNAVAILABLE`: The company logo or portal image storage provider is unavailable.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Update company name
   * ```ts
   * await moreflow.accountCompanyUpdate({
   *   companyName: "Acme GmbH"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountCompanyUpdate(
    input?: AccountContractMap["account.company.update"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.company.update"]['output']>;

  /**
   * Read the External agents setting.
   *
   * Connected agents (OAuth apps such as Claude or ChatGPT over MCP, and static API/MCP tokens) are
   * governed by this setting, independent of the Flow AI settings. Each connection keeps its own
   * consent preset; this ceiling only lowers it. Member trust, partner agent access, denied
   * operations and the platform operator ceiling still apply. Any active member may read it;
   * canManage says whether the caller may change it.
   *
   * Operation `account.externalAgents.settings.get` (query, beta, contract v1).
   *
   * @example Read the External agents setting
   * ```ts
   * await moreflow.accountExternalAgentsSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountExternalAgentsSettingsGet(
    input?: AccountContractMap["account.externalAgents.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.externalAgents.settings.get"]['output']>;

  /**
   * Account Get.
   *
   * Returns the account record (name, plan, locale, settings) together with capability flags saying
   * what the calling member may change, such as whether they can edit settings or transfer
   * ownership. Requires membership in the account.
   *
   * Operation `account.get` (query, beta, contract v1).
   *
   * @example Load the current account settings
   * ```ts
   * await moreflow.accountGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountGet(
    input?: AccountContractMap["account.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.get"]['output']>;

  /**
   * Reduce connected agent access.
   *
   * Reductions revoke the current token and consent before a narrower connection is re-authorized.
   *
   * Operation `account.oauthClients.access.revoke` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * @example default request
   * ```ts
   * await moreflow.accountOauthClientsAccessRevoke({
   *   connectionId: "bbbbb9b1-1921-4f7b-ac72-e465dd098336"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountOauthClientsAccessRevoke(
    input: AccountContractMap["account.oauthClients.access.revoke"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.oauthClients.access.revoke"]['output']>;

  /**
   * Connected agent activity.
   *
   * Returns only this account and OAuth client activity within the existing retention window.
   *
   * Operation `account.oauthClients.activity.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("account.oauthClients.activity.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `account.oauthClients.activity.list`.
   *
   * @example default request
   * ```ts
   * await moreflow.accountOauthClientsActivityList({
   *   clientId: "df281ec4-3ce2-40dc-a481-836e37036d1d",
   *   limit: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountOauthClientsActivityList(
    input: AccountContractMap["account.oauthClients.activity.list"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.oauthClients.activity.list"]['output']>;

  /**
   * List connected agents.
   *
   * Returns secret-free connected OAuth client metadata, the granting user, the selected scope
   * bundle, and retained invocation last-use time.
   *
   * Operation `account.oauthClients.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("account.oauthClients.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `account.oauthClients.list`.
   *
   * @example current account connections
   * ```ts
   * await moreflow.accountOauthClientsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountOauthClientsList(
    input?: AccountContractMap["account.oauthClients.list"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.oauthClients.list"]['output']>;

  /**
   * Revoke connected agent.
   *
   * Revokes only the selected account grant, invalidates its access and refresh tokens, and leaves
   * connections for other accounts untouched.
   *
   * Operation `account.oauthClients.revoke` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * @example revoke a connection
   * ```ts
   * await moreflow.accountOauthClientsRevoke({
   *   clientId: "client.example/agent"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountOauthClientsRevoke(
    input: AccountContractMap["account.oauthClients.revoke"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.oauthClients.revoke"]['output']>;

  /**
   * Account Settings Update.
   *
   * Updates the signed-in account settings. Requires the account owner.
   *
   * Operation `account.settings.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * @example Set account timezone
   * ```ts
   * await moreflow.accountSettingsUpdate({
   *   timezone: "Europe/Berlin"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  accountSettingsUpdate(
    input?: AccountContractMap["account.settings.update"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.settings.update"]['output']>;
}

export const accountMethodEntries: ReadonlyArray<readonly [method: string, operationId: AccountOperationId]> = [
  ["accountApiTokensCapabilitiesGet", "account.apiTokens.capabilities.get"],
  ["accountApiTokensCreate", "account.apiTokens.create"],
  ["accountApiTokensList", "account.apiTokens.list"],
  ["accountApiTokensRevoke", "account.apiTokens.revoke"],
  ["accountApiTokensRotate", "account.apiTokens.rotate"],
  ["accountApiTokensUsageGet", "account.apiTokens.usage.get"],
  ["accountApiTokensUsageList", "account.apiTokens.usage.list"],
  ["accountAuditLogCapabilitiesGet", "account.auditLog.capabilities.get"],
  ["accountAuditLogList", "account.auditLog.list"],
  ["accountCompanyGet", "account.company.get"],
  ["accountCompanyUpdate", "account.company.update"],
  ["accountExternalAgentsSettingsGet", "account.externalAgents.settings.get"],
  ["accountGet", "account.get"],
  ["accountOauthClientsAccessRevoke", "account.oauthClients.access.revoke"],
  ["accountOauthClientsActivityList", "account.oauthClients.activity.list"],
  ["accountOauthClientsList", "account.oauthClients.list"],
  ["accountOauthClientsRevoke", "account.oauthClients.revoke"],
  ["accountSettingsUpdate", "account.settings.update"],
];

export function createAccountModuleClient(invoker: OperationInvoker): AccountModuleClient {
  return {
    accountApiTokensCapabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("account.apiTokens.capabilities.get", input, options) as Promise<AccountContractMap["account.apiTokens.capabilities.get"]['output']>;
    },
    accountApiTokensCreate(input, options) {
      return invoker.invokeOperation("account.apiTokens.create", input, options) as Promise<AccountContractMap["account.apiTokens.create"]['output']>;
    },
    accountApiTokensList(input = {}, options) {
      return invoker.invokeOperation("account.apiTokens.list", input, options) as Promise<AccountContractMap["account.apiTokens.list"]['output']>;
    },
    accountApiTokensRevoke(input, options) {
      return invoker.invokeOperation("account.apiTokens.revoke", input, options) as Promise<AccountContractMap["account.apiTokens.revoke"]['output']>;
    },
    accountApiTokensRotate(input, options) {
      return invoker.invokeOperation("account.apiTokens.rotate", input, options) as Promise<AccountContractMap["account.apiTokens.rotate"]['output']>;
    },
    accountApiTokensUsageGet(input, options) {
      return invoker.invokeOperation("account.apiTokens.usage.get", input, options) as Promise<AccountContractMap["account.apiTokens.usage.get"]['output']>;
    },
    accountApiTokensUsageList(input, options) {
      return invoker.invokeOperation("account.apiTokens.usage.list", input, options) as Promise<AccountContractMap["account.apiTokens.usage.list"]['output']>;
    },
    accountAuditLogCapabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("account.auditLog.capabilities.get", input, options) as Promise<AccountContractMap["account.auditLog.capabilities.get"]['output']>;
    },
    accountAuditLogList(input = {}, options) {
      return invoker.invokeOperation("account.auditLog.list", input, options) as Promise<AccountContractMap["account.auditLog.list"]['output']>;
    },
    accountCompanyGet(input = {}, options) {
      return invoker.invokeOperation("account.company.get", input, options) as Promise<AccountContractMap["account.company.get"]['output']>;
    },
    accountCompanyUpdate(input = {}, options) {
      return invoker.invokeOperation("account.company.update", input, options) as Promise<AccountContractMap["account.company.update"]['output']>;
    },
    accountExternalAgentsSettingsGet(input = {}, options) {
      return invoker.invokeOperation("account.externalAgents.settings.get", input, options) as Promise<AccountContractMap["account.externalAgents.settings.get"]['output']>;
    },
    accountGet(input = {}, options) {
      return invoker.invokeOperation("account.get", input, options) as Promise<AccountContractMap["account.get"]['output']>;
    },
    accountOauthClientsAccessRevoke(input, options) {
      return invoker.invokeOperation("account.oauthClients.access.revoke", input, options) as Promise<AccountContractMap["account.oauthClients.access.revoke"]['output']>;
    },
    accountOauthClientsActivityList(input, options) {
      return invoker.invokeOperation("account.oauthClients.activity.list", input, options) as Promise<AccountContractMap["account.oauthClients.activity.list"]['output']>;
    },
    accountOauthClientsList(input = {}, options) {
      return invoker.invokeOperation("account.oauthClients.list", input, options) as Promise<AccountContractMap["account.oauthClients.list"]['output']>;
    },
    accountOauthClientsRevoke(input, options) {
      return invoker.invokeOperation("account.oauthClients.revoke", input, options) as Promise<AccountContractMap["account.oauthClients.revoke"]['output']>;
    },
    accountSettingsUpdate(input = {}, options) {
      return invoker.invokeOperation("account.settings.update", input, options) as Promise<AccountContractMap["account.settings.update"]['output']>;
    },
  };
}
