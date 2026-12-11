import { type MoreflowApiClientOptions } from '../client-core.js';
import { type AttentionModuleClient } from '../modules/attention.generated.js';
export * from '../modules/attention.generated.js';
export { type ApiClientError, type ApiErrorCategory, type ApiFieldViolation, type ApiNextAction, type ApiRecovery, type ApiTokenProvider, isMoreflowError, isOperationError, MoreflowApiErrorBase, type MoreflowApiClientOptions, type PublicApiDeclaredError, type PublicApiOperationMetadata, type RequestOptions } from '../client-core.js';
/**
 * A typed client for the attention operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export declare function createAttentionClient(options?: MoreflowApiClientOptions): AttentionModuleClient;
