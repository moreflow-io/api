/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, SupportCasesCreateOutputCase } from '../shared-types.generated.js';

export type SupportContractMap = {
  "support.capabilities.get": {
    input: Record<string, never>;
    output: { id: string; canReportBug: boolean; supportConfigured: boolean; maxTextLength: number; maxAttachments: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE")>;
  };
  "support.cases.create": {
    input: { entryPoint?: ("general_chat") | ("bug_report") | undefined; text?: string | undefined; attachments?: Array<{ storageObjectId: string; }> | undefined; technicalContext?: { routeTemplate?: string | undefined; featureArea?: string | undefined; surface?: ("web") | ("mobile") | undefined; appVersion?: string | undefined; buildVersion?: string | undefined; browser?: string | undefined; device?: string | undefined; os?: string | undefined; requestId?: string | undefined; correlationId?: string | undefined; featureFlags?: Array<string> | undefined; } | undefined; } & { confirm?: true | undefined; };
    output: { id: string; case: SupportCasesCreateOutputCase; message: ({ id: string; role: ("user") | ("agent") | ("system"); text: string; automated: boolean; senderName: (string) | (null); attachments: Array<{ storageObjectId: string; fileName: string; }>; createdAt: string; }) | (null); };
    error: ApiOperationError<("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("ATTACHMENT_NOT_FOUND") | ("INVALID_STATE") | ("SUPPORT_CASE_STATE_CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "support.cases.get": {
    input: { caseId: string; };
    output: SupportCasesCreateOutputCase;
    error: ApiOperationError<("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("FORBIDDEN") | ("INVALID_STATE")>;
  };
  "support.cases.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<SupportCasesCreateOutputCase>; nextCursor: (string) | (null); };
    error: ApiOperationError<("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("INVALID_STATE") | ("INVALID_CURSOR")>;
  };
  "support.cases.messages.create": {
    input: { caseId: string; text: string; attachments?: Array<{ storageObjectId: string; }> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; case: SupportCasesCreateOutputCase; message: { id: string; role: ("user") | ("agent") | ("system"); text: string; automated: boolean; senderName: (string) | (null); attachments: Array<{ storageObjectId: string; fileName: string; }>; createdAt: string; }; };
    error: ApiOperationError<("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("FORBIDDEN") | ("ATTACHMENT_NOT_FOUND") | ("SUPPORT_CASE_CLOSED") | ("SUPPORT_CASE_STATE_CONFLICT")>;
  };
  "support.cases.messages.list": {
    input: { caseId: string; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; role: ("user") | ("agent") | ("system"); text: string; automated: boolean; senderName: (string) | (null); attachments: Array<{ storageObjectId: string; fileName: string; }>; createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTH_ERROR") | ("FORBIDDEN") | ("INVALID_STATE") | ("INVALID_CURSOR")>;
  };
};

export type SupportOperationId = keyof SupportContractMap;

export const supportOperationIds = [
  "support.capabilities.get",
  "support.cases.create",
  "support.cases.get",
  "support.cases.list",
  "support.cases.messages.create",
  "support.cases.messages.list",
] as const satisfies readonly SupportOperationId[];

export const supportOperationMetadata: Readonly<Record<SupportOperationId, PublicApiOperationMetadata>> = {
  "support.capabilities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "supportCapabilitiesGet",
    contractUri: "moreflow://operations/support.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/support.capabilities.get/output-schema",
    errors: declaredErrors("support.capabilities.get", [0,1,2,3,4,5,6,7,8,9,10,11,2011])
  },
  "support.cases.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "supportCasesCreate",
    contractUri: "moreflow://operations/support.cases.create/contract",
    outputSchemaUri: "moreflow://operations/support.cases.create/output-schema",
    errors: declaredErrors("support.cases.create", [1,2,3,12,4,5,6,14,7,8,9,10,11,2012,2013,2014,2015,2016,2017])
  },
  "support.cases.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "supportCasesGet",
    contractUri: "moreflow://operations/support.cases.get/contract",
    outputSchemaUri: "moreflow://operations/support.cases.get/output-schema",
    errors: declaredErrors("support.cases.get", [2,3,4,5,6,7,8,9,10,11,2012,2018,2011])
  },
  "support.cases.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "supportCasesList",
    contractUri: "moreflow://operations/support.cases.list/contract",
    outputSchemaUri: "moreflow://operations/support.cases.list/output-schema",
    errors: declaredErrors("support.cases.list", [1,2,3,4,5,6,7,8,9,10,11,2012,2011,19])
  },
  "support.cases.messages.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "supportCasesMessagesCreate",
    contractUri: "moreflow://operations/support.cases.messages.create/contract",
    outputSchemaUri: "moreflow://operations/support.cases.messages.create/output-schema",
    errors: declaredErrors("support.cases.messages.create", [2,3,12,4,5,6,13,14,7,8,9,10,11,2012,2018,2013,2019,2015])
  },
  "support.cases.messages.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "supportCasesMessagesList",
    contractUri: "moreflow://operations/support.cases.messages.list/contract",
    outputSchemaUri: "moreflow://operations/support.cases.messages.list/output-schema",
    errors: declaredErrors("support.cases.messages.list", [2,3,4,5,6,7,8,9,10,11,2012,2018,2011,2020])
  },
};

export interface SupportModuleClient {
  /**
   * Support Capabilities Get.
   *
   * Returns canReportBug (the caller is a member and moreflow support is set up), supportConfigured,
   * and the maximum message length and attachment count for a case. Call it before
   * support.cases.create to decide whether to offer the support chat or bug report.
   *
   * Operation `support.capabilities.get` (query, beta, contract v1).
   *
   * @example Read support capabilities
   * ```ts
   * await moreflow.supportCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  supportCapabilitiesGet(
    input?: SupportContractMap["support.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<SupportContractMap["support.capabilities.get"]['output']>;

  /**
   * Support Cases Create.
   *
   * Opens a customer support case in the internal sales account and links its conversation to the
   * customer’s CRM client there. entryPoint general_chat resumes the member’s open general case;
   * bug_report always creates a new case. An optional first message (text and storage-object
   * attachments) is posted in the same call.
   *
   * Operation `support.cases.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `ATTACHMENT_NOT_FOUND`: One or more storage attachments were not found. Recovery:
   *   `operations.discovery.get`.
   * - `SUPPORT_CASE_STATE_CONFLICT`: The support case state changed concurrently. Recovery:
   *   `operations.discovery.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The automation trigger dispatcher is unavailable.
   * - `PROVIDER_ERROR`: An upstream provider failed while dispatching the support automation.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Report a bug with a screenshot
   * ```ts
   * await moreflow.supportCasesCreate({
   *   entryPoint: "bug_report",
   *   text: "The invoice total is wrong on the April statement.",
   *   attachments: [
   *     {
   *       storageObjectId: "7c1f4e2a-9b3d-4f6e-8a5c-2d1e0f9b8a7c"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  supportCasesCreate(
    input?: SupportContractMap["support.cases.create"]['input'],
    options?: RequestOptions
  ): Promise<SupportContractMap["support.cases.create"]['output']>;

  /**
   * Support Cases Get.
   *
   * Returns one support case: its state, owner, entry point, whether the caller can reply, and its
   * timestamps. Fails with FORBIDDEN when the case was not opened by the calling member; find case
   * ids with support.cases.list, and read the conversation with support.cases.messages.list.
   *
   * Operation `support.cases.get` (query, beta, contract v1).
   *
   * @example Read a support case
   * ```ts
   * await moreflow.supportCasesGet({
   *   caseId: "a5c8e1f3-7d2b-4e96-8b4a-1f6d3c9e2b07"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  supportCasesGet(
    input: SupportContractMap["support.cases.get"]['input'],
    options?: RequestOptions
  ): Promise<SupportContractMap["support.cases.get"]['output']>;

  /**
   * Support Cases List.
   *
   * Returns up to limit (max 100) support cases that the calling member opened in this account, in
   * one page; cases opened by other members are not included. Read a case conversation with
   * support.cases.messages.list.
   *
   * Operation `support.cases.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("support.cases.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `support.cases.list`.
   *
   * @example My support cases
   * ```ts
   * await moreflow.supportCasesList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  supportCasesList(
    input?: SupportContractMap["support.cases.list"]['input'],
    options?: RequestOptions
  ): Promise<SupportContractMap["support.cases.list"]['output']>;

  /**
   * Cases Messages Create.
   *
   * Posts the customer’s message into the case thread. A waiting or resolved case reopens. A closed
   * case refuses the message and names support.cases.create as the recovery.
   *
   * Operation `support.cases.messages.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `ATTACHMENT_NOT_FOUND`: One or more storage attachments were not found. Recovery:
   *   `operations.discovery.get`.
   * - `SUPPORT_CASE_CLOSED`: The support case is closed. Recovery: `operations.discovery.get`.
   * - `SUPPORT_CASE_STATE_CONFLICT`: The support case state changed concurrently. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Send a follow-up message
   * ```ts
   * await moreflow.supportCasesMessagesCreate({
   *   caseId: "a5c8e1f3-7d2b-4e96-8b4a-1f6d3c9e2b07",
   *   text: "Here is an additional detail about the invoice."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  supportCasesMessagesCreate(
    input: SupportContractMap["support.cases.messages.create"]['input'],
    options?: RequestOptions
  ): Promise<SupportContractMap["support.cases.messages.create"]['output']>;

  /**
   * Cases Messages List.
   *
   * Returns the case and one page of its conversation messages, including support replies and
   * attachments, in chronological order. Fails with FORBIDDEN when the case was not opened by the
   * calling member; find case ids with support.cases.list. Pass nextCursor back as cursor for the
   * next page, and reply with support.cases.messages.create.
   *
   * Operation `support.cases.messages.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("support.cases.messages.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `support.cases.messages.list`.
   *
   * @example Read a case conversation
   * ```ts
   * await moreflow.supportCasesMessagesList({
   *   caseId: "a5c8e1f3-7d2b-4e96-8b4a-1f6d3c9e2b07",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  supportCasesMessagesList(
    input: SupportContractMap["support.cases.messages.list"]['input'],
    options?: RequestOptions
  ): Promise<SupportContractMap["support.cases.messages.list"]['output']>;
}

export const supportMethodEntries: ReadonlyArray<readonly [method: string, operationId: SupportOperationId]> = [
  ["supportCapabilitiesGet", "support.capabilities.get"],
  ["supportCasesCreate", "support.cases.create"],
  ["supportCasesGet", "support.cases.get"],
  ["supportCasesList", "support.cases.list"],
  ["supportCasesMessagesCreate", "support.cases.messages.create"],
  ["supportCasesMessagesList", "support.cases.messages.list"],
];

export function createSupportModuleClient(invoker: OperationInvoker): SupportModuleClient {
  return {
    supportCapabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("support.capabilities.get", input, options) as Promise<SupportContractMap["support.capabilities.get"]['output']>;
    },
    supportCasesCreate(input = {}, options) {
      return invoker.invokeOperation("support.cases.create", input, options) as Promise<SupportContractMap["support.cases.create"]['output']>;
    },
    supportCasesGet(input, options) {
      return invoker.invokeOperation("support.cases.get", input, options) as Promise<SupportContractMap["support.cases.get"]['output']>;
    },
    supportCasesList(input = {}, options) {
      return invoker.invokeOperation("support.cases.list", input, options) as Promise<SupportContractMap["support.cases.list"]['output']>;
    },
    supportCasesMessagesCreate(input, options) {
      return invoker.invokeOperation("support.cases.messages.create", input, options) as Promise<SupportContractMap["support.cases.messages.create"]['output']>;
    },
    supportCasesMessagesList(input, options) {
      return invoker.invokeOperation("support.cases.messages.list", input, options) as Promise<SupportContractMap["support.cases.messages.list"]['output']>;
    },
  };
}
