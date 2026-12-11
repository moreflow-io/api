// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError } from '../shared-types.generated.js';

export type AgentContractMap = {
  "agent.approvals.get": {
    input: { approvalId: string; };
    output: { id: string; operationId: string; status: ("pending") | ("approved") | ("rejected") | ("expired"); createdAt: string; expiresAt: string; decidedAt: (string) | (null); consumed: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
};

export type AgentOperationId = keyof AgentContractMap;

export const agentOperationIds = [
  "agent.approvals.get",
] as const satisfies readonly AgentOperationId[];

export const agentOperationMetadata: Readonly<Record<AgentOperationId, PublicApiOperationMetadata>> = {
  "agent.approvals.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "agentApprovalsGet",
    contractUri: "moreflow://operations/agent.approvals.get/contract",
    outputSchemaUri: "moreflow://operations/agent.approvals.get/output-schema",
    get errors() {
      return declaredErrors("agent.approvals.get", [22,25,16,2,3,4,7,8,9,10,11,33]);
    }
  },
};

/** `client.agent` and `createAgentClient()`: methods named without the `agent` prefix. */
export interface AgentModuleClient {
  /**
   * Get agent approval status.
   *
   * Returns whether an external-agent approval is pending, approved, rejected, or expired, along
   * with safe timestamps. Scoped to the authenticated account.
   *
   * Operation `agent.approvals.get` (query, beta, contract v3).
   *
   * @example Check approved external-agent action
   * ```ts
   * await moreflow.agent.approvalsGet({
   *   approvalId: "3f1c7a92-4b58-4e2f-9a1d-7c8e2f4b6a10"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  approvalsGet(
    input: AgentContractMap["agent.approvals.get"]['input'],
    options?: RequestOptions
  ): Promise<AgentContractMap["agent.approvals.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface AgentFlatMethods {
  /**
   * Get agent approval status.
   *
   * Returns whether an external-agent approval is pending, approved, rejected, or expired, along
   * with safe timestamps. Scoped to the authenticated account.
   *
   * Operation `agent.approvals.get` (query, beta, contract v3).
   *
   * @example Check approved external-agent action
   * ```ts
   * await moreflow.agentApprovalsGet({
   *   approvalId: "3f1c7a92-4b58-4e2f-9a1d-7c8e2f4b6a10"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  agentApprovalsGet(
    input: AgentContractMap["agent.approvals.get"]['input'],
    options?: RequestOptions
  ): Promise<AgentContractMap["agent.approvals.get"]['output']>;
}

export const agentMethodEntries: ReadonlyArray<readonly [method: string, operationId: AgentOperationId]> = [
  ["agentApprovalsGet", "agent.approvals.get"],
];

export function createAgentModuleClient(invoker: OperationInvoker): AgentModuleClient {
  return {
    approvalsGet(input, options) {
      return invoker.invokeOperation("agent.approvals.get", input, options) as Promise<AgentContractMap["agent.approvals.get"]['output']>;
    },
  };
}
