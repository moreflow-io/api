import { type MoreflowApiClientOptions } from '../client-core.js';
import { type AccountModuleClient } from '../modules/account.generated.js';
export * from '../modules/account.generated.js';
export { type ApiClientError, type ApiErrorCategory, type ApiFieldViolation, type ApiNextAction, type ApiRecovery, type ApiTokenProvider, isMoreflowError, isOperationError, MoreflowApiErrorBase, type MoreflowApiClientOptions, type PublicApiDeclaredError, type PublicApiOperationMetadata, type RequestOptions } from '../client-core.js';
/**
 * A typed client for the account operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export declare function createAccountClient(options?: MoreflowApiClientOptions): AccountModuleClient;
