import { type MoreflowApiClientOptions } from '../client-core.js';
import { type StorageModuleClient } from '../modules/storage.generated.js';
export * from '../modules/storage.generated.js';
export { type ApiClientError, type ApiErrorCategory, type ApiFieldViolation, type ApiNextAction, type ApiRecovery, type ApiTokenProvider, isMoreflowError, isOperationError, MoreflowApiErrorBase, type MoreflowApiClientOptions, type PublicApiDeclaredError, type PublicApiOperationMetadata, type RequestOptions } from '../client-core.js';
/**
 * A typed client for the storage operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export declare function createStorageClient(options?: MoreflowApiClientOptions): StorageModuleClient;
