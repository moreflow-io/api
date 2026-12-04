/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, ClientsBatchDeleteOutputCustomFields, ClientsCreateInputCustomFields, ClientsFollowUpsCompleteOutput, ClientsListInputFilters, DealsArchiveOutput, DealsArchiveOutputTouch, DealsPipelinesCreateOutput } from '../shared-types.generated.js';

export type DealsContractMap = {
  "deals.archive": {
    input: { dealId: string; expectedVersion: number; } & { confirm?: true | undefined; };
    output: DealsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND") | ("VERSION_CONFLICT")>;
  };
  "deals.batchUpdate": {
    input: ({ action: "move_stage"; deals: Array<{ dealId: string; expectedVersion: number; }>; stageId: string; pipelineId?: string | undefined; }) | ({ action: "set_owner"; deals: Array<{ dealId: string; expectedVersion: number; }>; ownerUserId: (string) | (null); }) | ({ action: "set_outcome"; deals: Array<{ dealId: string; expectedVersion: number; }>; outcome: ("won") | ("lost"); lostReasonCode?: ("no_budget") | ("no_need") | ("bad_timing") | ("went_with_competitor") | ("unresponsive") | ("not_decision_maker") | ("price") | ("other") | undefined; lostReasonText?: (string) | (null) | undefined; }) | ({ action: "archive"; deals: Array<{ dealId: string; expectedVersion: number; }>; }) | ({ action: "unarchive"; deals: Array<{ dealId: string; expectedVersion: number; }>; }) & { confirm?: true | undefined; };
    output: { items: Array<({ dealId: string; status: "succeeded"; deal: DealsArchiveOutput; }) | ({ dealId: string; status: "failed"; error: { code: string; message: string; statusCode: (number) | (null); reason: (string) | (null); context: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); recoverability: (("caller_action") | ("retryable") | ("operator_action") | ("not_recoverable")) | (null); details: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); request: ({ requestId: string; traceId: string; }) | (null); diagnostics: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); }; })>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND") | ("VERSION_CONFLICT") | ("DEAL_ARCHIVED") | ("DEAL_NOT_OPEN") | ("STAGE_NOT_IN_PIPELINE") | ("OWNER_NOT_MEMBER") | ("DEAL_ALREADY_OPEN") | ("DEAL_OUTCOME_UNCHANGED") | ("LOST_REASON_REQUIRED") | ("LOST_REASON_TEXT_TOO_LONG") | ("FORBIDDEN")>;
  };
  "deals.comments.create": {
    input: { dealId: string; body: string; mentionedUserIds?: Array<string> | undefined; };
    output: { id: string; dealId: string; body: string; mentionedUserIds: Array<string>; author: ({ id: string; displayName: string; }) | (null); editedAt: (string) | (null); createdAt: string; updatedAt: string; capabilities: { canEdit: boolean; canDelete: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND") | ("MENTION_NOT_MEMBER")>;
  };
  "deals.comments.delete": {
    input: { commentId: string; } & { confirm?: true | undefined; };
    output: { id: string; dealId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_COMMENT_NOT_FOUND") | ("FORBIDDEN")>;
  };
  "deals.comments.list": {
    input: { dealId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; dealId: string; body: string; mentionedUserIds: Array<string>; author: ({ id: string; displayName: string; }) | (null); editedAt: (string) | (null); createdAt: string; updatedAt: string; capabilities: { canEdit: boolean; canDelete: boolean; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "deals.comments.update": {
    input: { commentId: string; body: string; mentionedUserIds?: Array<string> | undefined; };
    output: { id: string; dealId: string; body: string; mentionedUserIds: Array<string>; author: ({ id: string; displayName: string; }) | (null); editedAt: (string) | (null); createdAt: string; updatedAt: string; capabilities: { canEdit: boolean; canDelete: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_COMMENT_NOT_FOUND") | ("MENTION_NOT_MEMBER") | ("FORBIDDEN")>;
  };
  "deals.create": {
    input: { title: string; clientId: ApiClientId; pipelineId?: string | undefined; stageId?: string | undefined; description?: string | undefined; amountCents?: (number) | (null) | undefined; currency?: string | undefined; expectedCloseDate?: (string) | (null) | undefined; ownerUserId?: (string) | (null) | undefined; customFields?: Array<ClientsCreateInputCustomFields> | undefined; sourceTouchpointId?: string | undefined; };
    output: DealsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("OWNER_NOT_MEMBER") | ("PIPELINE_NOT_FOUND") | ("STAGE_NOT_IN_PIPELINE") | ("CLIENT_NOT_FOUND") | ("INVALID_STATE")>;
  };
  "deals.forecast.get": {
    input: { pipelineId?: string | undefined; owner?: ("me") | ("unassigned") | (Array<string>) | undefined; fromMonth?: string | undefined; months?: number | undefined; };
    output: { id: "forecast"; months: Array<{ month: string; byCurrency: Array<{ currency: string; openAmountCents: number; weightedAmountCents: number; wonAmountCents: number; }>; }>; undated: Array<{ currency: string; openAmountCents: number; weightedAmountCents: number; }>; overdue: Array<{ currency: string; openAmountCents: number; weightedAmountCents: number; }>; winRate: { won: number; lost: number; rate: (number) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR")>;
  };
  "deals.get": {
    input: { dealId: string; };
    output: { id: string; title: string; description: (string) | (null); status: ("open") | ("won") | ("lost"); lostReasonCode: (("no_budget") | ("no_need") | ("bad_timing") | ("went_with_competitor") | ("unresponsive") | ("not_decision_maker") | ("price") | ("other")) | (null); lostReasonText: (string) | (null); amountCents: (number) | (null); currency: string; expectedCloseDate: (string) | (null); closedAt: (string) | (null); stageEnteredAt: string; version: number; pipelineId: string; stageId: string; clientId: (ApiClientId) | (null); ownerUserId: (string) | (null); stage: { id: string; name: string; probability: number; }; client: ({ id: string; displayName: string; }) | (null); owner: ({ id: string; displayName: string; }) | (null); ownerName: (string) | (null); archivedAt: (string) | (null); createdAt: string; updatedAt: string; nextStep: ({ followUpId: string; dueAt: string; title: string; }) | (null); workCounts: ({ notes: number; openFollowUps: number; comments: number; }) | (null); customFields: Array<ClientsBatchDeleteOutputCustomFields>; source: ({ status: ("credited") | ("untracked") | ("manual"); touchpointId: (string) | (null); touch: (DealsArchiveOutputTouch) | (null); }) | (null); capabilities: { canEdit: boolean; canMove: boolean; canChangeOutcome: boolean; canChangeOwner: boolean; canArchive: boolean; canComment: boolean; }; firstTouch: ({ touchpointId: string; touch: DealsArchiveOutputTouch; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND")>;
  };
  "deals.list": {
    input: { pipelineId?: string | undefined; stageIds?: Array<string> | undefined; statuses?: Array<("open") | ("won") | ("lost")> | undefined; owner?: ("me") | ("unassigned") | (Array<string>) | undefined; clientId?: ApiClientId | undefined; filters?: Array<ClientsListInputFilters> | undefined; expectedCloseStartDate?: string | undefined; expectedCloseEndDate?: string | undefined; attention?: ("overdue_close") | ("stale_stage") | ("unassigned") | undefined; withoutNextStep?: boolean | undefined; inactiveForDays?: number | undefined; query?: string | undefined; includeArchived?: boolean | undefined; orderBy?: (("updatedAt asc") | ("updatedAt desc") | ("createdAt asc") | ("createdAt desc") | ("expectedCloseDate asc") | ("expectedCloseDate desc") | ("amountCents asc") | ("amountCents desc") | ("title asc") | ("title desc")) | (string) | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<DealsArchiveOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("VALIDATION_ERROR")>;
  };
  "deals.outcome.update": {
    input: { dealId: string; expectedVersion: number; outcome: ("open") | ("won") | ("lost"); lostReasonCode?: ("no_budget") | ("no_need") | ("bad_timing") | ("went_with_competitor") | ("unresponsive") | ("not_decision_maker") | ("price") | ("other") | undefined; lostReasonText?: (string) | (null) | undefined; };
    output: DealsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND") | ("VERSION_CONFLICT") | ("DEAL_ARCHIVED") | ("LOST_REASON_REQUIRED") | ("LOST_REASON_TEXT_TOO_LONG") | ("DEAL_ALREADY_OPEN") | ("DEAL_OUTCOME_UNCHANGED")>;
  };
  "deals.pipelines.create": {
    input: { name: string; stages: Array<{ name: string; probability: number; }>; };
    output: DealsPipelinesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PIPELINE_NAME_TAKEN") | ("STAGE_NAME_TAKEN")>;
  };
  "deals.pipelines.delete": {
    input: { pipelineId: string; moveDealsToStageId?: string | undefined; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PIPELINE_NOT_FOUND") | ("PIPELINE_IS_DEFAULT") | ("PIPELINE_HAS_DEALS") | ("REPLACEMENT_STAGE_INVALID")>;
  };
  "deals.pipelines.get": {
    input: { pipelineId: string; };
    output: DealsPipelinesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PIPELINE_NOT_FOUND")>;
  };
  "deals.pipelines.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ createdAt: string; updatedAt: string; id: string; name: string; default: boolean; position: number; capabilities: { canManage: boolean; }; stages: Array<{ createdAt: string; updatedAt: string; pipelineId: string; id: string; name: string; position: number; probability: number; won: boolean; lost: boolean; }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "deals.pipelines.stages.create": {
    input: { pipelineId: string; name: string; probability: number; position?: number | undefined; };
    output: { createdAt: string; updatedAt: string; pipelineId: string; id: string; name: string; position: number; probability: number; won: boolean; lost: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PIPELINE_NOT_FOUND") | ("STAGE_NAME_TAKEN") | ("STAGE_ORDER_MISMATCH")>;
  };
  "deals.pipelines.stages.delete": {
    input: { pipelineId: string; stageId: string; moveDealsToStageId?: string | undefined; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STAGE_NOT_FOUND") | ("LAST_OPEN_STAGE") | ("STAGE_HAS_DEALS") | ("REPLACEMENT_STAGE_INVALID")>;
  };
  "deals.pipelines.stages.update": {
    input: { pipelineId: string; stageId: string; name?: string | undefined; probability?: number | undefined; };
    output: { createdAt: string; updatedAt: string; pipelineId: string; id: string; name: string; position: number; probability: number; won: boolean; lost: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("STAGE_NOT_FOUND") | ("STAGE_NAME_TAKEN")>;
  };
  "deals.pipelines.update": {
    input: { pipelineId: string; name?: string | undefined; default?: true | undefined; stageOrder?: Array<string> | undefined; };
    output: DealsPipelinesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PIPELINE_NOT_FOUND") | ("PIPELINE_NAME_TAKEN") | ("STAGE_ORDER_MISMATCH")>;
  };
  "deals.revenue.get": {
    input: { dealId: string; recordsLimit?: number | undefined; };
    output: { id: string; dealId: string; totals: Array<{ currency: string; signedNetCents: number; signedGrossCents: number; signedRecordCount: number; collectedCents: number; refundedCents: number; collectedPaymentCount: number; }>; contracts: { items: Array<{ id: string; title: string; status: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired"); currency: string; totalNetCents: number; totalGrossCents: number; signedAt: (string) | (null); createdAt: string; }>; truncated: boolean; }; offers: { items: Array<{ id: string; title: string; status: ("draft") | ("sent") | ("viewed") | ("accepted") | ("declined") | ("expired") | ("cancelled"); currency: string; totalNetCents: number; totalGrossCents: number; acceptedAt: (string) | (null); generatedContractId: (string) | (null); createdAt: string; }>; truncated: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND")>;
  };
  "deals.settings.get": {
    input: Record<string, never>;
    output: { id: "settings"; defaultPipelineId: (string) | (null); pipelineCount: number; capabilities: { canManageSettings: boolean; canManagePipelines: boolean; canCreateDeals: boolean; canManageAllDeals: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "deals.sourceReport.get": {
    input: { startAt: string; endAt: string; model?: ("deal_touch") | ("first_touch") | undefined; groupBy?: ("channel") | ("campaign") | undefined; channel?: string | undefined; currency?: string | undefined; drillDown?: { key: (string) | (null); } | undefined; };
    output: { id: "source_report"; model: ("deal_touch") | ("first_touch"); groupBy: ("channel") | ("campaign"); currency: string; window: { startAt: string; endAt: string; }; spendDays: { startDate: string; endDate: string; }; rows: Array<{ currency: string; dealsCreated: number; wonDeals: number; wonValueCents: number; openPipelineCents: number; collectedRevenueCents: number; spendCents: (number) | (null); costPerWonDealCents: (number) | (null); roas: (number) | (null); wonValueRoas: (number) | (null); key: (string) | (null); untracked: boolean; channel: (string) | (null); campaign: ({ key: string; id: (string) | (null); name: (string) | (null); }) | (null); }>; totals: { currency: string; dealsCreated: number; wonDeals: number; wonValueCents: number; openPipelineCents: number; collectedRevenueCents: number; spendCents: (number) | (null); costPerWonDealCents: (number) | (null); roas: (number) | (null); wonValueRoas: (number) | (null); }; coverage: { creditedDeals: number; totalDeals: number; percent: (number) | (null); }; otherCurrencies: Array<{ currency: string; wonValueCents: number; openPipelineCents: number; collectedRevenueCents: number; }>; truncated: boolean; drillDown: ({ key: (string) | (null); items: Array<{ dealId: string; title: string; clientId: (ApiClientId) | (null); status: ("open") | ("won") | ("lost"); amountCents: (number) | (null); currency: string; createdAt: string; closedAt: (string) | (null); createdInWindow: boolean; wonInWindow: boolean; collectedRevenueCents: number; touch: ({ touchpointId: (string) | (null); occurredAt: string; channel: (string) | (null); campaignId: (string) | (null); campaignName: (string) | (null); }) | (null); }>; truncated: boolean; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("VALIDATION_ERROR")>;
  };
  "deals.stage.update": {
    input: { dealId: string; expectedVersion: number; stageId: string; pipelineId?: string | undefined; };
    output: DealsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND") | ("VERSION_CONFLICT") | ("DEAL_ARCHIVED") | ("STAGE_NOT_IN_PIPELINE") | ("DEAL_NOT_OPEN")>;
  };
  "deals.summary.get": {
    input: { pipelineId?: string | undefined; owner?: ("me") | ("unassigned") | (Array<string>) | undefined; };
    output: { id: "summary"; pipelineId: (string) | (null); stages: Array<{ stageId: string; name: string; probability: number; count: number; byCurrency: Array<{ currency: string; openAmountCents: number; weightedAmountCents: number; }>; }>; totals: { count: number; byCurrency: Array<{ currency: string; openAmountCents: number; weightedAmountCents: number; }>; }; winRate: { won: number; lost: number; rate: (number) | (null); }; staleCount: number; overdueCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("VALIDATION_ERROR")>;
  };
  "deals.unarchive": {
    input: { dealId: string; expectedVersion: number; } & { confirm?: true | undefined; };
    output: DealsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND") | ("VERSION_CONFLICT")>;
  };
  "deals.update": {
    input: { dealId: string; expectedVersion: number; title?: string | undefined; description?: (string) | (null) | undefined; amountCents?: (number) | (null) | undefined; currency?: string | undefined; expectedCloseDate?: (string) | (null) | undefined; clientId?: ApiClientId | undefined; customFields?: Array<ClientsCreateInputCustomFields> | undefined; ownerUserId?: (string) | (null) | undefined; sourceTouchpointId?: (string) | (null) | undefined; };
    output: DealsArchiveOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND") | ("VERSION_CONFLICT") | ("DEAL_ARCHIVED") | ("CLIENT_NOT_FOUND") | ("OWNER_NOT_MEMBER") | ("DEAL_HAS_NO_CLIENT") | ("FORBIDDEN")>;
  };
  "deals.workItems.get": {
    input: { dealId: string; notesLimit?: number | undefined; };
    output: { id: string; deal: DealsArchiveOutput; nextStep: (ClientsFollowUpsCompleteOutput) | (null); followUps: Array<ClientsFollowUpsCompleteOutput>; notes: { items: Array<{ id: string; clientId: ApiClientId; dealId: (string) | (null); title: (string) | (null); contentPreview: (string) | (null); importedAuthor: (string) | (null); sourceProvider: (string) | (null); noteType: string; pinnedAt: (string) | (null); mentionedUserIds: Array<string>; editedByUserIds: Array<string>; createdAt: string; updatedAt: string; deletedAt: (string) | (null); pinned: boolean; draft: boolean; deleted: boolean; }>; totalCount: number; truncated: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEAL_NOT_FOUND")>;
  };
};

export type DealsOperationId = keyof DealsContractMap;

export const dealsOperationIds = [
  "deals.archive",
  "deals.batchUpdate",
  "deals.comments.create",
  "deals.comments.delete",
  "deals.comments.list",
  "deals.comments.update",
  "deals.create",
  "deals.forecast.get",
  "deals.get",
  "deals.list",
  "deals.outcome.update",
  "deals.pipelines.create",
  "deals.pipelines.delete",
  "deals.pipelines.get",
  "deals.pipelines.list",
  "deals.pipelines.stages.create",
  "deals.pipelines.stages.delete",
  "deals.pipelines.stages.update",
  "deals.pipelines.update",
  "deals.revenue.get",
  "deals.settings.get",
  "deals.sourceReport.get",
  "deals.stage.update",
  "deals.summary.get",
  "deals.unarchive",
  "deals.update",
  "deals.workItems.get",
] as const satisfies readonly DealsOperationId[];

export const dealsOperationMetadata: Readonly<Record<DealsOperationId, PublicApiOperationMetadata>> = {
  "deals.archive": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsArchive",
    contractUri: "moreflow://operations/deals.archive/contract",
    outputSchemaUri: "moreflow://operations/deals.archive/output-schema",
    errors: declaredErrors("deals.archive", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,456,457])
  },
  "deals.batchUpdate": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsBatchUpdate",
    contractUri: "moreflow://operations/deals.batchUpdate/contract",
    outputSchemaUri: "moreflow://operations/deals.batchUpdate/output-schema",
    errors: declaredErrors("deals.batchUpdate", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,427,458,459,460,461,462,463,464,465,466,467])
  },
  "deals.comments.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsCommentsCreate",
    contractUri: "moreflow://operations/deals.comments.create/contract",
    outputSchemaUri: "moreflow://operations/deals.comments.create/output-schema",
    errors: declaredErrors("deals.comments.create", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,427,468])
  },
  "deals.comments.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsCommentsDelete",
    contractUri: "moreflow://operations/deals.comments.delete/contract",
    outputSchemaUri: "moreflow://operations/deals.comments.delete/output-schema",
    errors: declaredErrors("deals.comments.delete", [0,2,3,12,4,5,6,13,14,7,8,9,10,11,469,470])
  },
  "deals.comments.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "dealsCommentsList",
    contractUri: "moreflow://operations/deals.comments.list/contract",
    outputSchemaUri: "moreflow://operations/deals.comments.list/output-schema",
    errors: declaredErrors("deals.comments.list", [0,1,2,3,4,5,6,7,8,9,10,11,427,471])
  },
  "deals.comments.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsCommentsUpdate",
    contractUri: "moreflow://operations/deals.comments.update/contract",
    outputSchemaUri: "moreflow://operations/deals.comments.update/output-schema",
    errors: declaredErrors("deals.comments.update", [0,2,3,4,5,6,13,14,7,8,9,10,11,469,468,470])
  },
  "deals.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsCreate",
    contractUri: "moreflow://operations/deals.create/contract",
    outputSchemaUri: "moreflow://operations/deals.create/output-schema",
    errors: declaredErrors("deals.create", [0,1,2,3,4,5,6,14,7,8,9,10,11,472,473,474,475,476])
  },
  "deals.forecast.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dealsForecastGet",
    contractUri: "moreflow://operations/deals.forecast.get/contract",
    outputSchemaUri: "moreflow://operations/deals.forecast.get/output-schema",
    errors: declaredErrors("deals.forecast.get", [0,1,4,5,6,7,8,9,10,11,477,478])
  },
  "deals.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dealsGet",
    contractUri: "moreflow://operations/deals.get/contract",
    outputSchemaUri: "moreflow://operations/deals.get/output-schema",
    errors: declaredErrors("deals.get", [0,1,2,3,4,5,6,7,8,9,10,11,456])
  },
  "deals.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "dealsList",
    contractUri: "moreflow://operations/deals.list/contract",
    outputSchemaUri: "moreflow://operations/deals.list/output-schema",
    errors: declaredErrors("deals.list", [0,1,3,4,5,6,7,8,9,10,11,479,478])
  },
  "deals.outcome.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsOutcomeUpdate",
    contractUri: "moreflow://operations/deals.outcome.update/contract",
    outputSchemaUri: "moreflow://operations/deals.outcome.update/output-schema",
    errors: declaredErrors("deals.outcome.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,456,457,480,481,482,483,464])
  },
  "deals.pipelines.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsPipelinesCreate",
    contractUri: "moreflow://operations/deals.pipelines.create/contract",
    outputSchemaUri: "moreflow://operations/deals.pipelines.create/output-schema",
    errors: declaredErrors("deals.pipelines.create", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,484,485])
  },
  "deals.pipelines.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsPipelinesDelete",
    contractUri: "moreflow://operations/deals.pipelines.delete/contract",
    outputSchemaUri: "moreflow://operations/deals.pipelines.delete/output-schema",
    errors: declaredErrors("deals.pipelines.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,473,486,487,488])
  },
  "deals.pipelines.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dealsPipelinesGet",
    contractUri: "moreflow://operations/deals.pipelines.get/contract",
    outputSchemaUri: "moreflow://operations/deals.pipelines.get/output-schema",
    errors: declaredErrors("deals.pipelines.get", [0,1,2,3,4,5,6,7,8,9,10,11,473])
  },
  "deals.pipelines.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "dealsPipelinesList",
    contractUri: "moreflow://operations/deals.pipelines.list/contract",
    outputSchemaUri: "moreflow://operations/deals.pipelines.list/output-schema",
    errors: declaredErrors("deals.pipelines.list", [0,1,2,3,4,5,6,7,8,9,10,11,489])
  },
  "deals.pipelines.stages.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsPipelinesStagesCreate",
    contractUri: "moreflow://operations/deals.pipelines.stages.create/contract",
    outputSchemaUri: "moreflow://operations/deals.pipelines.stages.create/output-schema",
    errors: declaredErrors("deals.pipelines.stages.create", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,473,490,491])
  },
  "deals.pipelines.stages.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsPipelinesStagesDelete",
    contractUri: "moreflow://operations/deals.pipelines.stages.delete/contract",
    outputSchemaUri: "moreflow://operations/deals.pipelines.stages.delete/output-schema",
    errors: declaredErrors("deals.pipelines.stages.delete", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,492,493,494,495])
  },
  "deals.pipelines.stages.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsPipelinesStagesUpdate",
    contractUri: "moreflow://operations/deals.pipelines.stages.update/contract",
    outputSchemaUri: "moreflow://operations/deals.pipelines.stages.update/output-schema",
    errors: declaredErrors("deals.pipelines.stages.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,496,497])
  },
  "deals.pipelines.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsPipelinesUpdate",
    contractUri: "moreflow://operations/deals.pipelines.update/contract",
    outputSchemaUri: "moreflow://operations/deals.pipelines.update/output-schema",
    errors: declaredErrors("deals.pipelines.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,473,498,499])
  },
  "deals.revenue.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dealsRevenueGet",
    contractUri: "moreflow://operations/deals.revenue.get/contract",
    outputSchemaUri: "moreflow://operations/deals.revenue.get/output-schema",
    errors: declaredErrors("deals.revenue.get", [0,1,2,3,4,5,6,7,8,9,10,11,427])
  },
  "deals.settings.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dealsSettingsGet",
    contractUri: "moreflow://operations/deals.settings.get/contract",
    outputSchemaUri: "moreflow://operations/deals.settings.get/output-schema",
    errors: declaredErrors("deals.settings.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "deals.sourceReport.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dealsSourceReportGet",
    contractUri: "moreflow://operations/deals.sourceReport.get/contract",
    outputSchemaUri: "moreflow://operations/deals.sourceReport.get/output-schema",
    errors: declaredErrors("deals.sourceReport.get", [0,1,3,4,5,6,7,8,9,10,11,500])
  },
  "deals.stage.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsStageUpdate",
    contractUri: "moreflow://operations/deals.stage.update/contract",
    outputSchemaUri: "moreflow://operations/deals.stage.update/output-schema",
    errors: declaredErrors("deals.stage.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,456,457,480,474,501])
  },
  "deals.summary.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dealsSummaryGet",
    contractUri: "moreflow://operations/deals.summary.get/contract",
    outputSchemaUri: "moreflow://operations/deals.summary.get/output-schema",
    errors: declaredErrors("deals.summary.get", [0,1,4,5,6,7,8,9,10,11,477,478])
  },
  "deals.unarchive": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsUnarchive",
    contractUri: "moreflow://operations/deals.unarchive/contract",
    outputSchemaUri: "moreflow://operations/deals.unarchive/output-schema",
    errors: declaredErrors("deals.unarchive", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,456,457])
  },
  "deals.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "dealsUpdate",
    contractUri: "moreflow://operations/deals.update/contract",
    outputSchemaUri: "moreflow://operations/deals.update/output-schema",
    errors: declaredErrors("deals.update", [0,2,3,4,5,6,13,14,7,8,9,10,11,456,457,480,502,472,503,504])
  },
  "deals.workItems.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "dealsWorkItemsGet",
    contractUri: "moreflow://operations/deals.workItems.get/contract",
    outputSchemaUri: "moreflow://operations/deals.workItems.get/output-schema",
    errors: declaredErrors("deals.workItems.get", [0,1,2,3,4,5,6,7,8,9,10,11,427])
  },
};

export interface DealsModuleClient {
  /**
   * Archive deal.
   *
   * Hides a deal from default lists. Archiving is a soft delete: the deal keeps its stage, status
   * and history and deals.unarchive restores it. Archiving an archived deal returns it unchanged.
   * expectedVersion must match the current deal version. Requires the deal archive capability.
   *
   * Operation `deals.archive` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `DEAL_NOT_FOUND`: The deal does not exist in the credential account. Recovery: `deals.list`.
   * - `VERSION_CONFLICT`: expectedVersion no longer matches the stored deal version. Recovery:
   *   `deals.get`.
   *
   * @example Archive a deal
   * ```ts
   * await moreflow.dealsArchive({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   expectedVersion: 4
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsArchive(
    input: DealsContractMap["deals.archive"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.archive"]['output']>;

  /**
   * Update deals in bulk.
   *
   * Applies one change, selected by action, to each listed deal. move_stage moves open deals to an
   * open stage (of another pipeline when pipelineId is given) with the rules of deals.stage.update.
   * set_owner sets the owner to an active member, or null to unassign, with the owner rules of
   * deals.update (change-owner capability; sales members may only claim unassigned deals or hand off
   * their own). set_outcome marks open deals won, or lost (lostReasonCode required, lostReasonText
   * optional) with the rules of deals.outcome.update. archive soft-deletes deals (they keep stage,
   * status and history) and unarchive restores them, with the rules of deals.archive and
   * deals.unarchive. Every deal is checked on its own (capability, archive state, expectedVersion);
   * deals that fail are reported in their outcome with the error code and recovery while the others
   * change. Succeeded outcomes carry the new version, so an unarchive that undoes an archive needs
   * no reread. Returns one outcome per requested deal in request order under items.
   *
   * Operation `deals.batchUpdate` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `DEAL_NOT_FOUND`: The deal does not exist in this account. Recovery: `deals.list`.
   * - `VERSION_CONFLICT`: The deal changed since it was read; reload it and retry with the current
   *   version. Recovery: `deals.get`.
   * - `DEAL_ARCHIVED`: The deal is archived and cannot be changed; restore it first. Recovery:
   *   `deals.unarchive`.
   * - `DEAL_NOT_OPEN`: Only open deals can be moved between stages. Recovery: `deals.outcome.update`.
   * - `STAGE_NOT_IN_PIPELINE`: The stage is not an open stage of the target pipeline. Recovery:
   *   `deals.pipelines.get`.
   * - `OWNER_NOT_MEMBER`: The owner must be an active member of the account. Recovery:
   *   `users.memberships.list`.
   * - `DEAL_ALREADY_OPEN`: The deal is already open. Recovery: `deals.get`.
   * - `DEAL_OUTCOME_UNCHANGED`: The deal already has the requested outcome. Recovery: `deals.get`.
   * - `LOST_REASON_REQUIRED`: Losing a deal requires an allowed lostReasonCode. Recovery:
   *   `deals.batchUpdate`.
   * - `LOST_REASON_TEXT_TOO_LONG`: The lostReasonText exceeds the maximum length. Recovery:
   *   `deals.batchUpdate`.
   *
   * @example Move two deals to the proposal stage
   * ```ts
   * await moreflow.dealsBatchUpdate({
   *   action: "move_stage",
   *   deals: [
   *     {
   *       dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *       expectedVersion: 3
   *     },
   *     {
   *       dealId: "6a1d3b2f-8c4e-4d9f-a0b1-2c3d4e5f6a7b",
   *       expectedVersion: 1
   *     }
   *   ],
   *   stageId: "40000000-0000-4000-8000-000000000002"
   * });
   * ```
   *
   * @example Hand two deals to a colleague
   * ```ts
   * await moreflow.dealsBatchUpdate({
   *   action: "set_owner",
   *   deals: [
   *     {
   *       dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *       expectedVersion: 3
   *     },
   *     {
   *       dealId: "6a1d3b2f-8c4e-4d9f-a0b1-2c3d4e5f6a7b",
   *       expectedVersion: 1
   *     }
   *   ],
   *   ownerUserId: "10000000-0000-4000-8000-000000000003"
   * });
   * ```
   *
   * @example Mark two deals lost for budget reasons
   * ```ts
   * await moreflow.dealsBatchUpdate({
   *   action: "set_outcome",
   *   deals: [
   *     {
   *       dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *       expectedVersion: 4
   *     },
   *     {
   *       dealId: "6a1d3b2f-8c4e-4d9f-a0b1-2c3d4e5f6a7b",
   *       expectedVersion: 2
   *     }
   *   ],
   *   outcome: "lost",
   *   lostReasonCode: "no_budget"
   * });
   * ```
   *
   * @example Archive two deals
   * ```ts
   * await moreflow.dealsBatchUpdate({
   *   action: "archive",
   *   deals: [
   *     {
   *       dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *       expectedVersion: 4
   *     },
   *     {
   *       dealId: "6a1d3b2f-8c4e-4d9f-a0b1-2c3d4e5f6a7b",
   *       expectedVersion: 2
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsBatchUpdate(
    input: DealsContractMap["deals.batchUpdate"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.batchUpdate"]['output']>;

  /**
   * Comment on deal.
   *
   * Adds a plain-text comment (1-5000 characters) to one deal. mentionedUserIds must be active
   * account members (MENTION_NOT_MEMBER otherwise); each mentioned member other than the author
   * receives a mention notification. Archived deals accept comments. DEAL_NOT_FOUND when the deal
   * does not exist in this account.
   *
   * Operation `deals.comments.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DEAL_NOT_FOUND`: The deal does not exist in this account. Recovery: `deals.list`.
   * - `MENTION_NOT_MEMBER`: A mentioned user is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   *
   * @example Ask a teammate to review the contract
   * ```ts
   * await moreflow.dealsCommentsCreate({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   body: "@Alex Smith can you review the contract draft before Friday?",
   *   mentionedUserIds: [
   *     "7d1e2f3a-4b5c-4d6e-8f9a-0b1c2d3e4f5a"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsCommentsCreate(
    input: DealsContractMap["deals.comments.create"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.comments.create"]['output']>;

  /**
   * Delete deal comment.
   *
   * Deletes one comment permanently. The author, owners and admins may delete (FORBIDDEN with
   * requiredCapability canDelete otherwise). DEAL_COMMENT_NOT_FOUND when it no longer exists.
   *
   * Operation `deals.comments.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `DEAL_COMMENT_NOT_FOUND`: The comment does not exist in this account or was deleted. Recovery:
   *   `deals.comments.list`.
   *
   * @example Remove a comment
   * ```ts
   * await moreflow.dealsCommentsDelete({
   *   commentId: "0b8e7d6c-5a4f-4e3d-9c2b-1a0f9e8d7c6b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsCommentsDelete(
    input: DealsContractMap["deals.comments.delete"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.comments.delete"]['output']>;

  /**
   * List deal comments.
   *
   * Returns the comments of one deal newest first with their author, mentioned user ids and the
   * caller capabilities per comment (canEdit, canDelete); whether the caller may comment is
   * capabilities.canComment of deals.get. Pass nextCursor as cursor for older comments.
   * DEAL_NOT_FOUND when the deal does not exist in this account.
   *
   * Operation `deals.comments.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("deals.comments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DEAL_NOT_FOUND`: The deal does not exist in this account. Recovery: `deals.list`.
   * - `INVALID_CURSOR`: The cursor is malformed. Recovery: `deals.comments.list`.
   *
   * @example Read the latest comments of a deal
   * ```ts
   * await moreflow.dealsCommentsList({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsCommentsList(
    input: DealsContractMap["deals.comments.list"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.comments.list"]['output']>;

  /**
   * Edit deal comment.
   *
   * Replaces body and, when given, mentionedUserIds of one comment (omitted keeps the stored
   * mentions) and marks it edited. Only the author may edit (FORBIDDEN with requiredCapability
   * canEdit otherwise). Members mentioned for the first time are notified; members already mentioned
   * are not notified again.
   *
   * Operation `deals.comments.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DEAL_COMMENT_NOT_FOUND`: The comment does not exist in this account or was deleted. Recovery:
   *   `deals.comments.list`.
   * - `MENTION_NOT_MEMBER`: A mentioned user is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   *
   * @example Fix a typo
   * ```ts
   * await moreflow.dealsCommentsUpdate({
   *   commentId: "0b8e7d6c-5a4f-4e3d-9c2b-1a0f9e8d7c6b",
   *   body: "Contract draft is attached in the files."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsCommentsUpdate(
    input: DealsContractMap["deals.comments.update"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.comments.update"]['output']>;

  /**
   * Create deal.
   *
   * Creates an open deal linked to an existing client of the account. The deal is credited to the
   * client’s latest touchpoint at or before its creation (source.status credited), or is untracked
   * without one; sourceTouchpointId names the touch explicitly (source.status manual) and must be a
   * touchpoint of the same client (otherwise NOT_FOUND or INVALID_ARGUMENT with context.reason
   * touchpoint_not_found or touchpoint_client_mismatch, pointing to clients.touchpoints.list).
   * pipelineId defaults to the default pipeline (else the first one) and stageId to its first open
   * stage. ownerUserId defaults to the owner of the client when the caller may assign it (an active
   * member), otherwise to the calling user for user actors and to unassigned for service actors.
   * Sales members may create deals only for themselves or unassigned. Retrying with the same
   * idempotency key returns the same deal without creating a duplicate. Returns the new deal.
   *
   * Operation `deals.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OWNER_NOT_MEMBER`: The requested owner is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   * - `PIPELINE_NOT_FOUND`: The selected pipeline does not exist, or the account has no pipeline.
   *   Recovery: `deals.pipelines.list`.
   * - `STAGE_NOT_IN_PIPELINE`: The selected stage is not an open stage of the target pipeline.
   *   Recovery: `deals.pipelines.get`.
   * - `CLIENT_NOT_FOUND`: The client is missing or archived in this account. Recovery: `clients.list`.
   *
   * @example Open a deal for a client in the default pipeline
   * ```ts
   * await moreflow.dealsCreate({
   *   title: "Website redesign",
   *   clientId: "3e9a6b1d-5c2f-4a8e-b7d4-9f0c1e2a3b4d",
   *   amountCents: 450000,
   *   currency: "EUR",
   *   expectedCloseDate: "2026-12-15"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsCreate(
    input: DealsContractMap["deals.create"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.create"]['output']>;

  /**
   * Read deal forecast.
   *
   * Returns 1 to 12 consecutive account-local months starting at fromMonth (default: the current
   * local month; months defaults to 6). Open deals bucket by expected close month with open and
   * weighted amounts; won deals bucket by the local month they closed in, with won amounts. Open
   * deals without an expected close date are reported as undated; open deals past their expected
   * close date are reported as overdue and are not counted in a month. Every figure is grouped by
   * currency and never summed across currencies. Archived deals are excluded.
   *
   * Operation `deals.forecast.get` (query, stable, contract v1).
   *
   * @example Six-month forecast from the current month
   * ```ts
   * await moreflow.dealsForecastGet({});
   * ```
   *
   * @example Twelve months from January 2027 for the calling user
   * ```ts
   * await moreflow.dealsForecastGet({
   *   fromMonth: "2027-01",
   *   months: 12,
   *   owner: "me"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsForecastGet(
    input?: DealsContractMap["deals.forecast.get"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.forecast.get"]['output']>;

  /**
   * Read deal.
   *
   * Returns one deal of the account, including archived deals, with stage, client and owner
   * summaries, the current version (required as expectedVersion by deals.update, deals.archive and
   * deals.unarchive), the caller capabilities, the credited source touch (source) and the
   * first-touch view (firstTouch: the client’s earliest touch at or before the deal’s creation).
   * DEAL_NOT_FOUND when the deal does not exist in this account.
   *
   * Operation `deals.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DEAL_NOT_FOUND`: The deal does not exist in the credential account. Recovery: `deals.list`.
   *
   * @example Read a deal
   * ```ts
   * await moreflow.dealsGet({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsGet(
    input: DealsContractMap["deals.get"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.get"]['output']>;

  /**
   * List deals.
   *
   * Returns deals of the authenticated account, each with its stage, client and owner summaries and
   * the caller capabilities (canEdit, canMove, canChangeOutcome, canChangeOwner, canArchive). Filter
   * by pipeline, stage, status, owner (me, unassigned, or user ids), client, expected close date
   * range, attention (overdue_close, stale_stage, unassigned), withoutNextStep (open deals with no
   * open follow-up linked to the deal that the caller can see), inactiveForDays (open deals with no
   * stage change, note, follow-up, message or call on the deal or its client for N days, 1 to 365),
   * or title search. Archived deals are excluded unless includeArchived is true. Pass nextCursor
   * back as cursor with the same filters and sort to get the next page; a cursor from a different
   * query fails with INVALID_CURSOR.
   *
   * Operation `deals.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("deals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or belongs to another filter/sort query. Recovery:
   *   `deals.list`.
   *
   * @example My open deals closing this month
   * ```ts
   * await moreflow.dealsList({
   *   owner: "me",
   *   statuses: [
   *     "open"
   *   ],
   *   expectedCloseStartDate: "2026-10-01",
   *   expectedCloseEndDate: "2026-10-31"
   * });
   * ```
   *
   * @example Unassigned deals needing attention
   * ```ts
   * await moreflow.dealsList({
   *   owner: "unassigned",
   *   attention: "unassigned",
   *   limit: 50
   * });
   * ```
   *
   * @example Open deals with no next step or no activity for 14 days
   * ```ts
   * await moreflow.dealsList({
   *   withoutNextStep: true,
   *   inactiveForDays: 14,
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsList(
    input?: DealsContractMap["deals.list"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.list"]['output']>;

  /**
   * Set deal outcome.
   *
   * Sets the outcome of one deal: won, lost (requires lostReasonCode, optional lostReasonText) or
   * open (reopens a won or lost deal). The deal keeps its last stage, so reopening returns it to
   * that stage. Win and loss set closedAt; reopening clears closedAt and the lost reason.
   * expectedVersion must match deals.get. Requires the outcome capability.
   *
   * Operation `deals.outcome.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DEAL_NOT_FOUND`: The deal does not exist in the credential account. Recovery: `deals.list`.
   * - `VERSION_CONFLICT`: expectedVersion no longer matches the stored deal version. Recovery:
   *   `deals.get`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before editing. Recovery: `deals.unarchive`.
   * - `LOST_REASON_REQUIRED`: A lost outcome requires an allowed lost reason. Recovery:
   *   `deals.outcome.update`.
   * - `LOST_REASON_TEXT_TOO_LONG`: The lost reason text exceeds the domain limit. Recovery:
   *   `deals.outcome.update`.
   * - `DEAL_ALREADY_OPEN`: The requested reopen targets an already open deal. Recovery: `deals.get`.
   * - `DEAL_OUTCOME_UNCHANGED`: The deal already has the requested outcome. Recovery: `deals.get`.
   *
   * @example Mark a deal as lost
   * ```ts
   * await moreflow.dealsOutcomeUpdate({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   expectedVersion: 4,
   *   outcome: "lost",
   *   lostReasonCode: "no_budget",
   *   lostReasonText: "Budget moved to next year."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsOutcomeUpdate(
    input: DealsContractMap["deals.outcome.update"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.outcome.update"]['output']>;

  /**
   * Create deal pipeline.
   *
   * Creates a pipeline with at least one stage. Stages are created in the given order with their win
   * probability (0-100); all of them are open. The new pipeline is not the default; change the
   * default pipeline in the moreflow web app settings. Pipeline and stage names are unique. Requires
   * the canManagePipelines capability.
   *
   * Operation `deals.pipelines.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PIPELINE_NAME_TAKEN`: A pipeline with the submitted name already exists. Recovery:
   *   `deals.pipelines.list`.
   * - `STAGE_NAME_TAKEN`: Initial stage names repeat within the request. Recovery:
   *   `deals.pipelines.create`.
   *
   * @example Create a partner pipeline
   * ```ts
   * await moreflow.dealsPipelinesCreate({
   *   name: "Partner sales",
   *   stages: [
   *     {
   *       name: "Lead",
   *       probability: 10
   *     },
   *     {
   *       name: "Demo booked",
   *       probability: 40
   *     },
   *     {
   *       name: "Contract",
   *       probability: 80
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsPipelinesCreate(
    input: DealsContractMap["deals.pipelines.create"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.pipelines.create"]['output']>;

  /**
   * Delete deal pipeline.
   *
   * Deletes a pipeline and its stages. Every deal in the pipeline (open, won, lost and archived)
   * must move: pass moveDealsToStageId with a stage of another pipeline; without it,
   * PIPELINE_HAS_DEALS reports referencingDealCount. Status, outcome and activity history are kept.
   * The default pipeline cannot be deleted (PIPELINE_IS_DEFAULT); make another pipeline the default
   * first. Requires the canManagePipelines capability.
   *
   * Operation `deals.pipelines.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `PIPELINE_NOT_FOUND`: The selected pipeline does not exist, or the account has no pipeline.
   *   Recovery: `deals.pipelines.list`.
   * - `PIPELINE_IS_DEFAULT`: The default pipeline must first be replaced. Recovery:
   *   `deals.pipelines.update`.
   * - `PIPELINE_HAS_DEALS`: Deals still reference the pipeline; a replacement stage is required.
   *   Recovery: `deals.pipelines.delete`.
   * - `REPLACEMENT_STAGE_INVALID`: The replacement stage is missing or in the deleted pipeline.
   *   Recovery: `deals.pipelines.list`.
   *
   * @example Delete a pipeline and move its deals into Sales
   * ```ts
   * await moreflow.dealsPipelinesDelete({
   *   pipelineId: "3a7e9c1b-4d2f-4e8a-9b6c-1f0e2d3c4b5a",
   *   moveDealsToStageId: "2c4e6a8b-0d1f-4b3a-9c5e-7f8a9b0c1d2e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsPipelinesDelete(
    input: DealsContractMap["deals.pipelines.delete"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.pipelines.delete"]['output']>;

  /**
   * Read deal pipeline.
   *
   * Returns a pipeline with its ordered stages and, for each stage, dealCount: every deal
   * referencing the stage, including won, lost and archived deals. Use dealCount to decide whether a
   * delete needs moveDealsToStageId. Read-only.
   *
   * Operation `deals.pipelines.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PIPELINE_NOT_FOUND`: The selected pipeline does not exist, or the account has no pipeline.
   *   Recovery: `deals.pipelines.list`.
   *
   * @example Read a pipeline before reordering its stages
   * ```ts
   * await moreflow.dealsPipelinesGet({
   *   pipelineId: "3a7e9c1b-4d2f-4e8a-9b6c-1f0e2d3c4b5a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsPipelinesGet(
    input: DealsContractMap["deals.pipelines.get"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.pipelines.get"]['output']>;

  /**
   * List deal pipelines.
   *
   * Returns every pipeline of the account ordered by position, each with its ordered stages (id,
   * name, position, probability, won, lost) and capabilities.canManage. The default pipeline has
   * default=true. Use the ids for deal operations; deals.pipelines.get adds per-stage deal counts.
   * Use nextCursor and limit to page through the ordered pipelines.
   *
   * Operation `deals.pipelines.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("deals.pipelines.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The pipeline cursor is malformed. Recovery: `deals.pipelines.list`.
   *
   * @example Show the pipelines for a deal board
   * ```ts
   * await moreflow.dealsPipelinesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsPipelinesList(
    input?: DealsContractMap["deals.pipelines.list"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.pipelines.list"]['output']>;

  /**
   * Create deal stage.
   *
   * Creates an open stage with a win probability (0-100) in the pipeline. Without position the stage
   * is appended; with position it is inserted at that zero-based index and the other stages shift.
   * Stage names are unique within the pipeline. Requires the canManagePipelines capability.
   *
   * Operation `deals.pipelines.stages.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PIPELINE_NOT_FOUND`: The selected pipeline does not exist, or the account has no pipeline.
   *   Recovery: `deals.pipelines.list`.
   * - `STAGE_NAME_TAKEN`: A stage with that name already exists in the pipeline. Recovery:
   *   `deals.pipelines.get`.
   * - `STAGE_ORDER_MISMATCH`: The pipeline's stages changed while the new stage was placed: the
   *   resulting order does not contain each current stage exactly once. Reload the pipeline and retry.
   *   Recovery: `deals.pipelines.get`.
   *
   * @example Add a proposal stage at 60 percent
   * ```ts
   * await moreflow.dealsPipelinesStagesCreate({
   *   pipelineId: "3a7e9c1b-4d2f-4e8a-9b6c-1f0e2d3c4b5a",
   *   name: "Proposal sent",
   *   probability: 60
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsPipelinesStagesCreate(
    input: DealsContractMap["deals.pipelines.stages.create"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.pipelines.stages.create"]['output']>;

  /**
   * Delete deal stage.
   *
   * Deletes a stage. Every deal that references the stage (open, won, lost and archived) must move:
   * pass moveDealsToStageId with another stage. Only the stage placement changes; status, outcome
   * and activity history are kept. Refused when the stage is the last open stage of its pipeline
   * (LAST_OPEN_STAGE). Requires the canManagePipelines capability.
   *
   * Operation `deals.pipelines.stages.delete` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `STAGE_NOT_FOUND`: The stage does not exist. Recovery: `deals.pipelines.list`.
   * - `LAST_OPEN_STAGE`: Deleting the last open stage would prevent open deals. Recovery:
   *   `deals.pipelines.stages.create`.
   * - `STAGE_HAS_DEALS`: Referenced deals require a replacement stage. Recovery:
   *   `deals.pipelines.stages.delete`.
   * - `REPLACEMENT_STAGE_INVALID`: The replacement stage is missing or the deleted stage itself.
   *   Recovery: `deals.pipelines.list`.
   *
   * @example Delete a stage and move its deals to Negotiation
   * ```ts
   * await moreflow.dealsPipelinesStagesDelete({
   *   pipelineId: "3a7e9c1b-4d2f-4e8a-9b6c-1f0e2d3c4b5a",
   *   stageId: "9b2d4f6a-1c3e-4a5b-8d7f-0e9a8b7c6d5e",
   *   moveDealsToStageId: "2c4e6a8b-0d1f-4b3a-9c5e-7f8a9b0c1d2e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsPipelinesStagesDelete(
    input: DealsContractMap["deals.pipelines.stages.delete"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.pipelines.stages.delete"]['output']>;

  /**
   * Update deal stage.
   *
   * Updates the name and/or probability (0-100) of a stage. Changing the probability affects
   * forecasts of open deals in the stage. Stage order is changed with deals.pipelines.update
   * stageOrder. Requires the canManagePipelines capability.
   *
   * Operation `deals.pipelines.stages.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `STAGE_NOT_FOUND`: The stage does not exist in the account. Recovery: `deals.pipelines.list`.
   * - `STAGE_NAME_TAKEN`: Another stage in the pipeline uses the name. Recovery:
   *   `deals.pipelines.get`.
   *
   * @example Raise the probability of a stage
   * ```ts
   * await moreflow.dealsPipelinesStagesUpdate({
   *   pipelineId: "3a7e9c1b-4d2f-4e8a-9b6c-1f0e2d3c4b5a",
   *   stageId: "9b2d4f6a-1c3e-4a5b-8d7f-0e9a8b7c6d5e",
   *   probability: 80
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsPipelinesStagesUpdate(
    input: DealsContractMap["deals.pipelines.stages.update"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.pipelines.stages.update"]['output']>;

  /**
   * Update deal pipeline.
   *
   * Changes any combination of name, default (true only; the previous default is cleared) and
   * stageOrder. stageOrder must list every stage id of the pipeline exactly once in the new order;
   * otherwise STAGE_ORDER_MISMATCH is returned with the expected ids, and nothing is written.
   * Requires the canManagePipelines capability.
   *
   * Operation `deals.pipelines.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PIPELINE_NOT_FOUND`: The selected pipeline does not exist, or the account has no pipeline.
   *   Recovery: `deals.pipelines.list`.
   * - `PIPELINE_NAME_TAKEN`: Another pipeline uses the submitted name. Recovery:
   *   `deals.pipelines.list`.
   * - `STAGE_ORDER_MISMATCH`: stageOrder does not contain each current stage exactly once. Recovery:
   *   `deals.pipelines.get`.
   *
   * @example Reorder the stages of a pipeline
   * ```ts
   * await moreflow.dealsPipelinesUpdate({
   *   pipelineId: "3a7e9c1b-4d2f-4e8a-9b6c-1f0e2d3c4b5a",
   *   stageOrder: [
   *     "2c4e6a8b-0d1f-4b3a-9c5e-7f8a9b0c1d2e",
   *     "9b2d4f6a-1c3e-4a5b-8d7f-0e9a8b7c6d5e"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsPipelinesUpdate(
    input: DealsContractMap["deals.pipelines.update"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.pipelines.update"]['output']>;

  /**
   * Read deal revenue.
   *
   * Returns per currency the signed revenue (linked contracts that are signed and not cancelled,
   * declined, withdrawn, expired or deleted, plus accepted linked offers that generated no contract)
   * and the collected revenue (succeeded payments net of refunds, plus the unrefunded part of
   * refunded payments, of the linked contracts and offers, including payments of their invoices and
   * installment plans). Also lists the most recent linked contracts and offers. Amounts are never
   * summed across currencies. DEAL_NOT_FOUND when the deal does not exist in this account.
   *
   * Operation `deals.revenue.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DEAL_NOT_FOUND`: The deal does not exist in this account. Recovery: `deals.list`.
   *
   * @example Read what a deal earned
   * ```ts
   * await moreflow.dealsRevenueGet({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   recordsLimit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsRevenueGet(
    input: DealsContractMap["deals.revenue.get"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.revenue.get"]['output']>;

  /**
   * Read deal settings.
   *
   * Returns the default pipeline id (the default pipeline, else the first one; null when the account
   * has no pipeline yet), the number of pipelines, and the caller capabilities canManageSettings,
   * canManagePipelines, canCreateDeals and canManageAllDeals. Clients show management controls only
   * when the matching capability is true. This read never creates or changes data.
   *
   * Operation `deals.settings.get` (query, stable, contract v1).
   *
   * @example Read deal settings
   * ```ts
   * await moreflow.dealsSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsSettingsGet(
    input?: DealsContractMap["deals.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.settings.get"]['output']>;

  /**
   * Read deal source report.
   *
   * Groups the non-archived deals of the window [startAt, endAt) by the touch credited with
   * producing them. model deal_touch (default) uses the touch stored on the deal (its client’s
   * latest touch at or before the deal’s creation, or a manual choice from deals.update
   * sourceTouchpointId); first_touch uses the client’s first touch at or before the deal’s creation.
   * groupBy channel (default) or campaign. Per row: dealsCreated (created in the window), wonDeals
   * and wonValueCents (won with a close date in the window, whenever created), openPipelineCents
   * (created in the window and still open), collectedRevenueCents (collected to date, net of
   * refunds, on the linked contracts and offers of those deals), spendCents (persisted ad spend of
   * the window’s calendar days in the account time zone, matched by channel and campaign id),
   * costPerWonDealCents and roas (collected revenue / spend) plus wonValueRoas. Deals without a
   * touch form the untracked row (key null); coverage gives the credited share. The rows add up to
   * totals. Money counts only the report currency (default EUR); other currencies are listed in
   * otherCurrencies. Pass drillDown.key (a row key, or null for untracked) to also list that row’s
   * deals.
   *
   * Operation `deals.sourceReport.get` (query, beta, contract v1).
   *
   * @example Won deals by channel this quarter
   * ```ts
   * await moreflow.dealsSourceReportGet({
   *   startAt: "2026-10-01T00:00:00.000Z",
   *   endAt: "2027-01-01T00:00:00.000Z"
   * });
   * ```
   *
   * @example Google campaigns by first touch, with the deals of one campaign
   * ```ts
   * await moreflow.dealsSourceReportGet({
   *   startAt: "2026-07-01T00:00:00.000Z",
   *   endAt: "2026-10-01T00:00:00.000Z",
   *   model: "first_touch",
   *   groupBy: "campaign",
   *   channel: "google",
   *   drillDown: {
   *     key: "google:123456789"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsSourceReportGet(
    input: DealsContractMap["deals.sourceReport.get"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.sourceReport.get"]['output']>;

  /**
   * Move deal stage.
   *
   * Moves one open deal to a stage of its pipeline, or of another pipeline when pipelineId is given
   * (cross-pipeline moves are allowed). The target must be an open stage. Won or lost deals are
   * reopened first with deals.outcome.update. expectedVersion must match deals.get. Requires the
   * move capability (sales members may move own or unassigned deals). Returns the updated deal.
   *
   * Operation `deals.stage.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DEAL_NOT_FOUND`: The deal does not exist in the credential account. Recovery: `deals.list`.
   * - `VERSION_CONFLICT`: expectedVersion no longer matches the stored deal version. Recovery:
   *   `deals.get`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before editing. Recovery: `deals.unarchive`.
   * - `STAGE_NOT_IN_PIPELINE`: The selected stage is not an open stage of the target pipeline.
   *   Recovery: `deals.pipelines.get`.
   * - `DEAL_NOT_OPEN`: Only open deals may move between stages. Recovery: `deals.outcome.update`.
   *
   * @example Move a deal to the proposal stage
   * ```ts
   * await moreflow.dealsStageUpdate({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   expectedVersion: 3,
   *   stageId: "40000000-0000-4000-8000-000000000003"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsStageUpdate(
    input: DealsContractMap["deals.stage.update"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.stage.update"]['output']>;

  /**
   * Read deal pipeline summary.
   *
   * Returns the open, non-archived deals of one pipeline: count, open amount and
   * probability-weighted amount per stage and per currency (never summed across currencies). Empty
   * stages are included in position order. Also returns the 90-day win rate (won, lost, rate; rate
   * is null without closed deals), staleCount (open deals at least 14 days in their stage) and
   * overdueCount (open deals past their expected close date in the account timezone). Deals without
   * an amount count but add no money. pipelineId selects a pipeline; the default pipeline is used
   * otherwise. An account without pipelines gets an empty result.
   *
   * Operation `deals.summary.get` (query, stable, contract v1).
   *
   * @example Summary of the default pipeline
   * ```ts
   * await moreflow.dealsSummaryGet({});
   * ```
   *
   * @example Summary of the calling user's deals
   * ```ts
   * await moreflow.dealsSummaryGet({
   *   owner: "me"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsSummaryGet(
    input?: DealsContractMap["deals.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.summary.get"]['output']>;

  /**
   * Unarchive deal.
   *
   * Restores an archived deal to the default lists with its stage, status and history. Restoring a
   * deal that is not archived returns it unchanged. expectedVersion must match the current deal
   * version. Requires the deal archive capability.
   *
   * Operation `deals.unarchive` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `DEAL_NOT_FOUND`: The deal does not exist in the credential account. Recovery: `deals.list`.
   * - `VERSION_CONFLICT`: expectedVersion no longer matches the stored deal version. Recovery:
   *   `deals.get`.
   *
   * @example Restore a deal
   * ```ts
   * await moreflow.dealsUnarchive({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   expectedVersion: 4
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsUnarchive(
    input: DealsContractMap["deals.unarchive"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.unarchive"]['output']>;

  /**
   * Update deal.
   *
   * Changes title, description, amount, currency, expected close date, client, custom fields, owner
   * or source of one deal in one write. expectedVersion must match the deal version from deals.get,
   * otherwise VERSION_CONFLICT is returned with the current version. Field and source changes need
   * the deal edit capability. ownerUserId assigns, hands off or unassigns (null) the deal and needs
   * the change-owner capability: sales members may claim an unassigned deal for themselves and hand
   * off their own deal; owners and admins may assign any deal; the owner must be an active account
   * member (OWNER_NOT_MEMBER otherwise). sourceTouchpointId credits a touchpoint of the deal’s
   * client (after a client change in the same call, of the new client), or null records that the
   * deal had no marketing source; the source becomes manual and keeps a snapshot of the touch. A
   * touchpoint of another client returns INVALID_ARGUMENT and an unknown one NOT_FOUND
   * (context.reason touchpoint_client_mismatch or touchpoint_not_found), both pointing to
   * clients.touchpoints.list. Archived deals must be restored first with deals.unarchive. Stage
   * moves and outcomes are deals.stage.update and deals.outcome.update.
   *
   * Operation `deals.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DEAL_NOT_FOUND`: The deal does not exist in the credential account. Recovery: `deals.list`.
   * - `VERSION_CONFLICT`: expectedVersion no longer matches the stored deal version. Recovery:
   *   `deals.get`.
   * - `DEAL_ARCHIVED`: An archived deal must be restored before editing. Recovery: `deals.unarchive`.
   * - `CLIENT_NOT_FOUND`: The replacement client is missing or archived. Recovery: `clients.list`.
   * - `OWNER_NOT_MEMBER`: The requested owner is not an active member of the account. Recovery:
   *   `users.memberships.list`.
   * - `DEAL_HAS_NO_CLIENT`: The deal has no client, so no touchpoint can be credited. Recovery:
   *   `deals.update`.
   *
   * @example Raise the amount and move the expected close date
   * ```ts
   * await moreflow.dealsUpdate({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   expectedVersion: 3,
   *   amountCents: 520000,
   *   expectedCloseDate: "2026-11-30"
   * });
   * ```
   *
   * @example Hand a deal to a colleague
   * ```ts
   * await moreflow.dealsUpdate({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   expectedVersion: 5,
   *   ownerUserId: "10000000-0000-4000-8000-000000000003"
   * });
   * ```
   *
   * @example Credit the retargeting touch
   * ```ts
   * await moreflow.dealsUpdate({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   expectedVersion: 3,
   *   sourceTouchpointId: "8d4e2f1a-3b5c-4d6e-9f7a-1b2c3d4e5f60"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsUpdate(
    input: DealsContractMap["deals.update"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.update"]['output']>;

  /**
   * Read deal work items.
   *
   * Returns the deal with its summaries, the open next step (the earliest-due follow-up linked to
   * the deal that is neither completed nor deleted, or null), every non-deleted follow-up linked to
   * the deal that the caller may see, and the most recent linked notes with their total count.
   * Follow-ups and notes are linked to a deal through their dealId. DEAL_NOT_FOUND when the deal
   * does not exist in this account.
   *
   * Operation `deals.workItems.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `DEAL_NOT_FOUND`: The deal does not exist in this account. Recovery: `deals.list`.
   *
   * @example Read what a deal still needs
   * ```ts
   * await moreflow.dealsWorkItemsGet({
   *   dealId: "5f0c2a1e-7b3d-4c8a-9e2f-1a2b3c4d5e6f",
   *   notesLimit: 10
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dealsWorkItemsGet(
    input: DealsContractMap["deals.workItems.get"]['input'],
    options?: RequestOptions
  ): Promise<DealsContractMap["deals.workItems.get"]['output']>;
}

export const dealsMethodEntries: ReadonlyArray<readonly [method: string, operationId: DealsOperationId]> = [
  ["dealsArchive", "deals.archive"],
  ["dealsBatchUpdate", "deals.batchUpdate"],
  ["dealsCommentsCreate", "deals.comments.create"],
  ["dealsCommentsDelete", "deals.comments.delete"],
  ["dealsCommentsList", "deals.comments.list"],
  ["dealsCommentsUpdate", "deals.comments.update"],
  ["dealsCreate", "deals.create"],
  ["dealsForecastGet", "deals.forecast.get"],
  ["dealsGet", "deals.get"],
  ["dealsList", "deals.list"],
  ["dealsOutcomeUpdate", "deals.outcome.update"],
  ["dealsPipelinesCreate", "deals.pipelines.create"],
  ["dealsPipelinesDelete", "deals.pipelines.delete"],
  ["dealsPipelinesGet", "deals.pipelines.get"],
  ["dealsPipelinesList", "deals.pipelines.list"],
  ["dealsPipelinesStagesCreate", "deals.pipelines.stages.create"],
  ["dealsPipelinesStagesDelete", "deals.pipelines.stages.delete"],
  ["dealsPipelinesStagesUpdate", "deals.pipelines.stages.update"],
  ["dealsPipelinesUpdate", "deals.pipelines.update"],
  ["dealsRevenueGet", "deals.revenue.get"],
  ["dealsSettingsGet", "deals.settings.get"],
  ["dealsSourceReportGet", "deals.sourceReport.get"],
  ["dealsStageUpdate", "deals.stage.update"],
  ["dealsSummaryGet", "deals.summary.get"],
  ["dealsUnarchive", "deals.unarchive"],
  ["dealsUpdate", "deals.update"],
  ["dealsWorkItemsGet", "deals.workItems.get"],
];

export function createDealsModuleClient(invoker: OperationInvoker): DealsModuleClient {
  return {
    dealsArchive(input, options) {
      return invoker.invokeOperation("deals.archive", input, options) as Promise<DealsContractMap["deals.archive"]['output']>;
    },
    dealsBatchUpdate(input, options) {
      return invoker.invokeOperation("deals.batchUpdate", input, options) as Promise<DealsContractMap["deals.batchUpdate"]['output']>;
    },
    dealsCommentsCreate(input, options) {
      return invoker.invokeOperation("deals.comments.create", input, options) as Promise<DealsContractMap["deals.comments.create"]['output']>;
    },
    dealsCommentsDelete(input, options) {
      return invoker.invokeOperation("deals.comments.delete", input, options) as Promise<DealsContractMap["deals.comments.delete"]['output']>;
    },
    dealsCommentsList(input, options) {
      return invoker.invokeOperation("deals.comments.list", input, options) as Promise<DealsContractMap["deals.comments.list"]['output']>;
    },
    dealsCommentsUpdate(input, options) {
      return invoker.invokeOperation("deals.comments.update", input, options) as Promise<DealsContractMap["deals.comments.update"]['output']>;
    },
    dealsCreate(input, options) {
      return invoker.invokeOperation("deals.create", input, options) as Promise<DealsContractMap["deals.create"]['output']>;
    },
    dealsForecastGet(input = {}, options) {
      return invoker.invokeOperation("deals.forecast.get", input, options) as Promise<DealsContractMap["deals.forecast.get"]['output']>;
    },
    dealsGet(input, options) {
      return invoker.invokeOperation("deals.get", input, options) as Promise<DealsContractMap["deals.get"]['output']>;
    },
    dealsList(input = {}, options) {
      return invoker.invokeOperation("deals.list", input, options) as Promise<DealsContractMap["deals.list"]['output']>;
    },
    dealsOutcomeUpdate(input, options) {
      return invoker.invokeOperation("deals.outcome.update", input, options) as Promise<DealsContractMap["deals.outcome.update"]['output']>;
    },
    dealsPipelinesCreate(input, options) {
      return invoker.invokeOperation("deals.pipelines.create", input, options) as Promise<DealsContractMap["deals.pipelines.create"]['output']>;
    },
    dealsPipelinesDelete(input, options) {
      return invoker.invokeOperation("deals.pipelines.delete", input, options) as Promise<DealsContractMap["deals.pipelines.delete"]['output']>;
    },
    dealsPipelinesGet(input, options) {
      return invoker.invokeOperation("deals.pipelines.get", input, options) as Promise<DealsContractMap["deals.pipelines.get"]['output']>;
    },
    dealsPipelinesList(input = {}, options) {
      return invoker.invokeOperation("deals.pipelines.list", input, options) as Promise<DealsContractMap["deals.pipelines.list"]['output']>;
    },
    dealsPipelinesStagesCreate(input, options) {
      return invoker.invokeOperation("deals.pipelines.stages.create", input, options) as Promise<DealsContractMap["deals.pipelines.stages.create"]['output']>;
    },
    dealsPipelinesStagesDelete(input, options) {
      return invoker.invokeOperation("deals.pipelines.stages.delete", input, options) as Promise<DealsContractMap["deals.pipelines.stages.delete"]['output']>;
    },
    dealsPipelinesStagesUpdate(input, options) {
      return invoker.invokeOperation("deals.pipelines.stages.update", input, options) as Promise<DealsContractMap["deals.pipelines.stages.update"]['output']>;
    },
    dealsPipelinesUpdate(input, options) {
      return invoker.invokeOperation("deals.pipelines.update", input, options) as Promise<DealsContractMap["deals.pipelines.update"]['output']>;
    },
    dealsRevenueGet(input, options) {
      return invoker.invokeOperation("deals.revenue.get", input, options) as Promise<DealsContractMap["deals.revenue.get"]['output']>;
    },
    dealsSettingsGet(input = {}, options) {
      return invoker.invokeOperation("deals.settings.get", input, options) as Promise<DealsContractMap["deals.settings.get"]['output']>;
    },
    dealsSourceReportGet(input, options) {
      return invoker.invokeOperation("deals.sourceReport.get", input, options) as Promise<DealsContractMap["deals.sourceReport.get"]['output']>;
    },
    dealsStageUpdate(input, options) {
      return invoker.invokeOperation("deals.stage.update", input, options) as Promise<DealsContractMap["deals.stage.update"]['output']>;
    },
    dealsSummaryGet(input = {}, options) {
      return invoker.invokeOperation("deals.summary.get", input, options) as Promise<DealsContractMap["deals.summary.get"]['output']>;
    },
    dealsUnarchive(input, options) {
      return invoker.invokeOperation("deals.unarchive", input, options) as Promise<DealsContractMap["deals.unarchive"]['output']>;
    },
    dealsUpdate(input, options) {
      return invoker.invokeOperation("deals.update", input, options) as Promise<DealsContractMap["deals.update"]['output']>;
    },
    dealsWorkItemsGet(input, options) {
      return invoker.invokeOperation("deals.workItems.get", input, options) as Promise<DealsContractMap["deals.workItems.get"]['output']>;
    },
  };
}
