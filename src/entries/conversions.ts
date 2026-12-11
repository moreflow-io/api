// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import { createModuleClient, type MoreflowApiClientOptions } from '../client-core.js';
import {
  type ConversionsModuleClient,
  conversionsOperationMetadata,
  createConversionsModuleClient
} from '../modules/conversions.generated.js';

export * from '../modules/conversions.generated.js';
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
 * A typed client for the conversions operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export function createConversionsClient(options: MoreflowApiClientOptions = {}): ConversionsModuleClient {
  return createModuleClient(options, conversionsOperationMetadata, createConversionsModuleClient);
}
