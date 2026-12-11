// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError } from '../shared-types.generated.js';

export type SandboxContractMap = {
  "sandbox.agentTrial.delete": {
    input: { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "sandbox.simulatedEffects.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; operationId: string; effectKind: string; channel: string; recipientSummary: string; payload: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
};

export type SandboxOperationId = keyof SandboxContractMap;

export const sandboxOperationIds = [
  "sandbox.agentTrial.delete",
  "sandbox.simulatedEffects.list",
] as const satisfies readonly SandboxOperationId[];

export const sandboxOperationMetadata: Readonly<Record<SandboxOperationId, PublicApiOperationMetadata>> = {
  "sandbox.agentTrial.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "sandboxAgentTrialDelete",
    contractUri: "moreflow://operations/sandbox.agentTrial.delete/contract",
    outputSchemaUri: "moreflow://operations/sandbox.agentTrial.delete/output-schema",
    get errors() {
      return declaredErrors("sandbox.agentTrial.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "sandbox.simulatedEffects.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "sandboxSimulatedEffectsList",
    contractUri: "moreflow://operations/sandbox.simulatedEffects.list/contract",
    outputSchemaUri: "moreflow://operations/sandbox.simulatedEffects.list/output-schema",
    get errors() {
      return declaredErrors("sandbox.simulatedEffects.list", [22,25,16,0,2,3,4,7,8,9,10,11,24]);
    }
  },
};

/** `client.sandbox` and `createSandboxClient()`: methods named without the `sandbox` prefix. */
export interface SandboxModuleClient {
  /**
   * Delete sandbox agent trial.
   *
   * Call with the trial Bearer token. Revokes every token of the trial at once and queues its
   * workspace for the purge sweep; demo and Agent Test Workspaces are refused.
   *
   * Operation `sandbox.agentTrial.delete` (mutation, beta, contract v3).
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
   *
   * @example End the current sandbox trial
   * ```ts
   * await moreflow.sandbox.agentTrialDelete({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  agentTrialDelete(
    input?: SandboxContractMap["sandbox.agentTrial.delete"]['input'],
    options?: RequestOptions
  ): Promise<SandboxContractMap["sandbox.agentTrial.delete"]['output']>;

  /**
   * List sandbox simulated effects.
   *
   * Returns complete recorded sandbox payloads, newest first, scoped to the current account.
   *
   * Operation `sandbox.simulatedEffects.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sandbox.simulatedEffects.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `sandbox.simulatedEffects.list`.
   *
   * @example List simulated sandbox effects
   * ```ts
   * await moreflow.sandbox.simulatedEffectsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  simulatedEffectsList(
    input?: SandboxContractMap["sandbox.simulatedEffects.list"]['input'],
    options?: RequestOptions
  ): Promise<SandboxContractMap["sandbox.simulatedEffects.list"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface SandboxFlatMethods {
  /**
   * Delete sandbox agent trial.
   *
   * Call with the trial Bearer token. Revokes every token of the trial at once and queues its
   * workspace for the purge sweep; demo and Agent Test Workspaces are refused.
   *
   * Operation `sandbox.agentTrial.delete` (mutation, beta, contract v3).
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
   *
   * @example End the current sandbox trial
   * ```ts
   * await moreflow.sandboxAgentTrialDelete({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sandboxAgentTrialDelete(
    input?: SandboxContractMap["sandbox.agentTrial.delete"]['input'],
    options?: RequestOptions
  ): Promise<SandboxContractMap["sandbox.agentTrial.delete"]['output']>;

  /**
   * List sandbox simulated effects.
   *
   * Returns complete recorded sandbox payloads, newest first, scoped to the current account.
   *
   * Operation `sandbox.simulatedEffects.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("sandbox.simulatedEffects.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `sandbox.simulatedEffects.list`.
   *
   * @example List simulated sandbox effects
   * ```ts
   * await moreflow.sandboxSimulatedEffectsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sandboxSimulatedEffectsList(
    input?: SandboxContractMap["sandbox.simulatedEffects.list"]['input'],
    options?: RequestOptions
  ): Promise<SandboxContractMap["sandbox.simulatedEffects.list"]['output']>;
}

export const sandboxMethodEntries: ReadonlyArray<readonly [method: string, operationId: SandboxOperationId]> = [
  ["sandboxAgentTrialDelete", "sandbox.agentTrial.delete"],
  ["sandboxSimulatedEffectsList", "sandbox.simulatedEffects.list"],
];

export function createSandboxModuleClient(invoker: OperationInvoker): SandboxModuleClient {
  return {
    agentTrialDelete(input = {}, options) {
      return invoker.invokeOperation("sandbox.agentTrial.delete", input, options) as Promise<SandboxContractMap["sandbox.agentTrial.delete"]['output']>;
    },
    simulatedEffectsList(input = {}, options) {
      return invoker.invokeOperation("sandbox.simulatedEffects.list", input, options) as Promise<SandboxContractMap["sandbox.simulatedEffects.list"]['output']>;
    },
  };
}
