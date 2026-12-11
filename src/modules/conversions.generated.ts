// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, ConversionsDealWonSettingsGetOutput } from '../shared-types.generated.js';

export type ConversionsContractMap = {
  "conversions.dealWonSettings.get": {
    input: Record<string, never>;
    output: ConversionsDealWonSettingsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "conversions.dealWonSettings.update": {
    input: { googleAdsConversionAction?: (string) | (null) | undefined; metaEventName?: (string) | (null) | undefined; tiktokEventName?: (string) | (null) | undefined; };
    output: ConversionsDealWonSettingsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PROVIDER_NOT_CONNECTED")>;
  };
  "conversions.health.get": {
    input: { stuckAfterHours?: number | undefined; };
    output: { id: "conversions_health"; health: { providers: Record<string, { pending: number; failed: number; permanentFailures: number; lastPermanentFailureAt: (string) | (null); stuck: number; dominantError: (string) | (null); delivered: number; lastDeliveredAt: (string) | (null); recoveryOperationId: (string) | (null); }>; oldestUndeliveredAgeMs: (number) | (null); recovery: { provider: (string) | (null); dominantError: (string) | (null); }; }; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type ConversionsOperationId = keyof ConversionsContractMap;

export const conversionsOperationIds = [
  "conversions.dealWonSettings.get",
  "conversions.dealWonSettings.update",
  "conversions.health.get",
] as const satisfies readonly ConversionsOperationId[];

export const conversionsOperationMetadata: Readonly<Record<ConversionsOperationId, PublicApiOperationMetadata>> = {
  "conversions.dealWonSettings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "conversionsDealWonSettingsGet",
    contractUri: "moreflow://operations/conversions.dealWonSettings.get/contract",
    outputSchemaUri: "moreflow://operations/conversions.dealWonSettings.get/output-schema",
    get errors() {
      return declaredErrors("conversions.dealWonSettings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "conversions.dealWonSettings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "conversionsDealWonSettingsUpdate",
    contractUri: "moreflow://operations/conversions.dealWonSettings.update/contract",
    outputSchemaUri: "moreflow://operations/conversions.dealWonSettings.update/output-schema",
    get errors() {
      return declaredErrors("conversions.dealWonSettings.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,476]);
    }
  },
  "conversions.health.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "conversionsHealthGet",
    contractUri: "moreflow://operations/conversions.health.get/contract",
    outputSchemaUri: "moreflow://operations/conversions.health.get/output-schema",
    get errors() {
      return declaredErrors("conversions.health.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
};

/** `client.conversions` and `createConversionsClient()`: methods named without the `conversions` prefix. */
export interface ConversionsModuleClient {
  /**
   * Get conversions deal won settings.
   *
   * Returns, per ad platform (Google Ads, Meta, TikTok), whether it is connected and which
   * conversion action or event name a won deal is sent as. Null means disabled: won deals are not
   * sent to that platform. Every platform is disabled until mapped. Change the mapping with
   * conversions.dealWonSettings.update.
   *
   * Operation `conversions.dealWonSettings.get` (query, beta, contract v1).
   *
   * @example Show the deal-won conversion mapping
   * ```ts
   * await moreflow.conversions.dealWonSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealWonSettingsGet(
    input?: ConversionsContractMap["conversions.dealWonSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<ConversionsContractMap["conversions.dealWonSettings.get"]['output']>;

  /**
   * Update conversions deal won settings.
   *
   * Sets which Google Ads conversion action (googleAdsConversionAction, an UPLOAD_CLICKS action from
   * forms.tracking.googleAdsConversionActions.list) and which Meta / TikTok event name
   * (metaEventName, tiktokEventName) a won deal is sent as, with the deal amount as value and the
   * click ids of the touch the deal is credited to. null disables a platform; omitted fields stay
   * unchanged. A platform must be connected before it can be enabled (PROVIDER_NOT_CONNECTED). Only
   * won deals after the change are sent. Requires integration-manage permission.
   *
   * Operation `conversions.dealWonSettings.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `PROVIDER_NOT_CONNECTED`: A target ad platform (Google Ads, Meta Ads, or TikTok) is not
   *   connected or missing a required pixel/account. Recovery: `conversions.dealWonSettings.get`.
   *
   * @example Send won deals to Google Ads and Meta
   * ```ts
   * await moreflow.conversions.dealWonSettingsUpdate({
   *   googleAdsConversionAction: "customers/1234567890/conversionActions/987654321",
   *   metaEventName: "DealWon"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealWonSettingsUpdate(
    input?: ConversionsContractMap["conversions.dealWonSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<ConversionsContractMap["conversions.dealWonSettings.update"]['output']>;

  /**
   * Get conversions health.
   *
   * Returns per-provider counts (`permanentFailures` over the last 7 days of `now`, `delivered` over
   * the last 30 days of `now`), the dominant error for active or recent-window failures,
   * `lastPermanentFailureAt` and `lastDeliveredAt` (all-time latest timestamps), and the oldest
   * undelivered age; events count as stuck after `stuckAfterHours` (default policy when omitted).
   * Historical permanent failures outside the 7-day window (or earlier than recent healthy
   * deliveries) are not a current outage. Each provider carries its `recoveryOperationId` and
   * `capabilities.canManage` says whether the caller (an active owner or admin) may run it in the
   * moreflow app.
   *
   * Operation `conversions.health.get` (query, beta, contract v2).
   *
   * @example Read conversion health
   * ```ts
   * await moreflow.conversions.healthGet({});
   * ```
   *
   * @example Flag events stuck for 12 hours
   * ```ts
   * await moreflow.conversions.healthGet({
   *   stuckAfterHours: 12
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  healthGet(
    input?: ConversionsContractMap["conversions.health.get"]['input'],
    options?: RequestOptions
  ): Promise<ConversionsContractMap["conversions.health.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface ConversionsFlatMethods {
  /**
   * Get conversions deal won settings.
   *
   * Returns, per ad platform (Google Ads, Meta, TikTok), whether it is connected and which
   * conversion action or event name a won deal is sent as. Null means disabled: won deals are not
   * sent to that platform. Every platform is disabled until mapped. Change the mapping with
   * conversions.dealWonSettings.update.
   *
   * Operation `conversions.dealWonSettings.get` (query, beta, contract v1).
   *
   * @example Show the deal-won conversion mapping
   * ```ts
   * await moreflow.conversionsDealWonSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversionsDealWonSettingsGet(
    input?: ConversionsContractMap["conversions.dealWonSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<ConversionsContractMap["conversions.dealWonSettings.get"]['output']>;

  /**
   * Update conversions deal won settings.
   *
   * Sets which Google Ads conversion action (googleAdsConversionAction, an UPLOAD_CLICKS action from
   * forms.tracking.googleAdsConversionActions.list) and which Meta / TikTok event name
   * (metaEventName, tiktokEventName) a won deal is sent as, with the deal amount as value and the
   * click ids of the touch the deal is credited to. null disables a platform; omitted fields stay
   * unchanged. A platform must be connected before it can be enabled (PROVIDER_NOT_CONNECTED). Only
   * won deals after the change are sent. Requires integration-manage permission.
   *
   * Operation `conversions.dealWonSettings.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `PROVIDER_NOT_CONNECTED`: A target ad platform (Google Ads, Meta Ads, or TikTok) is not
   *   connected or missing a required pixel/account. Recovery: `conversions.dealWonSettings.get`.
   *
   * @example Send won deals to Google Ads and Meta
   * ```ts
   * await moreflow.conversionsDealWonSettingsUpdate({
   *   googleAdsConversionAction: "customers/1234567890/conversionActions/987654321",
   *   metaEventName: "DealWon"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversionsDealWonSettingsUpdate(
    input?: ConversionsContractMap["conversions.dealWonSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<ConversionsContractMap["conversions.dealWonSettings.update"]['output']>;

  /**
   * Get conversions health.
   *
   * Returns per-provider counts (`permanentFailures` over the last 7 days of `now`, `delivered` over
   * the last 30 days of `now`), the dominant error for active or recent-window failures,
   * `lastPermanentFailureAt` and `lastDeliveredAt` (all-time latest timestamps), and the oldest
   * undelivered age; events count as stuck after `stuckAfterHours` (default policy when omitted).
   * Historical permanent failures outside the 7-day window (or earlier than recent healthy
   * deliveries) are not a current outage. Each provider carries its `recoveryOperationId` and
   * `capabilities.canManage` says whether the caller (an active owner or admin) may run it in the
   * moreflow app.
   *
   * Operation `conversions.health.get` (query, beta, contract v2).
   *
   * @example Read conversion health
   * ```ts
   * await moreflow.conversionsHealthGet({});
   * ```
   *
   * @example Flag events stuck for 12 hours
   * ```ts
   * await moreflow.conversionsHealthGet({
   *   stuckAfterHours: 12
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversionsHealthGet(
    input?: ConversionsContractMap["conversions.health.get"]['input'],
    options?: RequestOptions
  ): Promise<ConversionsContractMap["conversions.health.get"]['output']>;
}

export const conversionsMethodEntries: ReadonlyArray<readonly [method: string, operationId: ConversionsOperationId]> = [
  ["conversionsDealWonSettingsGet", "conversions.dealWonSettings.get"],
  ["conversionsDealWonSettingsUpdate", "conversions.dealWonSettings.update"],
  ["conversionsHealthGet", "conversions.health.get"],
];

export function createConversionsModuleClient(invoker: OperationInvoker): ConversionsModuleClient {
  return {
    dealWonSettingsGet(input = {}, options) {
      return invoker.invokeOperation("conversions.dealWonSettings.get", input, options) as Promise<ConversionsContractMap["conversions.dealWonSettings.get"]['output']>;
    },
    dealWonSettingsUpdate(input = {}, options) {
      return invoker.invokeOperation("conversions.dealWonSettings.update", input, options) as Promise<ConversionsContractMap["conversions.dealWonSettings.update"]['output']>;
    },
    healthGet(input = {}, options) {
      return invoker.invokeOperation("conversions.health.get", input, options) as Promise<ConversionsContractMap["conversions.health.get"]['output']>;
    },
  };
}
