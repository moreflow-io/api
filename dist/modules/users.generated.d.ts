import type { ApiUserId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError, UsersCurrentGetOutput, UsersInvitesCreateOutputUser } from '../shared-types.generated.js';
export type UsersContractMap = {
    "users.current.get": {
        input: Record<string, never>;
        output: UsersCurrentGetOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
    };
    "users.invites.create": {
        input: {
            email: string;
            firstName: string;
            lastName: string;
            role: ("admin") | ("sales") | ("billing");
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            user: UsersInvitesCreateOutputUser;
            delivery: ({
                status: "sent";
            }) | ({
                status: "failed";
                error: {
                    code: "PROVIDER_ERROR";
                    message: string;
                    reason: "delivery_provider_error";
                    diagnostics: {
                        retryable: true;
                    };
                };
                recovery: {
                    operation: "users.invites.create";
                    args: {
                        email: string;
                        firstName: string;
                        lastName: string;
                        role: ("admin") | ("sales") | ("billing");
                    };
                    description: string;
                };
            });
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PROVIDER_ERROR")>;
    };
    "users.invites.list": {
        input: {
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<UsersInvitesCreateOutputUser>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "users.invites.revoke": {
        input: {
            memberId: string;
            expectedUpdatedAt?: string | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: {
            member: UsersInvitesCreateOutputUser;
            outcome: "applied";
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
    };
    "users.invites.send": {
        input: {
            memberId: string;
        } & {
            confirm?: true | undefined;
        };
        output: {
            member: UsersInvitesCreateOutputUser;
            delivery: ({
                status: "sent";
            }) | ({
                status: "failed";
                error: {
                    code: "PROVIDER_ERROR";
                    message: string;
                    reason: "delivery_provider_error";
                };
                recovery: {
                    operation: "users.invites.send";
                    args: {
                        memberId: string;
                    };
                    description: string;
                };
            });
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PROVIDER_ERROR")>;
    };
    "users.memberships.batchGet": {
        input: {
            userIds: Array<string>;
        };
        output: {
            items: Array<UsersInvitesCreateOutputUser>;
            missingUserIds: Array<string>;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
    };
    "users.memberships.capabilities.get": {
        input: Record<string, never>;
        output: {
            canInviteMembers: boolean;
            canManageTeam: boolean;
            canTransferOwnership: boolean;
            canViewLastActivity: boolean;
            id: "capabilities";
            rolePermissions: {
                owner: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>;
                admin: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>;
                sales: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>;
                billing: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>;
            };
            roleChanges: Array<{
                fromRole: ("owner") | ("admin") | ("sales") | ("billing");
                toRole: ("owner") | ("admin") | ("sales") | ("billing");
                downgrade: boolean;
                lostPermissions: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>;
                toRolePermissions: Array<("full_control") | ("change_roles") | ("all_features") | ("manage_team") | ("change_most_settings") | ("manage_clients") | ("view_transactions") | ("limited_settings") | ("manage_invoices") | ("view_contracts")>;
            }>;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "users.memberships.delete": {
        input: {
            memberId: string;
            handover?: ({
                successorUserId: string;
            }) | ({
                unassign: true;
            }) | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            user: UsersInvitesCreateOutputUser;
            ownershipHandover: ({
                successorUserId: (string) | (null);
                moved: {
                    clients: number;
                    deals: number;
                    openFollowUps: number;
                };
            }) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("HANDOVER_SUCCESSOR_INVALID") | ("MEMBER_HAS_OWNED_RECORDS")>;
    };
    "users.memberships.disable": {
        input: {
            memberId: string;
            handover?: ({
                successorUserId: string;
            }) | ({
                unassign: true;
            }) | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: {
            user: UsersInvitesCreateOutputUser;
            authUpdatedCount: number;
            revokedSessionCount: number;
            ownershipHandover: ({
                successorUserId: (string) | (null);
                moved: {
                    clients: number;
                    deals: number;
                    openFollowUps: number;
                };
            }) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("HANDOVER_SUCCESSOR_INVALID") | ("MEMBER_HAS_OWNED_RECORDS") | ("PROVIDER_ERROR")>;
    };
    "users.memberships.enable": {
        input: {
            memberId: string;
        } & {
            confirm?: true | undefined;
        };
        output: {
            user: UsersInvitesCreateOutputUser;
            authUpdatedCount: number;
            revokedSessionCount: number;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT") | ("PROVIDER_ERROR")>;
    };
    "users.memberships.get": {
        input: {
            userId: ApiUserId;
        };
        output: UsersCurrentGetOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
    };
    "users.memberships.list": {
        input: {
            cursor?: string | undefined;
            limit?: number | undefined;
        };
        output: {
            items: Array<{
                id: string;
                email: string;
                firstName: string;
                lastName: string;
                role: ("owner") | ("admin") | ("sales") | ("billing");
                status: ("pending") | ("active") | ("removed") | ("disabled");
                timezone: (string) | (null);
                lastActiveAt: (string) | (null);
                accessKind: ("member") | ("collaborator");
                partner: ({
                    partnerAccountId: string;
                    name: (string) | (null);
                }) | (null);
                createdAt: string;
                updatedAt: string;
                livePresence: {
                    lastSeenAt: (string) | (null);
                    expiresAt: (string) | (null);
                    activeWindowMs: number;
                    online: boolean;
                };
                capabilities: {
                    canChangeRole: boolean;
                    canDeactivate: boolean;
                    canReactivate: boolean;
                    canRemove: boolean;
                    canViewLastActivity: boolean;
                    canResendInvitation: boolean;
                    canCopyInvitationLink: boolean;
                    canRevokeInvitation: boolean;
                };
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "users.memberships.ownedRecords.get": {
        input: {
            memberId: string;
        };
        output: {
            id: string;
            memberId: string;
            ownedRecords: {
                clients: number;
                deals: number;
                openFollowUps: number;
            };
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "users.memberships.role.update": {
        input: {
            memberId: string;
            newRole: ("admin") | ("sales") | ("billing");
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            user: UsersInvitesCreateOutputUser;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
    };
};
export type UsersOperationId = keyof UsersContractMap;
export declare const usersOperationIds: readonly ["users.current.get", "users.invites.create", "users.invites.list", "users.invites.revoke", "users.invites.send", "users.memberships.batchGet", "users.memberships.capabilities.get", "users.memberships.delete", "users.memberships.disable", "users.memberships.enable", "users.memberships.get", "users.memberships.list", "users.memberships.ownedRecords.get", "users.memberships.role.update"];
export declare const usersOperationMetadata: Readonly<Record<UsersOperationId, PublicApiOperationMetadata>>;
/** `client.users` and `createUsersClient()`: methods named without the `users` prefix. */
export interface UsersModuleClient {
    /**
     * Get users current.
     *
     * Returns the authenticated user's own membership record for the given account (or the tenant
     * account when accountId is omitted) together with the capabilities their role grants. Fails with
     * NOT_FOUND when the caller has no membership in this account. Use it to decide which actions the
     * UI or an agent may offer.
     *
     * Operation `users.current.get` (query, stable, contract v1).
     *
     * @example Who am I in this account
     * ```ts
     * await moreflow.users.currentGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    currentGet(input?: UsersContractMap["users.current.get"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.current.get"]['output']>;
    /**
     * Create users invite.
     *
     * Creates a pending team invitation and sends an invitation email. Requires owner or admin role.
     *
     * Operation `users.invites.create` (mutation, beta, contract v3).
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
     * - `CONFLICT`: A user with this email already exists or is a partner collaborator. Recovery:
     *   `operations.discovery.get`.
     * - `PROVIDER_ERROR`: The email delivery provider failed to enqueue the invitation email. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Invite a sales team member
     * ```ts
     * await moreflow.users.invitesCreate({
     *   email: "alex@example.com",
     *   firstName: "Alex",
     *   lastName: "Miller",
     *   role: "sales"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    invitesCreate(input: UsersContractMap["users.invites.create"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.invites.create"]['output']>;
    /**
     * List users invites.
     *
     * Returns the invitations that have been sent for the account but not yet accepted, as account
     * user records with status pending. Uses the tenant account. Requires membership in the account.
     *
     * Operation `users.invites.list` (query, beta, contract v2).
     * Cursor-paginated: `iterate("users.invites.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `users.invites.list`.
     *
     * @example Show open invitations
     * ```ts
     * await moreflow.users.invitesList({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    invitesList(input?: UsersContractMap["users.invites.list"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.invites.list"]['output']>;
    /**
     * Revoke users invite.
     *
     * Revokes a pending team invitation so its link can no longer be accepted and releases its
     * reserved seat. Requires owner or admin role.
     *
     * Operation `users.invites.revoke` (mutation, beta, contract v2).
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
     * - `CONFLICT`: The invitation is no longer pending, changed concurrently, or belongs to a partner
     *   collaborator. Recovery: `operations.discovery.get`.
     *
     * @example Revoke invitation
     * ```ts
     * await moreflow.users.invitesRevoke({
     *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    invitesRevoke(input: UsersContractMap["users.invites.revoke"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.invites.revoke"]['output']>;
    /**
     * Send users invite.
     *
     * Mints a fresh invitation token and resends the invitation email. Previous links stop working.
     * Requires owner or admin role.
     *
     * Operation `users.invites.send` (mutation, beta, contract v2).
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
     * - `CONFLICT`: The target invitation is not pending or belongs to a partner collaborator. Recovery:
     *   `operations.discovery.get`.
     * - `PROVIDER_ERROR`: The email delivery provider failed to enqueue the invitation email. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Resend invitation
     * ```ts
     * await moreflow.users.invitesSend({
     *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    invitesSend(input: UsersContractMap["users.invites.send"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.invites.send"]['output']>;
    /**
     * Batch get users memberships.
     *
     * Returns the membership records of the given user ids within the account; records follow the
     * request order, including repeated ids. Ids with no membership in the account (for example former
     * members referenced by historical records) are left out of items and listed once each in
     * missingUserIds, so one unknown id never fails the read. Requires membership in the account.
     *
     * Operation `users.memberships.batchGet` (query, stable, contract v1).
     *
     * @example Resolve the assignees of a deal list
     * ```ts
     * await moreflow.users.membershipsBatchGet({
     *   userIds: [
     *     "4f6a8c2e-1d3b-4e7f-9a0c-8b5d6e7f1a29",
     *     "a9c1e3b5-7d2f-4a6c-8e0b-3f5d7a9c1e64"
     *   ]
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    membershipsBatchGet(input: UsersContractMap["users.memberships.batchGet"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.batchGet"]['output']>;
    /**
     * Get users memberships capabilities.
     *
     * Returns whether the caller may invite members, manage the team, transfer ownership and see last
     * activity, the team permission keys each role grants (rolePermissions), and the effect of every
     * role change (roleChanges: downgrade, lostPermissions, toRolePermissions) for the role-change
     * confirmation.
     *
     * Operation `users.memberships.capabilities.get` (query, stable, contract v1).
     *
     * @example Team capabilities
     * ```ts
     * await moreflow.users.membershipsCapabilitiesGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    membershipsCapabilitiesGet(input?: UsersContractMap["users.memberships.capabilities.get"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.capabilities.get"]['output']>;
    /**
     * Delete users membership.
     *
     * Permanently removes a team member from the account and optionally hands over owned clients,
     * deals, and follow-ups. Requires owner or admin role.
     *
     * Operation `users.memberships.delete` (mutation, beta, contract v2).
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
     * - `CONFLICT`: The target user is a partner collaborator managed through collaborations. Recovery:
     *   `operations.discovery.get`.
     * - `HANDOVER_SUCCESSOR_INVALID`: The chosen handover successor is not an active member of this
     *   account. Recovery: `operations.discovery.get`.
     * - `MEMBER_HAS_OWNED_RECORDS`: The member owns clients, deals, or follow-ups and requires a
     *   handover choice. Recovery: `operations.discovery.get`.
     *
     * @example Remove team member
     * ```ts
     * await moreflow.users.membershipsDelete({
     *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    membershipsDelete(input: UsersContractMap["users.memberships.delete"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.delete"]['output']>;
    /**
     * Disable users membership.
     *
     * Disables a team member, releases their seat, optionally hands over owned records, and revokes
     * active sessions. Requires owner or admin role.
     *
     * Operation `users.memberships.disable` (mutation, beta, contract v2).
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
     * await moreflow.users.membershipsDisable({
     *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    membershipsDisable(input: UsersContractMap["users.memberships.disable"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.disable"]['output']>;
    /**
     * Enable users membership.
     *
     * Reactivates a disabled team member, reserves a seat, and lifts the auth ban. Requires owner or
     * admin role.
     *
     * Operation `users.memberships.enable` (mutation, beta, contract v2).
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
     * - `CONFLICT`: The target user is a partner collaborator managed through collaborations. Recovery:
     *   `operations.discovery.get`.
     * - `PROVIDER_ERROR`: The auth provider failed to lift the member auth ban. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Re-enable team member
     * ```ts
     * await moreflow.users.membershipsEnable({
     *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    membershipsEnable(input: UsersContractMap["users.memberships.enable"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.enable"]['output']>;
    /**
     * Get users membership.
     *
     * Returns the account membership record of one user (name, e-mail, role, status, avatar) with
     * per-user capabilities, plus the role-level capabilities of that member. Fails with NOT_FOUND
     * when the user has no membership in this account. Requires membership in the account.
     *
     * Operation `users.memberships.get` (query, stable, contract v1).
     *
     * @example Read a colleague's membership
     * ```ts
     * await moreflow.users.membershipsGet({
     *   userId: "4f6a8c2e-1d3b-4e7f-9a0c-8b5d6e7f1a29"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    membershipsGet(input: UsersContractMap["users.memberships.get"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.get"]['output']>;
    /**
     * List users memberships.
     *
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
     * await moreflow.users.membershipsList({
     *   limit: 25
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    membershipsList(input?: UsersContractMap["users.memberships.list"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.list"]['output']>;
    /**
     * Get users memberships owned record.
     *
     * Returns how many owned clients, open deals and open follow-ups would move if the member were
     * removed or deactivated with a handover. Requires owner or admin rights.
     *
     * Operation `users.memberships.ownedRecords.get` (query, beta, contract v2).
     *
     * @example Count owned records for a member
     * ```ts
     * await moreflow.users.membershipsOwnedRecordsGet({
     *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    membershipsOwnedRecordsGet(input: UsersContractMap["users.memberships.ownedRecords.get"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.ownedRecords.get"]['output']>;
    /**
     * Update users memberships role.
     *
     * Updates a team member role to admin, sales, or billing. Requires owner or admin role.
     *
     * Operation `users.memberships.role.update` (mutation, beta, contract v2).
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
     * - `CONFLICT`: The target user is a partner collaborator managed through collaborations. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Promote member to admin
     * ```ts
     * await moreflow.users.membershipsRoleUpdate({
     *   memberId: "b7d2f6a1-4e8c-4a3b-9f5d-6c1e2a7b8d90",
     *   newRole: "admin"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    membershipsRoleUpdate(input: UsersContractMap["users.memberships.role.update"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.role.update"]['output']>;
}
/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface UsersFlatMethods {
    /**
     * Get users current.
     *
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
    usersCurrentGet(input?: UsersContractMap["users.current.get"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.current.get"]['output']>;
    /**
     * Create users invite.
     *
     * Creates a pending team invitation and sends an invitation email. Requires owner or admin role.
     *
     * Operation `users.invites.create` (mutation, beta, contract v3).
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
    usersInvitesCreate(input: UsersContractMap["users.invites.create"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.invites.create"]['output']>;
    /**
     * List users invites.
     *
     * Returns the invitations that have been sent for the account but not yet accepted, as account
     * user records with status pending. Uses the tenant account. Requires membership in the account.
     *
     * Operation `users.invites.list` (query, beta, contract v2).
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
    usersInvitesList(input?: UsersContractMap["users.invites.list"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.invites.list"]['output']>;
    /**
     * Revoke users invite.
     *
     * Revokes a pending team invitation so its link can no longer be accepted and releases its
     * reserved seat. Requires owner or admin role.
     *
     * Operation `users.invites.revoke` (mutation, beta, contract v2).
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
    usersInvitesRevoke(input: UsersContractMap["users.invites.revoke"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.invites.revoke"]['output']>;
    /**
     * Send users invite.
     *
     * Mints a fresh invitation token and resends the invitation email. Previous links stop working.
     * Requires owner or admin role.
     *
     * Operation `users.invites.send` (mutation, beta, contract v2).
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
    usersInvitesSend(input: UsersContractMap["users.invites.send"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.invites.send"]['output']>;
    /**
     * Batch get users memberships.
     *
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
    usersMembershipsBatchGet(input: UsersContractMap["users.memberships.batchGet"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.batchGet"]['output']>;
    /**
     * Get users memberships capabilities.
     *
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
    usersMembershipsCapabilitiesGet(input?: UsersContractMap["users.memberships.capabilities.get"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.capabilities.get"]['output']>;
    /**
     * Delete users membership.
     *
     * Permanently removes a team member from the account and optionally hands over owned clients,
     * deals, and follow-ups. Requires owner or admin role.
     *
     * Operation `users.memberships.delete` (mutation, beta, contract v2).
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
    usersMembershipsDelete(input: UsersContractMap["users.memberships.delete"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.delete"]['output']>;
    /**
     * Disable users membership.
     *
     * Disables a team member, releases their seat, optionally hands over owned records, and revokes
     * active sessions. Requires owner or admin role.
     *
     * Operation `users.memberships.disable` (mutation, beta, contract v2).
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
    usersMembershipsDisable(input: UsersContractMap["users.memberships.disable"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.disable"]['output']>;
    /**
     * Enable users membership.
     *
     * Reactivates a disabled team member, reserves a seat, and lifts the auth ban. Requires owner or
     * admin role.
     *
     * Operation `users.memberships.enable` (mutation, beta, contract v2).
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
    usersMembershipsEnable(input: UsersContractMap["users.memberships.enable"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.enable"]['output']>;
    /**
     * Get users membership.
     *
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
    usersMembershipsGet(input: UsersContractMap["users.memberships.get"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.get"]['output']>;
    /**
     * List users memberships.
     *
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
    usersMembershipsList(input?: UsersContractMap["users.memberships.list"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.list"]['output']>;
    /**
     * Get users memberships owned record.
     *
     * Returns how many owned clients, open deals and open follow-ups would move if the member were
     * removed or deactivated with a handover. Requires owner or admin rights.
     *
     * Operation `users.memberships.ownedRecords.get` (query, beta, contract v2).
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
    usersMembershipsOwnedRecordsGet(input: UsersContractMap["users.memberships.ownedRecords.get"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.ownedRecords.get"]['output']>;
    /**
     * Update users memberships role.
     *
     * Updates a team member role to admin, sales, or billing. Requires owner or admin role.
     *
     * Operation `users.memberships.role.update` (mutation, beta, contract v2).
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
    usersMembershipsRoleUpdate(input: UsersContractMap["users.memberships.role.update"]['input'], options?: RequestOptions): Promise<UsersContractMap["users.memberships.role.update"]['output']>;
}
export declare const usersMethodEntries: ReadonlyArray<readonly [method: string, operationId: UsersOperationId]>;
export declare function createUsersModuleClient(invoker: OperationInvoker): UsersModuleClient;
