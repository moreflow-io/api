/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError } from '../shared-types.generated.js';

export type AiContractMap = {
  "ai.credits.summary.get": {
    input: { recordsLimit?: number | undefined; cursor?: string | undefined; };
    output: { id: string; breakdown: Array<{ feature: string; calls: number; tokens: number; includedPercent: (number) | (null); }>; calls: { items: Array<{ id: string; createdAt: string; feature: string; model: string; tokens: { input: number; output: number; thinking: (number) | (null); cacheRead: (number) | (null); cacheWrite: (number) | (null); total: number; }; coverage: ("included") | ("additional") | ("split"); }>; totalCount: number; nextCursor: (string) | (null); }; capabilities: { canTopUpAiUsage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "ai.models.get": {
    input: { modelId: string; };
    output: { id: string; provider: ("anthropic") | ("openai") | ("google") | ("byteplus") | ("openrouter") | ("elevenlabs"); modality: ("text") | ("embedding") | ("transcription") | ("live") | ("speech") | ("image") | ("video"); displayName: string; lifecycle: ({ status: "active"; }) | ({ status: "preview"; }); text: ({ contextWindowTokens: (number) | (null); maxOutputTokens: (number) | (null); rejectsSamplingParameters: boolean; supportsReasoningEffort: boolean; supportsXhighThinkingLevel: (boolean) | (null); requiresForcedReasoning: boolean; inputs: (Array<("text") | ("image") | ("pdf") | ("audio") | ("video")>) | (null); toolCalling: (boolean) | (null); structuredOutput: (boolean) | (null); minimumReasoning: (("none") | ("minimal") | ("low")) | (null); latency: (("fastest") | ("fast") | ("moderate") | ("slower")) | (null); nativeDecisions: (boolean) | (null); decisionsOnly: (boolean) | (null); capabilitySource: (string) | (null); capabilityCheckedDate: (string) | (null); }) | (null); media: ({ aspectRatios: Array<string>; resolutions: (Array<string>) | (null); durationSeconds: ({ min: number; max: number; }) | (null); prompt: { required: boolean; maxLength: (number) | (null); }; referenceSlots: Array<{ slot: ("reference_image") | ("first_frame") | ("last_frame") | ("reference_video") | ("reference_audio"); maxCount: number; contentTypes: Array<("image/jpeg") | ("image/png") | ("image/webp") | ("video/mp4") | ("video/quicktime") | ("audio/mpeg") | ("audio/wav")>; clipDurationSeconds: ({ min: number; max: number; }) | (null); }>; slotExclusions: Array<[("reference_image") | ("first_frame") | ("last_frame") | ("reference_video") | ("reference_audio"), ("reference_image") | ("first_frame") | ("last_frame") | ("reference_video") | ("reference_audio")]>; requiredSlots: Array<("reference_image") | ("first_frame") | ("last_frame") | ("reference_video") | ("reference_audio")>; slotDependencies: Array<{ slot: ("reference_image") | ("first_frame") | ("last_frame") | ("reference_video") | ("reference_audio"); requiresAnyOf: Array<("reference_image") | ("first_frame") | ("last_frame") | ("reference_video") | ("reference_audio")>; }>; durationBudgets: Array<{ slots: Array<("reference_image") | ("first_frame") | ("last_frame") | ("reference_video") | ("reference_audio")>; maxTotalSeconds: number; }>; supportsSeed: boolean; supportsGeneratedAudio: boolean; referenceTokenFormat: (("typed_index_at") | ("ordinal_image")) | (null); supportsLikenessAsset: boolean; providerOptions: ({ byteplus: ({ referenceTaskType: ("reference") | (null); }) | (null); openrouter: ({ resolutions: (Record<string, string>) | (null); }) | (null); }) | (null); }) | (null); pricing: ({ currency: "EUR"; unitPrices: Array<{ meter: ("text_input") | ("text_output") | ("embedding_input") | ("thinking_output") | ("cache_read") | ("cache_write_5m") | ("cache_write_1h") | ("live_audio_input") | ("live_audio_output") | ("live_text_input") | ("live_text_output") | ("speech_text_input") | ("speech_audio_output") | ("transcription_minute") | ("transcription_audio_input") | ("transcription_text_output") | ("video_output_tokens") | ("video_input_tokens") | ("video_output_second") | ("video_output_second_with_references") | ("video_reference_image"); unit: ("token") | ("second") | ("minute") | ("image"); quantity: number; resolution: (("480p") | ("720p") | ("1080p")) | (null); aboveInputTokens: (number) | (null); validUntilAt: (string) | (null); customerPriceMicroCents: number; currency: "EUR"; }>; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_MODEL_NOT_FOUND")>;
  };
  "ai.models.list": {
    input: { modality?: ("text") | ("embedding") | ("transcription") | ("live") | ("speech") | ("image") | ("video") | undefined; provider?: ("anthropic") | ("openai") | ("google") | ("byteplus") | ("openrouter") | ("elevenlabs") | undefined; lifecycle?: ("active") | ("preview") | undefined; role?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; provider: ("anthropic") | ("openai") | ("google") | ("byteplus") | ("openrouter") | ("elevenlabs"); modality: ("text") | ("embedding") | ("transcription") | ("live") | ("speech") | ("image") | ("video"); displayName: string; lifecycle: ({ status: "active"; }) | ({ status: "preview"; }); fitWarnings: Array<("always_reasons") | ("slower") | ("expensive")>; effectiveForRole: (("account") | ("platform") | ("default")) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR") | ("INVALID_CURSOR")>;
  };
  "ai.usage.limitCheck.get": {
    input: Record<string, never>;
    output: { id: string; exceeded: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "ai.usage.summary.get": {
    input: { limit?: number | undefined; };
    output: { id: string; totalRequests: number; successfulRequests: number; failedRequests: number; successRate: number; totalTokens: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type AiOperationId = keyof AiContractMap;

export const aiOperationIds = [
  "ai.credits.summary.get",
  "ai.models.get",
  "ai.models.list",
  "ai.usage.limitCheck.get",
  "ai.usage.summary.get",
] as const satisfies readonly AiOperationId[];

export const aiOperationMetadata: Readonly<Record<AiOperationId, PublicApiOperationMetadata>> = {
  "ai.credits.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "aiCreditsSummaryGet",
    contractUri: "moreflow://operations/ai.credits.summary.get/contract",
    outputSchemaUri: "moreflow://operations/ai.credits.summary.get/output-schema",
    errors: declaredErrors("ai.credits.summary.get", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "ai.models.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "aiModelsGet",
    contractUri: "moreflow://operations/ai.models.get/contract",
    outputSchemaUri: "moreflow://operations/ai.models.get/output-schema",
    errors: declaredErrors("ai.models.get", [0,1,2,3,4,5,6,7,8,9,10,11,36])
  },
  "ai.models.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "aiModelsList",
    contractUri: "moreflow://operations/ai.models.list/contract",
    outputSchemaUri: "moreflow://operations/ai.models.list/output-schema",
    errors: declaredErrors("ai.models.list", [0,1,3,4,5,6,7,8,9,10,11,37,19])
  },
  "ai.usage.limitCheck.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "aiUsageLimitCheckGet",
    contractUri: "moreflow://operations/ai.usage.limitCheck.get/contract",
    outputSchemaUri: "moreflow://operations/ai.usage.limitCheck.get/output-schema",
    errors: declaredErrors("ai.usage.limitCheck.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "ai.usage.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "aiUsageSummaryGet",
    contractUri: "moreflow://operations/ai.usage.summary.get/contract",
    outputSchemaUri: "moreflow://operations/ai.usage.summary.get/output-schema",
    errors: declaredErrors("ai.usage.summary.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
};

export interface AiModuleClient {
  /**
   * Credits Summary Get.
   *
   * Returns the euro usage of the allowance period, a per-feature breakdown with the included share,
   * and a page of billable AI calls marked as included or charged. Page with recordsLimit (up to
   * 100) and calls.nextCursor as cursor. capabilities.canTopUpAiUsage says whether the caller may
   * top up AI usage in the moreflow web app; omit period for the current allowance period.
   *
   * Operation `ai.credits.summary.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `ai.credits.summary.get`.
   *
   * @example Current period summary
   * ```ts
   * await moreflow.aiCreditsSummaryGet({
   *   recordsLimit: 25
   * });
   * ```
   *
   * @example October 2026 summary
   * ```ts
   * await moreflow.aiCreditsSummaryGet({
   *   period: {
   *     start: "2026-10-01T00:00:00Z",
   *     end: "2026-11-01T00:00:00Z"
   *   },
   *   recordsLimit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  aiCreditsSummaryGet(
    input?: AiContractMap["ai.credits.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AiContractMap["ai.credits.summary.get"]['output']>;

  /**
   * Returns the full entry for a modelId from ai.models.list. Media models carry aspect ratios,
   * resolutions, durations, reference slots and limits under media. Prices are customer prices in
   * EUR per unit. Unknown ids return AI_MODEL_NOT_FOUND with a recovery to ai.models.list.
   *
   * Operation `ai.models.get` (query, stable, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `AI_MODEL_NOT_FOUND`: No AI model has this id in the catalog. Recovery: `ai.models.list`.
   *
   * @example Describe the pro Seedance video model
   * ```ts
   * await moreflow.aiModelsGet({
   *   modelId: "dreamina-seedance-2-5-260628"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  aiModelsGet(
    input: AiContractMap["ai.models.get"]['input'],
    options?: RequestOptions
  ): Promise<AiContractMap["ai.models.get"]['output']>;

  /**
   * Returns model summaries only. Filter by modality, provider, lifecycle (active or preview) or
   * role, which keeps only models the role may use. With a role, the result also names the model
   * that role runs now (role.effectiveModelId) and whether a platform override or the code default
   * chooses it. With a role, each item also carries fitWarnings: advisory reasons the model may suit
   * the role poorly (always_reasons, slower, expensive), empty when it fits. Call ai.models.get with
   * a modelId for capabilities and customer prices. Read-only.
   *
   * Operation `ai.models.list` (query, stable, contract v2).
   * Cursor-paginated: `iterate("ai.models.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `ai.models.list`.
   *
   * @example List video models
   * ```ts
   * await moreflow.aiModelsList({
   *   modality: "video"
   * });
   * ```
   *
   * @example List models eligible for the studio video pro role
   * ```ts
   * await moreflow.aiModelsList({
   *   role: "studio.video.pro"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  aiModelsList(
    input?: AiContractMap["ai.models.list"]['input'],
    options?: RequestOptions
  ): Promise<AiContractMap["ai.models.list"]['output']>;

  /**
   * Usage Limit Check Get.
   *
   * Returns whether the account has an AI usage limit, whether used euros have reached the allowance
   * including top-ups, the amounts in micro-euros, and the auto-top-up outlook. Omit period for the
   * current allowance period. Requires account membership; call ai.credits.summary.get for the
   * per-feature breakdown.
   *
   * Operation `ai.usage.limitCheck.get` (query, beta, contract v1).
   *
   * @example Check the current period
   * ```ts
   * await moreflow.aiUsageLimitCheckGet({});
   * ```
   *
   * @example Check November 2026
   * ```ts
   * await moreflow.aiUsageLimitCheckGet({
   *   period: {
   *     start: "2026-11-01T00:00:00Z",
   *     end: "2026-12-01T00:00:00Z"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  aiUsageLimitCheckGet(
    input?: AiContractMap["ai.usage.limitCheck.get"]['input'],
    options?: RequestOptions
  ): Promise<AiContractMap["ai.usage.limitCheck.get"]['output']>;

  /**
   * Usage Summary Get.
   *
   * Returns request counts, success rate, token totals, provider cost and euro charge, plus up to
   * limit (max 500) raw usage records for the period, which defaults to the current calendar month.
   * Requires account membership. For the included allowance and charged amounts per feature call
   * ai.credits.summary.get.
   *
   * Operation `ai.usage.summary.get` (query, beta, contract v1).
   *
   * @example This month
   * ```ts
   * await moreflow.aiUsageSummaryGet({});
   * ```
   *
   * @example Last 200 calls in October 2026
   * ```ts
   * await moreflow.aiUsageSummaryGet({
   *   period: {
   *     start: "2026-10-01T00:00:00Z",
   *     end: "2026-11-01T00:00:00Z"
   *   },
   *   limit: 200
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  aiUsageSummaryGet(
    input?: AiContractMap["ai.usage.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AiContractMap["ai.usage.summary.get"]['output']>;
}

export const aiMethodEntries: ReadonlyArray<readonly [method: string, operationId: AiOperationId]> = [
  ["aiCreditsSummaryGet", "ai.credits.summary.get"],
  ["aiModelsGet", "ai.models.get"],
  ["aiModelsList", "ai.models.list"],
  ["aiUsageLimitCheckGet", "ai.usage.limitCheck.get"],
  ["aiUsageSummaryGet", "ai.usage.summary.get"],
];

export function createAiModuleClient(invoker: OperationInvoker): AiModuleClient {
  return {
    aiCreditsSummaryGet(input = {}, options) {
      return invoker.invokeOperation("ai.credits.summary.get", input, options) as Promise<AiContractMap["ai.credits.summary.get"]['output']>;
    },
    aiModelsGet(input, options) {
      return invoker.invokeOperation("ai.models.get", input, options) as Promise<AiContractMap["ai.models.get"]['output']>;
    },
    aiModelsList(input = {}, options) {
      return invoker.invokeOperation("ai.models.list", input, options) as Promise<AiContractMap["ai.models.list"]['output']>;
    },
    aiUsageLimitCheckGet(input = {}, options) {
      return invoker.invokeOperation("ai.usage.limitCheck.get", input, options) as Promise<AiContractMap["ai.usage.limitCheck.get"]['output']>;
    },
    aiUsageSummaryGet(input = {}, options) {
      return invoker.invokeOperation("ai.usage.summary.get", input, options) as Promise<AiContractMap["ai.usage.summary.get"]['output']>;
    },
  };
}
