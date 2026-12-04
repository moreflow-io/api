/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, UsersCurrentGetOutput, UsersInvitesCreateOutputUser } from '../shared-types.generated.js';

export type UsersContractMap = {
  "users.current.get": {
    input: Record<string, never>;
    output: UsersCurrentGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "users.invites.create": {
    input: { email: string; firstName: string; lastName: string; role: ("admin") | ("sales") | ("billing"); invitationToken?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; user: UsersInvitesCreateOutputUser; delivery: ({ status: "sent"; }) | ({ status: "failed"; error: { code: "PROVIDER_ERROR"; message: string; reason: "delivery_provider_error"; diagnostics: { retryable: true; }; }; recovery: { operation: "users.invites.create"; args: { email: string; firstName: string; lastName: string; role: ("admin") | ("sales") | ("billing"); invitationToken: (string) | (null); }; description: string; }; }); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PROVIDER_ERROR")>;
  };
  "users.invites.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<UsersInvitesCreateOutputUser>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "users.invites.revoke": {
    input: { memberId: string; expectedUpdatedAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { member: UsersInvitesCreateOutputUser; outcome: "applied"; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "users.invites.send": {
    input: { memberId: string; } & { confirm?: true | undefined; };
    output: { member: UsersInvitesCreateOutputUser; delivery: ({ status: "sent"; }) | ({ status: "failed"; error: { code: "PROVIDER_ERROR"; message: string; reason: "delivery_provider_error"; }; recovery: { operation: "users.invites.send"; args: { memberId: string; }; description: string; }; }); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PROVIDER_ERROR")>;
  };
  "users.memberships.batchGet": {
    input: { userIds: Array<string>; };
    output: { items: Array<UsersInvitesCreateOutputUser>; missingUserIds: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "users.memberships.capabilities.get": {
    input: Record<string, never>;
    output: { canInviteMembers: boolean; canManageTeam: boolean; canTransferOwnership: boolean; canViewLastActivity: boolean; id: "capabilities"; rolePermissions: { owner: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>; admin: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>; sales: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>; billing: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>; }; roleChanges: Array<{ fromRole: ("owner") | ("admin") | ("sales") | ("billing"); toRole: ("owner") | ("admin") | ("sales") | ("billing"); downgrade: boolean; lostPermissions: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>; toRolePermissions: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "users.memberships.delete": {
    input: { memberId: string; handover?: ({ successorUserId: string; }) | ({ unassign: true; }) | undefined; } & { confirm?: true | undefined; };
    output: { id: string; user: UsersInvitesCreateOutputUser; ownershipHandover: ({ successorUserId: (string) | (null); moved: { clients: number; deals: number; openFollowUps: number; }; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("HANDOVER_SUCCESSOR_INVALID") | ("MEMBER_HAS_OWNED_RECORDS")>;
  };
  "users.memberships.disable": {
    input: { memberId: string; handover?: ({ successorUserId: string; }) | ({ unassign: true; }) | undefined; } & { confirm?: true | undefined; };
    output: { user: UsersInvitesCreateOutputUser; authUpdatedCount: number; revokedSessionCount: number; ownershipHandover: ({ successorUserId: (string) | (null); moved: { clients: number; deals: number; openFollowUps: number; }; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("HANDOVER_SUCCESSOR_INVALID") | ("MEMBER_HAS_OWNED_RECORDS") | ("PROVIDER_ERROR")>;
  };
  "users.memberships.enable": {
    input: { memberId: string; } & { confirm?: true | undefined; };
    output: { user: UsersInvitesCreateOutputUser; authUpdatedCount: number; revokedSessionCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PROVIDER_ERROR")>;
  };
  "users.memberships.get": {
    input: { userId: ApiUserId; };
    output: UsersCurrentGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "users.memberships.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; email: string; firstName: string; lastName: string; role: ("owner") | ("admin") | ("sales") | ("billing"); status: ("pending") | ("active") | ("removed") | ("disabled"); timezone: (string) | (null); lastActiveAt: (string) | (null); accessKind: ("member") | ("collaborator"); partner: ({ partnerAccountId: string; name: (string) | (null); }) | (null); createdAt: string; updatedAt: string; livePresence: { lastSeenAt: (string) | (null); expiresAt: (string) | (null); activeWindowMs: number; online: boolean; }; capabilities: { canChangeRole: boolean; canDeactivate: boolean; canReactivate: boolean; canRemove: boolean; canViewLastActivity: boolean; canResendInvitation: boolean; canCopyInvitationLink: boolean; canRevokeInvitation: boolean; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "users.memberships.ownedRecords.get": {
    input: { memberId: string; };
    output: { id: string; memberId: string; ownedRecords: { clients: number; deals: number; openFollowUps: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "users.memberships.role.update": {
    input: { memberId: string; newRole: ("admin") | ("sales") | ("billing"); } & { confirm?: true | undefined; };
    output: { id: string; user: UsersInvitesCreateOutputUser; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
};

export type UsersOperationId = keyof UsersContractMap;

export const usersOperationIds = [
  "users.current.get",
  "users.invites.create",
  "users.invites.list",
  "users.invites.revoke",
  "users.invites.send",
  "users.memberships.batchGet",
  "users.memberships.capabilities.get",
  "users.memberships.delete",
  "users.memberships.disable",
  "users.memberships.enable",
  "users.memberships.get",
  "users.memberships.list",
  "users.memberships.ownedRecords.get",
  "users.memberships.role.update",
] as const satisfies readonly UsersOperationId[];

export const usersOperationMetadata: Readonly<Record<UsersOperationId, PublicApiOperationMetadata>> = {
  "users.current.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "usersCurrentGet",
    contractUri: "moreflow://operations/users.current.get/contract",
    outputSchemaUri: "moreflow://operations/users.current.get/output-schema",
    errors: declaredErrors("users.current.get", [0,1,2,4,5,6,7,8,9,10,11,2021])
  },
  "users.invites.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "usersInvitesCreate",
    contractUri: "moreflow://operations/users.invites.create/contract",
    outputSchemaUri: "moreflow://operations/users.invites.create/output-schema",
    errors: declaredErrors("users.invites.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,2022,2023])
  },
  "users.invites.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "usersInvitesList",
    contractUri: "moreflow://operations/users.invites.list/contract",
    outputSchemaUri: "moreflow://operations/users.invites.list/output-schema",
    errors: declaredErrors("users.invites.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "users.invites.revoke": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "usersInvitesRevoke",
    contractUri: "moreflow://operations/users.invites.revoke/contract",
    outputSchemaUri: "moreflow://operations/users.invites.revoke/output-schema",
    errors: declaredErrors("users.invites.revoke", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,2024])
  },
  "users.invites.send": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "usersInvitesSend",
    contractUri: "moreflow://operations/users.invites.send/contract",
    outputSchemaUri: "moreflow://operations/users.invites.send/output-schema",
    errors: declaredErrors("users.invites.send", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,2025,2023])
  },
  "users.memberships.batchGet": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "usersMembershipsBatchGet",
    contractUri: "moreflow://operations/users.memberships.batchGet/contract",
    outputSchemaUri: "moreflow://operations/users.memberships.batchGet/output-schema",
    errors: declaredErrors("users.memberships.batchGet", [0,1,2,4,5,6,7,8,9,10,11,2026])
  },
  "users.memberships.capabilities.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "usersMembershipsCapabilitiesGet",
    contractUri: "moreflow://operations/users.memberships.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/users.memberships.capabilities.get/output-schema",
    errors: declaredErrors("users.memberships.capabilities.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "users.memberships.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "usersMembershipsDelete",
    contractUri: "moreflow://operations/users.memberships.delete/contract",
    outputSchemaUri: "moreflow://operations/users.memberships.delete/output-schema",
    errors: declaredErrors("users.memberships.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,2027,2028,2029])
  },
  "users.memberships.disable": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "usersMembershipsDisable",
    contractUri: "moreflow://operations/users.memberships.disable/contract",
    outputSchemaUri: "moreflow://operations/users.memberships.disable/output-schema",
    errors: declaredErrors("users.memberships.disable", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,2027,2028,2029,2030])
  },
  "users.memberships.enable": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "usersMembershipsEnable",
    contractUri: "moreflow://operations/users.memberships.enable/contract",
    outputSchemaUri: "moreflow://operations/users.memberships.enable/output-schema",
    errors: declaredErrors("users.memberships.enable", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,2027,2031])
  },
  "users.memberships.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "usersMembershipsGet",
    contractUri: "moreflow://operations/users.memberships.get/contract",
    outputSchemaUri: "moreflow://operations/users.memberships.get/output-schema",
    errors: declaredErrors("users.memberships.get", [0,1,2,4,5,6,7,8,9,10,11,2021])
  },
  "users.memberships.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "usersMembershipsList",
    contractUri: "moreflow://operations/users.memberships.list/contract",
    outputSchemaUri: "moreflow://operations/users.memberships.list/output-schema",
    errors: declaredErrors("users.memberships.list", [0,1,2,3,4,5,6,7,8,9,2032,11,2033])
  },
  "users.memberships.ownedRecords.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "usersMembershipsOwnedRecordsGet",
    contractUri: "moreflow://operations/users.memberships.ownedRecords.get/contract",
    outputSchemaUri: "moreflow://operations/users.memberships.ownedRecords.get/output-schema",
    errors: declaredErrors("users.memberships.ownedRecords.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "users.memberships.role.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "usersMembershipsRoleUpdate",
    contractUri: "moreflow://operations/users.memberships.role.update/contract",
    outputSchemaUri: "moreflow://operations/users.memberships.role.update/output-schema",
    errors: declaredErrors("users.memberships.role.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,2027])
  },
};

export interface UsersModuleClient {
  /**
   * Returns the authenticated user's own membership record for the given account (or the tenant
   * account when accountId is omitted) together with the capabilities their role grants. Fails with
   * NOT_FOUND when the caller has no membership in this account. Use it to decide which actions the
   * UI or an agent may offer.
   *
   * Operation `users.current.get` (query, stable, contract v1).
   *
   * @example Who am I in this account
   * ```ts
   * await moreflow.usersCurrentGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersCurrentGet(
    input?: UsersContractMap["users.current.get"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.current.get"]['output']>;

  /**
   * Users Invites Create.
   *
   * Creates a pending team invitation and sends an invitation email. Requires owner or admin role.
   *
   * Operation `users.invites.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: A user with this email already exists or is a partner collaborator. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The email delivery provider failed to enqueue the invitation email. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Invite a sales team member
   * ```ts
   * await moreflow.usersInvitesCreate({
   *   email: "alex@example.com",
   *   firstName: "Alex",
   *   lastName: "Miller",
   *   role: "sales"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersInvitesCreate(
    input: UsersContractMap["users.invites.create"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.invites.create"]['output']>;

  /**
   * Users Invites List.
   *
   * Returns the invitations that have been sent for the account but not yet accepted, as account
   * user records with status pending. Uses the tenant account. Requires membership in the account.
   *
   * Operation `users.invites.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("users.invites.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `users.invites.list`.
   *
   * @example Show open invitations
   * ```ts
   * await moreflow.usersInvitesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersInvitesList(
    input?: UsersContractMap["users.invites.list"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.invites.list"]['output']>;

  /**
   * Users Invites Revoke.
   *
   * Revokes a pending team invitation so its link can no longer be accepted and releases its
   * reserved seat. Requires owner or admin role.
   *
   * Operation `users.invites.revoke` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The invitation is no longer pending, changed concurrently, or belongs to a partner
   *   collaborator. Recovery: `operations.discovery.get`.
   *
   * @example Revoke invitation
   * ```ts
   * await moreflow.usersInvitesRevoke({
   *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersInvitesRevoke(
    input: UsersContractMap["users.invites.revoke"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.invites.revoke"]['output']>;

  /**
   * Users Invites Send.
   *
   * Mints a fresh invitation token and resends the invitation email. Previous links stop working.
   * Requires owner or admin role.
   *
   * Operation `users.invites.send` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The target invitation is not pending or belongs to a partner collaborator. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The email delivery provider failed to enqueue the invitation email. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Resend invitation
   * ```ts
   * await moreflow.usersInvitesSend({
   *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersInvitesSend(
    input: UsersContractMap["users.invites.send"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.invites.send"]['output']>;

  /**
   * Returns the membership records of the given user ids within the account; records follow the
   * request order, including repeated ids. Ids with no membership in the account (for example former
   * members referenced by historical records) are left out of items and listed once each in
   * missingUserIds, so one unknown id never fails the read. Requires membership in the account.
   *
   * Operation `users.memberships.batchGet` (query, stable, contract v1).
   *
   * @example Resolve the assignees of a deal list
   * ```ts
   * await moreflow.usersMembershipsBatchGet({
   *   userIds: [
   *     "4f6a8c2e-1d3b-4e7f-9a0c-8b5d6e7f1a29",
   *     "a9c1e3b5-7d2f-4a6c-8e0b-3f5d7a9c1e64"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersMembershipsBatchGet(
    input: UsersContractMap["users.memberships.batchGet"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.memberships.batchGet"]['output']>;

  /**
   * Returns whether the caller may invite members, manage the team, transfer ownership and see last
   * activity, the team permission keys each role grants (rolePermissions), and the effect of every
   * role change (roleChanges: downgrade, lostPermissions, toRolePermissions) for the role-change
   * confirmation.
   *
   * Operation `users.memberships.capabilities.get` (query, stable, contract v1).
   *
   * @example Team capabilities
   * ```ts
   * await moreflow.usersMembershipsCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersMembershipsCapabilitiesGet(
    input?: UsersContractMap["users.memberships.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.memberships.capabilities.get"]['output']>;

  /**
   * Users Memberships Delete.
   *
   * Permanently removes a team member from the account and optionally hands over owned clients,
   * deals, and follow-ups. Requires owner or admin role.
   *
   * Operation `users.memberships.delete` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The target user is a partner collaborator managed through collaborations. Recovery:
   *   `operations.discovery.get`.
   * - `HANDOVER_SUCCESSOR_INVALID`: The chosen handover successor is not an active member of this
   *   account. Recovery: `operations.discovery.get`.
   * - `MEMBER_HAS_OWNED_RECORDS`: The member owns clients, deals, or follow-ups and requires a
   *   handover choice. Recovery: `operations.discovery.get`.
   *
   * @example Remove team member
   * ```ts
   * await moreflow.usersMembershipsDelete({
   *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersMembershipsDelete(
    input: UsersContractMap["users.memberships.delete"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.memberships.delete"]['output']>;

  /**
   * Users Memberships Disable.
   *
   * Disables a team member, releases their seat, optionally hands over owned records, and revokes
   * active sessions. Requires owner or admin role.
   *
   * Operation `users.memberships.disable` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The target user is a partner collaborator managed through collaborations. Recovery:
   *   `operations.discovery.get`.
   * - `HANDOVER_SUCCESSOR_INVALID`: The chosen handover successor is not an active member of this
   *   account. Recovery: `operations.discovery.get`.
   * - `MEMBER_HAS_OWNED_RECORDS`: The member owns clients, deals, or follow-ups and requires a
   *   handover choice. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The auth provider failed to ban or revoke the member sessions. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Disable team member
   * ```ts
   * await moreflow.usersMembershipsDisable({
   *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersMembershipsDisable(
    input: UsersContractMap["users.memberships.disable"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.memberships.disable"]['output']>;

  /**
   * Users Memberships Enable.
   *
   * Reactivates a disabled team member, reserves a seat, and lifts the auth ban. Requires owner or
   * admin role.
   *
   * Operation `users.memberships.enable` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The target user is a partner collaborator managed through collaborations. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The auth provider failed to lift the member auth ban. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Re-enable team member
   * ```ts
   * await moreflow.usersMembershipsEnable({
   *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersMembershipsEnable(
    input: UsersContractMap["users.memberships.enable"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.memberships.enable"]['output']>;

  /**
   * Returns the account membership record of one user (name, e-mail, role, status, avatar) with
   * per-user capabilities, plus the role-level capabilities of that member. Fails with NOT_FOUND
   * when the user has no membership in this account. Requires membership in the account.
   *
   * Operation `users.memberships.get` (query, stable, contract v1).
   *
   * @example Read a colleague's membership
   * ```ts
   * await moreflow.usersMembershipsGet({
   *   userId: "4f6a8c2e-1d3b-4e7f-9a0c-8b5d6e7f1a29"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersMembershipsGet(
    input: UsersContractMap["users.memberships.get"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.memberships.get"]['output']>;

  /**
   * Returns team members for an account. User lastActiveAt is derived from the latest explicit
   * presence heartbeat across team, client, and note locations and is retained for up to 24 hours.
   * User livePresence is derived only from explicit team presence heartbeats and expires after
   * activeWindowMs.
   *
   * Operation `users.memberships.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("users.memberships.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The membership cursor is malformed or expired. Recovery:
   *   `users.memberships.list`.
   *
   * @example List the first page of account members
   * ```ts
   * await moreflow.usersMembershipsList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersMembershipsList(
    input?: UsersContractMap["users.memberships.list"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.memberships.list"]['output']>;

  /**
   * Returns how many owned clients, open deals and open follow-ups would move if the member were
   * removed or deactivated with a handover. Requires owner or admin rights.
   *
   * Operation `users.memberships.ownedRecords.get` (query, beta, contract v1).
   *
   * @example Count owned records for a member
   * ```ts
   * await moreflow.usersMembershipsOwnedRecordsGet({
   *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersMembershipsOwnedRecordsGet(
    input: UsersContractMap["users.memberships.ownedRecords.get"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.memberships.ownedRecords.get"]['output']>;

  /**
   * Memberships Role Update.
   *
   * Updates a team member role to admin, sales, or billing. Requires owner or admin role.
   *
   * Operation `users.memberships.role.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The target user is a partner collaborator managed through collaborations. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Promote member to admin
   * ```ts
   * await moreflow.usersMembershipsRoleUpdate({
   *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90",
   *   newRole: "admin"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usersMembershipsRoleUpdate(
    input: UsersContractMap["users.memberships.role.update"]['input'],
    options?: RequestOptions
  ): Promise<UsersContractMap["users.memberships.role.update"]['output']>;
}

export const usersMethodEntries: ReadonlyArray<readonly [method: string, operationId: UsersOperationId]> = [
  ["usersCurrentGet", "users.current.get"],
  ["usersInvitesCreate", "users.invites.create"],
  ["usersInvitesList", "users.invites.list"],
  ["usersInvitesRevoke", "users.invites.revoke"],
  ["usersInvitesSend", "users.invites.send"],
  ["usersMembershipsBatchGet", "users.memberships.batchGet"],
  ["usersMembershipsCapabilitiesGet", "users.memberships.capabilities.get"],
  ["usersMembershipsDelete", "users.memberships.delete"],
  ["usersMembershipsDisable", "users.memberships.disable"],
  ["usersMembershipsEnable", "users.memberships.enable"],
  ["usersMembershipsGet", "users.memberships.get"],
  ["usersMembershipsList", "users.memberships.list"],
  ["usersMembershipsOwnedRecordsGet", "users.memberships.ownedRecords.get"],
  ["usersMembershipsRoleUpdate", "users.memberships.role.update"],
];

export function createUsersModuleClient(invoker: OperationInvoker): UsersModuleClient {
  return {
    usersCurrentGet(input = {}, options) {
      return invoker.invokeOperation("users.current.get", input, options) as Promise<UsersContractMap["users.current.get"]['output']>;
    },
    usersInvitesCreate(input, options) {
      return invoker.invokeOperation("users.invites.create", input, options) as Promise<UsersContractMap["users.invites.create"]['output']>;
    },
    usersInvitesList(input = {}, options) {
      return invoker.invokeOperation("users.invites.list", input, options) as Promise<UsersContractMap["users.invites.list"]['output']>;
    },
    usersInvitesRevoke(input, options) {
      return invoker.invokeOperation("users.invites.revoke", input, options) as Promise<UsersContractMap["users.invites.revoke"]['output']>;
    },
    usersInvitesSend(input, options) {
      return invoker.invokeOperation("users.invites.send", input, options) as Promise<UsersContractMap["users.invites.send"]['output']>;
    },
    usersMembershipsBatchGet(input, options) {
      return invoker.invokeOperation("users.memberships.batchGet", input, options) as Promise<UsersContractMap["users.memberships.batchGet"]['output']>;
    },
    usersMembershipsCapabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("users.memberships.capabilities.get", input, options) as Promise<UsersContractMap["users.memberships.capabilities.get"]['output']>;
    },
    usersMembershipsDelete(input, options) {
      return invoker.invokeOperation("users.memberships.delete", input, options) as Promise<UsersContractMap["users.memberships.delete"]['output']>;
    },
    usersMembershipsDisable(input, options) {
      return invoker.invokeOperation("users.memberships.disable", input, options) as Promise<UsersContractMap["users.memberships.disable"]['output']>;
    },
    usersMembershipsEnable(input, options) {
      return invoker.invokeOperation("users.memberships.enable", input, options) as Promise<UsersContractMap["users.memberships.enable"]['output']>;
    },
    usersMembershipsGet(input, options) {
      return invoker.invokeOperation("users.memberships.get", input, options) as Promise<UsersContractMap["users.memberships.get"]['output']>;
    },
    usersMembershipsList(input = {}, options) {
      return invoker.invokeOperation("users.memberships.list", input, options) as Promise<UsersContractMap["users.memberships.list"]['output']>;
    },
    usersMembershipsOwnedRecordsGet(input, options) {
      return invoker.invokeOperation("users.memberships.ownedRecords.get", input, options) as Promise<UsersContractMap["users.memberships.ownedRecords.get"]['output']>;
    },
    usersMembershipsRoleUpdate(input, options) {
      return invoker.invokeOperation("users.memberships.role.update", input, options) as Promise<UsersContractMap["users.memberships.role.update"]['output']>;
    },
  };
}
