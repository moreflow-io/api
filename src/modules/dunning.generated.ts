/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError } from '../shared-types.generated.js';

export type DunningContractMap = {
  "dunning.clientCustomerType.get": {
    input: { clientId: ApiClientId; };
    output: { id: string; clientId: ApiClientId; override: (("consumer") | ("business")) | (null); effectiveCustomerType: ("consumer") | ("business"); canManage: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "dunning.clientCustomerType.update": {
    input: { clientId: ApiClientId; customerType: (("consumer") | ("business")) | (null); } & { confirm?: true | undefined; };
    output: { id: string; clientId: ApiClientId; customerType: (("consumer") | ("business")) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "dunning.settings.get": {
    input: Record<string, never>;
    output: { id: string; settings: { enabled: boolean; baseRatePercent: (number) | (null); baseRateValidFromDate: (string) | (null); businessFlatCompensation: boolean; levels: Array<{ delayDays: number; subject: string; body: string; feeCents: number; currency: "EUR"; interestEnabled: boolean; }>; }; clientCustomerTypes: Record<string, ("consumer") | ("business")>; canManage: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "dunning.settings.update": {
    input: { settings: { enabled?: boolean | undefined; baseRatePercent?: number | undefined; baseRateValidFromDate?: string | undefined; businessFlatCompensation?: boolean | undefined; levels?: Array<{ delayDays: number; subject: string; body: string; feeCents?: number | undefined; currency?: "EUR" | undefined; interestEnabled?: boolean | undefined; }> | undefined; }; } & { confirm?: true | undefined; };
    output: { id: string; settings: { enabled: boolean; baseRatePercent: (number) | (null); baseRateValidFromDate: (string) | (null); businessFlatCompensation: boolean; levels: Array<{ delayDays: number; subject: string; body: string; feeCents: number; currency: "EUR"; interestEnabled: boolean; }>; }; clientCustomerTypes: Record<string, ("consumer") | ("business")>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type DunningOperationId = keyof DunningContractMap;

export const dunningOperationIds = [
  "dunning.clientCustomerType.get",
  "dunning.clientCustomerType.update",
  "dunning.settings.get",
  "dunning.settings.update",
] as const satisfies readonly DunningOperationId[];

export const dunningOperationMetadata: Readonly<Record<DunningOperationId, PublicApiOperationMetadata>> = {
  "dunning.clientCustomerType.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dunningClientCustomerTypeGet",
    contractUri: "moreflow://operations/dunning.clientCustomerType.get/contract",
    outputSchemaUri: "moreflow://operations/dunning.clientCustomerType.get/output-schema",
    errors: declaredErrors("dunning.clientCustomerType.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "dunning.clientCustomerType.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dunningClientCustomerTypeUpdate",
    contractUri: "moreflow://operations/dunning.clientCustomerType.update/contract",
    outputSchemaUri: "moreflow://operations/dunning.clientCustomerType.update/output-schema",
    errors: declaredErrors("dunning.clientCustomerType.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
  "dunning.settings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dunningSettingsGet",
    contractUri: "moreflow://operations/dunning.settings.get/contract",
    outputSchemaUri: "moreflow://operations/dunning.settings.get/output-schema",
    errors: declaredErrors("dunning.settings.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "dunning.settings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dunningSettingsUpdate",
    contractUri: "moreflow://operations/dunning.settings.update/contract",
    outputSchemaUri: "moreflow://operations/dunning.settings.update/output-schema",
    errors: declaredErrors("dunning.settings.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
};

export interface DunningModuleClient {
  /**
   * Dunning Client Customer Type Get.
   *
   * Returns whether a client has an explicit consumer/business override and the effective customer
   * type applied by dunning and Paywise.
   *
   * Operation `dunning.clientCustomerType.get` (query, beta, contract v1).
   *
   * @example example
   * ```ts
   * await moreflow.dunningClientCustomerTypeGet({
   *   clientId: "52000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dunningClientCustomerTypeGet(
    input: DunningContractMap["dunning.clientCustomerType.get"]['input'],
    options?: RequestOptions
  ): Promise<DunningContractMap["dunning.clientCustomerType.get"]['output']>;

  /**
   * Dunning Client Customer Type Update.
   *
   * Sets whether dunning treats a client as a consumer or business, or clears the override when
   * customerType is null.
   *
   * Operation `dunning.clientCustomerType.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * @example example
   * ```ts
   * await moreflow.dunningClientCustomerTypeUpdate({
   *   clientId: "52000000-0000-4000-8000-000000000001",
   *   customerType: "business"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dunningClientCustomerTypeUpdate(
    input: DunningContractMap["dunning.clientCustomerType.update"]['input'],
    options?: RequestOptions
  ): Promise<DunningContractMap["dunning.clientCustomerType.update"]['output']>;

  /**
   * Dunning Settings Get.
   *
   * Returns the configured dunning settings for the account, per-client consumer/business overrides,
   * and whether the caller can manage them.
   *
   * Operation `dunning.settings.get` (query, beta, contract v1).
   *
   * @example example
   * ```ts
   * await moreflow.dunningSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dunningSettingsGet(
    input?: DunningContractMap["dunning.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<DunningContractMap["dunning.settings.get"]['output']>;

  /**
   * Dunning Settings Update.
   *
   * Replaces the account dunning configuration. Levels must have strictly increasing delays, and
   * enabling default interest requires baseRatePercent.
   *
   * Operation `dunning.settings.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * @example example
   * ```ts
   * await moreflow.dunningSettingsUpdate({
   *   settings: {
   *     enabled: false,
   *     businessFlatCompensation: false,
   *     levels: []
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dunningSettingsUpdate(
    input: DunningContractMap["dunning.settings.update"]['input'],
    options?: RequestOptions
  ): Promise<DunningContractMap["dunning.settings.update"]['output']>;
}

export const dunningMethodEntries: ReadonlyArray<readonly [method: string, operationId: DunningOperationId]> = [
  ["dunningClientCustomerTypeGet", "dunning.clientCustomerType.get"],
  ["dunningClientCustomerTypeUpdate", "dunning.clientCustomerType.update"],
  ["dunningSettingsGet", "dunning.settings.get"],
  ["dunningSettingsUpdate", "dunning.settings.update"],
];

export function createDunningModuleClient(invoker: OperationInvoker): DunningModuleClient {
  return {
    dunningClientCustomerTypeGet(input, options) {
      return invoker.invokeOperation("dunning.clientCustomerType.get", input, options) as Promise<DunningContractMap["dunning.clientCustomerType.get"]['output']>;
    },
    dunningClientCustomerTypeUpdate(input, options) {
      return invoker.invokeOperation("dunning.clientCustomerType.update", input, options) as Promise<DunningContractMap["dunning.clientCustomerType.update"]['output']>;
    },
    dunningSettingsGet(input = {}, options) {
      return invoker.invokeOperation("dunning.settings.get", input, options) as Promise<DunningContractMap["dunning.settings.get"]['output']>;
    },
    dunningSettingsUpdate(input, options) {
      return invoker.invokeOperation("dunning.settings.update", input, options) as Promise<DunningContractMap["dunning.settings.update"]['output']>;
    },
  };
}
