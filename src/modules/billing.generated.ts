/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, ApiJsonValue, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, BillingAiAutonomyBudgetGetOutput } from '../shared-types.generated.js';

export type BillingContractMap = {
  "billing.aiAutonomyBudget.get": {
    input: Record<string, never>;
    output: BillingAiAutonomyBudgetGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "billing.aiAutonomyBudget.update": {
    input: { currency?: "EUR" | undefined; budgetCents: (number) | (null); };
    output: BillingAiAutonomyBudgetGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "billing.entitlements.get": {
    input: { capabilities?: Array<("power_dialer") | ("chatbot_support_mode")> | undefined; usage?: Array<("email") | ("sms") | ("automation_runs") | ("ai_usage") | ("api_requests") | ("users") | ("chatbots") | ("sending_domains") | ("storage_bytes")> | undefined; doses?: Array<("creative_images") | ("email_campaigns") | ("email_campaign_recipients") | ("power_dialer_sessions") | ("power_dialer_calls_per_session") | ("paywise_claims") | ("ads_recommendation_applies") | ("automation_scenarios") | ("chatbot_rag_sources") | ("flow_voice_minutes")> | undefined; features?: Array<("client_portal") | ("installments") | ("dunning")> | undefined; };
    output: { id: string; pricingPlanId: (string) | (null); tierSlug: (("base") | ("pro") | ("max") | ("enterprise")) | (null); capabilities: Record<string, { allowed: boolean; reason: (("plan_unresolved") | ("plan_inactive") | ("billing_onboarding_incomplete") | ("capability_not_included") | ("limit_reached") | ("ghost_only") | ("counter_unavailable")) | (null); limit: (number) | (null); current: (number) | (null); remaining: (number) | (null); }>; usage: Record<string, { allowed: boolean; reason: (("plan_unresolved") | ("plan_inactive") | ("billing_onboarding_incomplete") | ("capability_not_included") | ("limit_reached") | ("ghost_only") | ("counter_unavailable")) | (null); limit: (number) | (null); current: (number) | (null); remaining: (number) | (null); }>; doses: Record<string, { allowed: boolean; reason: (("plan_unresolved") | ("plan_inactive") | ("billing_onboarding_incomplete") | ("capability_not_included") | ("limit_reached") | ("ghost_only") | ("counter_unavailable")) | (null); limit: (number) | (null); current: (number) | (null); remaining: (number) | (null); }>; features: Record<string, { available: boolean; reason: (("plan") | ("plan_unresolved") | ("plan_inactive") | ("billing_onboarding_incomplete")) | (null); upgradeTo: ("base") | ("pro") | ("max") | ("enterprise"); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "billing.usage.activity.list": {
    input: { periodOffset?: number | undefined; category?: (("calls") | ("ai") | ("video_generation") | ("sms") | ("seo") | ("transcription") | ("extra_emails") | ("live_video") | ("website_analytics")) | ("money") | undefined; feature?: string | undefined; trigger?: (string) | ("automatic") | ("unattributed") | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<({ kind: "entry"; id: string; currency: "EUR"; entryKind: ("credit_deposit") | ("credit_expiry") | ("top_up") | ("hold") | ("settle") | ("release") | ("charge") | ("adjustment"); occurredAt: string; category: (("calls") | ("ai") | ("video_generation") | ("sms") | ("seo") | ("transcription") | ("extra_emails") | ("live_video") | ("website_analytics")) | (null); itemKey: (string) | (null); quantity: (number) | (null); amountMicroCents: number; description: string; feature: (string) | (null); trigger: (({ kind: "member"; userId: ApiUserId; name: string; }) | ({ kind: "automatic"; }) | ({ kind: "unattributed"; })) | (null); subject: (({ kind: "phone_call"; callId: string; label: string; durationSeconds: (number) | (null); }) | ({ kind: "record"; id: string; })) | (null); }) | ({ kind: "daily_group"; currency: "EUR"; date: string; lastOccurredAt: string; category: ("calls") | ("ai") | ("video_generation") | ("sms") | ("seo") | ("transcription") | ("extra_emails") | ("live_video") | ("website_analytics"); feature: (string) | (null); trigger: ({ kind: "member"; userId: ApiUserId; name: string; }) | ({ kind: "automatic"; }) | ({ kind: "unattributed"; }); uses: number; amountMicroCents: number; })>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("USAGE_BREAKDOWN_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "billing.usage.breakdown.get": {
    input: { periodOffset?: number | undefined; };
    output: { id: string; period: { startAt: string; endAt: string; timezone: string; offset: number; current: boolean; }; totals: { currency: "EUR"; spentMicroCents: number; fromCreditMicroCents: number; fromTopUpMicroCents: number; }; categories: Array<{ category: ("calls") | ("ai") | ("video_generation") | ("sms") | ("seo") | ("transcription") | ("extra_emails") | ("live_video") | ("website_analytics"); currency: "EUR"; amountMicroCents: number; quantity: number; count: number; }>; daily: Array<{ date: string; amounts: Record<string, number>; }>; forecast: ({ currency: "EUR"; projectedMicroCents: number; }) | (null); calls: { byDestination: Array<{ itemKey: string; currency: "EUR"; minutes: number; amountMicroCents: number; count: number; }>; byTrigger: Array<{ trigger: ({ kind: "member"; userId: ApiUserId; name: string; }) | ({ kind: "automatic"; }) | ({ kind: "unattributed"; }); currency: "EUR"; amountMicroCents: number; quantity: number; count: number; }>; }; ai: { byFeature: Array<{ category: ("calls") | ("ai") | ("video_generation") | ("sms") | ("seo") | ("transcription") | ("extra_emails") | ("live_video") | ("website_analytics"); currency: "EUR"; feature: (string) | (null); uses: number; amountMicroCents: number; }>; byTrigger: Array<{ trigger: ({ kind: "member"; userId: ApiUserId; name: string; }) | ({ kind: "automatic"; }) | ({ kind: "unattributed"; }); currency: "EUR"; amountMicroCents: number; quantity: number; count: number; }>; }; triggers: Array<{ trigger: ({ kind: "member"; userId: ApiUserId; name: string; }) | ({ kind: "automatic"; }) | ({ kind: "unattributed"; }); currency: "EUR"; amountMicroCents: number; quantity: number; count: number; }>; capabilities: { canManageBilling: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("USAGE_BREAKDOWN_UNAVAILABLE")>;
  };
  "billing.wallet.entries.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; currency: "EUR"; kind: ("credit_deposit") | ("credit_expiry") | ("top_up") | ("hold") | ("settle") | ("release") | ("charge") | ("adjustment"); occurredAt: string; amountMicroCents: number; creditMicroCents: number; topUpMicroCents: number; heldMicroCents: number; itemKey: (string) | (null); quantity: (number) | (null); holdId: (string) | (null); description: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "billing.wallet.get": {
    input: Record<string, never>;
    output: { id: string; currency: "EUR"; billingModel: ("legacy") | ("wallet_v1"); balanceMicroCents: number; creditMicroCents: number; topUpMicroCents: number; heldMicroCents: number; availableMicroCents: number; topUpFailedAt: (string) | (null); blocked: ({ code: ("WALLET_NOT_ENABLED") | ("WALLET_EMPTY") | ("WALLET_TOP_UP_FAILED") | ("WALLET_INSUFFICIENT_FUNDS") | ("WALLET_INVALID_AMOUNT") | ("WALLET_HOLD_NOT_FOUND") | ("WALLET_HOLD_CLOSED") | ("WALLET_SETTLEMENT_EXCEEDS_HOLD") | ("WALLET_NEGATIVE_NOT_ALLOWED") | ("WALLET_IDEMPOTENCY_CONFLICT") | ("USAGE_PRICE_NOT_CONFIGURED") | ("USAGE_PROVIDER_COST_UNKNOWN") | ("USAGE_FX_RATE_MISSING"); reason: ("trial_credit_used_up") | (null); message: string; recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); context: Record<string, (number) | (string)>; }) | (null); capabilities: { canManageBilling: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type BillingOperationId = keyof BillingContractMap;

export const billingOperationIds = [
  "billing.aiAutonomyBudget.get",
  "billing.aiAutonomyBudget.update",
  "billing.entitlements.get",
  "billing.usage.activity.list",
  "billing.usage.breakdown.get",
  "billing.wallet.entries.list",
  "billing.wallet.get",
] as const satisfies readonly BillingOperationId[];

export const billingOperationMetadata: Readonly<Record<BillingOperationId, PublicApiOperationMetadata>> = {
  "billing.aiAutonomyBudget.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "billingAiAutonomyBudgetGet",
    contractUri: "moreflow://operations/billing.aiAutonomyBudget.get/contract",
    outputSchemaUri: "moreflow://operations/billing.aiAutonomyBudget.get/output-schema",
    errors: declaredErrors("billing.aiAutonomyBudget.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "billing.aiAutonomyBudget.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "billingAiAutonomyBudgetUpdate",
    contractUri: "moreflow://operations/billing.aiAutonomyBudget.update/contract",
    outputSchemaUri: "moreflow://operations/billing.aiAutonomyBudget.update/output-schema",
    errors: declaredErrors("billing.aiAutonomyBudget.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
  "billing.entitlements.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "billingEntitlementsGet",
    contractUri: "moreflow://operations/billing.entitlements.get/contract",
    outputSchemaUri: "moreflow://operations/billing.entitlements.get/output-schema",
    errors: declaredErrors("billing.entitlements.get", [0,1,2,3,4,5,6,186,187,9,10,11])
  },
  "billing.usage.activity.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "billingUsageActivityList",
    contractUri: "moreflow://operations/billing.usage.activity.list/contract",
    outputSchemaUri: "moreflow://operations/billing.usage.activity.list/output-schema",
    errors: declaredErrors("billing.usage.activity.list", [0,1,2,3,4,5,6,7,8,9,10,11,188,19])
  },
  "billing.usage.breakdown.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "billingUsageBreakdownGet",
    contractUri: "moreflow://operations/billing.usage.breakdown.get/contract",
    outputSchemaUri: "moreflow://operations/billing.usage.breakdown.get/output-schema",
    errors: declaredErrors("billing.usage.breakdown.get", [0,1,2,3,4,5,6,7,8,9,10,11,189])
  },
  "billing.wallet.entries.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "billingWalletEntriesList",
    contractUri: "moreflow://operations/billing.wallet.entries.list/contract",
    outputSchemaUri: "moreflow://operations/billing.wallet.entries.list/output-schema",
    errors: declaredErrors("billing.wallet.entries.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "billing.wallet.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "billingWalletGet",
    contractUri: "moreflow://operations/billing.wallet.get/contract",
    outputSchemaUri: "moreflow://operations/billing.wallet.get/output-schema",
    errors: declaredErrors("billing.wallet.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
};

export interface BillingModuleClient {
  /**
   * Billing Ai Autonomy Budget Get.
   *
   * Read the monthly autonomy budget for proactive Flow work, with month-to-date autonomous spend
   * and remaining budget.
   *
   * Operation `billing.aiAutonomyBudget.get` (query, beta, contract v1).
   *
   * @example read autonomy budget
   * ```ts
   * await moreflow.billingAiAutonomyBudgetGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  billingAiAutonomyBudgetGet(
    input?: BillingContractMap["billing.aiAutonomyBudget.get"]['input'],
    options?: RequestOptions
  ): Promise<BillingContractMap["billing.aiAutonomyBudget.get"]['output']>;

  /**
   * Billing Ai Autonomy Budget Update.
   *
   * Set or clear the monthly euro budget for autonomous Flow work. Only billing managers can change
   * it.
   *
   * Operation `billing.aiAutonomyBudget.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * @example set monthly autonomy budget
   * ```ts
   * await moreflow.billingAiAutonomyBudgetUpdate({
   *   currency: "EUR",
   *   budgetCents: 25000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  billingAiAutonomyBudgetUpdate(
    input: BillingContractMap["billing.aiAutonomyBudget.update"]['input'],
    options?: RequestOptions
  ): Promise<BillingContractMap["billing.aiAutonomyBudget.update"]['output']>;

  /**
   * Returns capability, metered-usage and taste-model dose decisions. capabilities defaults to every
   * capability key; usage, doses and features return {} unless their keys are listed in the input.
   * Denials use the same reasons the enforcing mutations return as UPGRADE_REQUIRED, so a UI and an
   * agent never disagree with the write path.
   *
   * Operation `billing.entitlements.get` (query, beta, contract v2).
   *
   * @example Can this account start a power dialer session and send another SMS?
   * ```ts
   * await moreflow.billingEntitlementsGet({
   *   capabilities: [
   *     "power_dialer"
   *   ],
   *   usage: [
   *     "sms"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  billingEntitlementsGet(
    input?: BillingContractMap["billing.entitlements.get"]['input'],
    options?: RequestOptions
  ): Promise<BillingContractMap["billing.entitlements.get"]['output']>;

  /**
   * Usage Activity List.
   *
   * List a billing period's wallet activity, newest first: each charge with what it was for and who
   * started it, top-ups and credits, and many small AI uses as one row per day. Filter by category,
   * feature or member.
   *
   * Operation `billing.usage.activity.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("billing.usage.activity.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `USAGE_BREAKDOWN_UNAVAILABLE`: The usage activity read store is temporarily unavailable; retry
   *   later. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `billing.usage.activity.list`.
   *
   * @example list usage activity
   * ```ts
   * await moreflow.billingUsageActivityList({
   *   periodOffset: 0,
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  billingUsageActivityList(
    input?: BillingContractMap["billing.usage.activity.list"]['input'],
    options?: RequestOptions
  ): Promise<BillingContractMap["billing.usage.activity.list"]['output']>;

  /**
   * Usage Breakdown Get.
   *
   * Read where a billing period's wallet spend went: totals by category, a daily series, a forecast,
   * calls by destination and member, and AI, video and transcription by feature and by who started
   * it.
   *
   * Operation `billing.usage.breakdown.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `USAGE_BREAKDOWN_UNAVAILABLE`: The usage breakdown read store is temporarily unavailable; retry
   *   later. Recovery: `operations.discovery.get`.
   *
   * @example read current period usage breakdown
   * ```ts
   * await moreflow.billingUsageBreakdownGet({
   *   periodOffset: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  billingUsageBreakdownGet(
    input?: BillingContractMap["billing.usage.breakdown.get"]['input'],
    options?: RequestOptions
  ): Promise<BillingContractMap["billing.usage.breakdown.get"]['output']>;

  /**
   * Wallet Entries List.
   *
   * List the wallet ledger, newest first: every credit, top-up, reserved amount, settlement and
   * charge with its net amount.
   *
   * Operation `billing.wallet.entries.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("billing.wallet.entries.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `billing.wallet.entries.list`.
   *
   * @example list wallet ledger entries
   * ```ts
   * await moreflow.billingWalletEntriesList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  billingWalletEntriesList(
    input?: BillingContractMap["billing.wallet.entries.list"]['input'],
    options?: RequestOptions
  ): Promise<BillingContractMap["billing.wallet.entries.list"]['output']>;

  /**
   * Billing Wallet Get.
   *
   * Read the account wallet: balance, monthly credit, top-ups, reserved amount, and whether paid
   * actions are blocked and how to fix it.
   *
   * Operation `billing.wallet.get` (query, beta, contract v1).
   *
   * @example read account wallet
   * ```ts
   * await moreflow.billingWalletGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  billingWalletGet(
    input?: BillingContractMap["billing.wallet.get"]['input'],
    options?: RequestOptions
  ): Promise<BillingContractMap["billing.wallet.get"]['output']>;
}

export const billingMethodEntries: ReadonlyArray<readonly [method: string, operationId: BillingOperationId]> = [
  ["billingAiAutonomyBudgetGet", "billing.aiAutonomyBudget.get"],
  ["billingAiAutonomyBudgetUpdate", "billing.aiAutonomyBudget.update"],
  ["billingEntitlementsGet", "billing.entitlements.get"],
  ["billingUsageActivityList", "billing.usage.activity.list"],
  ["billingUsageBreakdownGet", "billing.usage.breakdown.get"],
  ["billingWalletEntriesList", "billing.wallet.entries.list"],
  ["billingWalletGet", "billing.wallet.get"],
];

export function createBillingModuleClient(invoker: OperationInvoker): BillingModuleClient {
  return {
    billingAiAutonomyBudgetGet(input = {}, options) {
      return invoker.invokeOperation("billing.aiAutonomyBudget.get", input, options) as Promise<BillingContractMap["billing.aiAutonomyBudget.get"]['output']>;
    },
    billingAiAutonomyBudgetUpdate(input, options) {
      return invoker.invokeOperation("billing.aiAutonomyBudget.update", input, options) as Promise<BillingContractMap["billing.aiAutonomyBudget.update"]['output']>;
    },
    billingEntitlementsGet(input = {}, options) {
      return invoker.invokeOperation("billing.entitlements.get", input, options) as Promise<BillingContractMap["billing.entitlements.get"]['output']>;
    },
    billingUsageActivityList(input = {}, options) {
      return invoker.invokeOperation("billing.usage.activity.list", input, options) as Promise<BillingContractMap["billing.usage.activity.list"]['output']>;
    },
    billingUsageBreakdownGet(input = {}, options) {
      return invoker.invokeOperation("billing.usage.breakdown.get", input, options) as Promise<BillingContractMap["billing.usage.breakdown.get"]['output']>;
    },
    billingWalletEntriesList(input = {}, options) {
      return invoker.invokeOperation("billing.wallet.entries.list", input, options) as Promise<BillingContractMap["billing.wallet.entries.list"]['output']>;
    },
    billingWalletGet(input = {}, options) {
      return invoker.invokeOperation("billing.wallet.get", input, options) as Promise<BillingContractMap["billing.wallet.get"]['output']>;
    },
  };
}
