import { MoreflowOperationTransport, type MoreflowApiClientOptions, type OperationCallResponse, type OperationCursorPage, type PublicApiDeclaredError, type RequestOptions } from './transport.js';
export type { ApiFieldViolation } from './field-violations.js';
export { isMoreflowError } from './internal/errors.js';
export { type AgentApprovalDetails, agentApprovalHeader, type ApiClientError, type ApiClientErrorCode, type ApiErrorCategory, type ApiJsonObject, type ApiJsonPrimitive, type ApiJsonValue, type ApiNextAction, type ApiRateLimitMetadata, type ApiRecovery, type ApiResponseMetadata, type ApiTokenProvider, apiErrorCategories, createIdempotencyKey, type FetchLike, isOperationError, MoreflowApiErrorBase, type MoreflowApiClientOptions, type MoreflowApiErrorShape, type OperationCallResponse, type OperationCursorPage, type PublicApiDeclaredError, type RequestOptions, targetAccountHeader } from './transport.js';
export { verifyWebhook, type VerifyWebhookInput, type WebhookHeaders, WEBHOOK_TOLERANCE_SECONDS } from './webhooks.js';
/** Wire ids stay assignable to ordinary strings at the public package boundary. */
export type ApiAccountId = string;
export type ApiClientId = string;
export type ApiUserId = string;
export type PublicApiOperationMetadata = {
    kind: 'query' | 'mutation' | 'job';
    stability: 'stable' | 'beta';
    contractVersion: number;
    idempotencyRequired: boolean;
    cursor: boolean;
    method: string;
    contractUri: string;
    outputSchemaUri: string;
    errors: readonly PublicApiDeclaredError[];
};
export interface OperationInvoker {
    invokeOperation(operationId: string, input: unknown, options?: RequestOptions): Promise<unknown>;
}
/**
 * The catalog-aware client: it calls only operations its bundled contract
 * metadata knows and derives each call's transport policy from that contract.
 */
export declare abstract class MoreflowApiClientBase extends MoreflowOperationTransport implements OperationInvoker {
    private readonly operationMetadata;
    constructor(options: MoreflowApiClientOptions, operationMetadata: Readonly<Record<string, PublicApiOperationMetadata>>);
    invokeOperation(operationId: string, input: unknown, options?: RequestOptions): Promise<unknown>;
    /** Like `invokeOperation`, with the response metadata next to the body. */
    invokeOperationWithMetadata(operationId: string, input: unknown, options?: RequestOptions): Promise<OperationCallResponse<unknown>>;
    /** Yields every page of a cursor operation through the transport's one cursor iterator. */
    protected iterateOperationPagesOf(operationId: string, input: Record<string, unknown> | undefined, options?: RequestOptions): AsyncGenerator<OperationCursorPage, void, undefined>;
    /** The transport policy the bundled contract of a known operation states. */
    private policyOf;
}
/**
 * One module's typed client on a transport whose catalog holds only that
 * module's operations: the per-module package entries (`@moreflow/api/<module>`)
 * build on it, so a caller that needs one module never loads the others.
 */
export declare function createModuleClient<Client>(options: MoreflowApiClientOptions, operationMetadata: Readonly<Record<string, PublicApiOperationMetadata>>, createModule: (invoker: OperationInvoker) => Client): Client;
