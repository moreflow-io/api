import type { ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError } from '../shared-types.generated.js';
export type DunningContractMap = {
    "dunning.clientCustomerType.get": {
        input: {
            clientId: ApiClientId;
        };
        output: {
            id: string;
            clientId: ApiClientId;
            override: (("consumer") | ("business")) | (null);
            effectiveCustomerType: ("consumer") | ("business");
            canManage: boolean;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "dunning.clientCustomerType.update": {
        input: {
            clientId: ApiClientId;
            customerType: (("consumer") | ("business")) | (null);
        };
        output: {
            id: string;
            clientId: ApiClientId;
            customerType: (("consumer") | ("business")) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "dunning.settings.get": {
        input: Record<string, never>;
        output: {
            id: string;
            settings: {
                enabled: boolean;
                baseRatePercent: (number) | (null);
                baseRateValidFromDate: (string) | (null);
                businessFlatCompensation: boolean;
                levels: Array<{
                    delayDays: number;
                    subject: string;
                    body: string;
                    feeCents: number;
                    currency: "EUR";
                    interestEnabled: boolean;
                }>;
            };
            clientCustomerTypes: Record<string, ("consumer") | ("business")>;
            canManage: boolean;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "dunning.settings.update": {
        input: {
            settings: {
                enabled?: boolean | undefined;
                baseRatePercent?: number | undefined;
                baseRateValidFromDate?: string | undefined;
                businessFlatCompensation?: boolean | undefined;
                levels?: Array<{
                    delayDays: number;
                    subject: string;
                    body: string;
                    feeCents?: number | undefined;
                    currency?: "EUR" | undefined;
                    interestEnabled?: boolean | undefined;
                }> | undefined;
            };
        };
        output: {
            id: string;
            settings: {
                enabled: boolean;
                baseRatePercent: (number) | (null);
                baseRateValidFromDate: (string) | (null);
                businessFlatCompensation: boolean;
                levels: Array<{
                    delayDays: number;
                    subject: string;
                    body: string;
                    feeCents: number;
                    currency: "EUR";
                    interestEnabled: boolean;
                }>;
            };
            clientCustomerTypes: Record<string, ("consumer") | ("business")>;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
};
export type DunningOperationId = keyof DunningContractMap;
export declare const dunningOperationIds: readonly ["dunning.clientCustomerType.get", "dunning.clientCustomerType.update", "dunning.settings.get", "dunning.settings.update"];
export declare const dunningOperationMetadata: Readonly<Record<DunningOperationId, PublicApiOperationMetadata>>;
/** `client.dunning` and `createDunningClient()`: methods named without the `dunning` prefix. */
export interface DunningModuleClient {
    /**
     * Get dunning client customer type.
     *
     * Returns whether a client has an explicit consumer/business override and the effective customer
     * type applied by dunning and Paywise.
     *
     * Operation `dunning.clientCustomerType.get` (query, beta, contract v2).
     *
     * @example example
     * ```ts
     * await moreflow.dunning.clientCustomerTypeGet({
     *   clientId: "52000000-0000-4000-8000-000000000001"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    clientCustomerTypeGet(input: DunningContractMap["dunning.clientCustomerType.get"]['input'], options?: RequestOptions): Promise<DunningContractMap["dunning.clientCustomerType.get"]['output']>;
    /**
     * Update dunning client customer type.
     *
     * Sets whether dunning treats a client as a consumer or business, or clears the override when
     * customerType is null.
     *
     * Operation `dunning.clientCustomerType.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     *
     * @example example
     * ```ts
     * await moreflow.dunning.clientCustomerTypeUpdate({
     *   clientId: "52000000-0000-4000-8000-000000000001",
     *   customerType: "business"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    clientCustomerTypeUpdate(input: DunningContractMap["dunning.clientCustomerType.update"]['input'], options?: RequestOptions): Promise<DunningContractMap["dunning.clientCustomerType.update"]['output']>;
    /**
     * Get dunning settings.
     *
     * Returns the configured dunning settings for the account, per-client consumer/business overrides,
     * and whether the caller can manage them.
     *
     * Operation `dunning.settings.get` (query, beta, contract v1).
     *
     * @example example
     * ```ts
     * await moreflow.dunning.settingsGet({});
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    settingsGet(input?: DunningContractMap["dunning.settings.get"]['input'], options?: RequestOptions): Promise<DunningContractMap["dunning.settings.get"]['output']>;
    /**
     * Update dunning settings.
     *
     * Replaces the account dunning configuration. Levels must have strictly increasing delays, and
     * enabling default interest requires baseRatePercent.
     *
     * Operation `dunning.settings.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     *
     * @example example
     * ```ts
     * await moreflow.dunning.settingsUpdate({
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
    settingsUpdate(input: DunningContractMap["dunning.settings.update"]['input'], options?: RequestOptions): Promise<DunningContractMap["dunning.settings.update"]['output']>;
}
/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface DunningFlatMethods {
    /**
     * Get dunning client customer type.
     *
     * Returns whether a client has an explicit consumer/business override and the effective customer
     * type applied by dunning and Paywise.
     *
     * Operation `dunning.clientCustomerType.get` (query, beta, contract v2).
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
    dunningClientCustomerTypeGet(input: DunningContractMap["dunning.clientCustomerType.get"]['input'], options?: RequestOptions): Promise<DunningContractMap["dunning.clientCustomerType.get"]['output']>;
    /**
     * Update dunning client customer type.
     *
     * Sets whether dunning treats a client as a consumer or business, or clears the override when
     * customerType is null.
     *
     * Operation `dunning.clientCustomerType.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
    dunningClientCustomerTypeUpdate(input: DunningContractMap["dunning.clientCustomerType.update"]['input'], options?: RequestOptions): Promise<DunningContractMap["dunning.clientCustomerType.update"]['output']>;
    /**
     * Get dunning settings.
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
    dunningSettingsGet(input?: DunningContractMap["dunning.settings.get"]['input'], options?: RequestOptions): Promise<DunningContractMap["dunning.settings.get"]['output']>;
    /**
     * Update dunning settings.
     *
     * Replaces the account dunning configuration. Levels must have strictly increasing delays, and
     * enabling default interest requires baseRatePercent.
     *
     * Operation `dunning.settings.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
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
    dunningSettingsUpdate(input: DunningContractMap["dunning.settings.update"]['input'], options?: RequestOptions): Promise<DunningContractMap["dunning.settings.update"]['output']>;
}
export declare const dunningMethodEntries: ReadonlyArray<readonly [method: string, operationId: DunningOperationId]>;
export declare function createDunningModuleClient(invoker: OperationInvoker): DunningModuleClient;
