import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError } from '../shared-types.generated.js';
export type AgentContractMap = {
    "agent.approvals.get": {
        input: {
            approvalId: string;
        };
        output: {
            id: string;
            operationId: string;
            status: ("pending") | ("approved") | ("rejected") | ("expired");
            createdAt: string;
            expiresAt: string;
            decidedAt: (string) | (null);
            consumed: boolean;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
    };
};
export type AgentOperationId = keyof AgentContractMap;
export declare const agentOperationIds: readonly ["agent.approvals.get"];
export declare const agentOperationMetadata: Readonly<Record<AgentOperationId, PublicApiOperationMetadata>>;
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
    approvalsGet(input: AgentContractMap["agent.approvals.get"]['input'], options?: RequestOptions): Promise<AgentContractMap["agent.approvals.get"]['output']>;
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
    agentApprovalsGet(input: AgentContractMap["agent.approvals.get"]['input'], options?: RequestOptions): Promise<AgentContractMap["agent.approvals.get"]['output']>;
}
export declare const agentMethodEntries: ReadonlyArray<readonly [method: string, operationId: AgentOperationId]>;
export declare function createAgentModuleClient(invoker: OperationInvoker): AgentModuleClient;
