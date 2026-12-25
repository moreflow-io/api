import type { ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError, StandardApiErrorCode, OperationsPreflightOutputNextAction, OperationsPreflightOutputOperation } from '../shared-types.generated.js';
export type OperationsContractMap = {
    "operations.preflight": {
        input: {
            operationId: string;
            input?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined;
        };
        output: {
            operation: OperationsPreflightOutputOperation;
            account: {
                id: string;
                name: (string) | (null);
                mode: ("live") | ("sandbox");
                environment: ("live") | ("test");
            };
            decision: ("ready") | ("needs_input") | ("needs_permission") | ("needs_approval") | ("blocked");
            guidance: string;
            nextAction: (OperationsPreflightOutputNextAction) | (null);
            reachable: boolean;
            inputValid: boolean;
            fieldViolations: Array<{
                field: string;
                code: string;
                description: string;
                reason: (string) | (null);
                correction: (string) | (null);
                expected: (string) | (null);
                validFields: Array<string>;
                allowedValues: Array<(string) | (number) | (boolean) | (null)>;
                optionalSuggestion: (string) | (null);
                example: (string) | (null);
            }>;
            recovery: ({
                operation: string;
                args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
                requiredFields: Array<string>;
            }) | (null);
            policy: {
                verdict: ("allow") | ("ask") | ("deny");
                rule: string;
                reasons: Array<string>;
                confirmationRequired: boolean;
                recovery: ({
                    message: string;
                }) | (null);
            };
            sandboxPolicy: (("allow") | ("simulate") | ("deny")) | (null);
            executed: false;
            checked: Array<("auth") | ("target_account") | ("scope") | ("input_schema") | ("agent_policy") | ("sandbox")>;
            notChecked: Array<"domain_state">;
        };
        error: ApiOperationError<StandardApiErrorCode>;
    };
    "operations.preflight.get": {
        input: {
            operationId: string;
            input?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined;
        };
        output: {
            id: string;
            operation: OperationsPreflightOutputOperation;
            account: {
                id: string;
                name: (string) | (null);
                mode: ("live") | ("sandbox");
                environment: ("live") | ("test");
            };
            decision: ("ready") | ("needs_input") | ("needs_permission") | ("needs_approval") | ("blocked");
            guidance: string;
            nextAction: (OperationsPreflightOutputNextAction) | (null);
            reachable: boolean;
            inputValid: boolean;
            fieldViolations: Array<{
                field: string;
                code: string;
                description: string;
                reason: (string) | (null);
                correction: (string) | (null);
                expected: (string) | (null);
                validFields: Array<string>;
                allowedValues: Array<(string) | (number) | (boolean) | (null)>;
                optionalSuggestion: (string) | (null);
                example: (string) | (null);
            }>;
            recovery: ({
                operation: string;
                args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
                requiredFields: Array<string>;
            }) | (null);
            policy: {
                verdict: ("allow") | ("ask") | ("deny");
                rule: string;
                reasons: Array<string>;
                confirmationRequired: boolean;
                recovery: ({
                    message: string;
                }) | (null);
            };
            sandboxPolicy: (("allow") | ("simulate") | ("deny")) | (null);
            executed: false;
            checked: Array<("auth") | ("target_account") | ("scope") | ("input_schema") | ("agent_policy") | ("sandbox")>;
            notChecked: Array<"domain_state">;
        };
        error: ApiOperationError<StandardApiErrorCode>;
    };
};
export type OperationsOperationId = keyof OperationsContractMap;
export declare const operationsOperationIds: readonly ["operations.preflight", "operations.preflight.get"];
export declare const operationsOperationMetadata: Readonly<Record<OperationsOperationId, PublicApiOperationMetadata>>;
/** `client.operations` and `createOperationsClient()`: methods named without the `operations` prefix. */
export interface OperationsModuleClient {
    /**
     * Plan Operation.
     *
     * Checks the credential, target account, scopes, input schema, agent policy and sandbox
     * restrictions. Domain state is checked only when the operation runs.
     *
     * Operation `operations.preflight` (query, beta, contract v1).
     *
     * @example Plan a client list query
     * ```ts
     * await moreflow.operations.preflight({
     *   operationId: "clients.list",
     *   input: {
     *     limit: 2
     *   }
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     * @deprecated Use `operations.preflight.get`; this operation may be removed after 2027-01-20T00:00:00.000Z.
     */
    preflight(input: OperationsContractMap["operations.preflight"]['input'], options?: RequestOptions): Promise<OperationsContractMap["operations.preflight"]['output']>;
    /**
     * Plan Operation.
     *
     * Checks the credential, target account, scopes, input schema, agent policy and sandbox
     * restrictions. Domain state is checked only when the operation runs.
     *
     * Operation `operations.preflight.get` (query, beta, contract v1).
     *
     * @example Plan a client list query
     * ```ts
     * await moreflow.operations.preflightGet({
     *   operationId: "clients.list",
     *   input: {
     *     limit: 2
     *   }
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    preflightGet(input: OperationsContractMap["operations.preflight.get"]['input'], options?: RequestOptions): Promise<OperationsContractMap["operations.preflight.get"]['output']>;
}
/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface OperationsFlatMethods {
    /**
     * Plan Operation.
     *
     * Checks the credential, target account, scopes, input schema, agent policy and sandbox
     * restrictions. Domain state is checked only when the operation runs.
     *
     * Operation `operations.preflight` (query, beta, contract v1).
     *
     * @example Plan a client list query
     * ```ts
     * await moreflow.operationsPreflight({
     *   operationId: "clients.list",
     *   input: {
     *     limit: 2
     *   }
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     * @deprecated Use `operations.preflight.get`; this operation may be removed after 2027-01-20T00:00:00.000Z.
     */
    operationsPreflight(input: OperationsContractMap["operations.preflight"]['input'], options?: RequestOptions): Promise<OperationsContractMap["operations.preflight"]['output']>;
    /**
     * Plan Operation.
     *
     * Checks the credential, target account, scopes, input schema, agent policy and sandbox
     * restrictions. Domain state is checked only when the operation runs.
     *
     * Operation `operations.preflight.get` (query, beta, contract v1).
     *
     * @example Plan a client list query
     * ```ts
     * await moreflow.operationsPreflightGet({
     *   operationId: "clients.list",
     *   input: {
     *     limit: 2
     *   }
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    operationsPreflightGet(input: OperationsContractMap["operations.preflight.get"]['input'], options?: RequestOptions): Promise<OperationsContractMap["operations.preflight.get"]['output']>;
}
export declare const operationsMethodEntries: ReadonlyArray<readonly [method: string, operationId: OperationsOperationId]>;
export declare function createOperationsModuleClient(invoker: OperationInvoker): OperationsModuleClient;
