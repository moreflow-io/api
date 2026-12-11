// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, AttentionItemsListOutputApproval, AttentionItemsListOutputResolve, AttentionItemsListOutputRisk } from '../shared-types.generated.js';

export type AttentionContractMap = {
  "attention.items.list": {
    input: { cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<({ kind: "flow_run_approval"; id: string; sourceId: string; title: string; createdAt: string; resolve: Array<AttentionItemsListOutputResolve>; expiresAt: string; preview: { run: { id: string; goal: string; status: ("draft") | ("planning") | ("awaiting_input") | ("ready") | ("queued") | ("running") | ("awaiting_approval") | ("waiting") | ("cancelling") | ("completed") | ("partially_completed") | ("failed") | ("cancelled") | ("expired"); threadId: (string) | (null); }; scope: ("step") | ("step_group") | ("plan") | ("budget"); approval: (AttentionItemsListOutputApproval) | (null); }; risk: AttentionItemsListOutputRisk; }) | ({ kind: "flow_pending_action"; id: string; sourceId: string; title: string; createdAt: string; resolve: Array<AttentionItemsListOutputResolve>; expiresAt: string; preview: { summary: string; providerValidation: (("checked") | ("unsupported")) | (null); threadId: string; operationId: string; }; risk: (AttentionItemsListOutputRisk) | (null); }) | ({ kind: "flow_memory_approval"; id: string; sourceId: string; title: string; createdAt: string; resolve: Array<AttentionItemsListOutputResolve>; expiresAt: (string) | (null); risk: null; preview: { operationId: ("flow.memories.create") | ("flow.memories.update") | ("flow.memories.delete") | ("flow.memoryConsolidations.create"); origin: ("interactive") | ("background") | ("durable"); ownership: ("personal") | ("shared"); body: (string) | (null); threadId: (string) | (null); }; }) | ({ kind: "automation_failure"; id: string; sourceId: string; title: string; createdAt: string; resolve: Array<AttentionItemsListOutputResolve>; expiresAt: (string) | (null); risk: null; preview: { automationId: string; automationName: string; status: string; failedAt: string; failedStep: { nodeId: (string) | (null); }; error: { code: string; category: string; recoverability: ("caller_action") | ("retryable") | ("operator_action") | ("not_recoverable"); retryable: boolean; message: (string) | (null); recovery: ({ operation: string; }) | (null); }; occurrenceCount: number; firstFailedAt: string; }; })>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "attention.summary.get": {
    input: Record<string, never>;
    output: { id: string; total: number; byKind: { flowRunApproval: number; flowPendingAction: number; flowMemoryApproval: number; automationFailure: number; }; truncated: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type AttentionOperationId = keyof AttentionContractMap;

export const attentionOperationIds = [
  "attention.items.list",
  "attention.summary.get",
] as const satisfies readonly AttentionOperationId[];

export const attentionOperationMetadata: Readonly<Record<AttentionOperationId, PublicApiOperationMetadata>> = {
  "attention.items.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "attentionItemsList",
    contractUri: "moreflow://operations/attention.items.list/contract",
    outputSchemaUri: "moreflow://operations/attention.items.list/output-schema",
    get errors() {
      return declaredErrors("attention.items.list", [22,25,16,0,2,3,4,7,8,9,10,11,169]);
    }
  },
  "attention.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "attentionSummaryGet",
    contractUri: "moreflow://operations/attention.summary.get/contract",
    outputSchemaUri: "moreflow://operations/attention.summary.get/output-schema",
    get errors() {
      return declaredErrors("attention.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
};

/** `client.attention` and `createAttentionClient()`: methods named without the `attention` prefix. */
export interface AttentionModuleClient {
  /**
   * List attention items.
   *
   * Returns one queue of the open items the caller must decide or fix in the signed-in account, each
   * with its kind, sourceId, title, a safe preview, its risk (effects, reversibility, cost boundary;
   * null where none applies), createdAt, expiresAt (null when it does not expire) and resolve: the
   * existing operations that resolve it, each with complete input to call as is. It merges four
   * sources: open Flow run approvals of the caller's runs and of other members' runs the caller may
   * decide, the caller's open Flow chat actions, staged Flow memory writes, and broken automation
   * steps whose failures are unacknowledged and whose newest failure is at most 30 days old
   * (automations.runs.retry when the failure is retryable, and
   * automations.failedRuns.acknowledgement.update to close it). Only items the caller may resolve
   * are included: approvals the caller holds the required capability for, chat actions the caller
   * requested once the owner accepted the Flow risk consent, personal memory writes of the caller
   * plus every staged write for owners and administrators, and automation failures only for owners
   * and administrators. Expired approvals and actions are excluded. Flow decisions are resolved in
   * the moreflow web app. Items are ordered by expiry, soonest first, then items without expiry;
   * within that, newest first. Pass page.nextCursor as cursor for the next page (null on the last
   * page); a page can hold fewer than limit items while nextCursor is set. attention.summary.get
   * counts the same items. The account comes from the credential. Read-only.
   *
   * Operation `attention.items.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("attention.items.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor was not returned by attention.items.list. Recovery:
   *   `attention.items.list`.
   *
   * @example First page of my queue
   * ```ts
   * await moreflow.attention.itemsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  itemsList(
    input?: AttentionContractMap["attention.items.list"]['input'],
    options?: RequestOptions
  ): Promise<AttentionContractMap["attention.items.list"]['output']>;

  /**
   * Get attention summary.
   *
   * Returns total and byKind counts of the open items the caller must decide or fix in the signed-in
   * account (Flow run approvals, Flow chat actions, staged Flow memory writes, and recent
   * unacknowledged automation failures). Each kind is counted up to 500 items; truncated is true
   * when a kind holds more. Use it for a badge or to decide whether to show the queue in the
   * moreflow web app. The account comes from the credential. Read-only.
   *
   * Operation `attention.summary.get` (query, beta, contract v1).
   *
   * @example How much is waiting on me
   * ```ts
   * await moreflow.attention.summaryGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  summaryGet(
    input?: AttentionContractMap["attention.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AttentionContractMap["attention.summary.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface AttentionFlatMethods {
  /**
   * List attention items.
   *
   * Returns one queue of the open items the caller must decide or fix in the signed-in account, each
   * with its kind, sourceId, title, a safe preview, its risk (effects, reversibility, cost boundary;
   * null where none applies), createdAt, expiresAt (null when it does not expire) and resolve: the
   * existing operations that resolve it, each with complete input to call as is. It merges four
   * sources: open Flow run approvals of the caller's runs and of other members' runs the caller may
   * decide, the caller's open Flow chat actions, staged Flow memory writes, and broken automation
   * steps whose failures are unacknowledged and whose newest failure is at most 30 days old
   * (automations.runs.retry when the failure is retryable, and
   * automations.failedRuns.acknowledgement.update to close it). Only items the caller may resolve
   * are included: approvals the caller holds the required capability for, chat actions the caller
   * requested once the owner accepted the Flow risk consent, personal memory writes of the caller
   * plus every staged write for owners and administrators, and automation failures only for owners
   * and administrators. Expired approvals and actions are excluded. Flow decisions are resolved in
   * the moreflow web app. Items are ordered by expiry, soonest first, then items without expiry;
   * within that, newest first. Pass page.nextCursor as cursor for the next page (null on the last
   * page); a page can hold fewer than limit items while nextCursor is set. attention.summary.get
   * counts the same items. The account comes from the credential. Read-only.
   *
   * Operation `attention.items.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("attention.items.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor was not returned by attention.items.list. Recovery:
   *   `attention.items.list`.
   *
   * @example First page of my queue
   * ```ts
   * await moreflow.attentionItemsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  attentionItemsList(
    input?: AttentionContractMap["attention.items.list"]['input'],
    options?: RequestOptions
  ): Promise<AttentionContractMap["attention.items.list"]['output']>;

  /**
   * Get attention summary.
   *
   * Returns total and byKind counts of the open items the caller must decide or fix in the signed-in
   * account (Flow run approvals, Flow chat actions, staged Flow memory writes, and recent
   * unacknowledged automation failures). Each kind is counted up to 500 items; truncated is true
   * when a kind holds more. Use it for a badge or to decide whether to show the queue in the
   * moreflow web app. The account comes from the credential. Read-only.
   *
   * Operation `attention.summary.get` (query, beta, contract v1).
   *
   * @example How much is waiting on me
   * ```ts
   * await moreflow.attentionSummaryGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  attentionSummaryGet(
    input?: AttentionContractMap["attention.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AttentionContractMap["attention.summary.get"]['output']>;
}

export const attentionMethodEntries: ReadonlyArray<readonly [method: string, operationId: AttentionOperationId]> = [
  ["attentionItemsList", "attention.items.list"],
  ["attentionSummaryGet", "attention.summary.get"],
];

export function createAttentionModuleClient(invoker: OperationInvoker): AttentionModuleClient {
  return {
    itemsList(input = {}, options) {
      return invoker.invokeOperation("attention.items.list", input, options) as Promise<AttentionContractMap["attention.items.list"]['output']>;
    },
    summaryGet(input = {}, options) {
      return invoker.invokeOperation("attention.summary.get", input, options) as Promise<AttentionContractMap["attention.summary.get"]['output']>;
    },
  };
}
