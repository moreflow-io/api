import { type MoreflowApiClientOptions } from '../client-core.js';
import { type DealsModuleClient } from '../modules/deals.generated.js';
export * from '../modules/deals.generated.js';
export { type ApiClientError, type ApiErrorCategory, type ApiFieldViolation, type ApiNextAction, type ApiRecovery, type ApiTokenProvider, isMoreflowError, isOperationError, MoreflowApiErrorBase, type MoreflowApiClientOptions, type PublicApiDeclaredError, type PublicApiOperationMetadata, type RequestOptions } from '../client-core.js';
/**
 * A typed client for the deals operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export declare function createDealsClient(options?: MoreflowApiClientOptions): DealsModuleClient;
