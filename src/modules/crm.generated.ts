// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, CrmWorkspaceTemplatesApplyInputChanges, CrmWorkspaceTemplatesApplyInputTemplate, CrmWorkspaceTemplatesExportOutputTemplate, CrmWorkspaceTemplatesPlanOutputChanges } from '../shared-types.generated.js';

export type CrmContractMap = {
  "crm.workspaceTemplates.apply": {
    input: { template: CrmWorkspaceTemplatesApplyInputTemplate; plan: { schemaVersion: 1; templateId: string; templateVersion: number; templateFingerprint: string; currentStateFingerprint: string; planFingerprint: string; generatedAt: string; changes: Array<CrmWorkspaceTemplatesApplyInputChanges>; conflicts: Array<{ kind: ("custom_field") | ("saved_view") | ("automation"); id: string; code: ("CURRENT_CONFIGURATION_CHANGED") | ("WORKSPACE_OWNED") | ("AUTOMATION_ACTIVE") | ("EXPECTED_CONFIGURATION_MISSING"); message: string; }>; destructiveChanges: Array<CrmWorkspaceTemplatesApplyInputChanges>; canApply: boolean; requiresDestructiveConfirmation: boolean; }; allowDestructiveChanges?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { status: ("applied") | ("already_applied"); templateId: string; templateVersion: number; appliedChanges: Array<{ kind: ("custom_field") | ("saved_view") | ("automation"); id: string; action: ("create") | ("update") | ("delete"); }>; automationDraftsInactive: true; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TEMPLATE_PLAN_MISMATCH") | ("STALE_TEMPLATE_PLAN") | ("TEMPLATE_CONFLICT") | ("DESTRUCTIVE_TEMPLATE_CHANGE") | ("TEMPLATE_APPLY_COMPENSATED") | ("TEMPLATE_RECOVERY_REQUIRED")>;
  };
  "crm.workspaceTemplates.export": {
    input: { name: string; selection?: { fieldIds?: Array<string> | undefined; viewIds?: Array<string> | undefined; automationIds?: Array<string> | undefined; } | undefined; };
    output: { template: CrmWorkspaceTemplatesExportOutputTemplate; excluded: Array<{ kind: ("custom_field") | ("saved_view") | ("automation"); id: string; name: string; reason: ("personal_view") | ("unsupported_view_settings") | ("archived") | ("unsupported_identity") | ("invalid_automation_graph") | ("account_scoped_reference") | ("referenced_field_not_exported") | ("invalid_resource"); message: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR")>;
  };
  "crm.workspaceTemplates.plan": {
    input: { template: CrmWorkspaceTemplatesApplyInputTemplate; };
    output: { schemaVersion: 1; templateId: string; templateVersion: number; templateFingerprint: string; currentStateFingerprint: string; planFingerprint: string; generatedAt: string; changes: Array<CrmWorkspaceTemplatesPlanOutputChanges>; conflicts: Array<{ kind: ("custom_field") | ("saved_view") | ("automation"); id: string; code: ("CURRENT_CONFIGURATION_CHANGED") | ("WORKSPACE_OWNED") | ("AUTOMATION_ACTIVE") | ("EXPECTED_CONFIGURATION_MISSING"); message: string; }>; destructiveChanges: Array<CrmWorkspaceTemplatesPlanOutputChanges>; canApply: boolean; requiresDestructiveConfirmation: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN")>;
  };
  "crm.workspaceTemplates.validate": {
    input: { template: CrmWorkspaceTemplatesApplyInputTemplate; };
    output: { valid: boolean; errors: Array<{ path: string; message: string; }>; schemaVersion: (number) | (null); compatible: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN")>;
  };
};

export type CrmOperationId = keyof CrmContractMap;

export const crmOperationIds = [
  "crm.workspaceTemplates.apply",
  "crm.workspaceTemplates.export",
  "crm.workspaceTemplates.plan",
  "crm.workspaceTemplates.validate",
] as const satisfies readonly CrmOperationId[];

export const crmOperationMetadata: Readonly<Record<CrmOperationId, PublicApiOperationMetadata>> = {
  "crm.workspaceTemplates.apply": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "crmWorkspaceTemplatesApply",
    contractUri: "moreflow://operations/crm.workspaceTemplates.apply/contract",
    outputSchemaUri: "moreflow://operations/crm.workspaceTemplates.apply/output-schema",
    get errors() {
      return declaredErrors("crm.workspaceTemplates.apply", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,477,478,479,480,481,482,483]);
    }
  },
  "crm.workspaceTemplates.export": {
    kind: "query",
    stability: "beta",
    contractVersion: 7,
    idempotencyRequired: false,
    cursor: false,
    method: "crmWorkspaceTemplatesExport",
    contractUri: "moreflow://operations/crm.workspaceTemplates.export/contract",
    outputSchemaUri: "moreflow://operations/crm.workspaceTemplates.export/output-schema",
    get errors() {
      return declaredErrors("crm.workspaceTemplates.export", [22,0,2,3,4,7,8,9,10,11,484,485]);
    }
  },
  "crm.workspaceTemplates.plan": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "crmWorkspaceTemplatesPlan",
    contractUri: "moreflow://operations/crm.workspaceTemplates.plan/contract",
    outputSchemaUri: "moreflow://operations/crm.workspaceTemplates.plan/output-schema",
    get errors() {
      return declaredErrors("crm.workspaceTemplates.plan", [22,16,0,2,3,4,7,8,9,10,11,486]);
    }
  },
  "crm.workspaceTemplates.validate": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "crmWorkspaceTemplatesValidate",
    contractUri: "moreflow://operations/crm.workspaceTemplates.validate/contract",
    outputSchemaUri: "moreflow://operations/crm.workspaceTemplates.validate/output-schema",
    get errors() {
      return declaredErrors("crm.workspaceTemplates.validate", [22,16,0,2,3,4,7,8,9,10,11,486]);
    }
  },
};

/** `client.crm` and `createCrmClient()`: methods named without the `crm` prefix. */
export interface CrmModuleClient {
  /**
   * Apply crm workspace template.
   *
   * Rechecks the template and workspace fingerprints, applies only non-conflicting changes through
   * canonical CRM and automation operations, and compensates earlier writes when a later step fails.
   * Automation installation creates an inactive draft only; it never publishes or activates a
   * workflow.
   *
   * Operation `crm.workspaceTemplates.apply` (mutation, beta, contract v2).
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
   * - `TEMPLATE_PLAN_MISMATCH`: The supplied plan belongs to a different template version or payload.
   *   Recovery: `operations.discovery.get`.
   * - `STALE_TEMPLATE_PLAN`: The workspace changed after the plan was generated; plan again before
   *   applying. Recovery: `crm.workspaceTemplates.plan`.
   * - `TEMPLATE_CONFLICT`: The template has workspace conflicts that must be reviewed before applying.
   *   Recovery: `crm.workspaceTemplates.plan`.
   * - `DESTRUCTIVE_TEMPLATE_CHANGE`: The plan contains retirements and allowDestructiveChanges is
   *   false. Recovery: `operations.discovery.get`.
   * - `TEMPLATE_APPLY_COMPENSATED`: A write failed partway through and all earlier changes were
   *   compensated. Recovery: `crm.workspaceTemplates.plan`.
   * - `TEMPLATE_RECOVERY_REQUIRED`: A write failed and compensation was incomplete; follow the
   *   recovery plan before retrying. Recovery: `crm.workspaceTemplates.plan`.
   *
   * @example Apply a reviewed lead handoff plan
   * ```ts
   * await moreflow.crm.workspaceTemplatesApply({
   *   template: {
   *     schemaVersion: 1,
   *     templateId: "lead-handoff",
   *     templateVersion: 1,
   *     name: "Sales lead handoff",
   *     compatibility: {
   *       minSchemaVersion: 1,
   *       requiredCapabilities: [
   *         "crm.custom_fields.v1",
   *         "crm.saved_views.v1",
   *         "automations.drafts.v1"
   *       ]
   *     },
   *     fields: [
   *       {
   *         id: "lead_temperature",
   *         ownership: "template",
   *         config: {
   *           name: "Lead temperature",
   *           label: "Lead temperature",
   *           type: "dropdown",
   *           options: [
   *             {
   *               id: "hot",
   *               value: "Hot",
   *               index: 0
   *             },
   *             {
   *               id: "warm",
   *               value: "Warm",
   *               index: 1
   *             },
   *             {
   *               id: "cold",
   *               value: "Cold",
   *               index: 2
   *             }
   *           ],
   *           required: false
   *         }
   *       }
   *     ],
   *     views: [
   *       {
   *         id: "new_leads",
   *         ownership: "template",
   *         config: {
   *           name: "New leads",
   *           type: "table",
   *           settings: {
   *             resource: "clients",
   *             columns: [
   *               {
   *                 field: "name",
   *                 order: 0
   *               },
   *               {
   *                 field: "status",
   *                 order: 1
   *               },
   *               {
   *                 field: "custom:lead_temperature",
   *                 order: 2
   *               }
   *             ],
   *             sort: {
   *               field: "createdAt",
   *               direction: "desc"
   *             }
   *           },
   *           filters: [
   *             {
   *               field: "status",
   *               operator: "equals",
   *               value: "lead"
   *             }
   *           ],
   *           favorite: true,
   *           global: true,
   *           order: 0
   *         }
   *       }
   *     ],
   *     automations: [
   *       {
   *         id: "prepare_new_lead_handoff",
   *         ownership: "template",
   *         config: {
   *           name: "Prepare new lead handoff",
   *           description: "Adds an internal note when a new lead is created.",
   *           triggerEvent: "client_created",
   *           graph: {
   *             nodes: [
   *               {
   *                 id: "trigger",
   *                 type: "trigger",
   *                 kind: "trigger",
   *                 definitionId: "client_created",
   *                 config: {},
   *                 next: [
   *                   "note"
   *                 ]
   *               },
   *               {
   *                 id: "note",
   *                 type: "action",
   *                 kind: "action",
   *                 definitionId: "create_note",
   *                 config: {
   *                   clientId: [
   *                     {
   *                       type: "variable",
   *                       id: "trigger.client_id"
   *                     }
   *                   ],
   *                   note: [
   *                     {
   *                       type: "text",
   *                       content: "New lead handoff started."
   *                     }
   *                   ]
   *                 },
   *                 next: []
   *               }
   *             ],
   *             edges: [
   *               {
   *                 id: "trigger-note",
   *                 source: "trigger",
   *                 target: "note"
   *               }
   *             ]
   *           }
   *         }
   *       }
   *     ]
   *   },
   *   plan: {
   *     schemaVersion: 1,
   *     templateId: "lead-handoff",
   *     templateVersion: 1,
   *     templateFingerprint: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
   *     currentStateFingerprint: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
   *     planFingerprint: "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
   *     generatedAt: "2026-11-18T09:30:00.000Z",
   *     changes: [],
   *     conflicts: [],
   *     destructiveChanges: [],
   *     canApply: true,
   *     requiresDestructiveConfirmation: false
   *   },
   *   allowDestructiveChanges: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  workspaceTemplatesApply(
    input: CrmContractMap["crm.workspaceTemplates.apply"]['input'],
    options?: RequestOptions
  ): Promise<CrmContractMap["crm.workspaceTemplates.apply"]['output']>;

  /**
   * Export crm workspace templates.
   *
   * Reads the account's active custom fields, shared client views and automations (the published
   * graph when one exists, otherwise the draft) and returns a valid workspace template. Personal
   * views, contract views, archived resources and anything that refers to account-specific rows
   * (users, tags, templates) are listed in excluded with a reason. Fields that a selected view
   * filters or sorts by are included with it. Requires an owner or admin of the account; a
   * collaborator with the sales role is refused. Writes nothing.
   *
   * Operation `crm.workspaceTemplates.export` (query, beta, contract v7).
   *
   * @example Export the whole client setup
   * ```ts
   * await moreflow.crm.workspaceTemplatesExport({
   *   name: "Dental practice setup"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  workspaceTemplatesExport(
    input: CrmContractMap["crm.workspaceTemplates.export"]['input'],
    options?: RequestOptions
  ): Promise<CrmContractMap["crm.workspaceTemplates.export"]['output']>;

  /**
   * Plan crm workspace template.
   *
   * Reads only the managed custom fields, saved views, and automation drafts, then returns a
   * fingerprinted plan. Existing workspace edits are conflicts, and no state is modified.
   *
   * Operation `crm.workspaceTemplates.plan` (query, beta, contract v2).
   *
   * @example Preview lead handoff changes
   * ```ts
   * await moreflow.crm.workspaceTemplatesPlan({
   *   template: {
   *     schemaVersion: 1,
   *     templateId: "lead-handoff",
   *     templateVersion: 1,
   *     name: "Sales lead handoff",
   *     compatibility: {
   *       minSchemaVersion: 1,
   *       requiredCapabilities: [
   *         "crm.custom_fields.v1",
   *         "crm.saved_views.v1",
   *         "automations.drafts.v1"
   *       ]
   *     },
   *     fields: [
   *       {
   *         id: "lead_temperature",
   *         ownership: "template",
   *         config: {
   *           name: "Lead temperature",
   *           label: "Lead temperature",
   *           type: "dropdown",
   *           options: [
   *             {
   *               id: "hot",
   *               value: "Hot",
   *               index: 0
   *             },
   *             {
   *               id: "warm",
   *               value: "Warm",
   *               index: 1
   *             },
   *             {
   *               id: "cold",
   *               value: "Cold",
   *               index: 2
   *             }
   *           ],
   *           required: false
   *         }
   *       }
   *     ],
   *     views: [
   *       {
   *         id: "new_leads",
   *         ownership: "template",
   *         config: {
   *           name: "New leads",
   *           type: "table",
   *           settings: {
   *             resource: "clients",
   *             columns: [
   *               {
   *                 field: "name",
   *                 order: 0
   *               },
   *               {
   *                 field: "status",
   *                 order: 1
   *               },
   *               {
   *                 field: "custom:lead_temperature",
   *                 order: 2
   *               }
   *             ],
   *             sort: {
   *               field: "createdAt",
   *               direction: "desc"
   *             }
   *           },
   *           filters: [
   *             {
   *               field: "status",
   *               operator: "equals",
   *               value: "lead"
   *             }
   *           ],
   *           favorite: true,
   *           global: true,
   *           order: 0
   *         }
   *       }
   *     ],
   *     automations: [
   *       {
   *         id: "prepare_new_lead_handoff",
   *         ownership: "template",
   *         config: {
   *           name: "Prepare new lead handoff",
   *           description: "Adds an internal note when a new lead is created.",
   *           triggerEvent: "client_created",
   *           graph: {
   *             nodes: [
   *               {
   *                 id: "trigger",
   *                 type: "trigger",
   *                 kind: "trigger",
   *                 definitionId: "client_created",
   *                 config: {},
   *                 next: [
   *                   "note"
   *                 ]
   *               },
   *               {
   *                 id: "note",
   *                 type: "action",
   *                 kind: "action",
   *                 definitionId: "create_note",
   *                 config: {
   *                   clientId: [
   *                     {
   *                       type: "variable",
   *                       id: "trigger.client_id"
   *                     }
   *                   ],
   *                   note: [
   *                     {
   *                       type: "text",
   *                       content: "New lead handoff started."
   *                     }
   *                   ]
   *                 },
   *                 next: []
   *               }
   *             ],
   *             edges: [
   *               {
   *                 id: "trigger-note",
   *                 source: "trigger",
   *                 target: "note"
   *               }
   *             ]
   *           }
   *         }
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  workspaceTemplatesPlan(
    input: CrmContractMap["crm.workspaceTemplates.plan"]['input'],
    options?: RequestOptions
  ): Promise<CrmContractMap["crm.workspaceTemplates.plan"]['output']>;

  /**
   * Validate crm workspace template.
   *
   * Checks the small first-party workspace template format, its compatibility range, stable
   * identities, saved-view field references, and automation draft graph. This operation is
   * read-only.
   *
   * Operation `crm.workspaceTemplates.validate` (query, beta, contract v2).
   *
   * @example Validate the representative lead handoff template
   * ```ts
   * await moreflow.crm.workspaceTemplatesValidate({
   *   template: {
   *     schemaVersion: 1,
   *     templateId: "lead-handoff",
   *     templateVersion: 1,
   *     name: "Sales lead handoff",
   *     compatibility: {
   *       minSchemaVersion: 1,
   *       requiredCapabilities: [
   *         "crm.custom_fields.v1",
   *         "crm.saved_views.v1",
   *         "automations.drafts.v1"
   *       ]
   *     },
   *     fields: [
   *       {
   *         id: "lead_temperature",
   *         ownership: "template",
   *         config: {
   *           name: "Lead temperature",
   *           label: "Lead temperature",
   *           type: "dropdown",
   *           options: [
   *             {
   *               id: "hot",
   *               value: "Hot",
   *               index: 0
   *             },
   *             {
   *               id: "warm",
   *               value: "Warm",
   *               index: 1
   *             },
   *             {
   *               id: "cold",
   *               value: "Cold",
   *               index: 2
   *             }
   *           ],
   *           required: false
   *         }
   *       }
   *     ],
   *     views: [
   *       {
   *         id: "new_leads",
   *         ownership: "template",
   *         config: {
   *           name: "New leads",
   *           type: "table",
   *           settings: {
   *             resource: "clients",
   *             columns: [
   *               {
   *                 field: "name",
   *                 order: 0
   *               },
   *               {
   *                 field: "status",
   *                 order: 1
   *               },
   *               {
   *                 field: "custom:lead_temperature",
   *                 order: 2
   *               }
   *             ],
   *             sort: {
   *               field: "createdAt",
   *               direction: "desc"
   *             }
   *           },
   *           filters: [
   *             {
   *               field: "status",
   *               operator: "equals",
   *               value: "lead"
   *             }
   *           ],
   *           favorite: true,
   *           global: true,
   *           order: 0
   *         }
   *       }
   *     ],
   *     automations: [
   *       {
   *         id: "prepare_new_lead_handoff",
   *         ownership: "template",
   *         config: {
   *           name: "Prepare new lead handoff",
   *           description: "Adds an internal note when a new lead is created.",
   *           triggerEvent: "client_created",
   *           graph: {
   *             nodes: [
   *               {
   *                 id: "trigger",
   *                 type: "trigger",
   *                 kind: "trigger",
   *                 definitionId: "client_created",
   *                 config: {},
   *                 next: [
   *                   "note"
   *                 ]
   *               },
   *               {
   *                 id: "note",
   *                 type: "action",
   *                 kind: "action",
   *                 definitionId: "create_note",
   *                 config: {
   *                   clientId: [
   *                     {
   *                       type: "variable",
   *                       id: "trigger.client_id"
   *                     }
   *                   ],
   *                   note: [
   *                     {
   *                       type: "text",
   *                       content: "New lead handoff started."
   *                     }
   *                   ]
   *                 },
   *                 next: []
   *               }
   *             ],
   *             edges: [
   *               {
   *                 id: "trigger-note",
   *                 source: "trigger",
   *                 target: "note"
   *               }
   *             ]
   *           }
   *         }
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  workspaceTemplatesValidate(
    input: CrmContractMap["crm.workspaceTemplates.validate"]['input'],
    options?: RequestOptions
  ): Promise<CrmContractMap["crm.workspaceTemplates.validate"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface CrmFlatMethods {
  /**
   * Apply crm workspace template.
   *
   * Rechecks the template and workspace fingerprints, applies only non-conflicting changes through
   * canonical CRM and automation operations, and compensates earlier writes when a later step fails.
   * Automation installation creates an inactive draft only; it never publishes or activates a
   * workflow.
   *
   * Operation `crm.workspaceTemplates.apply` (mutation, beta, contract v2).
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
   * - `TEMPLATE_PLAN_MISMATCH`: The supplied plan belongs to a different template version or payload.
   *   Recovery: `operations.discovery.get`.
   * - `STALE_TEMPLATE_PLAN`: The workspace changed after the plan was generated; plan again before
   *   applying. Recovery: `crm.workspaceTemplates.plan`.
   * - `TEMPLATE_CONFLICT`: The template has workspace conflicts that must be reviewed before applying.
   *   Recovery: `crm.workspaceTemplates.plan`.
   * - `DESTRUCTIVE_TEMPLATE_CHANGE`: The plan contains retirements and allowDestructiveChanges is
   *   false. Recovery: `operations.discovery.get`.
   * - `TEMPLATE_APPLY_COMPENSATED`: A write failed partway through and all earlier changes were
   *   compensated. Recovery: `crm.workspaceTemplates.plan`.
   * - `TEMPLATE_RECOVERY_REQUIRED`: A write failed and compensation was incomplete; follow the
   *   recovery plan before retrying. Recovery: `crm.workspaceTemplates.plan`.
   *
   * @example Apply a reviewed lead handoff plan
   * ```ts
   * await moreflow.crmWorkspaceTemplatesApply({
   *   template: {
   *     schemaVersion: 1,
   *     templateId: "lead-handoff",
   *     templateVersion: 1,
   *     name: "Sales lead handoff",
   *     compatibility: {
   *       minSchemaVersion: 1,
   *       requiredCapabilities: [
   *         "crm.custom_fields.v1",
   *         "crm.saved_views.v1",
   *         "automations.drafts.v1"
   *       ]
   *     },
   *     fields: [
   *       {
   *         id: "lead_temperature",
   *         ownership: "template",
   *         config: {
   *           name: "Lead temperature",
   *           label: "Lead temperature",
   *           type: "dropdown",
   *           options: [
   *             {
   *               id: "hot",
   *               value: "Hot",
   *               index: 0
   *             },
   *             {
   *               id: "warm",
   *               value: "Warm",
   *               index: 1
   *             },
   *             {
   *               id: "cold",
   *               value: "Cold",
   *               index: 2
   *             }
   *           ],
   *           required: false
   *         }
   *       }
   *     ],
   *     views: [
   *       {
   *         id: "new_leads",
   *         ownership: "template",
   *         config: {
   *           name: "New leads",
   *           type: "table",
   *           settings: {
   *             resource: "clients",
   *             columns: [
   *               {
   *                 field: "name",
   *                 order: 0
   *               },
   *               {
   *                 field: "status",
   *                 order: 1
   *               },
   *               {
   *                 field: "custom:lead_temperature",
   *                 order: 2
   *               }
   *             ],
   *             sort: {
   *               field: "createdAt",
   *               direction: "desc"
   *             }
   *           },
   *           filters: [
   *             {
   *               field: "status",
   *               operator: "equals",
   *               value: "lead"
   *             }
   *           ],
   *           favorite: true,
   *           global: true,
   *           order: 0
   *         }
   *       }
   *     ],
   *     automations: [
   *       {
   *         id: "prepare_new_lead_handoff",
   *         ownership: "template",
   *         config: {
   *           name: "Prepare new lead handoff",
   *           description: "Adds an internal note when a new lead is created.",
   *           triggerEvent: "client_created",
   *           graph: {
   *             nodes: [
   *               {
   *                 id: "trigger",
   *                 type: "trigger",
   *                 kind: "trigger",
   *                 definitionId: "client_created",
   *                 config: {},
   *                 next: [
   *                   "note"
   *                 ]
   *               },
   *               {
   *                 id: "note",
   *                 type: "action",
   *                 kind: "action",
   *                 definitionId: "create_note",
   *                 config: {
   *                   clientId: [
   *                     {
   *                       type: "variable",
   *                       id: "trigger.client_id"
   *                     }
   *                   ],
   *                   note: [
   *                     {
   *                       type: "text",
   *                       content: "New lead handoff started."
   *                     }
   *                   ]
   *                 },
   *                 next: []
   *               }
   *             ],
   *             edges: [
   *               {
   *                 id: "trigger-note",
   *                 source: "trigger",
   *                 target: "note"
   *               }
   *             ]
   *           }
   *         }
   *       }
   *     ]
   *   },
   *   plan: {
   *     schemaVersion: 1,
   *     templateId: "lead-handoff",
   *     templateVersion: 1,
   *     templateFingerprint: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
   *     currentStateFingerprint: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
   *     planFingerprint: "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
   *     generatedAt: "2026-11-18T09:30:00.000Z",
   *     changes: [],
   *     conflicts: [],
   *     destructiveChanges: [],
   *     canApply: true,
   *     requiresDestructiveConfirmation: false
   *   },
   *   allowDestructiveChanges: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  crmWorkspaceTemplatesApply(
    input: CrmContractMap["crm.workspaceTemplates.apply"]['input'],
    options?: RequestOptions
  ): Promise<CrmContractMap["crm.workspaceTemplates.apply"]['output']>;

  /**
   * Export crm workspace templates.
   *
   * Reads the account's active custom fields, shared client views and automations (the published
   * graph when one exists, otherwise the draft) and returns a valid workspace template. Personal
   * views, contract views, archived resources and anything that refers to account-specific rows
   * (users, tags, templates) are listed in excluded with a reason. Fields that a selected view
   * filters or sorts by are included with it. Requires an owner or admin of the account; a
   * collaborator with the sales role is refused. Writes nothing.
   *
   * Operation `crm.workspaceTemplates.export` (query, beta, contract v7).
   *
   * @example Export the whole client setup
   * ```ts
   * await moreflow.crmWorkspaceTemplatesExport({
   *   name: "Dental practice setup"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  crmWorkspaceTemplatesExport(
    input: CrmContractMap["crm.workspaceTemplates.export"]['input'],
    options?: RequestOptions
  ): Promise<CrmContractMap["crm.workspaceTemplates.export"]['output']>;

  /**
   * Plan crm workspace template.
   *
   * Reads only the managed custom fields, saved views, and automation drafts, then returns a
   * fingerprinted plan. Existing workspace edits are conflicts, and no state is modified.
   *
   * Operation `crm.workspaceTemplates.plan` (query, beta, contract v2).
   *
   * @example Preview lead handoff changes
   * ```ts
   * await moreflow.crmWorkspaceTemplatesPlan({
   *   template: {
   *     schemaVersion: 1,
   *     templateId: "lead-handoff",
   *     templateVersion: 1,
   *     name: "Sales lead handoff",
   *     compatibility: {
   *       minSchemaVersion: 1,
   *       requiredCapabilities: [
   *         "crm.custom_fields.v1",
   *         "crm.saved_views.v1",
   *         "automations.drafts.v1"
   *       ]
   *     },
   *     fields: [
   *       {
   *         id: "lead_temperature",
   *         ownership: "template",
   *         config: {
   *           name: "Lead temperature",
   *           label: "Lead temperature",
   *           type: "dropdown",
   *           options: [
   *             {
   *               id: "hot",
   *               value: "Hot",
   *               index: 0
   *             },
   *             {
   *               id: "warm",
   *               value: "Warm",
   *               index: 1
   *             },
   *             {
   *               id: "cold",
   *               value: "Cold",
   *               index: 2
   *             }
   *           ],
   *           required: false
   *         }
   *       }
   *     ],
   *     views: [
   *       {
   *         id: "new_leads",
   *         ownership: "template",
   *         config: {
   *           name: "New leads",
   *           type: "table",
   *           settings: {
   *             resource: "clients",
   *             columns: [
   *               {
   *                 field: "name",
   *                 order: 0
   *               },
   *               {
   *                 field: "status",
   *                 order: 1
   *               },
   *               {
   *                 field: "custom:lead_temperature",
   *                 order: 2
   *               }
   *             ],
   *             sort: {
   *               field: "createdAt",
   *               direction: "desc"
   *             }
   *           },
   *           filters: [
   *             {
   *               field: "status",
   *               operator: "equals",
   *               value: "lead"
   *             }
   *           ],
   *           favorite: true,
   *           global: true,
   *           order: 0
   *         }
   *       }
   *     ],
   *     automations: [
   *       {
   *         id: "prepare_new_lead_handoff",
   *         ownership: "template",
   *         config: {
   *           name: "Prepare new lead handoff",
   *           description: "Adds an internal note when a new lead is created.",
   *           triggerEvent: "client_created",
   *           graph: {
   *             nodes: [
   *               {
   *                 id: "trigger",
   *                 type: "trigger",
   *                 kind: "trigger",
   *                 definitionId: "client_created",
   *                 config: {},
   *                 next: [
   *                   "note"
   *                 ]
   *               },
   *               {
   *                 id: "note",
   *                 type: "action",
   *                 kind: "action",
   *                 definitionId: "create_note",
   *                 config: {
   *                   clientId: [
   *                     {
   *                       type: "variable",
   *                       id: "trigger.client_id"
   *                     }
   *                   ],
   *                   note: [
   *                     {
   *                       type: "text",
   *                       content: "New lead handoff started."
   *                     }
   *                   ]
   *                 },
   *                 next: []
   *               }
   *             ],
   *             edges: [
   *               {
   *                 id: "trigger-note",
   *                 source: "trigger",
   *                 target: "note"
   *               }
   *             ]
   *           }
   *         }
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  crmWorkspaceTemplatesPlan(
    input: CrmContractMap["crm.workspaceTemplates.plan"]['input'],
    options?: RequestOptions
  ): Promise<CrmContractMap["crm.workspaceTemplates.plan"]['output']>;

  /**
   * Validate crm workspace template.
   *
   * Checks the small first-party workspace template format, its compatibility range, stable
   * identities, saved-view field references, and automation draft graph. This operation is
   * read-only.
   *
   * Operation `crm.workspaceTemplates.validate` (query, beta, contract v2).
   *
   * @example Validate the representative lead handoff template
   * ```ts
   * await moreflow.crmWorkspaceTemplatesValidate({
   *   template: {
   *     schemaVersion: 1,
   *     templateId: "lead-handoff",
   *     templateVersion: 1,
   *     name: "Sales lead handoff",
   *     compatibility: {
   *       minSchemaVersion: 1,
   *       requiredCapabilities: [
   *         "crm.custom_fields.v1",
   *         "crm.saved_views.v1",
   *         "automations.drafts.v1"
   *       ]
   *     },
   *     fields: [
   *       {
   *         id: "lead_temperature",
   *         ownership: "template",
   *         config: {
   *           name: "Lead temperature",
   *           label: "Lead temperature",
   *           type: "dropdown",
   *           options: [
   *             {
   *               id: "hot",
   *               value: "Hot",
   *               index: 0
   *             },
   *             {
   *               id: "warm",
   *               value: "Warm",
   *               index: 1
   *             },
   *             {
   *               id: "cold",
   *               value: "Cold",
   *               index: 2
   *             }
   *           ],
   *           required: false
   *         }
   *       }
   *     ],
   *     views: [
   *       {
   *         id: "new_leads",
   *         ownership: "template",
   *         config: {
   *           name: "New leads",
   *           type: "table",
   *           settings: {
   *             resource: "clients",
   *             columns: [
   *               {
   *                 field: "name",
   *                 order: 0
   *               },
   *               {
   *                 field: "status",
   *                 order: 1
   *               },
   *               {
   *                 field: "custom:lead_temperature",
   *                 order: 2
   *               }
   *             ],
   *             sort: {
   *               field: "createdAt",
   *               direction: "desc"
   *             }
   *           },
   *           filters: [
   *             {
   *               field: "status",
   *               operator: "equals",
   *               value: "lead"
   *             }
   *           ],
   *           favorite: true,
   *           global: true,
   *           order: 0
   *         }
   *       }
   *     ],
   *     automations: [
   *       {
   *         id: "prepare_new_lead_handoff",
   *         ownership: "template",
   *         config: {
   *           name: "Prepare new lead handoff",
   *           description: "Adds an internal note when a new lead is created.",
   *           triggerEvent: "client_created",
   *           graph: {
   *             nodes: [
   *               {
   *                 id: "trigger",
   *                 type: "trigger",
   *                 kind: "trigger",
   *                 definitionId: "client_created",
   *                 config: {},
   *                 next: [
   *                   "note"
   *                 ]
   *               },
   *               {
   *                 id: "note",
   *                 type: "action",
   *                 kind: "action",
   *                 definitionId: "create_note",
   *                 config: {
   *                   clientId: [
   *                     {
   *                       type: "variable",
   *                       id: "trigger.client_id"
   *                     }
   *                   ],
   *                   note: [
   *                     {
   *                       type: "text",
   *                       content: "New lead handoff started."
   *                     }
   *                   ]
   *                 },
   *                 next: []
   *               }
   *             ],
   *             edges: [
   *               {
   *                 id: "trigger-note",
   *                 source: "trigger",
   *                 target: "note"
   *               }
   *             ]
   *           }
   *         }
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  crmWorkspaceTemplatesValidate(
    input: CrmContractMap["crm.workspaceTemplates.validate"]['input'],
    options?: RequestOptions
  ): Promise<CrmContractMap["crm.workspaceTemplates.validate"]['output']>;
}

export const crmMethodEntries: ReadonlyArray<readonly [method: string, operationId: CrmOperationId]> = [
  ["crmWorkspaceTemplatesApply", "crm.workspaceTemplates.apply"],
  ["crmWorkspaceTemplatesExport", "crm.workspaceTemplates.export"],
  ["crmWorkspaceTemplatesPlan", "crm.workspaceTemplates.plan"],
  ["crmWorkspaceTemplatesValidate", "crm.workspaceTemplates.validate"],
];

export function createCrmModuleClient(invoker: OperationInvoker): CrmModuleClient {
  return {
    workspaceTemplatesApply(input, options) {
      return invoker.invokeOperation("crm.workspaceTemplates.apply", input, options) as Promise<CrmContractMap["crm.workspaceTemplates.apply"]['output']>;
    },
    workspaceTemplatesExport(input, options) {
      return invoker.invokeOperation("crm.workspaceTemplates.export", input, options) as Promise<CrmContractMap["crm.workspaceTemplates.export"]['output']>;
    },
    workspaceTemplatesPlan(input, options) {
      return invoker.invokeOperation("crm.workspaceTemplates.plan", input, options) as Promise<CrmContractMap["crm.workspaceTemplates.plan"]['output']>;
    },
    workspaceTemplatesValidate(input, options) {
      return invoker.invokeOperation("crm.workspaceTemplates.validate", input, options) as Promise<CrmContractMap["crm.workspaceTemplates.validate"]['output']>;
    },
  };
}
