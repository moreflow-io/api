// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiAccountId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';

import type { ApiOperationError, StandardApiErrorCode, AccountApiTokensListOutputItems, AccountCompanyGetOutputCompany, AccountGetOutputAccount } from '../shared-types.generated.js';

export type AccountContractMap = {
  "account.apiTokens.create": {
    input: { label: string; scopes: Array<string>; expiresAt?: string | undefined; allowedDomains?: Array<string> | undefined; allowedFormIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; label: string; tokenPrefix: string; scopes: Array<string>; grantedScopes: Array<string>; allowedDomains: Array<string>; allowedFormIds: Array<string>; enabled: boolean; readOnly: boolean; rateLimited: boolean; createdBy: (string) | (null); origin: { kind: ("session") | ("api_token") | ("oauth_grant"); credentialId: (string) | (null); credentialLabel: (string) | (null); }; createdAt: string; expiresAt: (string) | (null); revokedAt: (string) | (null); lastUsedAt: (string) | (null); stale: boolean; token: string; };
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "API_TOKEN_LIMIT_REACHED">;
  };
  "account.apiTokens.list": {
    input: { include?: Array<("createdBy") | ("origin.credentialLabel")> | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<AccountApiTokensListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_CURSOR">;
  };
  "account.apiTokens.revoke": {
    input: { tokenId: string; } & { confirm?: true | undefined; };
    output: AccountApiTokensListOutputItems;
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "IDEMPOTENCY_KEY_REQUIRED" | "INVALID_STATE">;
  };
  "account.apiTokens.rotate": {
    input: { tokenId: string; overlapSeconds?: number | undefined; } & { confirm?: true | undefined; };
    output: { id: string; label: string; tokenPrefix: string; scopes: Array<string>; grantedScopes: Array<string>; allowedDomains: Array<string>; allowedFormIds: Array<string>; enabled: boolean; readOnly: boolean; rateLimited: boolean; createdBy: (string) | (null); origin: { kind: ("session") | ("api_token") | ("oauth_grant"); credentialId: (string) | (null); credentialLabel: (string) | (null); }; createdAt: string; expiresAt: (string) | (null); revokedAt: (string) | (null); lastUsedAt: (string) | (null); stale: boolean; token: string; replacedTokenId: string; };
    error: ApiOperationError<StandardApiErrorCode | "CONFIRMATION_REQUIRED" | "IDEMPOTENCY_KEY_REQUIRED" | "INVALID_STATE" | "CONFLICT">;
  };
  "account.auditLog.capabilities.get": {
    input: Record<string, never>;
    output: { id: "capabilities"; canExport: boolean; retentionDays: number; };
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "account.auditLog.list": {
    input: { include?: Array<"changes"> | undefined; query?: string | undefined; actorType?: ("user") | ("api_token") | ("oauth_client") | ("flow") | ("automation") | ("operator") | ("system") | undefined; actorId?: string | undefined; actions?: Array<("member_invited") | ("member_invite_revoked") | ("member_role_changed") | ("member_removed") | ("member_deactivated") | ("member_reactivated") | ("member_sessions_revoked") | ("account_ownership_transferred") | ("account_deletion_requested") | ("client_deleted") | ("client_purged") | ("clients_trash_emptied") | ("clients_merged") | ("data_export_requested") | ("api_token_created") | ("api_token_rotated") | ("api_token_revoked") | ("oauth_grant_created") | ("oauth_grant_reduced") | ("oauth_grant_revoked") | ("webhook_endpoint_created") | ("webhook_endpoint_updated") | ("webhook_endpoint_enabled_changed") | ("webhook_endpoint_secret_rotated") | ("webhook_endpoint_deleted") | ("integration_connected") | ("integration_disconnected") | ("billing_plan_changed") | ("billing_plan_change_cancelled") | ("billing_subscription_cancelled") | ("billing_subscription_reactivated") | ("billing_subscription_paused") | ("billing_subscription_resumed") | ("billing_payment_method_changed") | ("billing_addon_changed") | ("automation_published") | ("automation_status_changed") | ("automation_deleted") | ("flow_objective_paused") | ("flow_objective_resumed") | ("partner_collaboration_requested") | ("partner_collaboration_approved") | ("partner_collaboration_declined") | ("partner_collaboration_role_changed") | ("partner_collaboration_ended") | ("partner_collaboration_expired") | ("partner_collaboration_agent_access_changed") | ("collaborator_request_code_rotated") | ("client_transfer_created") | ("client_transfer_offered") | ("client_transfer_owner_changed") | ("client_transfer_cancelled") | ("client_transfer_expired") | ("client_transfer_accepted")> | undefined; targetType?: ("account") | ("member") | ("client") | ("data_export") | ("api_token") | ("oauth_client") | ("oauth_connection") | ("webhook_endpoint") | ("integration") | ("subscription") | ("automation") | ("flow_objective") | ("partner_collaboration") | undefined; targetId?: string | undefined; occurredStartAt?: string | undefined; occurredEndAt?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; action: ("member_invited") | ("member_invite_revoked") | ("member_role_changed") | ("member_removed") | ("member_deactivated") | ("member_reactivated") | ("member_sessions_revoked") | ("account_ownership_transferred") | ("account_deletion_requested") | ("client_deleted") | ("client_purged") | ("clients_trash_emptied") | ("clients_merged") | ("data_export_requested") | ("api_token_created") | ("api_token_rotated") | ("api_token_revoked") | ("oauth_grant_created") | ("oauth_grant_reduced") | ("oauth_grant_revoked") | ("webhook_endpoint_created") | ("webhook_endpoint_updated") | ("webhook_endpoint_enabled_changed") | ("webhook_endpoint_secret_rotated") | ("webhook_endpoint_deleted") | ("integration_connected") | ("integration_disconnected") | ("billing_plan_changed") | ("billing_plan_change_cancelled") | ("billing_subscription_cancelled") | ("billing_subscription_reactivated") | ("billing_subscription_paused") | ("billing_subscription_resumed") | ("billing_payment_method_changed") | ("billing_addon_changed") | ("automation_published") | ("automation_status_changed") | ("automation_deleted") | ("flow_objective_paused") | ("flow_objective_resumed") | ("partner_collaboration_requested") | ("partner_collaboration_approved") | ("partner_collaboration_declined") | ("partner_collaboration_role_changed") | ("partner_collaboration_ended") | ("partner_collaboration_expired") | ("partner_collaboration_agent_access_changed") | ("collaborator_request_code_rotated") | ("client_transfer_created") | ("client_transfer_offered") | ("client_transfer_owner_changed") | ("client_transfer_cancelled") | ("client_transfer_expired") | ("client_transfer_accepted"); occurredAt: string; operationId: string; surface: (string) | (null); actor: { type: ("user") | ("api_token") | ("oauth_client") | ("flow") | ("automation") | ("operator") | ("system"); id: (string) | (null); userId: (string) | (null); displayName: (string) | (null); oauthClientName: (string) | (null); partner: ({ partnerAccountId: ApiAccountId; name: (string) | (null); }) | (null); }; target: { type: ("account") | ("member") | ("client") | ("data_export") | ("api_token") | ("oauth_client") | ("oauth_connection") | ("webhook_endpoint") | ("integration") | ("subscription") | ("automation") | ("flow_objective") | ("partner_collaboration"); id: (string) | (null); displayName: (string) | (null); available: (boolean) | (null); }; changes: Record<string, (string) | (number) | (boolean) | (null) | (Array<string>)>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_CURSOR">;
  };
  "account.company.get": {
    input: Record<string, never>;
    output: { id: string; company: (AccountCompanyGetOutputCompany) | (null); capabilities: { canEditCompany: boolean; canDeleteAccount: boolean; }; billingDetailsIssue: ({ state: ("pending") | ("incomplete") | ("refused") | ("vat_id_country"); fields: Array<string>; }) | (null); };
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "account.company.update": {
    input: { firstName?: string | undefined; lastName?: string | undefined; companyName?: string | undefined; brandName?: string | undefined; address?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; taxId?: string | undefined; companyMail?: string | undefined; bookkeepingMail?: string | undefined; phone?: string | undefined; website?: string | undefined; imprintUrl?: string | undefined; dataPrivacyUrl?: string | undefined; termsOfServiceUrl?: string | undefined; noInvoice?: (boolean) | (null) | undefined; thankYouPage?: (boolean) | (null) | undefined; thankYouPageUrl?: string | undefined; logoStorageId?: string | undefined; circleLogoStorageId?: string | undefined; imageUrl?: string | undefined; ustId?: string | undefined; legalForm?: string | undefined; commercialRegisterNumber?: string | undefined; districtCourt?: string | undefined; industry?: ("it") | ("finance") | ("healthcare") | ("education") | ("manufacturing") | ("retail") | ("automotive") | ("energy") | ("construction") | ("media") | ("logistics") | ("agriculture") | ("tourism") | ("consulting") | ("coaching") | ("realestate") | ("other") | undefined; niche?: (("business_coach") | ("life_coach") | ("health_fitness_coach") | ("career_coach") | ("relationship_coach") | ("other")) | (null) | undefined; legalRepresentatives?: Array<({ name?: string | undefined; type?: string | undefined; }) & (Record<string, ApiJsonValue>)> | undefined; legalFormCategory?: ("kapitalgesellschaft") | ("personengesellschaft") | ("einzelunternehmen") | ("sonstige") | undefined; bankName?: (string) | (null) | undefined; iban?: (string) | (null) | undefined; bic?: (string) | (null) | undefined; workspaceIconBgColor?: string | undefined; primaryColor?: (string) | (null) | undefined; accentColor?: (string) | (null) | undefined; workspaceIconPath?: string | undefined; shortDescription?: string | undefined; socialLinks?: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>> | undefined; portalImageStorageId?: string | undefined; };
    output: { id: string; company: AccountCompanyGetOutputCompany; };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED" | "PROVIDER_UNAVAILABLE">;
  };
  "account.externalAgents.settings.get": {
    input: Record<string, never>;
    output: { id: string; enabled: boolean; maximumAutonomyTier: ("read_only") | ("confirm_all") | ("assist") | ("act_independently") | ("full_auto"); updatedAt: (string) | (null); canManage: boolean; operatorCeiling: { ceiling: ("read_only") | ("confirm_all") | ("assist") | ("act_independently") | ("full_auto"); tiers: Array<{ tier: ("read_only") | ("confirm_all") | ("assist") | ("act_independently") | ("full_auto"); allowed: boolean; }>; lockedTiers: Array<("read_only") | ("confirm_all") | ("assist") | ("act_independently") | ("full_auto")>; }; };
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "account.get": {
    input: Record<string, never>;
    output: { id: string; account: AccountGetOutputAccount; capabilities: { canUpdateSettings: boolean; }; };
    error: ApiOperationError<StandardApiErrorCode>;
  };
  "account.settings.update": {
    input: { timezone?: string | undefined; language?: (("de") | ("en")) | (null) | undefined; defaultCurrency?: ("EUR") | ("USD") | undefined; contractSignatureMode?: ("consent") | ("typed") | ("drawn") | undefined; };
    output: { id: string; account: AccountGetOutputAccount; };
    error: ApiOperationError<StandardApiErrorCode | "INVALID_STATE" | "IDEMPOTENCY_KEY_REQUIRED">;
  };
};

export type AccountOperationId = keyof AccountContractMap;

export const accountOperationIds = [
  "account.apiTokens.create",
  "account.apiTokens.list",
  "account.apiTokens.revoke",
  "account.apiTokens.rotate",
  "account.auditLog.capabilities.get",
  "account.auditLog.list",
  "account.company.get",
  "account.company.update",
  "account.externalAgents.settings.get",
  "account.get",
  "account.settings.update",
] as const satisfies readonly AccountOperationId[];

export const accountOperationMetadata: Readonly<Record<AccountOperationId, PublicApiOperationMetadata>> = {
  "account.apiTokens.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "accountApiTokensCreate",
    contractUri: "moreflow://operations/account.apiTokens.create/contract",
    outputSchemaUri: "moreflow://operations/account.apiTokens.create/output-schema",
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
  },
  "account.company.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "accountCompanyUpdate",
    contractUri: "moreflow://operations/account.company.update/contract",
    outputSchemaUri: "moreflow://operations/account.company.update/output-schema",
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
  },
  "account.settings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "accountSettingsUpdate",
    contractUri: "moreflow://operations/account.settings.update/contract",
    outputSchemaUri: "moreflow://operations/account.settings.update/output-schema",
  },
};

/** `client.account` and `createAccountClient()`: methods named without the `account` prefix. */
export interface AccountModuleClient {
  /**
   * Create account API token.
   *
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
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `API_TOKEN_LIMIT_REACHED`: The account already holds the maximum number of active API tokens (a
   *   security limit equal for every plan); revoke a token no integration uses any more. Recovery:
   *   `account.apiTokens.revoke`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.account.apiTokensCreate({
   *   label: "Nightly sync agent",
   *   scopes: [
   *     "clients.list"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  apiTokensCreate(
    input: AccountContractMap["account.apiTokens.create"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.create"]['output']>;

  /**
   * List account API tokens.
   *
   * Returns every API token of the account, including revoked ones, with optional origin labels and
   * creator details; secrets are never returned. Use include for createdBy or
   * origin.credentialLabel.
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
   * await moreflow.account.apiTokensList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  apiTokensList(
    input?: AccountContractMap["account.apiTokens.list"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.list"]['output']>;

  /**
   * Revoke account API token.
   *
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
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *
   * @example minimal request
   * ```ts
   * await moreflow.account.apiTokensRevoke({
   *   tokenId: "11111111-1111-4111-8111-111111111111"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  apiTokensRevoke(
    input: AccountContractMap["account.apiTokens.revoke"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.revoke"]['output']>;

  /**
   * Rotate account API token.
   *
   * The replacement keeps the predecessor’s scopes and restrictions and expires 90 days after
   * rotation (clamped to the calling integration credential’s expiry when rotated by one),
   * regardless of the predecessor’s expiry (including no expiry). An integration credential must
   * hold every scope of the target, cannot rotate an expired token or one whose origin or form
   * restrictions are wider than its own, cannot rotate itself, and is recorded as the origin of the
   * replacement.
   *
   * Operation `account.apiTokens.rotate` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `CONFLICT`: The target token is revoked, is expired for an integration caller, or was revoked or
   *   changed before rotation completed. Recovery: `account.apiTokens.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.account.apiTokensRotate({
   *   tokenId: "11111111-1111-4111-8111-111111111111",
   *   overlapSeconds: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  apiTokensRotate(
    input: AccountContractMap["account.apiTokens.rotate"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.apiTokens.rotate"]['output']>;

  /**
   * Get account audit log capabilities.
   *
   * Owners and admins read and export the audit log; entries are kept for 730 days.
   *
   * Operation `account.auditLog.capabilities.get` (query, stable, contract v1).
   *
   * @example Audit log capabilities
   * ```ts
   * await moreflow.account.auditLogCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  auditLogCapabilitiesGet(
    input?: AccountContractMap["account.auditLog.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.auditLog.capabilities.get"]['output']>;

  /**
   * List account audit log.
   *
   * Returns sensitive account actions (team changes, client deletion, data exports, API tokens and
   * connected agents, webhooks, integrations, billing, automations) with actor, time, target, and an
   * optional secret-free change summary. Owners and admins only, who may also export it; entries are
   * kept for 730 days. Use query to search names, actions and change values, and include for
   * changes.
   *
   * Operation `account.auditLog.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("account.auditLog.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `account.auditLog.list`.
   *
   * @example latest entries
   * ```ts
   * await moreflow.account.auditLogList({
   *   limit: 50
   * });
   * ```
   *
   * @example API token changes
   * ```ts
   * await moreflow.account.auditLogList({
   *   actions: [
   *     "api_token_created",
   *     "api_token_revoked"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  auditLogList(
    input?: AccountContractMap["account.auditLog.list"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.auditLog.list"]['output']>;

  /**
   * Get account company.
   *
   * Returns the account's company profile (legal name, address, branding) or null when none exists,
   * plus capabilities stating whether the caller may edit the company and whether they may delete
   * the account. Tax IDs and bank details are returned only to an owner or admin signed in to the
   * Moreflow app; for other members, API tokens and AI agents they are empty, which does not mean
   * that none are stored. Requires membership in the account.
   *
   * Operation `account.company.get` (query, beta, contract v1).
   *
   * @example Open the company settings page
   * ```ts
   * await moreflow.account.companyGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  companyGet(
    input?: AccountContractMap["account.company.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.company.get"]['output']>;

  /**
   * Update account company.
   *
   * Updates company profile fields such as legal name, legal form, address, tax ids, bank details,
   * and branding. The returned profile never contains tax ids or bank details. A US EIN and US bank
   * account are not accepted here: the owner or an admin enters them under Settings > Company.
   * Requires owner or admin role.
   *
   * Operation `account.company.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PROVIDER_UNAVAILABLE`: The company logo or portal image storage provider is unavailable.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Update company name
   * ```ts
   * await moreflow.account.companyUpdate({
   *   companyName: "Acme GmbH"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  companyUpdate(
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
   * await moreflow.account.externalAgentsSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  externalAgentsSettingsGet(
    input?: AccountContractMap["account.externalAgents.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.externalAgents.settings.get"]['output']>;

  /**
   * Get account.
   *
   * Returns the account record (name, plan, locale, settings) together with capability flags saying
   * what the calling member may change, such as whether they can edit settings or transfer
   * ownership. Requires membership in the account.
   *
   * Operation `account.get` (query, beta, contract v1).
   *
   * @example Load the current account settings
   * ```ts
   * await moreflow.account.get({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input?: AccountContractMap["account.get"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.get"]['output']>;

  /**
   * Update account settings.
   *
   * Updates the signed-in account settings. Requires the account owner.
   *
   * Operation `account.settings.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * @example Set account timezone
   * ```ts
   * await moreflow.account.settingsUpdate({
   *   timezone: "Europe/Berlin"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  settingsUpdate(
    input?: AccountContractMap["account.settings.update"]['input'],
    options?: RequestOptions
  ): Promise<AccountContractMap["account.settings.update"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface AccountFlatMethods {
  /**
   * Create account API token.
   *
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
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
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
   * List account API tokens.
   *
   * Returns every API token of the account, including revoked ones, with optional origin labels and
   * creator details; secrets are never returned. Use include for createdBy or
   * origin.credentialLabel.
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
   * Revoke account API token.
   *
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
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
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
   * Rotate account API token.
   *
   * The replacement keeps the predecessor’s scopes and restrictions and expires 90 days after
   * rotation (clamped to the calling integration credential’s expiry when rotated by one),
   * regardless of the predecessor’s expiry (including no expiry). An integration credential must
   * hold every scope of the target, cannot rotate an expired token or one whose origin or form
   * restrictions are wider than its own, cannot rotate itself, and is recorded as the origin of the
   * replacement.
   *
   * Operation `account.apiTokens.rotate` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   * - `CONFLICT`: The target token is revoked, is expired for an integration caller, or was revoked or
   *   changed before rotation completed. Recovery: `account.apiTokens.list`.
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
   * connected agents, webhooks, integrations, billing, automations) with actor, time, target, and an
   * optional secret-free change summary. Owners and admins only, who may also export it; entries are
   * kept for 730 days. Use query to search names, actions and change values, and include for
   * changes.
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
   * Get account company.
   *
   * Returns the account's company profile (legal name, address, branding) or null when none exists,
   * plus capabilities stating whether the caller may edit the company and whether they may delete
   * the account. Tax IDs and bank details are returned only to an owner or admin signed in to the
   * Moreflow app; for other members, API tokens and AI agents they are empty, which does not mean
   * that none are stored. Requires membership in the account.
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
   * Update account company.
   *
   * Updates company profile fields such as legal name, legal form, address, tax ids, bank details,
   * and branding. The returned profile never contains tax ids or bank details. A US EIN and US bank
   * account are not accepted here: the owner or an admin enters them under Settings > Company.
   * Requires owner or admin role.
   *
   * Operation `account.company.update` (mutation, beta, contract v2).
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
   * Get account.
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
   * Update account settings.
   *
   * Updates the signed-in account settings. Requires the account owner.
   *
   * Operation `account.settings.update` (mutation, beta, contract v2).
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
  ["accountApiTokensCreate", "account.apiTokens.create"],
  ["accountApiTokensList", "account.apiTokens.list"],
  ["accountApiTokensRevoke", "account.apiTokens.revoke"],
  ["accountApiTokensRotate", "account.apiTokens.rotate"],
  ["accountAuditLogCapabilitiesGet", "account.auditLog.capabilities.get"],
  ["accountAuditLogList", "account.auditLog.list"],
  ["accountCompanyGet", "account.company.get"],
  ["accountCompanyUpdate", "account.company.update"],
  ["accountExternalAgentsSettingsGet", "account.externalAgents.settings.get"],
  ["accountGet", "account.get"],
  ["accountSettingsUpdate", "account.settings.update"],
];

export function createAccountModuleClient(invoker: OperationInvoker): AccountModuleClient {
  return {
    apiTokensCreate(input, options) {
      return invoker.invokeOperation("account.apiTokens.create", input, options) as Promise<AccountContractMap["account.apiTokens.create"]['output']>;
    },
    apiTokensList(input = {}, options) {
      return invoker.invokeOperation("account.apiTokens.list", input, options) as Promise<AccountContractMap["account.apiTokens.list"]['output']>;
    },
    apiTokensRevoke(input, options) {
      return invoker.invokeOperation("account.apiTokens.revoke", input, options) as Promise<AccountContractMap["account.apiTokens.revoke"]['output']>;
    },
    apiTokensRotate(input, options) {
      return invoker.invokeOperation("account.apiTokens.rotate", input, options) as Promise<AccountContractMap["account.apiTokens.rotate"]['output']>;
    },
    auditLogCapabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("account.auditLog.capabilities.get", input, options) as Promise<AccountContractMap["account.auditLog.capabilities.get"]['output']>;
    },
    auditLogList(input = {}, options) {
      return invoker.invokeOperation("account.auditLog.list", input, options) as Promise<AccountContractMap["account.auditLog.list"]['output']>;
    },
    companyGet(input = {}, options) {
      return invoker.invokeOperation("account.company.get", input, options) as Promise<AccountContractMap["account.company.get"]['output']>;
    },
    companyUpdate(input = {}, options) {
      return invoker.invokeOperation("account.company.update", input, options) as Promise<AccountContractMap["account.company.update"]['output']>;
    },
    externalAgentsSettingsGet(input = {}, options) {
      return invoker.invokeOperation("account.externalAgents.settings.get", input, options) as Promise<AccountContractMap["account.externalAgents.settings.get"]['output']>;
    },
    get(input = {}, options) {
      return invoker.invokeOperation("account.get", input, options) as Promise<AccountContractMap["account.get"]['output']>;
    },
    settingsUpdate(input = {}, options) {
      return invoker.invokeOperation("account.settings.update", input, options) as Promise<AccountContractMap["account.settings.update"]['output']>;
    },
  };
}
