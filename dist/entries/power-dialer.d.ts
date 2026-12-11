import { type MoreflowApiClientOptions } from '../client-core.js';
import { type PowerDialerModuleClient } from '../modules/power-dialer.generated.js';
export * from '../modules/power-dialer.generated.js';
export { type ApiClientError, type ApiErrorCategory, type ApiFieldViolation, type ApiNextAction, type ApiRecovery, type ApiTokenProvider, isMoreflowError, isOperationError, MoreflowApiErrorBase, type MoreflowApiClientOptions, type PublicApiDeclaredError, type PublicApiOperationMetadata, type RequestOptions } from '../client-core.js';
/**
 * A typed client for the power-dialer operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export declare function createPowerDialerClient(options?: MoreflowApiClientOptions): PowerDialerModuleClient;
