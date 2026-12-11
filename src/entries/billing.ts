// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import { createModuleClient, type MoreflowApiClientOptions } from '../client-core.js';
import {
  type BillingModuleClient,
  billingOperationMetadata,
  createBillingModuleClient
} from '../modules/billing.generated.js';

export * from '../modules/billing.generated.js';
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
 * A typed client for the billing operations alone; it takes the same options
 * as `createMoreflowApiClient` without loading the other modules.
 */
export function createBillingClient(options: MoreflowApiClientOptions = {}): BillingModuleClient {
  return createModuleClient(options, billingOperationMetadata, createBillingModuleClient);
}
