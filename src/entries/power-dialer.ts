// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import { createModuleClient, type MoreflowApiClientOptions } from '../client-core.js';
import {
  type PowerDialerModuleClient,
  powerDialerOperationMetadata,
  createPowerDialerModuleClient
} from '../modules/power-dialer.generated.js';

export * from '../modules/power-dialer.generated.js';
export {
  type ApiClientError,
  type ApiErrorCategory,
  type ApiFieldViolation,
  type ApiNextAction,
  type ApiRecovery,
  type ApiTokenProvider,
  isMoreflowError,
  isOperationError,
  MoreflowApiErrorBase,
  type MoreflowApiClientOptions,
  type PublicApiDeclaredError,
  type PublicApiOperationMetadata,
  type RequestOptions
} from '../client-core.js';

/**
 * A typed client for the power-dialer operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export function createPowerDialerClient(options: MoreflowApiClientOptions = {}): PowerDialerModuleClient {
  return createModuleClient(options, powerDialerOperationMetadata, createPowerDialerModuleClient);
}
