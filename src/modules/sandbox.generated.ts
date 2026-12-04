/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError } from '../shared-types.generated.js';

export type SandboxContractMap = {
  "sandbox.simulatedEffects.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; operationId: string; effectKind: string; channel: string; recipientSummary: string; payload: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
};

export type SandboxOperationId = keyof SandboxContractMap;

export const sandboxOperationIds = [
  "sandbox.simulatedEffects.list",
] as const satisfies readonly SandboxOperationId[];

export const sandboxOperationMetadata: Readonly<Record<SandboxOperationId, PublicApiOperationMetadata>> = {
  "sandbox.simulatedEffects.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "sandboxSimulatedEffectsList",
    contractUri: "moreflow://operations/sandbox.simulatedEffects.list/contract",
    outputSchemaUri: "moreflow://operations/sandbox.simulatedEffects.list/output-schema",
    errors: declaredErrors("sandbox.simulatedEffects.list", [0,1,2,3,4,5,6,7,8,9,10,11,26])
  },
};

export interface SandboxModuleClient {
  /**
   * Sandbox Simulated Effects List.
   *
   * Returns complete recorded sandbox payloads, newest first, scoped to the current account.
   *
   * Operation `sandbox.simulatedEffects.list` (query, beta, contract v1).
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
  ["sandboxSimulatedEffectsList", "sandbox.simulatedEffects.list"],
];

export function createSandboxModuleClient(invoker: OperationInvoker): SandboxModuleClient {
  return {
    sandboxSimulatedEffectsList(input = {}, options) {
      return invoker.invokeOperation("sandbox.simulatedEffects.list", input, options) as Promise<SandboxContractMap["sandbox.simulatedEffects.list"]['output']>;
    },
  };
}
