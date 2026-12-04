/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, CrmWorkspaceTemplatesApplyInputTemplate, PartnersAlertRulesListOutputItems, PartnersClientsHealthListOutputItems, PartnersCollaborationsDeleteOutput, PartnersWorkspaceTemplatesGetOutput } from '../shared-types.generated.js';

export type PartnersContractMap = {
  "partners.alertRules.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<PartnersAlertRulesListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "partners.alertRules.update": {
    input: { alertRuleId: string; enabled: boolean; threshold?: number | undefined; };
    output: PartnersAlertRulesListOutputItems;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "partners.clientAlerts.list": {
    input: { status?: ("open") | ("resolved") | undefined; targetAccountId?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ alertId: string; targetAccountId: string; ruleCode: string; status: ("open") | ("resolved"); openedAt: string; resolvedAt: (string) | (null); resolution: (("cleared") | ("access_ended")) | (null); detail: Record<string, (string) | (number) | (boolean) | (null)>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "partners.clients.health.list": {
    input: { targetAccountIds?: Array<string> | undefined; attentionOnly?: boolean | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<PartnersClientsHealthListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "partners.clients.healthChecks.run": {
    input: { targetAccountId: string; };
    output: PartnersClientsHealthListOutputItems;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("RATE_LIMITED")>;
  };
  "partners.clients.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ targetAccountId: string; clientName: (string) | (null); role: (("admin") | ("sales")) | (null); via: ("partner_admin") | ("assignment"); anchorStatus: ("active") | ("none"); lastUsedAt: (string) | (null); expiresAt: (string) | (null); assignedStaff: (Array<{ userId: ApiUserId; name: string; }>) | (null); next: ({ operation: "partners.collaborations.openings.create"; args: { targetAccountId: string; }; }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "partners.collaborations.delete": {
    input: { targetAccountId: string; } & { confirm?: true | undefined; };
    output: PartnersCollaborationsDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT")>;
  };
  "partners.collaborations.get": {
    input: { targetAccountId: string; };
    output: PartnersCollaborationsDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "partners.collaborations.list": {
    input: { status?: ("pending") | ("active") | ("declined") | ("ended") | ("expired") | undefined; query?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<PartnersCollaborationsDeleteOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "partners.collaborations.openings.create": {
    input: { targetAccountId: string; } & { confirm?: true | undefined; };
    output: { id: string; targetAccountId: string; next: { operation: "auth.activeAccount.set"; args: { targetAccountId: string; }; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "partners.collaborations.requests.create": {
    input: { targetAccountId: string; requestCode?: string | undefined; role: ("admin") | ("sales"); message?: string | undefined; } & { confirm?: true | undefined; };
    output: PartnersCollaborationsDeleteOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT")>;
  };
  "partners.collaboratorAssignments.create": {
    input: { targetAccountId: string; partnerUserId: string; } & { confirm?: true | undefined; };
    output: { id: string; targetAccountId: string; partnerUserId: string; outcome: ("assigned") | ("already_assigned"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("CONFLICT")>;
  };
  "partners.collaboratorAssignments.delete": {
    input: { targetAccountId: string; partnerUserId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "partners.collaborators.list": {
    input: { targetAccountId: string; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ partnerUserId: string; name: string; email: string; via: ("partner_admin") | ("assignment"); anchorStatus: ("active") | ("removed") | ("none"); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("NOT_FOUND")>;
  };
  "partners.commissions.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; kind: ("accrual") | ("reversal"); referredAccountId: string; referredAccountName: (string) | (null); invoiceId: string; source: string; baseNetCents: number; rateBps: number; amountCents: number; currency: string; occurredAt: string; payableAt: string; state: ("pending") | ("payable") | ("in_payout") | ("paid"); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("FORBIDDEN")>;
  };
  "partners.commissions.summary.get": {
    input: Record<string, never>;
    output: { id: "commission_summary"; currency: string; pendingCents: number; payableCents: number; inPayoutCents: number; paidCents: number; rateBps: number; payingClientCount: number; tier: ("registered") | ("silver") | ("gold"); nextTier: ({ id: ("registered") | ("silver") | ("gold"); minPayingClients: number; rateBps: number; clientsRemaining: number; }) | (null); tiers: Array<{ id: ("registered") | ("silver") | ("gold"); minPayingClients: number; rateBps: number; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN")>;
  };
  "partners.get": {
    input: Record<string, never>;
    output: ({ id: "partner_program"; status: "not_enrolled"; capabilities: { canViewEarnings: boolean; canManageRelationships: boolean; canRequestAccess: boolean; canManagePartnerProgram: boolean; }; terms: { currentVersion: string; acceptedVersion: (string) | (null); acceptedAt: (string) | (null); currentVersionAccepted: boolean; }; }) | ({ id: "partner_program"; status: "enrolled"; partner: { partnerCode: string; enrolledAt: string; enrolledByUserId: (string) | (null); partnerMode: ("referrer") | ("agency"); }; referralUrl: (string) | (null); capabilities: { canViewEarnings: boolean; canManageRelationships: boolean; canRequestAccess: boolean; canManagePartnerProgram: boolean; }; terms: { currentVersion: string; acceptedVersion: (string) | (null); acceptedAt: (string) | (null); currentVersionAccepted: boolean; }; standing: { status: ("active") | ("suspended") | ("terminated"); suspendedAt: (string) | (null); terminatesAt: (string) | (null); terminationNoticedAt: (string) | (null); terminatedBy: (("partner") | ("operator")) | (null); terminationPending: boolean; acceptsReferrals: boolean; payoutsFrozen: boolean; }; });
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "partners.referrals.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ referredAccountId: string; referredAccountName: (string) | (null); source: ("signup") | ("legacy_invite_code") | ("client_transfer"); createdAt: string; firstPaidInvoiceAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("FORBIDDEN")>;
  };
  "partners.staff.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ userId: ApiUserId; name: string; email: string; role: ("owner") | ("admin") | ("sales") | ("billing"); partnerAdmin: boolean; canManageRelationships: boolean; assignedClientCount: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "partners.workspaceTemplates.delete": {
    input: { partnerTemplateId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "partners.workspaceTemplates.get": {
    input: { partnerTemplateId: string; };
    output: PartnersWorkspaceTemplatesGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "partners.workspaceTemplates.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; templateId: string; templateVersion: number; name: string; sourceAccountId: (string) | (null); counts: { fields: number; views: number; automations: number; retire: number; }; updatedAt: string; capabilities: { canSave: boolean; canDelete: boolean; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "partners.workspaceTemplates.versions.create": {
    input: { partnerTemplateId?: string | undefined; expectedTemplateVersion?: number | undefined; template: CrmWorkspaceTemplatesApplyInputTemplate; sourceAccountId?: string | undefined; };
    output: PartnersWorkspaceTemplatesGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
};

export type PartnersOperationId = keyof PartnersContractMap;

export const partnersOperationIds = [
  "partners.alertRules.list",
  "partners.alertRules.update",
  "partners.clientAlerts.list",
  "partners.clients.health.list",
  "partners.clients.healthChecks.run",
  "partners.clients.list",
  "partners.collaborations.delete",
  "partners.collaborations.get",
  "partners.collaborations.list",
  "partners.collaborations.openings.create",
  "partners.collaborations.requests.create",
  "partners.collaboratorAssignments.create",
  "partners.collaboratorAssignments.delete",
  "partners.collaborators.list",
  "partners.commissions.list",
  "partners.commissions.summary.get",
  "partners.get",
  "partners.referrals.list",
  "partners.staff.list",
  "partners.workspaceTemplates.delete",
  "partners.workspaceTemplates.get",
  "partners.workspaceTemplates.list",
  "partners.workspaceTemplates.versions.create",
] as const satisfies readonly PartnersOperationId[];

export const partnersOperationMetadata: Readonly<Record<PartnersOperationId, PublicApiOperationMetadata>> = {
  "partners.alertRules.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersAlertRulesList",
    contractUri: "moreflow://operations/partners.alertRules.list/contract",
    outputSchemaUri: "moreflow://operations/partners.alertRules.list/output-schema",
    errors: declaredErrors("partners.alertRules.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "partners.alertRules.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "partnersAlertRulesUpdate",
    contractUri: "moreflow://operations/partners.alertRules.update/contract",
    outputSchemaUri: "moreflow://operations/partners.alertRules.update/output-schema",
    errors: declaredErrors("partners.alertRules.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
  "partners.clientAlerts.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersClientAlertsList",
    contractUri: "moreflow://operations/partners.clientAlerts.list/contract",
    outputSchemaUri: "moreflow://operations/partners.clientAlerts.list/output-schema",
    errors: declaredErrors("partners.clientAlerts.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "partners.clients.health.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersClientsHealthList",
    contractUri: "moreflow://operations/partners.clients.health.list/contract",
    outputSchemaUri: "moreflow://operations/partners.clients.health.list/output-schema",
    errors: declaredErrors("partners.clients.health.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "partners.clients.healthChecks.run": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "partnersClientsHealthChecksRun",
    contractUri: "moreflow://operations/partners.clients.healthChecks.run/contract",
    outputSchemaUri: "moreflow://operations/partners.clients.healthChecks.run/output-schema",
    errors: declaredErrors("partners.clients.healthChecks.run", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1257])
  },
  "partners.clients.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersClientsList",
    contractUri: "moreflow://operations/partners.clients.list/contract",
    outputSchemaUri: "moreflow://operations/partners.clients.list/output-schema",
    errors: declaredErrors("partners.clients.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "partners.collaborations.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "partnersCollaborationsDelete",
    contractUri: "moreflow://operations/partners.collaborations.delete/contract",
    outputSchemaUri: "moreflow://operations/partners.collaborations.delete/output-schema",
    errors: declaredErrors("partners.collaborations.delete", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,1258,1259])
  },
  "partners.collaborations.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "partnersCollaborationsGet",
    contractUri: "moreflow://operations/partners.collaborations.get/contract",
    outputSchemaUri: "moreflow://operations/partners.collaborations.get/output-schema",
    errors: declaredErrors("partners.collaborations.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "partners.collaborations.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersCollaborationsList",
    contractUri: "moreflow://operations/partners.collaborations.list/contract",
    outputSchemaUri: "moreflow://operations/partners.collaborations.list/output-schema",
    errors: declaredErrors("partners.collaborations.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "partners.collaborations.openings.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "partnersCollaborationsOpeningsCreate",
    contractUri: "moreflow://operations/partners.collaborations.openings.create/contract",
    outputSchemaUri: "moreflow://operations/partners.collaborations.openings.create/output-schema",
    errors: declaredErrors("partners.collaborations.openings.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1260])
  },
  "partners.collaborations.requests.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "partnersCollaborationsRequestsCreate",
    contractUri: "moreflow://operations/partners.collaborations.requests.create/contract",
    outputSchemaUri: "moreflow://operations/partners.collaborations.requests.create/output-schema",
    errors: declaredErrors("partners.collaborations.requests.create", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,1261,1262])
  },
  "partners.collaboratorAssignments.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "partnersCollaboratorAssignmentsCreate",
    contractUri: "moreflow://operations/partners.collaboratorAssignments.create/contract",
    outputSchemaUri: "moreflow://operations/partners.collaboratorAssignments.create/output-schema",
    errors: declaredErrors("partners.collaboratorAssignments.create", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,1263,1264])
  },
  "partners.collaboratorAssignments.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "partnersCollaboratorAssignmentsDelete",
    contractUri: "moreflow://operations/partners.collaboratorAssignments.delete/contract",
    outputSchemaUri: "moreflow://operations/partners.collaboratorAssignments.delete/output-schema",
    errors: declaredErrors("partners.collaboratorAssignments.delete", [0,1,2,12,4,5,6,13,14,7,8,9,10,11,1265])
  },
  "partners.collaborators.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersCollaboratorsList",
    contractUri: "moreflow://operations/partners.collaborators.list/contract",
    outputSchemaUri: "moreflow://operations/partners.collaborators.list/output-schema",
    errors: declaredErrors("partners.collaborators.list", [0,1,2,4,5,6,7,8,9,10,11,1266,1267])
  },
  "partners.commissions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersCommissionsList",
    contractUri: "moreflow://operations/partners.commissions.list/contract",
    outputSchemaUri: "moreflow://operations/partners.commissions.list/output-schema",
    errors: declaredErrors("partners.commissions.list", [0,2,3,4,5,6,7,8,9,10,11,19,1268])
  },
  "partners.commissions.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "partnersCommissionsSummaryGet",
    contractUri: "moreflow://operations/partners.commissions.summary.get/contract",
    outputSchemaUri: "moreflow://operations/partners.commissions.summary.get/output-schema",
    errors: declaredErrors("partners.commissions.summary.get", [0,2,3,4,5,6,7,8,9,10,11,1268])
  },
  "partners.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "partnersGet",
    contractUri: "moreflow://operations/partners.get/contract",
    outputSchemaUri: "moreflow://operations/partners.get/output-schema",
    errors: declaredErrors("partners.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "partners.referrals.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersReferralsList",
    contractUri: "moreflow://operations/partners.referrals.list/contract",
    outputSchemaUri: "moreflow://operations/partners.referrals.list/output-schema",
    errors: declaredErrors("partners.referrals.list", [0,2,3,4,5,6,7,8,9,10,11,19,1269])
  },
  "partners.staff.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersStaffList",
    contractUri: "moreflow://operations/partners.staff.list/contract",
    outputSchemaUri: "moreflow://operations/partners.staff.list/output-schema",
    errors: declaredErrors("partners.staff.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "partners.workspaceTemplates.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "partnersWorkspaceTemplatesDelete",
    contractUri: "moreflow://operations/partners.workspaceTemplates.delete/contract",
    outputSchemaUri: "moreflow://operations/partners.workspaceTemplates.delete/output-schema",
    errors: declaredErrors("partners.workspaceTemplates.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11])
  },
  "partners.workspaceTemplates.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: false,
    method: "partnersWorkspaceTemplatesGet",
    contractUri: "moreflow://operations/partners.workspaceTemplates.get/contract",
    outputSchemaUri: "moreflow://operations/partners.workspaceTemplates.get/output-schema",
    errors: declaredErrors("partners.workspaceTemplates.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "partners.workspaceTemplates.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "partnersWorkspaceTemplatesList",
    contractUri: "moreflow://operations/partners.workspaceTemplates.list/contract",
    outputSchemaUri: "moreflow://operations/partners.workspaceTemplates.list/output-schema",
    errors: declaredErrors("partners.workspaceTemplates.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "partners.workspaceTemplates.versions.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: true,
    cursor: false,
    method: "partnersWorkspaceTemplatesVersionsCreate",
    contractUri: "moreflow://operations/partners.workspaceTemplates.versions.create/contract",
    outputSchemaUri: "moreflow://operations/partners.workspaceTemplates.versions.create/output-schema",
    errors: declaredErrors("partners.workspaceTemplates.versions.create", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1270])
  },
};

export interface PartnersModuleClient {
  /**
   * List client alert rules.
   *
   * Every rule is on by default. A rule without a stored setting shows its default threshold and
   * default true. capabilities.canManage says whether the caller may change the rule.
   *
   * Operation `partners.alertRules.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.alertRules.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.alertRules.list`.
   *
   * @example List the alert rules
   * ```ts
   * await moreflow.partnersAlertRulesList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersAlertRulesList(
    input?: PartnersContractMap["partners.alertRules.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.alertRules.list"]['output']>;

  /**
   * Update a client alert rule.
   *
   * Partner admins and relationship managers only. The change applies to the partner’s clients from
   * the next health refresh. Thresholds are validated against the rule’s range; rules without a
   * threshold reject one.
   *
   * Operation `partners.alertRules.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * @example Switch a rule off
   * ```ts
   * await moreflow.partnersAlertRulesUpdate({
   *   alertRuleId: "WALLET_LOW",
   *   enabled: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersAlertRulesUpdate(
    input: PartnersContractMap["partners.alertRules.update"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.alertRules.update"]['output']>;

  /**
   * List partner client alerts.
   *
   * Open alerts show what needs attention now; resolved ones show why they closed (cleared, or
   * access_ended when the client collaboration ended). Staff see the alerts of the clients they
   * reach.
   *
   * Operation `partners.clientAlerts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.clientAlerts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.clientAlerts.list`.
   *
   * @example List open alerts
   * ```ts
   * await moreflow.partnersClientAlertsList({
   *   status: "open",
   *   limit: 50
   * });
   * ```
   *
   * @example List the alerts of one client
   * ```ts
   * await moreflow.partnersClientAlertsList({
   *   targetAccountId: "c1e0b5a4-6f2d-4a7b-8c9e-0d1f2a3b4c5d",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersClientAlertsList(
    input?: PartnersContractMap["partners.clientAlerts.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.clientAlerts.list"]['output']>;

  /**
   * Read partner client health.
   *
   * One row per reachable client from the stored health snapshots (refreshed hourly and on request).
   * A client without a snapshot yet returns status pending_first_check. Partners see the exact
   * wallet balance. attention is true while one of the partner’s enabled alert rules fires.
   *
   * Operation `partners.clients.health.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.clients.health.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.clients.health.list`.
   *
   * @example Read the first page of client health
   * ```ts
   * await moreflow.partnersClientsHealthList({
   *   limit: 50
   * });
   * ```
   *
   * @example Read only the clients that need attention
   * ```ts
   * await moreflow.partnersClientsHealthList({
   *   attentionOnly: true,
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersClientsHealthList(
    input?: PartnersContractMap["partners.clients.health.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.clients.health.list"]['output']>;

  /**
   * Refresh a client’s health.
   *
   * Reads the client’s facts now, stores the snapshot, and opens or resolves the caller’s alerts for
   * that client. Allowed once per client every five minutes; a second call inside the window returns
   * RATE_LIMITED with retryAfter.
   *
   * Operation `partners.clients.healthChecks.run` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `RATE_LIMITED`: The client was checked less than five minutes ago
   *   (PARTNER_CLIENT_HEALTH_RECENT); context.retryAfter gives the seconds until the next refresh.
   *   Recovery: `partners.clients.health.list`.
   *
   * @example Refresh one client
   * ```ts
   * await moreflow.partnersClientsHealthChecksRun({
   *   targetAccountId: "c1e0b5a4-6f2d-4a7b-8c9e-0d1f2a3b4c5d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersClientsHealthChecksRun(
    input: PartnersContractMap["partners.clients.healthChecks.run"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.clients.healthChecks.run"]['output']>;

  /**
   * List partner clients.
   *
   * Partner admins see every active client; other staff see the clients assigned to them. Pass
   * targetAccountId from a row when you call a client-scoped operation through MCP. A row with
   * anchorStatus none needs partners.collaborations.openings.create first (its next field). Pages of
   * up to 100 rows: pass nextCursor back as cursor with the same limit.
   *
   * Operation `partners.clients.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.clients.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.clients.list`.
   *
   * @example First page with an open and an unopened client
   * ```ts
   * await moreflow.partnersClientsList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersClientsList(
    input?: PartnersContractMap["partners.clients.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.clients.list"]['output']>;

  /**
   * End client collaboration.
   *
   * Either side can end a collaboration. The partner-side collaborator access is revoked in the same
   * change. Requires a partner admin or a staff member with the relationship permission
   * (partners.staff.list shows who).
   *
   * Operation `partners.collaborations.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The collaboration is no longer pending or active. Recovery:
   *   `partners.collaborations.get`.
   *
   * @example End access to a client
   * ```ts
   * await moreflow.partnersCollaborationsDelete({
   *   targetAccountId: "7c1e5a2b-9d4f-4e8a-b3c6-1f2a3b4c5d6e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCollaborationsDelete(
    input: PartnersContractMap["partners.collaborations.delete"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.collaborations.delete"]['output']>;

  /**
   * Get a client collaboration.
   *
   * Staff see only the clients they reach. Fails with COLLABORATION_NOT_FOUND when the partner never
   * requested the client or the caller does not reach it.
   *
   * Operation `partners.collaborations.get` (query, beta, contract v2).
   *
   * @example Active admin collaboration
   * ```ts
   * await moreflow.partnersCollaborationsGet({
   *   targetAccountId: "7c1e5a2b-9d4f-4e8a-b3c6-1f2a3b4c5d6e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCollaborationsGet(
    input: PartnersContractMap["partners.collaborations.get"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.collaborations.get"]['output']>;

  /**
   * List partner collaborations.
   *
   * Partner admins and relationship managers see every client; other staff see the clients assigned
   * to them. Filter by status to see pending or active collaborations, and by query to find a client
   * by company name or account ID. Pages of up to 100 rows: pass nextCursor back as cursor.
   *
   * Operation `partners.collaborations.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.collaborations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.collaborations.list`.
   *
   * @example List active collaborations
   * ```ts
   * await moreflow.partnersCollaborationsList({
   *   status: "active"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCollaborationsList(
    input?: PartnersContractMap["partners.collaborations.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.collaborations.list"]['output']>;

  /**
   * Open client account as partner.
   *
   * Call it after you gain access, for example after a promotion to partner admin or an assignment.
   * Reconciles the anchor in the same change, then switch to the client account in your session.
   * Requires an Idempotency-Key: a repeated key returns the first result.
   *
   * Operation `partners.collaborations.openings.create` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The collaboration with the client is not active, or the caller login or e-mail
   *   already belongs to a member of the client, so the partner access cannot be opened. Recovery:
   *   `partners.clients.list`.
   *
   * @example Open a client account
   * ```ts
   * await moreflow.partnersCollaborationsOpeningsCreate({
   *   targetAccountId: "b7f0c5d2-4a1e-4c3b-9d8e-2f6a1b3c4d5e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCollaborationsOpeningsCreate(
    input: PartnersContractMap["partners.collaborations.openings.create"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.collaborations.openings.create"]['output']>;

  /**
   * Request client access.
   *
   * The client owner approves or declines and sets the final scope. A request is refused with the
   * same error for an unknown account and a wrong code. Without a code, only a client you referred
   * can be asked. At most two requests are pending per client. Failed codes are rate limited (five
   * per client and partner per day). Requires a partner admin or a staff member with the
   * relationship permission (partners.staff.list shows who).
   *
   * Operation `partners.collaborations.requests.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The partner requested its own account (SELF_COLLABORATION), the collaboration is
   *   already active (COLLABORATION_ALREADY_ACTIVE), was declined (COLLABORATOR_REQUEST_DECLINED), or
   *   a pending limit was reached. Recovery: `partners.collaborations.list`.
   *
   * @example Request admin access with a code
   * ```ts
   * await moreflow.partnersCollaborationsRequestsCreate({
   *   targetAccountId: "7c1e5a2b-9d4f-4e8a-b3c6-1f2a3b4c5d6e",
   *   requestCode: "4821",
   *   role: "admin"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCollaborationsRequestsCreate(
    input: PartnersContractMap["partners.collaborations.requests.create"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.collaborations.requests.create"]['output']>;

  /**
   * Assign partner user to client.
   *
   * Relationship managers only. The collaboration must be active and the member an active partner
   * member. Partner admins reach every client without an assignment.
   *
   * Operation `partners.collaboratorAssignments.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CONFLICT`: The client collaboration is not active (COLLABORATION_NOT_ACTIVE). Recovery:
   *   `partners.clients.list`.
   *
   * @example Assign a staff member
   * ```ts
   * await moreflow.partnersCollaboratorAssignmentsCreate({
   *   targetAccountId: "b7f0c5d2-4a1e-4c3b-9d8e-2f6a1b3c4d5e",
   *   partnerUserId: "5d9b3e7a-2c6f-4a18-b4e9-7f1c0d2a6b83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCollaboratorAssignmentsCreate(
    input: PartnersContractMap["partners.collaboratorAssignments.create"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.collaboratorAssignments.create"]['output']>;

  /**
   * Unassign partner user from client.
   *
   * Relationship managers only. A partner admin keeps access as admin; any other member loses it in
   * the same change.
   *
   * Operation `partners.collaboratorAssignments.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Unassign a staff member
   * ```ts
   * await moreflow.partnersCollaboratorAssignmentsDelete({
   *   targetAccountId: "b7f0c5d2-4a1e-4c3b-9d8e-2f6a1b3c4d5e",
   *   partnerUserId: "5d9b3e7a-2c6f-4a18-b4e9-7f1c0d2a6b83"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCollaboratorAssignmentsDelete(
    input: PartnersContractMap["partners.collaboratorAssignments.delete"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.collaboratorAssignments.delete"]['output']>;

  /**
   * List partner users of a client.
   *
   * Relationship managers see every client. Other staff see the clients they reach. Fails with
   * COLLABORATION_NOT_FOUND for a client the caller does not reach.
   *
   * Operation `partners.collaborators.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.collaborators.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.collaborators.list`.
   *
   * @example Partner users of a client
   * ```ts
   * await moreflow.partnersCollaboratorsList({
   *   targetAccountId: "b7f0c5d2-4a1e-4c3b-9d8e-2f6a1b3c4d5e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCollaboratorsList(
    input: PartnersContractMap["partners.collaborators.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.collaborators.list"]['output']>;

  /**
   * List partner commissions.
   *
   * Accruals are commission on paid subscription invoices of referred clients (net of VAT);
   * reversals take commission back after a refund or a lost dispute. State is pending (on hold),
   * payable, in_payout (in a payout not transferred yet) or paid. Requires an active owner or admin.
   * Pages with cursor and limit.
   *
   * Operation `partners.commissions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.commissions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.commissions.list`.
   *
   * @example List the first page of commissions
   * ```ts
   * await moreflow.partnersCommissionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCommissionsList(
    input?: PartnersContractMap["partners.commissions.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.commissions.list"]['output']>;

  /**
   * Summarize partner commissions.
   *
   * Amounts are cents of net commission in eur. The rank (registered 20%, silver 25% from 5, gold
   * 30% from 15 active paying referred clients) is evaluated live; nextTier says how many paying
   * clients are missing for the next rank (null at gold) and tiers lists the whole schedule.
   * Requires an active owner or admin (canManagePartnerProgram on partners.get).
   *
   * Operation `partners.commissions.summary.get` (query, beta, contract v2).
   *
   * @example Summarize commissions
   * ```ts
   * await moreflow.partnersCommissionsSummaryGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersCommissionsSummaryGet(
    input?: PartnersContractMap["partners.commissions.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.commissions.summary.get"]['output']>;

  /**
   * Get partner program.
   *
   * Returns status not_enrolled or enrolled; both carry capabilities, whose canManagePartnerProgram
   * says whether the caller may enroll in the moreflow web app. Enrolled adds the partner code and
   * the referral link /signup?code=<partnerCode>. Both carry terms: the Partner Program Terms
   * version in force (currentVersion, text at /trust/partner-terms), the accepted version and time,
   * and currentVersionAccepted; while it is false an enrolled partner accepts the current terms in
   * the moreflow web app. An enrolled partner also carries standing (Terms Section 6): status
   * active, suspended or terminated, a pending termination with its date, and whether referrals are
   * accepted and payouts frozen; an owner or admin gives notice in the moreflow web app. Not being
   * enrolled is a normal state, not an error. Any active member may read it; the tenant comes from
   * the session.
   *
   * Operation `partners.get` (query, beta, contract v2).
   *
   * @example Show the referral link
   * ```ts
   * await moreflow.partnersGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersGet(
    input?: PartnersContractMap["partners.get"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.get"]['output']>;

  /**
   * List partner referrals.
   *
   * Each referral is permanent: the client was attributed to the partner at signup (or from a legacy
   * invite code) and cannot be moved. Each item carries the client company name (null without one).
   * Requires an active owner or admin (canManagePartnerProgram on partners.get). Pages with cursor
   * and limit.
   *
   * Operation `partners.referrals.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.referrals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.referrals.list`.
   *
   * @example List the first page of referrals
   * ```ts
   * await moreflow.partnersReferralsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersReferralsList(
    input?: PartnersContractMap["partners.referrals.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.referrals.list"]['output']>;

  /**
   * List partner staff.
   *
   * Shows whether each member is a partner admin (reaches every client), may manage relationships
   * (request, end, assign, unassign), and how many clients the partner assigned to them. Any active
   * partner member may read it.
   *
   * Operation `partners.staff.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.staff.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.staff.list`.
   *
   * @example List partner staff
   * ```ts
   * await moreflow.partnersStaffList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersStaffList(
    input?: PartnersContractMap["partners.staff.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.staff.list"]['output']>;

  /**
   * Requires an owner or admin of the partner account. Only the partner template is removed: client
   * accounts that were set up from it keep their fields, views and automations.
   *
   * Operation `partners.workspaceTemplates.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Delete a partner template
   * ```ts
   * await moreflow.partnersWorkspaceTemplatesDelete({
   *   partnerTemplateId: "3f8a1c2e-5b7d-4e9f-a1c3-5e7f9a1b3c5d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersWorkspaceTemplatesDelete(
    input: PartnersContractMap["partners.workspaceTemplates.delete"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.workspaceTemplates.delete"]['output']>;

  /**
   * Any active staff member of an enrolled partner account may read it. Preview and apply the
   * returned template to a client account in the moreflow web app.
   *
   * Operation `partners.workspaceTemplates.get` (query, beta, contract v4).
   *
   * @example Read one partner template
   * ```ts
   * await moreflow.partnersWorkspaceTemplatesGet({
   *   partnerTemplateId: "3f8a1c2e-5b7d-4e9f-a1c3-5e7f9a1b3c5d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersWorkspaceTemplatesGet(
    input: PartnersContractMap["partners.workspaceTemplates.get"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.workspaceTemplates.get"]['output']>;

  /**
   * Any active staff member of an enrolled partner account may read the templates. The result holds
   * summaries; partners.workspaceTemplates.get returns the payload. A partner keeps at most 50
   * templates, so the default page holds all of them.
   *
   * Operation `partners.workspaceTemplates.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("partners.workspaceTemplates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `partners.workspaceTemplates.list`.
   *
   * @example List the partner templates
   * ```ts
   * await moreflow.partnersWorkspaceTemplatesList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersWorkspaceTemplatesList(
    input?: PartnersContractMap["partners.workspaceTemplates.list"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.workspaceTemplates.list"]['output']>;

  /**
   * Stores the exported workspace template in the partner account, at the next version. The server
   * computes what a client installed from the previous version still has (previous) and what the new
   * version drops (retire). At most 50 templates per partner. Requires an owner or admin of an
   * enrolled partner. Saves nothing in any client account.
   *
   * Operation `partners.workspaceTemplates.versions.create` (mutation, beta, contract v4).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFLICT`: Another save came first (details.code PARTNER_TEMPLATE_VERSION_CONFLICT; read the
   *   template again and save on top of it), or the partner already holds the maximum number of
   *   templates (PARTNER_TEMPLATE_LIMIT_REACHED; delete one first). The failure recovery names the
   *   exact next call. Recovery: `partners.workspaceTemplates.list`.
   *
   * @example Save a new template
   * ```ts
   * await moreflow.partnersWorkspaceTemplatesVersionsCreate({
   *   template: {
   *     schemaVersion: 1,
   *     templateId: "workspace-export",
   *     templateVersion: 1,
   *     name: "Dental practice setup",
   *     compatibility: {
   *       minSchemaVersion: 1
   *     },
   *     fields: [],
   *     views: [],
   *     automations: [],
   *     retire: []
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  partnersWorkspaceTemplatesVersionsCreate(
    input: PartnersContractMap["partners.workspaceTemplates.versions.create"]['input'],
    options?: RequestOptions
  ): Promise<PartnersContractMap["partners.workspaceTemplates.versions.create"]['output']>;
}

export const partnersMethodEntries: ReadonlyArray<readonly [method: string, operationId: PartnersOperationId]> = [
  ["partnersAlertRulesList", "partners.alertRules.list"],
  ["partnersAlertRulesUpdate", "partners.alertRules.update"],
  ["partnersClientAlertsList", "partners.clientAlerts.list"],
  ["partnersClientsHealthList", "partners.clients.health.list"],
  ["partnersClientsHealthChecksRun", "partners.clients.healthChecks.run"],
  ["partnersClientsList", "partners.clients.list"],
  ["partnersCollaborationsDelete", "partners.collaborations.delete"],
  ["partnersCollaborationsGet", "partners.collaborations.get"],
  ["partnersCollaborationsList", "partners.collaborations.list"],
  ["partnersCollaborationsOpeningsCreate", "partners.collaborations.openings.create"],
  ["partnersCollaborationsRequestsCreate", "partners.collaborations.requests.create"],
  ["partnersCollaboratorAssignmentsCreate", "partners.collaboratorAssignments.create"],
  ["partnersCollaboratorAssignmentsDelete", "partners.collaboratorAssignments.delete"],
  ["partnersCollaboratorsList", "partners.collaborators.list"],
  ["partnersCommissionsList", "partners.commissions.list"],
  ["partnersCommissionsSummaryGet", "partners.commissions.summary.get"],
  ["partnersGet", "partners.get"],
  ["partnersReferralsList", "partners.referrals.list"],
  ["partnersStaffList", "partners.staff.list"],
  ["partnersWorkspaceTemplatesDelete", "partners.workspaceTemplates.delete"],
  ["partnersWorkspaceTemplatesGet", "partners.workspaceTemplates.get"],
  ["partnersWorkspaceTemplatesList", "partners.workspaceTemplates.list"],
  ["partnersWorkspaceTemplatesVersionsCreate", "partners.workspaceTemplates.versions.create"],
];

export function createPartnersModuleClient(invoker: OperationInvoker): PartnersModuleClient {
  return {
    partnersAlertRulesList(input = {}, options) {
      return invoker.invokeOperation("partners.alertRules.list", input, options) as Promise<PartnersContractMap["partners.alertRules.list"]['output']>;
    },
    partnersAlertRulesUpdate(input, options) {
      return invoker.invokeOperation("partners.alertRules.update", input, options) as Promise<PartnersContractMap["partners.alertRules.update"]['output']>;
    },
    partnersClientAlertsList(input = {}, options) {
      return invoker.invokeOperation("partners.clientAlerts.list", input, options) as Promise<PartnersContractMap["partners.clientAlerts.list"]['output']>;
    },
    partnersClientsHealthList(input = {}, options) {
      return invoker.invokeOperation("partners.clients.health.list", input, options) as Promise<PartnersContractMap["partners.clients.health.list"]['output']>;
    },
    partnersClientsHealthChecksRun(input, options) {
      return invoker.invokeOperation("partners.clients.healthChecks.run", input, options) as Promise<PartnersContractMap["partners.clients.healthChecks.run"]['output']>;
    },
    partnersClientsList(input = {}, options) {
      return invoker.invokeOperation("partners.clients.list", input, options) as Promise<PartnersContractMap["partners.clients.list"]['output']>;
    },
    partnersCollaborationsDelete(input, options) {
      return invoker.invokeOperation("partners.collaborations.delete", input, options) as Promise<PartnersContractMap["partners.collaborations.delete"]['output']>;
    },
    partnersCollaborationsGet(input, options) {
      return invoker.invokeOperation("partners.collaborations.get", input, options) as Promise<PartnersContractMap["partners.collaborations.get"]['output']>;
    },
    partnersCollaborationsList(input = {}, options) {
      return invoker.invokeOperation("partners.collaborations.list", input, options) as Promise<PartnersContractMap["partners.collaborations.list"]['output']>;
    },
    partnersCollaborationsOpeningsCreate(input, options) {
      return invoker.invokeOperation("partners.collaborations.openings.create", input, options) as Promise<PartnersContractMap["partners.collaborations.openings.create"]['output']>;
    },
    partnersCollaborationsRequestsCreate(input, options) {
      return invoker.invokeOperation("partners.collaborations.requests.create", input, options) as Promise<PartnersContractMap["partners.collaborations.requests.create"]['output']>;
    },
    partnersCollaboratorAssignmentsCreate(input, options) {
      return invoker.invokeOperation("partners.collaboratorAssignments.create", input, options) as Promise<PartnersContractMap["partners.collaboratorAssignments.create"]['output']>;
    },
    partnersCollaboratorAssignmentsDelete(input, options) {
      return invoker.invokeOperation("partners.collaboratorAssignments.delete", input, options) as Promise<PartnersContractMap["partners.collaboratorAssignments.delete"]['output']>;
    },
    partnersCollaboratorsList(input, options) {
      return invoker.invokeOperation("partners.collaborators.list", input, options) as Promise<PartnersContractMap["partners.collaborators.list"]['output']>;
    },
    partnersCommissionsList(input = {}, options) {
      return invoker.invokeOperation("partners.commissions.list", input, options) as Promise<PartnersContractMap["partners.commissions.list"]['output']>;
    },
    partnersCommissionsSummaryGet(input = {}, options) {
      return invoker.invokeOperation("partners.commissions.summary.get", input, options) as Promise<PartnersContractMap["partners.commissions.summary.get"]['output']>;
    },
    partnersGet(input = {}, options) {
      return invoker.invokeOperation("partners.get", input, options) as Promise<PartnersContractMap["partners.get"]['output']>;
    },
    partnersReferralsList(input = {}, options) {
      return invoker.invokeOperation("partners.referrals.list", input, options) as Promise<PartnersContractMap["partners.referrals.list"]['output']>;
    },
    partnersStaffList(input = {}, options) {
      return invoker.invokeOperation("partners.staff.list", input, options) as Promise<PartnersContractMap["partners.staff.list"]['output']>;
    },
    partnersWorkspaceTemplatesDelete(input, options) {
      return invoker.invokeOperation("partners.workspaceTemplates.delete", input, options) as Promise<PartnersContractMap["partners.workspaceTemplates.delete"]['output']>;
    },
    partnersWorkspaceTemplatesGet(input, options) {
      return invoker.invokeOperation("partners.workspaceTemplates.get", input, options) as Promise<PartnersContractMap["partners.workspaceTemplates.get"]['output']>;
    },
    partnersWorkspaceTemplatesList(input = {}, options) {
      return invoker.invokeOperation("partners.workspaceTemplates.list", input, options) as Promise<PartnersContractMap["partners.workspaceTemplates.list"]['output']>;
    },
    partnersWorkspaceTemplatesVersionsCreate(input, options) {
      return invoker.invokeOperation("partners.workspaceTemplates.versions.create", input, options) as Promise<PartnersContractMap["partners.workspaceTemplates.versions.create"]['output']>;
    },
  };
}
