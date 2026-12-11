// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import { createModuleClient, type MoreflowApiClientOptions } from '../client-core.js';
import {
  type IntegrationsModuleClient,
  integrationsOperationMetadata,
  createIntegrationsModuleClient
} from '../modules/integrations.generated.js';

export * from '../modules/integrations.generated.js';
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
 * A typed client for the integrations operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export function createIntegrationsClient(options: MoreflowApiClientOptions = {}): IntegrationsModuleClient {
  return createModuleClient(options, integrationsOperationMetadata, createIntegrationsModuleClient);
}
