// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import { createModuleClient, type MoreflowApiClientOptions } from '../client-core.js';
import {
  type ChatbotsModuleClient,
  chatbotsOperationMetadata,
  createChatbotsModuleClient
} from '../modules/chatbots.generated.js';

export * from '../modules/chatbots.generated.js';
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
 * A typed client for the chatbots operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export function createChatbotsClient(options: MoreflowApiClientOptions = {}): ChatbotsModuleClient {
  return createModuleClient(options, chatbotsOperationMetadata, createChatbotsModuleClient);
}
