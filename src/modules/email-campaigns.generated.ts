// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, EmailCampaignsAudiencesCreateInput, EmailCampaignsAudiencesCreateInputFilters, EmailCampaignsAudiencesCreateOutput, EmailCampaignsCreateInputVideo, EmailCampaignsCreateOutput, EmailCampaignsDomainVerifiedSendsCreateInputUpdates, EmailCampaignsSequencesCreateInputSteps, EmailCampaignsSequencesCreateOutput, EmailCampaignsSequencesMetricsGetOutput, EmailCampaignsTemplatesCreateOutput } from '../shared-types.generated.js';

export type EmailCampaignsContractMap = {
  "emailCampaigns.audiences.create": {
    input: EmailCampaignsAudiencesCreateInput & { confirm?: true | undefined; };
    output: EmailCampaignsAudiencesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_CAMPAIGN_ID_IN_USE")>;
  };
  "emailCampaigns.audiences.delete": {
    input: { id: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.audiences.get": {
    input: { id: string; };
    output: EmailCampaignsAudiencesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.audiences.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<EmailCampaignsAudiencesCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "emailCampaigns.audiences.previewCount.get": {
    input: { id?: string | undefined; description?: string | undefined; filters?: Array<EmailCampaignsAudiencesCreateInputFilters> | undefined; filterLogic?: ("and") | ("or") | undefined; includeTags?: Array<string> | undefined; excludeTags?: Array<string> | undefined; tagLogic?: ("any") | ("all") | undefined; estimatedCount?: number | undefined; topic?: ("newsletter") | ("sequences") | ("product_updates") | undefined; campaignId?: string | undefined; excludeRoleAddresses?: boolean | undefined; };
    output: { id: string; count: number; eligibleCount: number; skippedCount: number; skippedByReason: Record<string, number>; roleAddressCount: number; wallet: ({ includedEmails: number; overageEmails: number; netPriceMicros: number; includedRemaining: (number) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.audiences.update": {
    input: EmailCampaignsAudiencesCreateInput & { confirm?: true | undefined; };
    output: EmailCampaignsAudiencesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_CAMPAIGN_ID_IN_USE")>;
  };
  "emailCampaigns.create": {
    input: { id?: string | undefined; name: string; subject?: string | undefined; video?: EmailCampaignsCreateInputVideo | undefined; previewText?: string | undefined; audienceId?: string | undefined; templateId?: string | undefined; templateName?: string | undefined; fromName?: string | undefined; replyTo?: string | undefined; senderLocalPart?: (string) | (null) | undefined; sendingDomainId?: (string) | (null) | undefined; topic?: ("newsletter") | ("product_updates") | undefined; abTest?: { variantB: { subject?: string | undefined; templateId?: string | undefined; }; testPercent: number; winnerMetric: ("opens") | ("clicks"); waitMinutes: number; } | undefined; disableTracking?: boolean | undefined; excludeRoleAddresses?: boolean | undefined; } & { confirm?: true | undefined; };
    output: EmailCampaignsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CAMPAIGN_AB_TEST_INVALID") | ("EMAIL_CAMPAIGN_DELETE_BLOCKED") | ("EMAIL_CAMPAIGN_ID_IN_USE")>;
  };
  "emailCampaigns.delete": {
    input: { id: string; } & { confirm?: true | undefined; };
    output: EmailCampaignsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE")>;
  };
  "emailCampaigns.deliveryFailures.list": {
    input: { campaignId: string; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ recipientId: string; email: string; clientId: (ApiClientId) | (null); status: string; failure: { kind: ("permanent") | ("transient") | ("undetermined") | ("rejected") | ("rendering_failure"); subType: (string) | (null); smtpStatus: (string) | (null); diagnosticCode: (string) | (null); suppressed: boolean; retryable: boolean; }; updatedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "emailCampaigns.domainVerifiedSends.create": {
    input: { campaignId: string; recipientCount: number; updates?: EmailCampaignsDomainVerifiedSendsCreateInputUpdates | undefined; } & { confirm?: true | undefined; };
    output: { id: string; sendingDomainId: string; recipientCount: number; scheduledJobId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CAMPAIGN_TOPIC_SEQUENCE_STEP") | ("EMAIL_CAMPAIGN_DELETE_BLOCKED") | ("EMAIL_CAMPAIGN_SENDING_DOMAIN_ALREADY_VERIFIED") | ("EMAIL_CAMPAIGN_STATE_CONFLICT") | ("RECIPIENT_COUNT_CHANGED")>;
  };
  "emailCampaigns.doubleOptInSettings.get": {
    input: Record<string, never>;
    output: { id: string; requireDoubleOptIn: boolean; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.doubleOptInSettings.update": {
    input: { requireDoubleOptIn: boolean; };
    output: { id: string; requireDoubleOptIn: boolean; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.duplicate": {
    input: { id: string; name?: string | undefined; } & { confirm?: true | undefined; };
    output: EmailCampaignsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_CAMPAIGN_DELETE_BLOCKED")>;
  };
  "emailCampaigns.get": {
    input: { id: string; };
    output: EmailCampaignsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.linkClickMetrics.get": {
    input: { campaignId: string; };
    output: { id: string; campaignId: string; links: Array<{ url: string; label: (string) | (null); name: string; uniqueClickers: number; totalClicks: number; humanUniqueClickers: number; humanTotalClicks: number; lastClickedAt: string; }>; untrackedClicks: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.list": {
    input: { status?: ("draft") | ("scheduled") | ("sending") | ("paused") | ("sent") | ("failed") | ("cancelled") | ("deleted") | undefined; limit?: number | undefined; cursor?: string | undefined; sentAfterAt?: string | undefined; sentBeforeAt?: string | undefined; includeSequenceSteps?: boolean | undefined; include?: Array<("ab_test") | ("audience") | ("error") | ("metadata") | ("metrics") | ("revenue") | ("send_blockers") | ("send_warnings") | ("video")> | undefined; };
    output: { items: Array<EmailCampaignsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "emailCampaigns.pause": {
    input: { id: string; } & { confirm?: true | undefined; };
    output: EmailCampaignsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE")>;
  };
  "emailCampaigns.reEngagementSequences.create": {
    input: { fromName: string; keepSubscribedUrl: string; replyTo?: string | undefined; language?: ("de") | ("en") | undefined; } & { confirm?: true | undefined; };
    output: { id: string; sequenceId: string; templateId: string; audienceId: string; status: ("active") | ("paused"); created: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.reEngagementSequences.get": {
    input: Record<string, never>;
    output: { id: string; sequence: ({ id: string; sequenceId: string; status: ("active") | ("paused"); revision: number; name: string; audienceId: (string) | (null); fromName: (string) | (null); purpose: ("re_engagement") | (null); stepCount: number; }) | (null); contacts: { inactive: number; sunset: number; }; rules: { inactiveAfterDays: number; inactiveMinUnengagedCampaigns: number; reEngagementWindowDays: number; }; capabilities: { canCreate: boolean; canEnroll: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.reEngagementSettings.get": {
    input: Record<string, never>;
    output: { id: string; autoEnroll: boolean; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.reEngagementSettings.update": {
    input: { autoEnroll: boolean; } & { confirm?: true | undefined; };
    output: { id: string; autoEnroll: boolean; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.resume": {
    input: { id: string; } & { confirm?: true | undefined; };
    output: EmailCampaignsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE")>;
  };
  "emailCampaigns.revenue.get": {
    input: { campaignId: string; lookbackDays?: number | undefined; };
    output: { id: string; campaignId: string; revenue: { currencies: Array<{ currency: string; totalNetCents: number; attributedPaymentCount: number; revenuePerRecipientCents: (number) | (null); revenuePerClickCents: (number) | (null); }>; attributedPaymentCount: number; conversionRate: (number) | (null); lookbackDays: number; }; funnel: { deliveredCount: number; humanClickCount: number; attributedPaymentCount: number; humanClickRate: (number) | (null); conversionRate: (number) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.revenue.payments.list": {
    input: { campaignId: string; lookbackDays?: number | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ paymentId: string; clientId: ApiClientId; clientName: (string) | (null); clientEmail: (string) | (null); currency: string; netCents: number; grossCents: number; refundAmountCents: number; status: ("succeeded") | ("refunded"); receivedAt: string; attributionKind: ("direct") | ("click"); touchedAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "emailCampaigns.schedule": {
    input: { campaignId: string; scheduledFor: string; recipientCount: number; updates?: EmailCampaignsDomainVerifiedSendsCreateInputUpdates | undefined; } & { confirm?: true | undefined; };
    output: { scheduledFor: string; scheduledJobId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CAMPAIGN_TOPIC_SEQUENCE_STEP") | ("EMAIL_CAMPAIGN_DELETE_BLOCKED") | ("EMAIL_CAMPAIGN_SCHEDULE_IN_PAST") | ("EMAIL_CAMPAIGN_STATE_CONFLICT") | ("RECIPIENT_COUNT_CHANGED")>;
  };
  "emailCampaigns.schedules.delete": {
    input: { id: string; } & { confirm?: true | undefined; };
    output: EmailCampaignsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("INVALID_STATE")>;
  };
  "emailCampaigns.send": {
    input: { campaignId: string; recipientCount: number; updates?: EmailCampaignsDomainVerifiedSendsCreateInputUpdates | undefined; } & { confirm?: true | undefined; };
    output: { campaignId: string; jobId: string; queuedCount: number; skippedCount: number; skippedByReason: Record<string, number>; wallet: ({ includedEmails: number; overageEmails: number; netPriceMicros: number; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CAMPAIGN_TOPIC_SEQUENCE_STEP") | ("EMAIL_CAMPAIGN_DELETE_BLOCKED") | ("EMAIL_CAMPAIGN_STATE_CONFLICT") | ("RECIPIENT_COUNT_CHANGED")>;
  };
  "emailCampaigns.sequencePauses.create": {
    input: { sequenceId: string; } & { confirm?: true | undefined; };
    output: { id: string; sequenceId: string; status: ("active") | ("paused"); revision: number; name: string; audienceId: (string) | (null); fromName: (string) | (null); purpose: ("re_engagement") | (null); stepCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SEQUENCE_NOT_FOUND") | ("EMAIL_SEQUENCE_CONFLICT")>;
  };
  "emailCampaigns.sequences.create": {
    input: { name: string; audienceId?: string | undefined; fromName?: string | undefined; replyTo?: string | undefined; purpose?: "re_engagement" | undefined; steps: Array<EmailCampaignsSequencesCreateInputSteps>; } & { confirm?: true | undefined; };
    output: EmailCampaignsSequencesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SEQUENCE_TEMPLATE_NOT_FOUND")>;
  };
  "emailCampaigns.sequences.enroll": {
    input: { sequenceId: string; clientId?: ApiClientId | undefined; audienceId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; sequenceId: string; enrolled: number; alreadyEnrolled: number; skippedUnsubscribed: number; skippedIneligible: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SEQUENCE_NOT_FOUND") | ("EMAIL_SEQUENCE_PAUSED") | ("EMAIL_SEQUENCE_CLIENT_INELIGIBLE") | ("EMAIL_SEQUENCE_CONSENT_MISSING") | ("EMAIL_SEQUENCE_DOUBLE_OPT_IN_MISSING") | ("EMAIL_ADDRESS_SUPPRESSED") | ("EMAIL_SEQUENCE_AUDIENCE_REQUIRED") | ("EMAIL_SEQUENCE_AUDIENCE_NOT_FOUND") | ("DEPENDENCY_UNAVAILABLE") | ("EMAIL_SEQUENCE_REPLY_TO_REQUIRED")>;
  };
  "emailCampaigns.sequences.get": {
    input: { sequenceId: string; };
    output: EmailCampaignsSequencesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SEQUENCE_NOT_FOUND")>;
  };
  "emailCampaigns.sequences.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; sequenceId: string; status: ("active") | ("paused"); revision: number; name: string; audienceId: (string) | (null); fromName: (string) | (null); purpose: ("re_engagement") | (null); stepCount: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "emailCampaigns.sequences.metrics.get": {
    input: { sequenceId: string; };
    output: EmailCampaignsSequencesMetricsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SEQUENCE_NOT_FOUND")>;
  };
  "emailCampaigns.sequences.pause": {
    input: { sequenceId: string; } & { confirm?: true | undefined; };
    output: { id: string; sequenceId: string; status: ("active") | ("paused"); revision: number; name: string; audienceId: (string) | (null); fromName: (string) | (null); purpose: ("re_engagement") | (null); stepCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SEQUENCE_NOT_FOUND") | ("EMAIL_SEQUENCE_CONFLICT")>;
  };
  "emailCampaigns.sequences.summary.get": {
    input: { sequenceId: string; };
    output: EmailCampaignsSequencesMetricsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SEQUENCE_NOT_FOUND")>;
  };
  "emailCampaigns.sequences.unenroll": {
    input: { clientId: ApiClientId; sequenceId?: string | undefined; } & { confirm?: true | undefined; };
    output: { clientId: ApiClientId; sequenceId: (string) | (null); stopped: number; enrollmentIds: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SEQUENCE_NOT_FOUND") | ("EMAIL_SEQUENCE_ENROLLMENT_CONFLICT")>;
  };
  "emailCampaigns.sequences.update": {
    input: { name: string; audienceId?: string | undefined; fromName?: string | undefined; replyTo?: string | undefined; purpose?: "re_engagement" | undefined; steps: Array<EmailCampaignsSequencesCreateInputSteps>; sequenceId: string; expectedRevision: number; status?: ("active") | ("paused") | undefined; } & { confirm?: true | undefined; };
    output: EmailCampaignsSequencesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SEQUENCE_NOT_FOUND") | ("EMAIL_SEQUENCE_REVISION_CONFLICT") | ("EMAIL_SEQUENCE_TEMPLATE_NOT_FOUND") | ("DEPENDENCY_UNAVAILABLE") | ("EMAIL_SEQUENCE_REPLY_TO_REQUIRED")>;
  };
  "emailCampaigns.templateCampaigns.list": {
    input: { templateId: string; limit?: number | undefined; cursor?: string | undefined; includeSequenceSteps?: boolean | undefined; };
    output: { items: Array<EmailCampaignsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "emailCampaigns.templates.create": {
    input: { name: string; subject?: string | undefined; previewText?: string | undefined; description?: string | undefined; components: Array<{ id?: string | undefined; type: string; props?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; }>; } & { confirm?: true | undefined; };
    output: EmailCampaignsTemplatesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.templates.delete": {
    input: { templateId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "emailCampaigns.templates.get": {
    input: { templateId: string; };
    output: EmailCampaignsTemplatesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.templates.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<EmailCampaignsTemplatesCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "emailCampaigns.templates.update": {
    input: { templateId: string; name: string; subject?: string | undefined; previewText?: string | undefined; description?: string | undefined; components: Array<{ id?: string | undefined; type: string; props?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; }>; } & { confirm?: true | undefined; };
    output: EmailCampaignsTemplatesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "emailCampaigns.testSends.create": {
    input: { campaignId: string; testEmail: string; } & { confirm?: true | undefined; };
    output: { id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_CAMPAIGN_DELETE_BLOCKED") | ("PROVIDER_ERROR") | ("RECIPIENT_SUPPRESSED")>;
  };
  "emailCampaigns.update": {
    input: { name?: string | undefined; subject?: string | undefined; previewText?: string | undefined; audienceId?: string | undefined; templateId?: string | undefined; templateName?: string | undefined; fromName?: string | undefined; replyTo?: string | undefined; senderLocalPart?: (string) | (null) | undefined; sendingDomainId?: (string) | (null) | undefined; abTest?: ({ variantB: { subject?: string | undefined; templateId?: string | undefined; }; testPercent: number; winnerMetric: ("opens") | ("clicks"); waitMinutes: number; }) | (null) | undefined; disableTracking?: boolean | undefined; excludeRoleAddresses?: boolean | undefined; topic?: ("newsletter") | ("product_updates") | undefined; id: string; video?: EmailCampaignsCreateInputVideo | undefined; } & { confirm?: true | undefined; };
    output: EmailCampaignsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CAMPAIGN_AB_TEST_INVALID") | ("CAMPAIGN_TOPIC_SEQUENCE_STEP") | ("EMAIL_CAMPAIGN_DELETE_BLOCKED") | ("EMAIL_CAMPAIGN_STATE_CONFLICT")>;
  };
  "emailCampaigns.verificationRecords.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; domain: "email_campaigns"; kind: string; subjectId: (string) | (null); status: (string) | (null); createdAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "emailCampaigns.videoFunnel.get": {
    input: { campaignId: string; };
    output: { id: string; campaignId: string; usesVideoLink: boolean; signals: { opens: "unreliable"; }; totals: { recipients: number; skipped: number; sent: number; delivered: number; opened: number; clicked: number; untrackedOpenEvents: number; untrackedClickEvents: number; pageOpened: number; played: number; watched50: number; watched100: number; booked: number; }; rows: Array<{ clientId: (ApiClientId) | (null); email: (string) | (null); name: (string) | (null); recipientStatus: (("pending") | ("queued") | ("sent") | ("delivered") | ("opened") | ("clicked") | ("bounced") | ("failed") | ("unsubscribed") | ("skipped")) | (null); skipReason: (("missing_email") | ("invalid_email") | ("duplicate_email") | ("missing_consent") | ("missing_double_opt_in") | ("unsubscribed") | ("suppressed") | ("topic_opted_out") | ("inactive") | ("blocked") | ("deleted") | ("include_tags") | ("exclude_tags") | ("superseded") | ("preparation_abandoned") | ("missing_video_share") | ("disposable_email") | ("undeliverable_domain") | ("role_address")) | (null); sentAt: (string) | (null); deliveredAt: (string) | (null); opened: (boolean) | (null); firstOpenedAt: (string) | (null); clicked: (boolean) | (null); page: { opened: boolean; firstOpenedAt: (string) | (null); openCount: number; }; played: boolean; maxWatchedPercent: number; milestones: { reached25At: (string) | (null); reached50At: (string) | (null); reached75At: (string) | (null); reached100At: (string) | (null); }; booked: boolean; bookedAt: (string) | (null); bookingId: (string) | (null); videoShareId: (string) | (null); stage: ("not_sent") | ("sent") | ("failed") | ("delivered") | ("opened") | ("clicked") | ("page_opened") | ("played") | ("watched_50") | ("watched_100") | ("booked"); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type EmailCampaignsOperationId = keyof EmailCampaignsContractMap;

export const emailCampaignsOperationIds = [
  "emailCampaigns.audiences.create",
  "emailCampaigns.audiences.delete",
  "emailCampaigns.audiences.get",
  "emailCampaigns.audiences.list",
  "emailCampaigns.audiences.previewCount.get",
  "emailCampaigns.audiences.update",
  "emailCampaigns.create",
  "emailCampaigns.delete",
  "emailCampaigns.deliveryFailures.list",
  "emailCampaigns.domainVerifiedSends.create",
  "emailCampaigns.doubleOptInSettings.get",
  "emailCampaigns.doubleOptInSettings.update",
  "emailCampaigns.duplicate",
  "emailCampaigns.get",
  "emailCampaigns.linkClickMetrics.get",
  "emailCampaigns.list",
  "emailCampaigns.pause",
  "emailCampaigns.reEngagementSequences.create",
  "emailCampaigns.reEngagementSequences.get",
  "emailCampaigns.reEngagementSettings.get",
  "emailCampaigns.reEngagementSettings.update",
  "emailCampaigns.resume",
  "emailCampaigns.revenue.get",
  "emailCampaigns.revenue.payments.list",
  "emailCampaigns.schedule",
  "emailCampaigns.schedules.delete",
  "emailCampaigns.send",
  "emailCampaigns.sequencePauses.create",
  "emailCampaigns.sequences.create",
  "emailCampaigns.sequences.enroll",
  "emailCampaigns.sequences.get",
  "emailCampaigns.sequences.list",
  "emailCampaigns.sequences.metrics.get",
  "emailCampaigns.sequences.pause",
  "emailCampaigns.sequences.summary.get",
  "emailCampaigns.sequences.unenroll",
  "emailCampaigns.sequences.update",
  "emailCampaigns.templateCampaigns.list",
  "emailCampaigns.templates.create",
  "emailCampaigns.templates.delete",
  "emailCampaigns.templates.get",
  "emailCampaigns.templates.list",
  "emailCampaigns.templates.update",
  "emailCampaigns.testSends.create",
  "emailCampaigns.update",
  "emailCampaigns.verificationRecords.list",
  "emailCampaigns.videoFunnel.get",
] as const satisfies readonly EmailCampaignsOperationId[];

export const emailCampaignsOperationMetadata: Readonly<Record<EmailCampaignsOperationId, PublicApiOperationMetadata>> = {
  "emailCampaigns.audiences.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsAudiencesCreate",
    contractUri: "moreflow://operations/emailCampaigns.audiences.create/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.audiences.create/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.audiences.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,579]);
    }
  },
  "emailCampaigns.audiences.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsAudiencesDelete",
    contractUri: "moreflow://operations/emailCampaigns.audiences.delete/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.audiences.delete/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.audiences.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "emailCampaigns.audiences.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsAudiencesGet",
    contractUri: "moreflow://operations/emailCampaigns.audiences.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.audiences.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.audiences.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "emailCampaigns.audiences.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "emailCampaignsAudiencesList",
    contractUri: "moreflow://operations/emailCampaigns.audiences.list/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.audiences.list/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.audiences.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "emailCampaigns.audiences.previewCount.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsAudiencesPreviewCountGet",
    contractUri: "moreflow://operations/emailCampaigns.audiences.previewCount.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.audiences.previewCount.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.audiences.previewCount.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "emailCampaigns.audiences.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsAudiencesUpdate",
    contractUri: "moreflow://operations/emailCampaigns.audiences.update/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.audiences.update/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.audiences.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,579]);
    }
  },
  "emailCampaigns.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsCreate",
    contractUri: "moreflow://operations/emailCampaigns.create/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.create/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,580,581,582]);
    }
  },
  "emailCampaigns.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsDelete",
    contractUri: "moreflow://operations/emailCampaigns.delete/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.delete/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.delete", [22,25,16,1,2,3,4,6,7,8,9,10,11,583,584]);
    }
  },
  "emailCampaigns.deliveryFailures.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "emailCampaignsDeliveryFailuresList",
    contractUri: "moreflow://operations/emailCampaigns.deliveryFailures.list/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.deliveryFailures.list/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.deliveryFailures.list", [22,25,16,0,2,3,4,7,8,9,10,11,585]);
    }
  },
  "emailCampaigns.domainVerifiedSends.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsDomainVerifiedSendsCreate",
    contractUri: "moreflow://operations/emailCampaigns.domainVerifiedSends.create/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.domainVerifiedSends.create/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.domainVerifiedSends.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,586,587,588,589,590]);
    }
  },
  "emailCampaigns.doubleOptInSettings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsDoubleOptInSettingsGet",
    contractUri: "moreflow://operations/emailCampaigns.doubleOptInSettings.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.doubleOptInSettings.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.doubleOptInSettings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "emailCampaigns.doubleOptInSettings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsDoubleOptInSettingsUpdate",
    contractUri: "moreflow://operations/emailCampaigns.doubleOptInSettings.update/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.doubleOptInSettings.update/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.doubleOptInSettings.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "emailCampaigns.duplicate": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsDuplicate",
    contractUri: "moreflow://operations/emailCampaigns.duplicate/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.duplicate/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.duplicate", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,581]);
    }
  },
  "emailCampaigns.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 4,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsGet",
    contractUri: "moreflow://operations/emailCampaigns.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "emailCampaigns.linkClickMetrics.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsLinkClickMetricsGet",
    contractUri: "moreflow://operations/emailCampaigns.linkClickMetrics.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.linkClickMetrics.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.linkClickMetrics.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "emailCampaigns.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 5,
    idempotencyRequired: false,
    cursor: true,
    method: "emailCampaignsList",
    contractUri: "moreflow://operations/emailCampaigns.list/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.list/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "emailCampaigns.pause": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsPause",
    contractUri: "moreflow://operations/emailCampaigns.pause/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.pause/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.pause", [22,25,16,1,2,3,4,6,7,8,9,10,11,583,591]);
    }
  },
  "emailCampaigns.reEngagementSequences.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsReEngagementSequencesCreate",
    contractUri: "moreflow://operations/emailCampaigns.reEngagementSequences.create/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.reEngagementSequences.create/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.reEngagementSequences.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "emailCampaigns.reEngagementSequences.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsReEngagementSequencesGet",
    contractUri: "moreflow://operations/emailCampaigns.reEngagementSequences.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.reEngagementSequences.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.reEngagementSequences.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "emailCampaigns.reEngagementSettings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsReEngagementSettingsGet",
    contractUri: "moreflow://operations/emailCampaigns.reEngagementSettings.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.reEngagementSettings.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.reEngagementSettings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "emailCampaigns.reEngagementSettings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsReEngagementSettingsUpdate",
    contractUri: "moreflow://operations/emailCampaigns.reEngagementSettings.update/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.reEngagementSettings.update/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.reEngagementSettings.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "emailCampaigns.resume": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsResume",
    contractUri: "moreflow://operations/emailCampaigns.resume/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.resume/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.resume", [22,25,16,1,2,3,4,6,7,8,9,10,11,583,592]);
    }
  },
  "emailCampaigns.revenue.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsRevenueGet",
    contractUri: "moreflow://operations/emailCampaigns.revenue.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.revenue.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.revenue.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "emailCampaigns.revenue.payments.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "emailCampaignsRevenuePaymentsList",
    contractUri: "moreflow://operations/emailCampaigns.revenue.payments.list/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.revenue.payments.list/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.revenue.payments.list", [22,25,16,0,2,3,4,7,8,9,10,11,585]);
    }
  },
  "emailCampaigns.schedule": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsSchedule",
    contractUri: "moreflow://operations/emailCampaigns.schedule/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.schedule/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.schedule", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,586,587,593,594,590]);
    }
  },
  "emailCampaigns.schedules.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsSchedulesDelete",
    contractUri: "moreflow://operations/emailCampaigns.schedules.delete/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.schedules.delete/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.schedules.delete", [22,25,16,1,2,3,4,6,7,8,9,10,11,583,591]);
    }
  },
  "emailCampaigns.send": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsSend",
    contractUri: "moreflow://operations/emailCampaigns.send/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.send/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.send", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,595,587,596,590]);
    }
  },
  "emailCampaigns.sequencePauses.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsSequencePausesCreate",
    contractUri: "moreflow://operations/emailCampaigns.sequencePauses.create/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequencePauses.create/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequencePauses.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,597,598]);
    }
  },
  "emailCampaigns.sequences.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsSequencesCreate",
    contractUri: "moreflow://operations/emailCampaigns.sequences.create/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequences.create/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequences.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,599]);
    }
  },
  "emailCampaigns.sequences.enroll": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsSequencesEnroll",
    contractUri: "moreflow://operations/emailCampaigns.sequences.enroll/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequences.enroll/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequences.enroll", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,597,600,601,602,603,604,605,606,607,608]);
    }
  },
  "emailCampaigns.sequences.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsSequencesGet",
    contractUri: "moreflow://operations/emailCampaigns.sequences.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequences.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequences.get", [22,25,16,0,2,3,4,7,8,9,10,11,597]);
    }
  },
  "emailCampaigns.sequences.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "emailCampaignsSequencesList",
    contractUri: "moreflow://operations/emailCampaigns.sequences.list/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequences.list/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequences.list", [22,25,16,0,2,3,4,7,8,9,10,11,609]);
    }
  },
  "emailCampaigns.sequences.metrics.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsSequencesMetricsGet",
    contractUri: "moreflow://operations/emailCampaigns.sequences.metrics.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequences.metrics.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequences.metrics.get", [22,25,16,0,2,3,4,7,8,9,10,11,597]);
    }
  },
  "emailCampaigns.sequences.pause": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsSequencesPause",
    contractUri: "moreflow://operations/emailCampaigns.sequences.pause/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequences.pause/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequences.pause", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,597,598]);
    }
  },
  "emailCampaigns.sequences.summary.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsSequencesSummaryGet",
    contractUri: "moreflow://operations/emailCampaigns.sequences.summary.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequences.summary.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequences.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11,597]);
    }
  },
  "emailCampaigns.sequences.unenroll": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsSequencesUnenroll",
    contractUri: "moreflow://operations/emailCampaigns.sequences.unenroll/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequences.unenroll/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequences.unenroll", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,610,611]);
    }
  },
  "emailCampaigns.sequences.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsSequencesUpdate",
    contractUri: "moreflow://operations/emailCampaigns.sequences.update/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.sequences.update/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.sequences.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,597,612,599,613,614]);
    }
  },
  "emailCampaigns.templateCampaigns.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "emailCampaignsTemplateCampaignsList",
    contractUri: "moreflow://operations/emailCampaigns.templateCampaigns.list/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.templateCampaigns.list/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.templateCampaigns.list", [22,25,16,0,2,3,4,7,8,9,10,11,615]);
    }
  },
  "emailCampaigns.templates.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsTemplatesCreate",
    contractUri: "moreflow://operations/emailCampaigns.templates.create/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.templates.create/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.templates.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "emailCampaigns.templates.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsTemplatesDelete",
    contractUri: "moreflow://operations/emailCampaigns.templates.delete/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.templates.delete/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.templates.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,616]);
    }
  },
  "emailCampaigns.templates.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsTemplatesGet",
    contractUri: "moreflow://operations/emailCampaigns.templates.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.templates.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.templates.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "emailCampaigns.templates.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "emailCampaignsTemplatesList",
    contractUri: "moreflow://operations/emailCampaigns.templates.list/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.templates.list/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.templates.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "emailCampaigns.templates.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsTemplatesUpdate",
    contractUri: "moreflow://operations/emailCampaigns.templates.update/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.templates.update/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.templates.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "emailCampaigns.testSends.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsTestSendsCreate",
    contractUri: "moreflow://operations/emailCampaigns.testSends.create/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.testSends.create/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.testSends.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,587,617,618]);
    }
  },
  "emailCampaigns.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailCampaignsUpdate",
    contractUri: "moreflow://operations/emailCampaigns.update/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.update/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,619,586,587,589]);
    }
  },
  "emailCampaigns.verificationRecords.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "emailCampaignsVerificationRecordsList",
    contractUri: "moreflow://operations/emailCampaigns.verificationRecords.list/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.verificationRecords.list/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.verificationRecords.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "emailCampaigns.videoFunnel.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "emailCampaignsVideoFunnelGet",
    contractUri: "moreflow://operations/emailCampaigns.videoFunnel.get/contract",
    outputSchemaUri: "moreflow://operations/emailCampaigns.videoFunnel.get/output-schema",
    get errors() {
      return declaredErrors("emailCampaigns.videoFunnel.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
};

/** `client.emailCampaigns` and `createEmailCampaignsClient()`: methods named without the `emailCampaigns` prefix. */
export interface EmailCampaignsModuleClient {
  /**
   * Create email campaigns audience.
   *
   * Stores a named recipient segment defined by client filters (combined with AND or OR),
   * include/exclude tags (matched with any or all). Every send to the audience only reaches clients
   * with marketing consent (privacyConsent). Returns the created audience; the audience is only a
   * definition and sends nothing, and it can be edited with emailCampaigns.audiences.update or
   * deleted later.
   *
   * Operation `emailCampaigns.audiences.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_CAMPAIGN_ID_IN_USE`: The caller-supplied audience id is already used by an existing
   *   audience. Recovery: `operations.discovery.get`.
   *
   * @example Newsletter audience of consenting customers
   * ```ts
   * await moreflow.emailCampaigns.audiencesCreate({
   *   name: "Newsletter Bestandskunden",
   *   description: "Alle aktiven Kunden mit Newsletter-Einwilligung",
   *   includeTags: [
   *     "kunde",
   *     "newsletter"
   *   ],
   *   tagLogic: "all"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.audiencesCreate({
   *   name: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  audiencesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.audiences.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.create"]['output']>;

  /**
   * Delete email campaigns audience.
   *
   * Deletes one saved email audience by id. It cannot be restored, and campaigns can no longer
   * target it; recreate it with emailCampaigns.audiences.create if needed. Contacts in the audience
   * are not deleted.
   *
   * Operation `emailCampaigns.audiences.delete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.audiencesDelete({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  audiencesDelete(
    input: EmailCampaignsContractMap["emailCampaigns.audiences.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.delete"]['output']>;

  /**
   * Get email campaigns audience.
   *
   * Loads a single email audience of the account and returns its name, description, client filters,
   * filter logic, include/exclude tags, and estimated count. Fails with NOT_FOUND when the id is
   * unknown in this account.
   *
   * Operation `emailCampaigns.audiences.get` (query, beta, contract v2).
   *
   * @example Inspect the audience attached to a campaign
   * ```ts
   * await moreflow.emailCampaigns.audiencesGet({
   *   id: "b8d4f2a6-1c9e-4b3d-a7f5-6e2c0d8b4a1f"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.audiencesGet({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  audiencesGet(
    input: EmailCampaignsContractMap["emailCampaigns.audiences.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.get"]['output']>;

  /**
   * List email campaigns audiences.
   *
   * Returns the account email audiences, each with its name, description, client filters,
   * include/exclude tag rules, and last estimated recipient count. Only clients with marketing
   * consent are ever sent to. Use the audience id as audienceId when creating or updating a
   * campaign; limit caps the result at 500.
   *
   * Operation `emailCampaigns.audiences.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("emailCampaigns.audiences.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.audiences.list`.
   *
   * @example Audiences available for the next newsletter
   * ```ts
   * await moreflow.emailCampaigns.audiencesList({
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.audiencesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  audiencesList(
    input?: EmailCampaignsContractMap["emailCampaigns.audiences.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.list"]['output']>;

  /**
   * Get email campaigns audiences preview count.
   *
   * Resolves the given audience rules (client filters with AND/OR logic, include/exclude tags with
   * any/all logic) against the account clients and returns the recipient count plus the resolved
   * rule summary, without persisting anything. Pass an existing audience id to preview a saved
   * audience, or send the rules inline to test a draft segment. roleAddressCount says how many
   * recipients are at a role address (info@, noreply@, ...); excludeRoleAddresses counts them as
   * skipped (role_address) the way a campaign with that option sends.
   *
   * Operation `emailCampaigns.audiences.previewCount.get` (query, beta, contract v2).
   *
   * @example How many consenting newsletter subscribers are there
   * ```ts
   * await moreflow.emailCampaigns.audiencesPreviewCountGet({
   *   includeTags: [
   *     "newsletter"
   *   ],
   *   excludeTags: [
   *     "gekündigt"
   *   ],
   *   tagLogic: "all"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.audiencesPreviewCountGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  audiencesPreviewCountGet(
    input?: EmailCampaignsContractMap["emailCampaigns.audiences.previewCount.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.previewCount.get"]['output']>;

  /**
   * Update email campaigns audience.
   *
   * Overwrites the name, description, client filters, filter logic, include/exclude tags, tag logic
   * of the audience with the given id and returns the updated audience. Campaigns referencing the
   * audience resolve recipients from the new rules at send time; re-run the update with the previous
   * values to revert.
   *
   * Operation `emailCampaigns.audiences.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_CAMPAIGN_ID_IN_USE`: The caller-supplied audience id is already used by an existing
   *   audience. Recovery: `operations.discovery.get`.
   *
   * @example Exclude churned clients from an audience
   * ```ts
   * await moreflow.emailCampaigns.audiencesUpdate({
   *   id: "b8d4f2a6-1c9e-4b3d-a7f5-6e2c0d8b4a1f",
   *   name: "Newsletter Bestandskunden",
   *   includeTags: [
   *     "kunde",
   *     "newsletter"
   *   ],
   *   excludeTags: [
   *     "gekündigt"
   *   ],
   *   tagLogic: "all"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.audiencesUpdate({
   *   name: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  audiencesUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.audiences.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.update"]['output']>;

  /**
   * Create email campaign.
   *
   * Stores a new campaign in draft status with the given name and subject and optional preview text,
   * audienceId, templateId or templateName, fromName, replyTo, senderLocalPart (the address prefix
   * before the @; omitted uses the account sender settings prefix), and sendingDomainId (the id of a
   * verified sending domain configured in the moreflow web app), and an optional topic (newsletter
   * or product_updates, default newsletter) that decides which preference-center opt-outs skip the
   * campaign. excludeRoleAddresses true leaves role addresses (info@, noreply@, ...) out of the
   * campaign. An optional abTest stores a one-off A/B test in the campaign metadata. Returns the
   * created campaign. No email is sent; use emailCampaigns.send or emailCampaigns.schedule
   * afterwards, and edit or delete the draft freely until then.
   *
   * Operation `emailCampaigns.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_AB_TEST_INVALID`: The provided abTest configuration is invalid (for example, missing
   *   variants, invalid split percentage, or unsupported winner metric). Recovery:
   *   `emailCampaigns.create`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: A campaign transition check encounters a campaign that cannot
   *   be deleted in its current state. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_ID_IN_USE`: The caller-supplied campaign id is already used by an existing
   *   campaign. Recovery: `operations.discovery.get`.
   *
   * @example Draft the September newsletter
   * ```ts
   * await moreflow.emailCampaigns.create({
   *   name: "Newsletter September 2026",
   *   subject: "Neue Termine und Angebote im Herbst",
   *   previewText: "Unsere Workshops und Aktionen für September",
   *   audienceId: "b8d4f2a6-1c9e-4b3d-a7f5-6e2c0d8b4a1f",
   *   templateId: "d3e7b1f9-4a2c-4d6e-8f0b-5c9a1e3d7b2f",
   *   fromName: "Nordlicht Consulting GmbH",
   *   replyTo: "kontakt@nordlicht-consulting.example.com"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.create({
   *   name: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: EmailCampaignsContractMap["emailCampaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.create"]['output']>;

  /**
   * Delete email campaign.
   *
   * Marks the campaign deleted so it no longer appears in campaign lists. A campaign that is still
   * sending stops at once and its undelivered recipients are not sent. No operation restores a
   * deleted campaign; already delivered emails and their recipient records are kept. Requires
   * explicit confirmation.
   *
   * Operation `emailCampaigns.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Delete an old draft campaign
   * ```ts
   * await moreflow.emailCampaigns.delete({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.delete({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  delete(
    input: EmailCampaignsContractMap["emailCampaigns.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.delete"]['output']>;

  /**
   * List email campaigns delivery failures.
   *
   * Returns the campaign recipients whose send failed, most recent first, with the classified reason
   * (for example hard bounce or invalid address) and the SMTP status. Pages with cursor and limit;
   * fails with NOT_FOUND for an unknown or deleted campaign. Read-only.
   *
   * Operation `emailCampaigns.deliveryFailures.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("emailCampaigns.deliveryFailures.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.deliveryFailures.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.deliveryFailuresList({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  deliveryFailuresList(
    input: EmailCampaignsContractMap["emailCampaigns.deliveryFailures.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.deliveryFailures.list"]['output']>;

  /**
   * Create email campaigns domain verified send.
   *
   * For a campaign whose only send blocker is EMAIL_CAMPAIGN_SENDING_DOMAIN_PENDING: approves the
   * eligible recipient count now, optionally applies updates first, and sets the campaign to
   * scheduled with waitingForSendingDomain true. The background domain check and the scheduled send
   * start it as soon as the domain is verified. If verification fails or another blocker appears,
   * the campaign moves to failed with that error and its recovery. Cancel with
   * emailCampaigns.schedules.delete until the send starts.
   *
   * Operation `emailCampaigns.domainVerifiedSends.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_TOPIC_SEQUENCE_STEP`: The update attempts to change the preference topic on a sequence
   *   step campaign. Recovery: `operations.discovery.get`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_SENDING_DOMAIN_ALREADY_VERIFIED`: The campaign sending domain is already
   *   verified and the campaign can be sent or scheduled directly. Recovery: `emailCampaigns.send`.
   * - `EMAIL_CAMPAIGN_STATE_CONFLICT`: Another request changed the campaign status before this update
   *   completed. Recovery: `emailCampaigns.get`.
   * - `RECIPIENT_COUNT_CHANGED`: The eligible recipient count changed after approval and no longer
   *   matches recipientCount. Recovery: `emailCampaigns.audiences.previewCount.get`.
   *
   * @example Send the newsletter once news.example.com is verified
   * ```ts
   * await moreflow.emailCampaigns.domainVerifiedSendsCreate({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   recipientCount: 412
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.domainVerifiedSendsCreate({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   recipientCount: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  domainVerifiedSendsCreate(
    input: EmailCampaignsContractMap["emailCampaigns.domainVerifiedSends.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.domainVerifiedSends.create"]['output']>;

  /**
   * Get email campaigns double opt in settings.
   *
   * Returns requireDoubleOptIn (off by default) and capabilities.canManage (account owner only).
   * When on, campaign and sequence sends skip clients without a confirmed double opt-in for their
   * current address (skip reason missing_double_opt_in). Read-only.
   *
   * Operation `emailCampaigns.doubleOptInSettings.get` (query, beta, contract v1).
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.doubleOptInSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  doubleOptInSettingsGet(
    input?: EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.get"]['output']>;

  /**
   * Update email campaigns double opt in settings.
   *
   * Sets requireDoubleOptIn. Requires capabilities.canManage (the account owner); other members get
   * FORBIDDEN with a recovery to emailCampaigns.doubleOptInSettings.get. Turning it on makes the
   * next audience resolution and every later send skip clients without a confirmed double opt-in.
   *
   * Operation `emailCampaigns.doubleOptInSettings.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.doubleOptInSettingsUpdate({
   *   requireDoubleOptIn: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  doubleOptInSettingsUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.update"]['output']>;

  /**
   * Duplicate email campaign.
   *
   * Creates a draft keeping its audience, template, sender, subject and preview text. Its name is
   * the optional name given, otherwise the source name with " Copy" appended. Returns the new
   * campaign id. Nothing is sent; the copy stays a draft until it is scheduled or sent.
   *
   * Operation `emailCampaigns.duplicate` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: A campaign transition check encounters a campaign that cannot
   *   be deleted in its current state. Recovery: `emailCampaigns.get`.
   *
   * @example Copy the newsletter as a starting point for next month
   * ```ts
   * await moreflow.emailCampaigns.duplicate({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.duplicate({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  duplicate(
    input: EmailCampaignsContractMap["emailCampaigns.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.duplicate"]['output']>;

  /**
   * Get email campaign.
   *
   * Loads a single campaign of the account and returns its name, subject, preview text, sender
   * settings, resolved audience and template references, status, schedule, send readiness, delivery
   * metrics, and revenue (last-click attributed payments per currency over 30 days; see
   * emailCampaigns.revenue.get for other windows). While the campaign is sending or paused, warmup
   * reports its sending domain warm-up: the current send window limit, heldCount (queued recipients
   * held until nextWindowAt without using an attempt) and estimatedCompletionAt; check domain
   * warm-up settings in the moreflow web app for domain-level details. Fails with NOT_FOUND when the
   * id is unknown in this account.
   *
   * Operation `emailCampaigns.get` (query, beta, contract v4).
   *
   * @example Check the status of a scheduled campaign
   * ```ts
   * await moreflow.emailCampaigns.get({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.get({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: EmailCampaignsContractMap["emailCampaigns.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.get"]['output']>;

  /**
   * Get email campaigns link click metrics.
   *
   * Returns each tracked link of one campaign, most clicked first, with raw click counts and human
   * counts that exclude bot clicks, plus a campaign total of clicks from recipients without tracking
   * consent. Read-only.
   *
   * Operation `emailCampaigns.linkClickMetrics.get` (query, beta, contract v2).
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.linkClickMetricsGet({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  linkClickMetricsGet(
    input: EmailCampaignsContractMap["emailCampaigns.linkClickMetrics.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.linkClickMetrics.get"]['output']>;

  /**
   * List email campaigns.
   *
   * Returns the account campaigns with name, subject, audience, status (draft, scheduled, sending,
   * paused, sent, failed, cancelled, deleted), schedule, and aggregated metrics such as recipients,
   * opens, and clicks. Filter by status or by sentAfterAt/sentBeforeAt timestamps; limit caps the
   * result. include revenue adds the last-click attributed revenue per currency (30-day lookback).
   * Per-step campaigns that email sequences create are left out unless includeSequenceSteps is true.
   *
   * Operation `emailCampaigns.list` (query, beta, contract v5).
   * Cursor-paginated: `iterate("emailCampaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.list`.
   *
   * @example Campaigns sent in the last quarter
   * ```ts
   * await moreflow.emailCampaigns.list({
   *   status: "sent",
   *   sentAfterAt: "2026-06-01T00:00:00.000Z",
   *   sentBeforeAt: "2026-09-01T00:00:00.000Z",
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.list({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: EmailCampaignsContractMap["emailCampaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.list"]['output']>;

  /**
   * Pause email campaign.
   *
   * Stops delivery of a campaign in the sending status: recipients that are not yet delivered wait
   * until emailCampaigns.resume is called. Emails already delivered cannot be recalled. Campaigns in
   * any other status cannot be paused.
   *
   * Operation `emailCampaigns.pause` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Pause the newsletter while the send is running
   * ```ts
   * await moreflow.emailCampaigns.pause({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.pause({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  pause(
    input: EmailCampaignsContractMap["emailCampaigns.pause"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.pause"]['output']>;

  /**
   * Create email campaigns re engagement sequence.
   *
   * Creates an email template asking inactive contacts whether they still want the account's emails
   * (default content in language de or en, with a button linking to keepSubscribedUrl), a saved
   * audience of inactive contacts (filter engagementStatus equals inactive: at least 5 tracked
   * campaign emails over 90 days without a human open or click), and an active one-step sequence
   * with purpose re_engagement using both. Sends nothing: start the run with
   * emailCampaigns.sequences.enroll({ sequenceId }), which enrolls the inactive audience. A contact
   * that stays without a human open or click 14 days after its re-engagement email is excluded from
   * campaigns, sequences and automation emails (skip reason inactive) until it opens or clicks again
   * or grants marketing consent again; transactional mail is unaffected and nothing is deleted. When
   * the account already has a sequence with purpose re_engagement, returns it unchanged with created
   * false. Edit the parts with emailCampaigns.templates.update, emailCampaigns.audiences.update and
   * emailCampaigns.sequences.update.
   *
   * Operation `emailCampaigns.reEngagementSequences.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Set up re-engagement for inactive newsletter contacts
   * ```ts
   * await moreflow.emailCampaigns.reEngagementSequencesCreate({
   *   fromName: "Nordlicht Consulting GmbH",
   *   keepSubscribedUrl: "https://nordlicht-consulting.de",
   *   language: "de"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.reEngagementSequencesCreate({
   *   fromName: "Nordlicht Coaching",
   *   keepSubscribedUrl: "https://nordlicht-coaching.de/guide"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reEngagementSequencesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.create"]['output']>;

  /**
   * Get email campaigns re engagement sequence.
   *
   * Returns the account re-engagement sequence (null until
   * emailCampaigns.reEngagementSequences.create creates it), contacts.inactive (clients that are
   * inactive and not yet excluded: the audience emailCampaigns.sequences.enroll({ sequenceId })
   * enrolls), contacts.sunset (clients excluded from campaign-class mail after staying unengaged 14
   * days past their re-engagement email), the rules behind both counts, and capabilities: canCreate
   * when the account has no re-engagement sequence yet, canEnroll when it has an active one.
   * Archived clients are not counted. Read-only.
   *
   * Operation `emailCampaigns.reEngagementSequences.get` (query, beta, contract v1).
   *
   * @example Check inactive contacts before starting re-engagement
   * ```ts
   * await moreflow.emailCampaigns.reEngagementSequencesGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.reEngagementSequencesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reEngagementSequencesGet(
    input?: EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.get"]['output']>;

  /**
   * Get email campaigns re engagement settings.
   *
   * Returns autoEnroll (off by default) and capabilities.canManage (account owner or admin). When
   * on, a scheduled job enrolls each inactive contact once in the account re-engagement sequence
   * (see emailCampaigns.reEngagementSequences.get) with the consent, double opt-in and suppression
   * rules of emailCampaigns.sequences.enroll. Read-only.
   *
   * Operation `emailCampaigns.reEngagementSettings.get` (query, beta, contract v1).
   *
   * @example Read the re-engagement setting
   * ```ts
   * await moreflow.emailCampaigns.reEngagementSettingsGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.reEngagementSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reEngagementSettingsGet(
    input?: EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.get"]['output']>;

  /**
   * Update email campaigns re engagement settings.
   *
   * Sets autoEnroll. Requires capabilities.canManage (account owner or admin); other members get
   * FORBIDDEN with a recovery to emailCampaigns.reEngagementSettings.get. When on, the hourly job
   * enrolls inactive contacts that never had a re-engagement email, in bounded batches, into the
   * account re-engagement sequence, each at most once; a contact that re-engages and later turns
   * inactive again is excluded from campaigns without a second re-engagement email. The job needs an
   * active re-engagement sequence: create it with emailCampaigns.reEngagementSequences.create.
   * Turning it off stops further enrollments; enrolled contacts finish the sequence.
   *
   * Operation `emailCampaigns.reEngagementSettings.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Turn on automatic re-engagement
   * ```ts
   * await moreflow.emailCampaigns.reEngagementSettingsUpdate({
   *   autoEnroll: true
   * });
   * ```
   *
   * @example Turn off automatic re-engagement
   * ```ts
   * await moreflow.emailCampaigns.reEngagementSettingsUpdate({
   *   autoEnroll: false
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.reEngagementSettingsUpdate({
   *   autoEnroll: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reEngagementSettingsUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.update"]['output']>;

  /**
   * Resume email campaign.
   *
   * Moves a paused campaign back to sending so its remaining queued recipients are delivered.
   * Resuming sends email again, so it always requires explicit confirmation. Pausing again with
   * emailCampaigns.pause stops the recipients that are not yet delivered.
   *
   * Operation `emailCampaigns.resume` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Resume the paused newsletter send
   * ```ts
   * await moreflow.emailCampaigns.resume({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.resume({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  resume(
    input: EmailCampaignsContractMap["emailCampaigns.resume"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.resume"]['output']>;

  /**
   * Get email campaigns revenue.
   *
   * Credits each retained payment (net of refunds) to at most one campaign: the latest campaign
   * touch of the paying client at or before the payment and no older than lookbackDays (default 30).
   * A touch is a human link click of a recipient sent with tracking consent (bot clicks excluded),
   * or a checkout that carried the campaign id (mf_ecid), which wins a tie at the same instant.
   * Totals are per currency and never converted. Returns NOT_FOUND for an unknown campaign; list the
   * payments with emailCampaigns.revenue.payments.list.
   *
   * Operation `emailCampaigns.revenue.get` (query, beta, contract v1).
   *
   * @example Revenue of a newsletter
   * ```ts
   * await moreflow.emailCampaigns.revenueGet({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  revenueGet(
    input: EmailCampaignsContractMap["emailCampaigns.revenue.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.revenue.get"]['output']>;

  /**
   * List email campaigns revenue payments.
   *
   * Returns the payments emailCampaigns.revenue.get counts for the campaign, with client, currency,
   * retained net, gross, refunded amount, status, when it was received, and whether a checkout
   * carrying the campaign id (direct) or a link click (click) won the attribution, with the winning
   * touch time. Same lookbackDays rule. Returns NOT_FOUND for an unknown campaign.
   *
   * Operation `emailCampaigns.revenue.payments.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("emailCampaigns.revenue.payments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.revenue.payments.list`.
   *
   * @example Payments of a newsletter
   * ```ts
   * await moreflow.emailCampaigns.revenuePaymentsList({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  revenuePaymentsList(
    input: EmailCampaignsContractMap["emailCampaigns.revenue.payments.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.revenue.payments.list"]['output']>;

  /**
   * Schedule email campaign.
   *
   * Sets the campaign to scheduled for the given scheduledFor timestamp (ISO 8601), optionally
   * applying updates to its fields first, and registers the delivery job. Recipients are resolved at
   * send time and each client receives the campaign at its primary email address. Returns the
   * scheduled time and job id. The schedule can be cancelled with emailCampaigns.schedules.delete
   * until sending starts; after that the delivery is irreversible.
   *
   * Operation `emailCampaigns.schedule` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_TOPIC_SEQUENCE_STEP`: The update attempts to change the preference topic on a sequence
   *   step campaign. Recovery: `operations.discovery.get`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_SCHEDULE_IN_PAST`: The scheduledFor timestamp is in the past. Recovery:
   *   `emailCampaigns.schedule`.
   * - `EMAIL_CAMPAIGN_STATE_CONFLICT`: Another request changed the campaign status before scheduling
   *   completed. Recovery: `emailCampaigns.get`.
   * - `RECIPIENT_COUNT_CHANGED`: The eligible recipient count changed after approval and no longer
   *   matches recipientCount. Recovery: `emailCampaigns.audiences.previewCount.get`.
   *
   * @example Schedule the newsletter for Monday morning
   * ```ts
   * await moreflow.emailCampaigns.schedule({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   scheduledFor: "2026-09-14T07:30:00.000Z",
   *   recipientCount: 412
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.schedule({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   scheduledFor: "Nordlicht Coaching",
   *   recipientCount: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  schedule(
    input: EmailCampaignsContractMap["emailCampaigns.schedule"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.schedule"]['output']>;

  /**
   * Delete email campaigns schedule.
   *
   * Returns a scheduled campaign to draft and clears its scheduled time and delivery job, so nothing
   * is sent at the planned time. The audience, template and content are kept, and the campaign can
   * be scheduled again with emailCampaigns.schedule. Only campaigns in the scheduled status can be
   * cancelled.
   *
   * Operation `emailCampaigns.schedules.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Cancel the Monday newsletter schedule
   * ```ts
   * await moreflow.emailCampaigns.schedulesDelete({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.schedulesDelete({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  schedulesDelete(
    input: EmailCampaignsContractMap["emailCampaigns.schedules.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.schedules.delete"]['output']>;

  /**
   * Send email campaign.
   *
   * Resolves the recipients of the campaign, optionally applies last-minute updates to its fields,
   * checks the account sending quota and email provider readiness, then moves the campaign to
   * sending and queues the individual emails. Each client receives the campaign at its primary email
   * address; there is no per-send recipient choice. Returns the send preparation result with the
   * recipient count. Delivery cannot be recalled once queued, so it always requires explicit
   * confirmation.
   *
   * Operation `emailCampaigns.send` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_TOPIC_SEQUENCE_STEP`: The update attempts to change the preference topic on a sequence
   *   step campaign. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_STATE_CONFLICT`: Another request changed the campaign status before sending
   *   started. Recovery: `emailCampaigns.get`.
   * - `RECIPIENT_COUNT_CHANGED`: The eligible recipient count changed after approval and no longer
   *   matches recipientCount. Recovery: `emailCampaigns.audiences.previewCount.get`.
   *
   * @example Send the approved newsletter
   * ```ts
   * await moreflow.emailCampaigns.send({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   recipientCount: 412
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.send({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   recipientCount: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  send(
    input: EmailCampaignsContractMap["emailCampaigns.send"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.send"]['output']>;

  /**
   * Create email campaigns sequence pause.
   *
   * Transitions the sequence identified by sequenceId to paused; steps that have not been sent yet
   * stay pending and resume from the same position once the sequence is reactivated via
   * emailCampaigns.sequences.update with status active. Fails with EMAIL_SEQUENCE_CONFLICT when the
   * sequence changed concurrently.
   *
   * Operation `emailCampaigns.sequencePauses.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_CONFLICT`: The email sequence changed while it was being paused. Recovery:
   *   `emailCampaigns.sequences.get`.
   *
   * @example Stop a sequence while templates are reworked
   * ```ts
   * await moreflow.emailCampaigns.sequencePausesCreate({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   * @deprecated Use `emailCampaigns.sequences.pause`; this operation may be removed after 2027-06-15.
   */
  sequencePausesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.sequencePauses.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequencePauses.create"]['output']>;

  /**
   * Create email campaigns sequence.
   *
   * Stores a new sequence with a name, fromName (sender display name), optional replyTo (reply-to
   * address of every step e-mail), optional default audienceId, and 1 to 20 ordered steps; each step
   * names an existing email template, a subject, the delay after the previous step, and optional
   * sendWindow (whole hours, deferred to the next window start, in the window timezone or the
   * account timezone), exit conditions (tag_added needs exitTagId), and A/B variant. The sequence is
   * saved as active with revision 1, but no emails go out until emailCampaigns.sequences.enroll is
   * called. Fails with EMAIL_SEQUENCE_TEMPLATE_NOT_FOUND when a template is missing.
   *
   * Operation `emailCampaigns.sequences.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_TEMPLATE_NOT_FOUND`: One or more sequence templates were not found. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Two-step onboarding sequence with a three-day gap
   * ```ts
   * await moreflow.emailCampaigns.sequencesCreate({
   *   name: "Onboarding Neukunden",
   *   fromName: "Nordlicht Consulting",
   *   steps: [
   *     {
   *       id: "welcome",
   *       subject: "Willkommen bei Nordlicht Consulting GmbH",
   *       templateId: "tpl-onboarding-welcome",
   *       delayAfterPreviousMinutes: 0
   *     },
   *     {
   *       id: "checkin",
   *       subject: "Wie läuft der Start?",
   *       templateId: "tpl-onboarding-checkin",
   *       delayAfterPreviousMinutes: 4320,
   *       exitConditions: [
   *         "replied",
   *         "unsubscribed"
   *       ]
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sequencesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.create"]['output']>;

  /**
   * Enroll email campaigns sequence.
   *
   * Starts the sequence identified by sequenceId for either a single clientId or every member of an
   * existing audienceId (one of the two is required). Each client is enrolled with its primary email
   * address, which every step sends to. Fails with EMAIL_SEQUENCE_REPLY_TO_REQUIRED when neither the
   * sequence replyTo nor a sending-domain reply-to default resolves (configure replyTo in the
   * moreflow web app). A single client must have privacyConsent, a confirmed double opt-in when the
   * account requires it, and an address that has not unsubscribed; otherwise the call fails with
   * EMAIL_SEQUENCE_CONSENT_MISSING (recovery: clients.update), EMAIL_SEQUENCE_DOUBLE_OPT_IN_MISSING
   * (send double opt-in in the moreflow web app) or EMAIL_ADDRESS_SUPPRESSED. Audience members that
   * fail the audience consent rule or have unsubscribed are skipped and counted, as are members
   * already enrolled. Only active sequences accept enrollments; always asks for confirmation because
   * the first step is scheduled to send.
   *
   * Operation `emailCampaigns.sequences.enroll` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_PAUSED`: The sequence is paused. Recovery: `emailCampaigns.sequences.update`.
   * - `EMAIL_SEQUENCE_CLIENT_INELIGIBLE`: The client is missing, deleted, blocked or has no email.
   *   Recovery: `clients.list`.
   * - `EMAIL_SEQUENCE_CONSENT_MISSING`: The client has not granted privacy consent. Recovery:
   *   `clients.update`.
   * - `EMAIL_SEQUENCE_DOUBLE_OPT_IN_MISSING`: The account requires unconfirmed double opt-in.
   *   Recovery: `clients.get`.
   * - `EMAIL_ADDRESS_SUPPRESSED`: The email address unsubscribed from this account. Recovery:
   *   `clients.update`.
   * - `EMAIL_SEQUENCE_AUDIENCE_REQUIRED`: Neither input nor sequence selects an audience or client.
   *   Recovery: `emailCampaigns.sequences.enroll`.
   * - `EMAIL_SEQUENCE_AUDIENCE_NOT_FOUND`: The saved audience does not exist. Recovery:
   *   `emailCampaigns.sequences.enroll`.
   * - `DEPENDENCY_UNAVAILABLE`: The sending-domain reply-to address could not be read; retry the
   *   request. Recovery: `emailCampaigns.sequences.enroll`.
   * - `EMAIL_SEQUENCE_REPLY_TO_REQUIRED`: The sequence has no reply-to address (replyTo) and no
   *   verified sending domain with one; set replyTo before enrolling recipients. Recovery:
   *   `emailCampaigns.sequences.update`.
   *
   * @example Enroll a newly signed client in onboarding
   * ```ts
   * await moreflow.emailCampaigns.sequencesEnroll({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sequencesEnroll(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.enroll"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.enroll"]['output']>;

  /**
   * Get email campaigns sequence.
   *
   * Returns the full sequence identified by sequenceId: name, fromName, audience, ordered steps with
   * templates, delays, send windows, exit conditions, and A/B variants, the current revision (needed
   * for emailCampaigns.sequences.update), and active or paused status. Fails with
   * EMAIL_SEQUENCE_NOT_FOUND when the id is unknown. Read-only.
   *
   * Operation `emailCampaigns.sequences.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Inspect a sequence before editing it
   * ```ts
   * await moreflow.emailCampaigns.sequencesGet({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sequencesGet(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.get"]['output']>;

  /**
   * List email campaigns sequences.
   *
   * Returns up to limit (default 50, max 100) sequence summaries for the account covering both
   * active and paused sequences, each with id, name, status, number of steps, and revision. Use
   * emailCampaigns.sequences.get for the step details of one sequence. Read-only.
   *
   * Operation `emailCampaigns.sequences.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("emailCampaigns.sequences.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or was issued by a different listing. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Show all nurture sequences
   * ```ts
   * await moreflow.emailCampaigns.sequencesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sequencesList(
    input?: EmailCampaignsContractMap["emailCampaigns.sequences.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.list"]['output']>;

  /**
   * Get email campaigns sequences metrics.
   *
   * Returns aggregated metrics for the sequence identified by sequenceId: total enrollments, how
   * many are still active or completed, exits broken down by reason (replied, unsubscribed, bounced,
   * complained, suppressed, converted, tag_added, client_not_sendable, stopped), and steps: per step
   * and A/B variant the sent, delivered, bounced, unique opens and unique clicks summed from the
   * step-send campaigns, with uniqueHumanOpens and uniqueHumanClicks (machine opens such as mail
   * privacy proxy prefetches and bot clicks left out) and the campaign rates (deliveryRate,
   * openRate, clickRate, clickToOpenRate, bounceRate, complaintRate, unsubscribeRate, humanOpenRate,
   * humanClickRate, humanClickToOpenRate; null when the denominator is zero). Opens and clicks count
   * tracked recipients only; prefer the human rates when judging a step. stepsTruncated is true when
   * the step counts cover only part of a very large sequence. No messages are sent and nothing
   * changes. Read-only.
   *
   * Operation `emailCampaigns.sequences.metrics.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Report on the onboarding sequence performance
   * ```ts
   * await moreflow.emailCampaigns.sequencesMetricsGet({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   * @deprecated Use `emailCampaigns.sequences.summary.get`; this operation may be removed after 2027-06-15.
   */
  sequencesMetricsGet(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.metrics.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.metrics.get"]['output']>;

  /**
   * Pause email campaigns sequence.
   *
   * Transitions the sequence identified by sequenceId to paused; steps that have not been sent yet
   * stay pending and resume from the same position once the sequence is reactivated via
   * emailCampaigns.sequences.update with status active. Fails with EMAIL_SEQUENCE_CONFLICT when the
   * sequence changed concurrently.
   *
   * Operation `emailCampaigns.sequences.pause` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_CONFLICT`: The email sequence changed while it was being paused. Recovery:
   *   `emailCampaigns.sequences.get`.
   *
   * @example Stop a sequence while templates are reworked
   * ```ts
   * await moreflow.emailCampaigns.sequencesPause({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sequencesPause(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.pause"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.pause"]['output']>;

  /**
   * Get email campaigns sequences summary.
   *
   * Returns aggregated metrics for the sequence identified by sequenceId: total enrollments, how
   * many are still active or completed, exits broken down by reason (replied, unsubscribed, bounced,
   * complained, suppressed, converted, tag_added, client_not_sendable, stopped), and steps: per step
   * and A/B variant the sent, delivered, bounced, unique opens and unique clicks summed from the
   * step-send campaigns, with uniqueHumanOpens and uniqueHumanClicks (machine opens such as mail
   * privacy proxy prefetches and bot clicks left out) and the campaign rates (deliveryRate,
   * openRate, clickRate, clickToOpenRate, bounceRate, complaintRate, unsubscribeRate, humanOpenRate,
   * humanClickRate, humanClickToOpenRate; null when the denominator is zero). Opens and clicks count
   * tracked recipients only; prefer the human rates when judging a step. stepsTruncated is true when
   * the step counts cover only part of a very large sequence. No messages are sent and nothing
   * changes. Read-only.
   *
   * Operation `emailCampaigns.sequences.summary.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Report on the onboarding sequence performance
   * ```ts
   * await moreflow.emailCampaigns.sequencesSummaryGet({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sequencesSummaryGet(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.summary.get"]['output']>;

  /**
   * Unenroll email campaigns sequence.
   *
   * Marks the client's active enrollments as exited with exitReason stopped. Pass sequenceId to stop
   * one sequence, or omit it to stop every active enrollment of the client across all sequences,
   * paused ones included. Enrollments that already completed, failed, or exited are left unchanged.
   * Returns the number stopped and their enrollmentIds; zero means the client had no active
   * enrollment, which is not an error. Nothing is sent. A stopped enrollment stays on record, so
   * emailCampaigns.sequences.enroll reports it as alreadyEnrolled and does not restart it. Fails
   * with EMAIL_SEQUENCE_NOT_FOUND when sequenceId is unknown, and with
   * EMAIL_SEQUENCE_ENROLLMENT_CONFLICT (retryable) when an enrollment is mid-send or changed during
   * the stop; repeating the call is safe.
   *
   * Operation `emailCampaigns.sequences.unenroll` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The sequenceId does not name a sequence of the account. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_ENROLLMENT_CONFLICT`: An enrollment was mid-send or changed during the stop;
   *   repeating the call stops the remainder. Recovery: `emailCampaigns.sequences.unenroll`.
   *
   * @example Stop a client in one nurture sequence
   * ```ts
   * await moreflow.emailCampaigns.sequencesUnenroll({
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sequencesUnenroll(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.unenroll"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.unenroll"]['output']>;

  /**
   * Update email campaigns sequence.
   *
   * Overwrites the sequence identified by sequenceId with the supplied name, fromName, optional
   * replyTo, optional audienceId, and full steps list, and bumps the revision. Omitting replyTo
   * clears it, so the step e-mails fall back to the sending-domain reply-to default.
   * expectedRevision must match the current revision or the call fails with a conflict so concurrent
   * edits are not lost; the previous revision can be restored by submitting it again. Pass status
   * active to resume a paused sequence (fails with EMAIL_SEQUENCE_REPLY_TO_REQUIRED, recovery: this
   * operation with requiredFields replyTo, when neither replyTo nor a sending-domain reply-to
   * default resolves): enrolled recipients continue from their current step, and steps that came due
   * during the pause are sent by the next sequence run, so resuming can send several due steps soon
   * after the call. Omit status to keep the current status.
   *
   * Operation `emailCampaigns.sequences.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_REVISION_CONFLICT`: The email sequence was changed by another request. Recovery:
   *   `emailCampaigns.sequences.get`.
   * - `EMAIL_SEQUENCE_TEMPLATE_NOT_FOUND`: One or more sequence templates were not found. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `DEPENDENCY_UNAVAILABLE`: The sending-domain reply-to address could not be read; retry the
   *   request. Recovery: `emailCampaigns.sequences.update`.
   * - `EMAIL_SEQUENCE_REPLY_TO_REQUIRED`: The sequence has no reply-to address (replyTo) and no
   *   verified sending domain with one; set replyTo before resuming the sequence. Recovery:
   *   `emailCampaigns.sequences.update`.
   *
   * @example Shorten the delay before the second email
   * ```ts
   * await moreflow.emailCampaigns.sequencesUpdate({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35",
   *   expectedRevision: 1,
   *   name: "Onboarding Neukunden",
   *   fromName: "Nordlicht Consulting",
   *   steps: [
   *     {
   *       id: "welcome",
   *       subject: "Willkommen bei Nordlicht Consulting GmbH",
   *       templateId: "tpl-onboarding-welcome",
   *       delayAfterPreviousMinutes: 0
   *     },
   *     {
   *       id: "checkin",
   *       subject: "Wie läuft der Start?",
   *       templateId: "tpl-onboarding-checkin",
   *       delayAfterPreviousMinutes: 2880
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sequencesUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.update"]['output']>;

  /**
   * List email campaigns template campaigns.
   *
   * Returns the campaigns of the account whose content is built from the given communication
   * template id, with their status and summary metrics, so a template change can be checked against
   * the campaigns that depend on it. limit caps the result at 200. Per-step campaigns that email
   * sequences create are left out unless includeSequenceSteps is true.
   *
   * Operation `emailCampaigns.templateCampaigns.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("emailCampaigns.templateCampaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.templateCampaigns.list`.
   *
   * @example Campaigns built from a template before editing it
   * ```ts
   * await moreflow.emailCampaigns.templateCampaignsList({
   *   templateId: "d3e7b1f9-4a2c-4d6e-8f0b-5c9a1e3d7b2f",
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.templateCampaignsList({
   *   templateId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templateCampaignsList(
    input: EmailCampaignsContractMap["emailCampaigns.templateCampaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templateCampaigns.list"]['output']>;

  /**
   * Create email campaigns template.
   *
   * Creates an active email template for the authenticated account with its name, subject, preview
   * text, description, and content components, and returns the saved template. This stores template
   * content and sends nothing; edit it later with emailCampaigns.templates.update.
   *
   * Operation `emailCampaigns.templates.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Create a newsletter template
   * ```ts
   * await moreflow.emailCampaigns.templatesCreate({
   *   name: "Monthly update",
   *   subject: "News from Moreflow",
   *   previewText: "What changed this month",
   *   components: [
   *     {
   *       id: "intro",
   *       type: "text",
   *       props: {
   *         text: "Hello {{firstName}}"
   *       }
   *     }
   *   ]
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.templatesCreate({
   *   name: "Nordlicht Coaching",
   *   components: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.templates.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.create"]['output']>;

  /**
   * Delete email campaigns template.
   *
   * Archives the email template so it no longer appears in template lists. Refused with CONFLICT
   * while a scheduled or sending campaign uses the template, or a published automation has a
   * send-email step that uses it; the error context lists those campaigns and automations and the
   * recovery names the operation that lists them. Draft campaigns and draft automations do not block
   * deletion.
   *
   * Operation `emailCampaigns.templates.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The email template is still used by a scheduled or sending campaign or by a
   *   published automation. Recovery: `emailCampaigns.templateCampaigns.list`.
   *
   * @example Delete an unused template
   * ```ts
   * await moreflow.emailCampaigns.templatesDelete({
   *   templateId: "8e1d4c7b-2a5f-4b9e-9c3d-6f0a1b2c3d4e"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.templatesDelete({
   *   templateId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesDelete(
    input: EmailCampaignsContractMap["emailCampaigns.templates.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.delete"]['output']>;

  /**
   * Get email campaigns template.
   *
   * Returns one non-archived email template of the authenticated account with its subject, preview
   * text, description, and content components. Fails with NOT_FOUND when the template does not exist
   * or is archived.
   *
   * Operation `emailCampaigns.templates.get` (query, beta, contract v2).
   *
   * @example Load a template before editing it
   * ```ts
   * await moreflow.emailCampaigns.templatesGet({
   *   templateId: "8e1d4c7b-2a5f-4b9e-9c3d-6f0a1b2c3d4e"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.templatesGet({
   *   templateId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesGet(
    input: EmailCampaignsContractMap["emailCampaigns.templates.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.get"]['output']>;

  /**
   * List email campaigns templates.
   *
   * Returns the non-archived email templates of the authenticated account with their name, subject,
   * preview text, description, and content components. Use the template id as templateId when
   * creating or editing a campaign or a send-email step. Returns at most 200 templates; nextCursor
   * is always null.
   *
   * Operation `emailCampaigns.templates.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("emailCampaigns.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.templates.list`.
   *
   * @example Templates available for a campaign
   * ```ts
   * await moreflow.emailCampaigns.templatesList({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.templatesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesList(
    input?: EmailCampaignsContractMap["emailCampaigns.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.list"]['output']>;

  /**
   * Update email campaigns template.
   *
   * Replaces the name, subject, preview text, description, and content components of the email
   * template with the given templateId and returns the saved template. Refused with NOT_FOUND when
   * the template does not exist or is archived. This changes stored template content and sends
   * nothing.
   *
   * Operation `emailCampaigns.templates.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Rename a template and change its subject
   * ```ts
   * await moreflow.emailCampaigns.templatesUpdate({
   *   templateId: "8e1d4c7b-2a5f-4b9e-9c3d-6f0a1b2c3d4e",
   *   name: "Monthly update v2",
   *   subject: "News from Moreflow",
   *   components: [
   *     {
   *       id: "intro",
   *       type: "text",
   *       props: {
   *         text: "Hello {{firstName}}"
   *       }
   *     }
   *   ]
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.templatesUpdate({
   *   templateId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   name: "Nordlicht Coaching",
   *   components: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  templatesUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.templates.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.update"]['output']>;

  /**
   * Create email campaigns test send.
   *
   * Renders the campaign with its current template and delivers one copy to testEmail without
   * changing the campaign status or its audience. Draft and scheduled campaigns only. When Flow or
   * an automation sends the test, testEmail must belong to an active member of the account;
   * otherwise the call fails with VALIDATION_ERROR and a recovery pointing to
   * users.memberships.list. Succeeds only when the copy was sent: a suppressed address fails with
   * RECIPIENT_SUPPRESSED (check suppressions in the moreflow web app), any other unsent outcome with
   * PROVIDER_ERROR.
   *
   * Operation `emailCampaigns.testSends.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `PROVIDER_ERROR`: The email provider failed to deliver the test copy. Recovery:
   *   `operations.discovery.get`.
   * - `RECIPIENT_SUPPRESSED`: The testEmail address is on the account suppression list and cannot
   *   receive email. Recovery: `operations.discovery.get`.
   *
   * @example Send a test of the newsletter to the account owner
   * ```ts
   * await moreflow.emailCampaigns.testSendsCreate({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   testEmail: "inhaberin@nordlicht-consulting.example.com"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.testSendsCreate({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   testEmail: "team@nordlicht-coaching.de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  testSendsCreate(
    input: EmailCampaignsContractMap["emailCampaigns.testSends.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.testSends.create"]['output']>;

  /**
   * Update email campaign.
   *
   * Applies the given fields (name, subject, previewText, audienceId, templateId, templateName,
   * fromName, replyTo, senderLocalPart, sendingDomainId, topic, abTest) to the campaign with that id
   * and returns the updated campaign; omitted fields stay unchanged, sendingDomainId null clears the
   * chosen domain, and senderLocalPart null goes back to the account sender settings prefix (the
   * account setting itself never changes). topic is newsletter or product_updates and decides which
   * preference-center opt-outs skip the campaign; it is refused for sequence step campaigns.
   * excludeRoleAddresses true leaves role addresses (info@, noreply@, ...) out (skip reason
   * role_address), false sends to them again. abTest null removes the A/B test. Intended for drafts
   * and scheduled campaigns before they go out; changes are local and can be reverted with another
   * update.
   *
   * Operation `emailCampaigns.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_AB_TEST_INVALID`: The provided abTest configuration is invalid (for example, missing
   *   variants, invalid split percentage, or unsupported winner metric). Recovery:
   *   `emailCampaigns.update`.
   * - `CAMPAIGN_TOPIC_SEQUENCE_STEP`: The update attempts to change the preference topic on a sequence
   *   step campaign. Recovery: `operations.discovery.get`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_STATE_CONFLICT`: Another request changed the campaign status before this update
   *   completed. Recovery: `emailCampaigns.get`.
   *
   * @example Fix the subject line of a draft
   * ```ts
   * await moreflow.emailCampaigns.update({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   subject: "Neue Termine und Angebote im Herbst 2026"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.update({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  update(
    input: EmailCampaignsContractMap["emailCampaigns.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.update"]['output']>;

  /**
   * List email campaigns verification records.
   *
   * Returns the stored campaign verification records of the account, used to cross-check migrated or
   * synchronized campaign data against the source. Read-only; limit caps the result at 500.
   *
   * Operation `emailCampaigns.verificationRecords.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("emailCampaigns.verificationRecords.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.verificationRecords.list`.
   *
   * @example Verification records after a migration
   * ```ts
   * await moreflow.emailCampaigns.verificationRecordsList({
   *   limit: 100
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.verificationRecordsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  verificationRecordsList(
    input?: EmailCampaignsContractMap["emailCampaigns.verificationRecords.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.verificationRecords.list"]['output']>;

  /**
   * Get email campaigns video funnel.
   *
   * Returns one row per lead of the campaign (recipient rows and video shares joined by client),
   * with the furthest funnel stage, send and delivery times, the video page facts (opened, play,
   * percent watched, milestones), and booking attribution, plus campaign totals. Opens are an
   * unreliable signal: Apple Mail Privacy Protection and link scanners inflate them, so treat
   * played, watched and booked as the reliable signals. A lead without email tracking consent (and
   * not sent under the all-recipients policy) has opened and clicked set to null; the totals count
   * leads with an open or click on record and report untracked opens and clicks separately as
   * events. Returns a NOT_FOUND failure for an unknown campaign.
   *
   * Operation `emailCampaigns.videoFunnel.get` (query, beta, contract v2).
   *
   * @example Funnel of a video outreach campaign
   * ```ts
   * await moreflow.emailCampaigns.videoFunnelGet({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaigns.videoFunnelGet({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videoFunnelGet(
    input: EmailCampaignsContractMap["emailCampaigns.videoFunnel.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.videoFunnel.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface EmailCampaignsFlatMethods {
  /**
   * Create email campaigns audience.
   *
   * Stores a named recipient segment defined by client filters (combined with AND or OR),
   * include/exclude tags (matched with any or all). Every send to the audience only reaches clients
   * with marketing consent (privacyConsent). Returns the created audience; the audience is only a
   * definition and sends nothing, and it can be edited with emailCampaigns.audiences.update or
   * deleted later.
   *
   * Operation `emailCampaigns.audiences.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_CAMPAIGN_ID_IN_USE`: The caller-supplied audience id is already used by an existing
   *   audience. Recovery: `operations.discovery.get`.
   *
   * @example Newsletter audience of consenting customers
   * ```ts
   * await moreflow.emailCampaignsAudiencesCreate({
   *   name: "Newsletter Bestandskunden",
   *   description: "Alle aktiven Kunden mit Newsletter-Einwilligung",
   *   includeTags: [
   *     "kunde",
   *     "newsletter"
   *   ],
   *   tagLogic: "all"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsAudiencesCreate({
   *   name: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsAudiencesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.audiences.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.create"]['output']>;

  /**
   * Delete email campaigns audience.
   *
   * Deletes one saved email audience by id. It cannot be restored, and campaigns can no longer
   * target it; recreate it with emailCampaigns.audiences.create if needed. Contacts in the audience
   * are not deleted.
   *
   * Operation `emailCampaigns.audiences.delete` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsAudiencesDelete({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsAudiencesDelete(
    input: EmailCampaignsContractMap["emailCampaigns.audiences.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.delete"]['output']>;

  /**
   * Get email campaigns audience.
   *
   * Loads a single email audience of the account and returns its name, description, client filters,
   * filter logic, include/exclude tags, and estimated count. Fails with NOT_FOUND when the id is
   * unknown in this account.
   *
   * Operation `emailCampaigns.audiences.get` (query, beta, contract v2).
   *
   * @example Inspect the audience attached to a campaign
   * ```ts
   * await moreflow.emailCampaignsAudiencesGet({
   *   id: "b8d4f2a6-1c9e-4b3d-a7f5-6e2c0d8b4a1f"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsAudiencesGet({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsAudiencesGet(
    input: EmailCampaignsContractMap["emailCampaigns.audiences.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.get"]['output']>;

  /**
   * List email campaigns audiences.
   *
   * Returns the account email audiences, each with its name, description, client filters,
   * include/exclude tag rules, and last estimated recipient count. Only clients with marketing
   * consent are ever sent to. Use the audience id as audienceId when creating or updating a
   * campaign; limit caps the result at 500.
   *
   * Operation `emailCampaigns.audiences.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("emailCampaigns.audiences.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.audiences.list`.
   *
   * @example Audiences available for the next newsletter
   * ```ts
   * await moreflow.emailCampaignsAudiencesList({
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsAudiencesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsAudiencesList(
    input?: EmailCampaignsContractMap["emailCampaigns.audiences.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.list"]['output']>;

  /**
   * Get email campaigns audiences preview count.
   *
   * Resolves the given audience rules (client filters with AND/OR logic, include/exclude tags with
   * any/all logic) against the account clients and returns the recipient count plus the resolved
   * rule summary, without persisting anything. Pass an existing audience id to preview a saved
   * audience, or send the rules inline to test a draft segment. roleAddressCount says how many
   * recipients are at a role address (info@, noreply@, ...); excludeRoleAddresses counts them as
   * skipped (role_address) the way a campaign with that option sends.
   *
   * Operation `emailCampaigns.audiences.previewCount.get` (query, beta, contract v2).
   *
   * @example How many consenting newsletter subscribers are there
   * ```ts
   * await moreflow.emailCampaignsAudiencesPreviewCountGet({
   *   includeTags: [
   *     "newsletter"
   *   ],
   *   excludeTags: [
   *     "gekündigt"
   *   ],
   *   tagLogic: "all"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsAudiencesPreviewCountGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsAudiencesPreviewCountGet(
    input?: EmailCampaignsContractMap["emailCampaigns.audiences.previewCount.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.previewCount.get"]['output']>;

  /**
   * Update email campaigns audience.
   *
   * Overwrites the name, description, client filters, filter logic, include/exclude tags, tag logic
   * of the audience with the given id and returns the updated audience. Campaigns referencing the
   * audience resolve recipients from the new rules at send time; re-run the update with the previous
   * values to revert.
   *
   * Operation `emailCampaigns.audiences.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_CAMPAIGN_ID_IN_USE`: The caller-supplied audience id is already used by an existing
   *   audience. Recovery: `operations.discovery.get`.
   *
   * @example Exclude churned clients from an audience
   * ```ts
   * await moreflow.emailCampaignsAudiencesUpdate({
   *   id: "b8d4f2a6-1c9e-4b3d-a7f5-6e2c0d8b4a1f",
   *   name: "Newsletter Bestandskunden",
   *   includeTags: [
   *     "kunde",
   *     "newsletter"
   *   ],
   *   excludeTags: [
   *     "gekündigt"
   *   ],
   *   tagLogic: "all"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsAudiencesUpdate({
   *   name: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsAudiencesUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.audiences.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.audiences.update"]['output']>;

  /**
   * Create email campaign.
   *
   * Stores a new campaign in draft status with the given name and subject and optional preview text,
   * audienceId, templateId or templateName, fromName, replyTo, senderLocalPart (the address prefix
   * before the @; omitted uses the account sender settings prefix), and sendingDomainId (the id of a
   * verified sending domain configured in the moreflow web app), and an optional topic (newsletter
   * or product_updates, default newsletter) that decides which preference-center opt-outs skip the
   * campaign. excludeRoleAddresses true leaves role addresses (info@, noreply@, ...) out of the
   * campaign. An optional abTest stores a one-off A/B test in the campaign metadata. Returns the
   * created campaign. No email is sent; use emailCampaigns.send or emailCampaigns.schedule
   * afterwards, and edit or delete the draft freely until then.
   *
   * Operation `emailCampaigns.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_AB_TEST_INVALID`: The provided abTest configuration is invalid (for example, missing
   *   variants, invalid split percentage, or unsupported winner metric). Recovery:
   *   `emailCampaigns.create`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: A campaign transition check encounters a campaign that cannot
   *   be deleted in its current state. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_ID_IN_USE`: The caller-supplied campaign id is already used by an existing
   *   campaign. Recovery: `operations.discovery.get`.
   *
   * @example Draft the September newsletter
   * ```ts
   * await moreflow.emailCampaignsCreate({
   *   name: "Newsletter September 2026",
   *   subject: "Neue Termine und Angebote im Herbst",
   *   previewText: "Unsere Workshops und Aktionen für September",
   *   audienceId: "b8d4f2a6-1c9e-4b3d-a7f5-6e2c0d8b4a1f",
   *   templateId: "d3e7b1f9-4a2c-4d6e-8f0b-5c9a1e3d7b2f",
   *   fromName: "Nordlicht Consulting GmbH",
   *   replyTo: "kontakt@nordlicht-consulting.example.com"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsCreate({
   *   name: "Nordlicht Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsCreate(
    input: EmailCampaignsContractMap["emailCampaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.create"]['output']>;

  /**
   * Delete email campaign.
   *
   * Marks the campaign deleted so it no longer appears in campaign lists. A campaign that is still
   * sending stops at once and its undelivered recipients are not sent. No operation restores a
   * deleted campaign; already delivered emails and their recipient records are kept. Requires
   * explicit confirmation.
   *
   * Operation `emailCampaigns.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Delete an old draft campaign
   * ```ts
   * await moreflow.emailCampaignsDelete({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsDelete({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsDelete(
    input: EmailCampaignsContractMap["emailCampaigns.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.delete"]['output']>;

  /**
   * List email campaigns delivery failures.
   *
   * Returns the campaign recipients whose send failed, most recent first, with the classified reason
   * (for example hard bounce or invalid address) and the SMTP status. Pages with cursor and limit;
   * fails with NOT_FOUND for an unknown or deleted campaign. Read-only.
   *
   * Operation `emailCampaigns.deliveryFailures.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("emailCampaigns.deliveryFailures.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.deliveryFailures.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsDeliveryFailuresList({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsDeliveryFailuresList(
    input: EmailCampaignsContractMap["emailCampaigns.deliveryFailures.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.deliveryFailures.list"]['output']>;

  /**
   * Create email campaigns domain verified send.
   *
   * For a campaign whose only send blocker is EMAIL_CAMPAIGN_SENDING_DOMAIN_PENDING: approves the
   * eligible recipient count now, optionally applies updates first, and sets the campaign to
   * scheduled with waitingForSendingDomain true. The background domain check and the scheduled send
   * start it as soon as the domain is verified. If verification fails or another blocker appears,
   * the campaign moves to failed with that error and its recovery. Cancel with
   * emailCampaigns.schedules.delete until the send starts.
   *
   * Operation `emailCampaigns.domainVerifiedSends.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_TOPIC_SEQUENCE_STEP`: The update attempts to change the preference topic on a sequence
   *   step campaign. Recovery: `operations.discovery.get`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_SENDING_DOMAIN_ALREADY_VERIFIED`: The campaign sending domain is already
   *   verified and the campaign can be sent or scheduled directly. Recovery: `emailCampaigns.send`.
   * - `EMAIL_CAMPAIGN_STATE_CONFLICT`: Another request changed the campaign status before this update
   *   completed. Recovery: `emailCampaigns.get`.
   * - `RECIPIENT_COUNT_CHANGED`: The eligible recipient count changed after approval and no longer
   *   matches recipientCount. Recovery: `emailCampaigns.audiences.previewCount.get`.
   *
   * @example Send the newsletter once news.example.com is verified
   * ```ts
   * await moreflow.emailCampaignsDomainVerifiedSendsCreate({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   recipientCount: 412
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsDomainVerifiedSendsCreate({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   recipientCount: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsDomainVerifiedSendsCreate(
    input: EmailCampaignsContractMap["emailCampaigns.domainVerifiedSends.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.domainVerifiedSends.create"]['output']>;

  /**
   * Get email campaigns double opt in settings.
   *
   * Returns requireDoubleOptIn (off by default) and capabilities.canManage (account owner only).
   * When on, campaign and sequence sends skip clients without a confirmed double opt-in for their
   * current address (skip reason missing_double_opt_in). Read-only.
   *
   * Operation `emailCampaigns.doubleOptInSettings.get` (query, beta, contract v1).
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsDoubleOptInSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsDoubleOptInSettingsGet(
    input?: EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.get"]['output']>;

  /**
   * Update email campaigns double opt in settings.
   *
   * Sets requireDoubleOptIn. Requires capabilities.canManage (the account owner); other members get
   * FORBIDDEN with a recovery to emailCampaigns.doubleOptInSettings.get. Turning it on makes the
   * next audience resolution and every later send skip clients without a confirmed double opt-in.
   *
   * Operation `emailCampaigns.doubleOptInSettings.update` (mutation, beta, contract v3).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsDoubleOptInSettingsUpdate({
   *   requireDoubleOptIn: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsDoubleOptInSettingsUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.update"]['output']>;

  /**
   * Duplicate email campaign.
   *
   * Creates a draft keeping its audience, template, sender, subject and preview text. Its name is
   * the optional name given, otherwise the source name with " Copy" appended. Returns the new
   * campaign id. Nothing is sent; the copy stays a draft until it is scheduled or sent.
   *
   * Operation `emailCampaigns.duplicate` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: A campaign transition check encounters a campaign that cannot
   *   be deleted in its current state. Recovery: `emailCampaigns.get`.
   *
   * @example Copy the newsletter as a starting point for next month
   * ```ts
   * await moreflow.emailCampaignsDuplicate({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsDuplicate({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsDuplicate(
    input: EmailCampaignsContractMap["emailCampaigns.duplicate"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.duplicate"]['output']>;

  /**
   * Get email campaign.
   *
   * Loads a single campaign of the account and returns its name, subject, preview text, sender
   * settings, resolved audience and template references, status, schedule, send readiness, delivery
   * metrics, and revenue (last-click attributed payments per currency over 30 days; see
   * emailCampaigns.revenue.get for other windows). While the campaign is sending or paused, warmup
   * reports its sending domain warm-up: the current send window limit, heldCount (queued recipients
   * held until nextWindowAt without using an attempt) and estimatedCompletionAt; check domain
   * warm-up settings in the moreflow web app for domain-level details. Fails with NOT_FOUND when the
   * id is unknown in this account.
   *
   * Operation `emailCampaigns.get` (query, beta, contract v4).
   *
   * @example Check the status of a scheduled campaign
   * ```ts
   * await moreflow.emailCampaignsGet({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsGet({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsGet(
    input: EmailCampaignsContractMap["emailCampaigns.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.get"]['output']>;

  /**
   * Get email campaigns link click metrics.
   *
   * Returns each tracked link of one campaign, most clicked first, with raw click counts and human
   * counts that exclude bot clicks, plus a campaign total of clicks from recipients without tracking
   * consent. Read-only.
   *
   * Operation `emailCampaigns.linkClickMetrics.get` (query, beta, contract v2).
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsLinkClickMetricsGet({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsLinkClickMetricsGet(
    input: EmailCampaignsContractMap["emailCampaigns.linkClickMetrics.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.linkClickMetrics.get"]['output']>;

  /**
   * List email campaigns.
   *
   * Returns the account campaigns with name, subject, audience, status (draft, scheduled, sending,
   * paused, sent, failed, cancelled, deleted), schedule, and aggregated metrics such as recipients,
   * opens, and clicks. Filter by status or by sentAfterAt/sentBeforeAt timestamps; limit caps the
   * result. include revenue adds the last-click attributed revenue per currency (30-day lookback).
   * Per-step campaigns that email sequences create are left out unless includeSequenceSteps is true.
   *
   * Operation `emailCampaigns.list` (query, beta, contract v5).
   * Cursor-paginated: `iterate("emailCampaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.list`.
   *
   * @example Campaigns sent in the last quarter
   * ```ts
   * await moreflow.emailCampaignsList({
   *   status: "sent",
   *   sentAfterAt: "2026-06-01T00:00:00.000Z",
   *   sentBeforeAt: "2026-09-01T00:00:00.000Z",
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsList(
    input?: EmailCampaignsContractMap["emailCampaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.list"]['output']>;

  /**
   * Pause email campaign.
   *
   * Stops delivery of a campaign in the sending status: recipients that are not yet delivered wait
   * until emailCampaigns.resume is called. Emails already delivered cannot be recalled. Campaigns in
   * any other status cannot be paused.
   *
   * Operation `emailCampaigns.pause` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Pause the newsletter while the send is running
   * ```ts
   * await moreflow.emailCampaignsPause({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsPause({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsPause(
    input: EmailCampaignsContractMap["emailCampaigns.pause"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.pause"]['output']>;

  /**
   * Create email campaigns re engagement sequence.
   *
   * Creates an email template asking inactive contacts whether they still want the account's emails
   * (default content in language de or en, with a button linking to keepSubscribedUrl), a saved
   * audience of inactive contacts (filter engagementStatus equals inactive: at least 5 tracked
   * campaign emails over 90 days without a human open or click), and an active one-step sequence
   * with purpose re_engagement using both. Sends nothing: start the run with
   * emailCampaigns.sequences.enroll({ sequenceId }), which enrolls the inactive audience. A contact
   * that stays without a human open or click 14 days after its re-engagement email is excluded from
   * campaigns, sequences and automation emails (skip reason inactive) until it opens or clicks again
   * or grants marketing consent again; transactional mail is unaffected and nothing is deleted. When
   * the account already has a sequence with purpose re_engagement, returns it unchanged with created
   * false. Edit the parts with emailCampaigns.templates.update, emailCampaigns.audiences.update and
   * emailCampaigns.sequences.update.
   *
   * Operation `emailCampaigns.reEngagementSequences.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Set up re-engagement for inactive newsletter contacts
   * ```ts
   * await moreflow.emailCampaignsReEngagementSequencesCreate({
   *   fromName: "Nordlicht Consulting GmbH",
   *   keepSubscribedUrl: "https://nordlicht-consulting.de",
   *   language: "de"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsReEngagementSequencesCreate({
   *   fromName: "Nordlicht Coaching",
   *   keepSubscribedUrl: "https://nordlicht-coaching.de/guide"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsReEngagementSequencesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.create"]['output']>;

  /**
   * Get email campaigns re engagement sequence.
   *
   * Returns the account re-engagement sequence (null until
   * emailCampaigns.reEngagementSequences.create creates it), contacts.inactive (clients that are
   * inactive and not yet excluded: the audience emailCampaigns.sequences.enroll({ sequenceId })
   * enrolls), contacts.sunset (clients excluded from campaign-class mail after staying unengaged 14
   * days past their re-engagement email), the rules behind both counts, and capabilities: canCreate
   * when the account has no re-engagement sequence yet, canEnroll when it has an active one.
   * Archived clients are not counted. Read-only.
   *
   * Operation `emailCampaigns.reEngagementSequences.get` (query, beta, contract v1).
   *
   * @example Check inactive contacts before starting re-engagement
   * ```ts
   * await moreflow.emailCampaignsReEngagementSequencesGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsReEngagementSequencesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsReEngagementSequencesGet(
    input?: EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.get"]['output']>;

  /**
   * Get email campaigns re engagement settings.
   *
   * Returns autoEnroll (off by default) and capabilities.canManage (account owner or admin). When
   * on, a scheduled job enrolls each inactive contact once in the account re-engagement sequence
   * (see emailCampaigns.reEngagementSequences.get) with the consent, double opt-in and suppression
   * rules of emailCampaigns.sequences.enroll. Read-only.
   *
   * Operation `emailCampaigns.reEngagementSettings.get` (query, beta, contract v1).
   *
   * @example Read the re-engagement setting
   * ```ts
   * await moreflow.emailCampaignsReEngagementSettingsGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsReEngagementSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsReEngagementSettingsGet(
    input?: EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.get"]['output']>;

  /**
   * Update email campaigns re engagement settings.
   *
   * Sets autoEnroll. Requires capabilities.canManage (account owner or admin); other members get
   * FORBIDDEN with a recovery to emailCampaigns.reEngagementSettings.get. When on, the hourly job
   * enrolls inactive contacts that never had a re-engagement email, in bounded batches, into the
   * account re-engagement sequence, each at most once; a contact that re-engages and later turns
   * inactive again is excluded from campaigns without a second re-engagement email. The job needs an
   * active re-engagement sequence: create it with emailCampaigns.reEngagementSequences.create.
   * Turning it off stops further enrollments; enrolled contacts finish the sequence.
   *
   * Operation `emailCampaigns.reEngagementSettings.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Turn on automatic re-engagement
   * ```ts
   * await moreflow.emailCampaignsReEngagementSettingsUpdate({
   *   autoEnroll: true
   * });
   * ```
   *
   * @example Turn off automatic re-engagement
   * ```ts
   * await moreflow.emailCampaignsReEngagementSettingsUpdate({
   *   autoEnroll: false
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsReEngagementSettingsUpdate({
   *   autoEnroll: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsReEngagementSettingsUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.update"]['output']>;

  /**
   * Resume email campaign.
   *
   * Moves a paused campaign back to sending so its remaining queued recipients are delivered.
   * Resuming sends email again, so it always requires explicit confirmation. Pausing again with
   * emailCampaigns.pause stops the recipients that are not yet delivered.
   *
   * Operation `emailCampaigns.resume` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Resume the paused newsletter send
   * ```ts
   * await moreflow.emailCampaignsResume({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsResume({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsResume(
    input: EmailCampaignsContractMap["emailCampaigns.resume"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.resume"]['output']>;

  /**
   * Get email campaigns revenue.
   *
   * Credits each retained payment (net of refunds) to at most one campaign: the latest campaign
   * touch of the paying client at or before the payment and no older than lookbackDays (default 30).
   * A touch is a human link click of a recipient sent with tracking consent (bot clicks excluded),
   * or a checkout that carried the campaign id (mf_ecid), which wins a tie at the same instant.
   * Totals are per currency and never converted. Returns NOT_FOUND for an unknown campaign; list the
   * payments with emailCampaigns.revenue.payments.list.
   *
   * Operation `emailCampaigns.revenue.get` (query, beta, contract v1).
   *
   * @example Revenue of a newsletter
   * ```ts
   * await moreflow.emailCampaignsRevenueGet({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsRevenueGet(
    input: EmailCampaignsContractMap["emailCampaigns.revenue.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.revenue.get"]['output']>;

  /**
   * List email campaigns revenue payments.
   *
   * Returns the payments emailCampaigns.revenue.get counts for the campaign, with client, currency,
   * retained net, gross, refunded amount, status, when it was received, and whether a checkout
   * carrying the campaign id (direct) or a link click (click) won the attribution, with the winning
   * touch time. Same lookbackDays rule. Returns NOT_FOUND for an unknown campaign.
   *
   * Operation `emailCampaigns.revenue.payments.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("emailCampaigns.revenue.payments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.revenue.payments.list`.
   *
   * @example Payments of a newsletter
   * ```ts
   * await moreflow.emailCampaignsRevenuePaymentsList({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsRevenuePaymentsList(
    input: EmailCampaignsContractMap["emailCampaigns.revenue.payments.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.revenue.payments.list"]['output']>;

  /**
   * Schedule email campaign.
   *
   * Sets the campaign to scheduled for the given scheduledFor timestamp (ISO 8601), optionally
   * applying updates to its fields first, and registers the delivery job. Recipients are resolved at
   * send time and each client receives the campaign at its primary email address. Returns the
   * scheduled time and job id. The schedule can be cancelled with emailCampaigns.schedules.delete
   * until sending starts; after that the delivery is irreversible.
   *
   * Operation `emailCampaigns.schedule` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_TOPIC_SEQUENCE_STEP`: The update attempts to change the preference topic on a sequence
   *   step campaign. Recovery: `operations.discovery.get`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_SCHEDULE_IN_PAST`: The scheduledFor timestamp is in the past. Recovery:
   *   `emailCampaigns.schedule`.
   * - `EMAIL_CAMPAIGN_STATE_CONFLICT`: Another request changed the campaign status before scheduling
   *   completed. Recovery: `emailCampaigns.get`.
   * - `RECIPIENT_COUNT_CHANGED`: The eligible recipient count changed after approval and no longer
   *   matches recipientCount. Recovery: `emailCampaigns.audiences.previewCount.get`.
   *
   * @example Schedule the newsletter for Monday morning
   * ```ts
   * await moreflow.emailCampaignsSchedule({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   scheduledFor: "2026-09-14T07:30:00.000Z",
   *   recipientCount: 412
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsSchedule({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   scheduledFor: "Nordlicht Coaching",
   *   recipientCount: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSchedule(
    input: EmailCampaignsContractMap["emailCampaigns.schedule"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.schedule"]['output']>;

  /**
   * Delete email campaigns schedule.
   *
   * Returns a scheduled campaign to draft and clears its scheduled time and delivery job, so nothing
   * is sent at the planned time. The audience, template and content are kept, and the campaign can
   * be scheduled again with emailCampaigns.schedule. Only campaigns in the scheduled status can be
   * cancelled.
   *
   * Operation `emailCampaigns.schedules.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Cancel the Monday newsletter schedule
   * ```ts
   * await moreflow.emailCampaignsSchedulesDelete({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsSchedulesDelete({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSchedulesDelete(
    input: EmailCampaignsContractMap["emailCampaigns.schedules.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.schedules.delete"]['output']>;

  /**
   * Send email campaign.
   *
   * Resolves the recipients of the campaign, optionally applies last-minute updates to its fields,
   * checks the account sending quota and email provider readiness, then moves the campaign to
   * sending and queues the individual emails. Each client receives the campaign at its primary email
   * address; there is no per-send recipient choice. Returns the send preparation result with the
   * recipient count. Delivery cannot be recalled once queued, so it always requires explicit
   * confirmation.
   *
   * Operation `emailCampaigns.send` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_TOPIC_SEQUENCE_STEP`: The update attempts to change the preference topic on a sequence
   *   step campaign. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_STATE_CONFLICT`: Another request changed the campaign status before sending
   *   started. Recovery: `emailCampaigns.get`.
   * - `RECIPIENT_COUNT_CHANGED`: The eligible recipient count changed after approval and no longer
   *   matches recipientCount. Recovery: `emailCampaigns.audiences.previewCount.get`.
   *
   * @example Send the approved newsletter
   * ```ts
   * await moreflow.emailCampaignsSend({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   recipientCount: 412
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsSend({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   recipientCount: 0
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSend(
    input: EmailCampaignsContractMap["emailCampaigns.send"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.send"]['output']>;

  /**
   * Create email campaigns sequence pause.
   *
   * Transitions the sequence identified by sequenceId to paused; steps that have not been sent yet
   * stay pending and resume from the same position once the sequence is reactivated via
   * emailCampaigns.sequences.update with status active. Fails with EMAIL_SEQUENCE_CONFLICT when the
   * sequence changed concurrently.
   *
   * Operation `emailCampaigns.sequencePauses.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_CONFLICT`: The email sequence changed while it was being paused. Recovery:
   *   `emailCampaigns.sequences.get`.
   *
   * @example Stop a sequence while templates are reworked
   * ```ts
   * await moreflow.emailCampaignsSequencePausesCreate({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   * @deprecated Use `emailCampaigns.sequences.pause`; this operation may be removed after 2027-06-15.
   */
  emailCampaignsSequencePausesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.sequencePauses.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequencePauses.create"]['output']>;

  /**
   * Create email campaigns sequence.
   *
   * Stores a new sequence with a name, fromName (sender display name), optional replyTo (reply-to
   * address of every step e-mail), optional default audienceId, and 1 to 20 ordered steps; each step
   * names an existing email template, a subject, the delay after the previous step, and optional
   * sendWindow (whole hours, deferred to the next window start, in the window timezone or the
   * account timezone), exit conditions (tag_added needs exitTagId), and A/B variant. The sequence is
   * saved as active with revision 1, but no emails go out until emailCampaigns.sequences.enroll is
   * called. Fails with EMAIL_SEQUENCE_TEMPLATE_NOT_FOUND when a template is missing.
   *
   * Operation `emailCampaigns.sequences.create` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_TEMPLATE_NOT_FOUND`: One or more sequence templates were not found. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Two-step onboarding sequence with a three-day gap
   * ```ts
   * await moreflow.emailCampaignsSequencesCreate({
   *   name: "Onboarding Neukunden",
   *   fromName: "Nordlicht Consulting",
   *   steps: [
   *     {
   *       id: "welcome",
   *       subject: "Willkommen bei Nordlicht Consulting GmbH",
   *       templateId: "tpl-onboarding-welcome",
   *       delayAfterPreviousMinutes: 0
   *     },
   *     {
   *       id: "checkin",
   *       subject: "Wie läuft der Start?",
   *       templateId: "tpl-onboarding-checkin",
   *       delayAfterPreviousMinutes: 4320,
   *       exitConditions: [
   *         "replied",
   *         "unsubscribed"
   *       ]
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSequencesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.create"]['output']>;

  /**
   * Enroll email campaigns sequence.
   *
   * Starts the sequence identified by sequenceId for either a single clientId or every member of an
   * existing audienceId (one of the two is required). Each client is enrolled with its primary email
   * address, which every step sends to. Fails with EMAIL_SEQUENCE_REPLY_TO_REQUIRED when neither the
   * sequence replyTo nor a sending-domain reply-to default resolves (configure replyTo in the
   * moreflow web app). A single client must have privacyConsent, a confirmed double opt-in when the
   * account requires it, and an address that has not unsubscribed; otherwise the call fails with
   * EMAIL_SEQUENCE_CONSENT_MISSING (recovery: clients.update), EMAIL_SEQUENCE_DOUBLE_OPT_IN_MISSING
   * (send double opt-in in the moreflow web app) or EMAIL_ADDRESS_SUPPRESSED. Audience members that
   * fail the audience consent rule or have unsubscribed are skipped and counted, as are members
   * already enrolled. Only active sequences accept enrollments; always asks for confirmation because
   * the first step is scheduled to send.
   *
   * Operation `emailCampaigns.sequences.enroll` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_PAUSED`: The sequence is paused. Recovery: `emailCampaigns.sequences.update`.
   * - `EMAIL_SEQUENCE_CLIENT_INELIGIBLE`: The client is missing, deleted, blocked or has no email.
   *   Recovery: `clients.list`.
   * - `EMAIL_SEQUENCE_CONSENT_MISSING`: The client has not granted privacy consent. Recovery:
   *   `clients.update`.
   * - `EMAIL_SEQUENCE_DOUBLE_OPT_IN_MISSING`: The account requires unconfirmed double opt-in.
   *   Recovery: `clients.get`.
   * - `EMAIL_ADDRESS_SUPPRESSED`: The email address unsubscribed from this account. Recovery:
   *   `clients.update`.
   * - `EMAIL_SEQUENCE_AUDIENCE_REQUIRED`: Neither input nor sequence selects an audience or client.
   *   Recovery: `emailCampaigns.sequences.enroll`.
   * - `EMAIL_SEQUENCE_AUDIENCE_NOT_FOUND`: The saved audience does not exist. Recovery:
   *   `emailCampaigns.sequences.enroll`.
   * - `DEPENDENCY_UNAVAILABLE`: The sending-domain reply-to address could not be read; retry the
   *   request. Recovery: `emailCampaigns.sequences.enroll`.
   * - `EMAIL_SEQUENCE_REPLY_TO_REQUIRED`: The sequence has no reply-to address (replyTo) and no
   *   verified sending domain with one; set replyTo before enrolling recipients. Recovery:
   *   `emailCampaigns.sequences.update`.
   *
   * @example Enroll a newly signed client in onboarding
   * ```ts
   * await moreflow.emailCampaignsSequencesEnroll({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35",
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSequencesEnroll(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.enroll"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.enroll"]['output']>;

  /**
   * Get email campaigns sequence.
   *
   * Returns the full sequence identified by sequenceId: name, fromName, audience, ordered steps with
   * templates, delays, send windows, exit conditions, and A/B variants, the current revision (needed
   * for emailCampaigns.sequences.update), and active or paused status. Fails with
   * EMAIL_SEQUENCE_NOT_FOUND when the id is unknown. Read-only.
   *
   * Operation `emailCampaigns.sequences.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Inspect a sequence before editing it
   * ```ts
   * await moreflow.emailCampaignsSequencesGet({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSequencesGet(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.get"]['output']>;

  /**
   * List email campaigns sequences.
   *
   * Returns up to limit (default 50, max 100) sequence summaries for the account covering both
   * active and paused sequences, each with id, name, status, number of steps, and revision. Use
   * emailCampaigns.sequences.get for the step details of one sequence. Read-only.
   *
   * Operation `emailCampaigns.sequences.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("emailCampaigns.sequences.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or was issued by a different listing. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Show all nurture sequences
   * ```ts
   * await moreflow.emailCampaignsSequencesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSequencesList(
    input?: EmailCampaignsContractMap["emailCampaigns.sequences.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.list"]['output']>;

  /**
   * Get email campaigns sequences metrics.
   *
   * Returns aggregated metrics for the sequence identified by sequenceId: total enrollments, how
   * many are still active or completed, exits broken down by reason (replied, unsubscribed, bounced,
   * complained, suppressed, converted, tag_added, client_not_sendable, stopped), and steps: per step
   * and A/B variant the sent, delivered, bounced, unique opens and unique clicks summed from the
   * step-send campaigns, with uniqueHumanOpens and uniqueHumanClicks (machine opens such as mail
   * privacy proxy prefetches and bot clicks left out) and the campaign rates (deliveryRate,
   * openRate, clickRate, clickToOpenRate, bounceRate, complaintRate, unsubscribeRate, humanOpenRate,
   * humanClickRate, humanClickToOpenRate; null when the denominator is zero). Opens and clicks count
   * tracked recipients only; prefer the human rates when judging a step. stepsTruncated is true when
   * the step counts cover only part of a very large sequence. No messages are sent and nothing
   * changes. Read-only.
   *
   * Operation `emailCampaigns.sequences.metrics.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Report on the onboarding sequence performance
   * ```ts
   * await moreflow.emailCampaignsSequencesMetricsGet({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   * @deprecated Use `emailCampaigns.sequences.summary.get`; this operation may be removed after 2027-06-15.
   */
  emailCampaignsSequencesMetricsGet(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.metrics.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.metrics.get"]['output']>;

  /**
   * Pause email campaigns sequence.
   *
   * Transitions the sequence identified by sequenceId to paused; steps that have not been sent yet
   * stay pending and resume from the same position once the sequence is reactivated via
   * emailCampaigns.sequences.update with status active. Fails with EMAIL_SEQUENCE_CONFLICT when the
   * sequence changed concurrently.
   *
   * Operation `emailCampaigns.sequences.pause` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_CONFLICT`: The email sequence changed while it was being paused. Recovery:
   *   `emailCampaigns.sequences.get`.
   *
   * @example Stop a sequence while templates are reworked
   * ```ts
   * await moreflow.emailCampaignsSequencesPause({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSequencesPause(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.pause"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.pause"]['output']>;

  /**
   * Get email campaigns sequences summary.
   *
   * Returns aggregated metrics for the sequence identified by sequenceId: total enrollments, how
   * many are still active or completed, exits broken down by reason (replied, unsubscribed, bounced,
   * complained, suppressed, converted, tag_added, client_not_sendable, stopped), and steps: per step
   * and A/B variant the sent, delivered, bounced, unique opens and unique clicks summed from the
   * step-send campaigns, with uniqueHumanOpens and uniqueHumanClicks (machine opens such as mail
   * privacy proxy prefetches and bot clicks left out) and the campaign rates (deliveryRate,
   * openRate, clickRate, clickToOpenRate, bounceRate, complaintRate, unsubscribeRate, humanOpenRate,
   * humanClickRate, humanClickToOpenRate; null when the denominator is zero). Opens and clicks count
   * tracked recipients only; prefer the human rates when judging a step. stepsTruncated is true when
   * the step counts cover only part of a very large sequence. No messages are sent and nothing
   * changes. Read-only.
   *
   * Operation `emailCampaigns.sequences.summary.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   *
   * @example Report on the onboarding sequence performance
   * ```ts
   * await moreflow.emailCampaignsSequencesSummaryGet({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSequencesSummaryGet(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.summary.get"]['output']>;

  /**
   * Unenroll email campaigns sequence.
   *
   * Marks the client's active enrollments as exited with exitReason stopped. Pass sequenceId to stop
   * one sequence, or omit it to stop every active enrollment of the client across all sequences,
   * paused ones included. Enrollments that already completed, failed, or exited are left unchanged.
   * Returns the number stopped and their enrollmentIds; zero means the client had no active
   * enrollment, which is not an error. Nothing is sent. A stopped enrollment stays on record, so
   * emailCampaigns.sequences.enroll reports it as alreadyEnrolled and does not restart it. Fails
   * with EMAIL_SEQUENCE_NOT_FOUND when sequenceId is unknown, and with
   * EMAIL_SEQUENCE_ENROLLMENT_CONFLICT (retryable) when an enrollment is mid-send or changed during
   * the stop; repeating the call is safe.
   *
   * Operation `emailCampaigns.sequences.unenroll` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The sequenceId does not name a sequence of the account. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_ENROLLMENT_CONFLICT`: An enrollment was mid-send or changed during the stop;
   *   repeating the call stops the remainder. Recovery: `emailCampaigns.sequences.unenroll`.
   *
   * @example Stop a client in one nurture sequence
   * ```ts
   * await moreflow.emailCampaignsSequencesUnenroll({
   *   clientId: "a1e5d9c3-7b24-4f68-9d0a-2c6e8b4f1a37",
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSequencesUnenroll(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.unenroll"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.unenroll"]['output']>;

  /**
   * Update email campaigns sequence.
   *
   * Overwrites the sequence identified by sequenceId with the supplied name, fromName, optional
   * replyTo, optional audienceId, and full steps list, and bumps the revision. Omitting replyTo
   * clears it, so the step e-mails fall back to the sending-domain reply-to default.
   * expectedRevision must match the current revision or the call fails with a conflict so concurrent
   * edits are not lost; the previous revision can be restored by submitting it again. Pass status
   * active to resume a paused sequence (fails with EMAIL_SEQUENCE_REPLY_TO_REQUIRED, recovery: this
   * operation with requiredFields replyTo, when neither replyTo nor a sending-domain reply-to
   * default resolves): enrolled recipients continue from their current step, and steps that came due
   * during the pause are sent by the next sequence run, so resuming can send several due steps soon
   * after the call. Omit status to keep the current status.
   *
   * Operation `emailCampaigns.sequences.update` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_SEQUENCE_NOT_FOUND`: The requested sequence does not exist. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `EMAIL_SEQUENCE_REVISION_CONFLICT`: The email sequence was changed by another request. Recovery:
   *   `emailCampaigns.sequences.get`.
   * - `EMAIL_SEQUENCE_TEMPLATE_NOT_FOUND`: One or more sequence templates were not found. Recovery:
   *   `emailCampaigns.sequences.list`.
   * - `DEPENDENCY_UNAVAILABLE`: The sending-domain reply-to address could not be read; retry the
   *   request. Recovery: `emailCampaigns.sequences.update`.
   * - `EMAIL_SEQUENCE_REPLY_TO_REQUIRED`: The sequence has no reply-to address (replyTo) and no
   *   verified sending domain with one; set replyTo before resuming the sequence. Recovery:
   *   `emailCampaigns.sequences.update`.
   *
   * @example Shorten the delay before the second email
   * ```ts
   * await moreflow.emailCampaignsSequencesUpdate({
   *   sequenceId: "4d8a1f6c-3e92-4b57-a0c8-6f2e9d1b7a35",
   *   expectedRevision: 1,
   *   name: "Onboarding Neukunden",
   *   fromName: "Nordlicht Consulting",
   *   steps: [
   *     {
   *       id: "welcome",
   *       subject: "Willkommen bei Nordlicht Consulting GmbH",
   *       templateId: "tpl-onboarding-welcome",
   *       delayAfterPreviousMinutes: 0
   *     },
   *     {
   *       id: "checkin",
   *       subject: "Wie läuft der Start?",
   *       templateId: "tpl-onboarding-checkin",
   *       delayAfterPreviousMinutes: 2880
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsSequencesUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.sequences.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.sequences.update"]['output']>;

  /**
   * List email campaigns template campaigns.
   *
   * Returns the campaigns of the account whose content is built from the given communication
   * template id, with their status and summary metrics, so a template change can be checked against
   * the campaigns that depend on it. limit caps the result at 200. Per-step campaigns that email
   * sequences create are left out unless includeSequenceSteps is true.
   *
   * Operation `emailCampaigns.templateCampaigns.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("emailCampaigns.templateCampaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.templateCampaigns.list`.
   *
   * @example Campaigns built from a template before editing it
   * ```ts
   * await moreflow.emailCampaignsTemplateCampaignsList({
   *   templateId: "d3e7b1f9-4a2c-4d6e-8f0b-5c9a1e3d7b2f",
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsTemplateCampaignsList({
   *   templateId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsTemplateCampaignsList(
    input: EmailCampaignsContractMap["emailCampaigns.templateCampaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templateCampaigns.list"]['output']>;

  /**
   * Create email campaigns template.
   *
   * Creates an active email template for the authenticated account with its name, subject, preview
   * text, description, and content components, and returns the saved template. This stores template
   * content and sends nothing; edit it later with emailCampaigns.templates.update.
   *
   * Operation `emailCampaigns.templates.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Create a newsletter template
   * ```ts
   * await moreflow.emailCampaignsTemplatesCreate({
   *   name: "Monthly update",
   *   subject: "News from Moreflow",
   *   previewText: "What changed this month",
   *   components: [
   *     {
   *       id: "intro",
   *       type: "text",
   *       props: {
   *         text: "Hello {{firstName}}"
   *       }
   *     }
   *   ]
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsTemplatesCreate({
   *   name: "Nordlicht Coaching",
   *   components: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsTemplatesCreate(
    input: EmailCampaignsContractMap["emailCampaigns.templates.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.create"]['output']>;

  /**
   * Delete email campaigns template.
   *
   * Archives the email template so it no longer appears in template lists. Refused with CONFLICT
   * while a scheduled or sending campaign uses the template, or a published automation has a
   * send-email step that uses it; the error context lists those campaigns and automations and the
   * recovery names the operation that lists them. Draft campaigns and draft automations do not block
   * deletion.
   *
   * Operation `emailCampaigns.templates.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CONFLICT`: The email template is still used by a scheduled or sending campaign or by a
   *   published automation. Recovery: `emailCampaigns.templateCampaigns.list`.
   *
   * @example Delete an unused template
   * ```ts
   * await moreflow.emailCampaignsTemplatesDelete({
   *   templateId: "8e1d4c7b-2a5f-4b9e-9c3d-6f0a1b2c3d4e"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsTemplatesDelete({
   *   templateId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsTemplatesDelete(
    input: EmailCampaignsContractMap["emailCampaigns.templates.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.delete"]['output']>;

  /**
   * Get email campaigns template.
   *
   * Returns one non-archived email template of the authenticated account with its subject, preview
   * text, description, and content components. Fails with NOT_FOUND when the template does not exist
   * or is archived.
   *
   * Operation `emailCampaigns.templates.get` (query, beta, contract v2).
   *
   * @example Load a template before editing it
   * ```ts
   * await moreflow.emailCampaignsTemplatesGet({
   *   templateId: "8e1d4c7b-2a5f-4b9e-9c3d-6f0a1b2c3d4e"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsTemplatesGet({
   *   templateId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsTemplatesGet(
    input: EmailCampaignsContractMap["emailCampaigns.templates.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.get"]['output']>;

  /**
   * List email campaigns templates.
   *
   * Returns the non-archived email templates of the authenticated account with their name, subject,
   * preview text, description, and content components. Use the template id as templateId when
   * creating or editing a campaign or a send-email step. Returns at most 200 templates; nextCursor
   * is always null.
   *
   * Operation `emailCampaigns.templates.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("emailCampaigns.templates.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.templates.list`.
   *
   * @example Templates available for a campaign
   * ```ts
   * await moreflow.emailCampaignsTemplatesList({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsTemplatesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsTemplatesList(
    input?: EmailCampaignsContractMap["emailCampaigns.templates.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.list"]['output']>;

  /**
   * Update email campaigns template.
   *
   * Replaces the name, subject, preview text, description, and content components of the email
   * template with the given templateId and returns the saved template. Refused with NOT_FOUND when
   * the template does not exist or is archived. This changes stored template content and sends
   * nothing.
   *
   * Operation `emailCampaigns.templates.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Rename a template and change its subject
   * ```ts
   * await moreflow.emailCampaignsTemplatesUpdate({
   *   templateId: "8e1d4c7b-2a5f-4b9e-9c3d-6f0a1b2c3d4e",
   *   name: "Monthly update v2",
   *   subject: "News from Moreflow",
   *   components: [
   *     {
   *       id: "intro",
   *       type: "text",
   *       props: {
   *         text: "Hello {{firstName}}"
   *       }
   *     }
   *   ]
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsTemplatesUpdate({
   *   templateId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   name: "Nordlicht Coaching",
   *   components: []
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsTemplatesUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.templates.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.templates.update"]['output']>;

  /**
   * Create email campaigns test send.
   *
   * Renders the campaign with its current template and delivers one copy to testEmail without
   * changing the campaign status or its audience. Draft and scheduled campaigns only. When Flow or
   * an automation sends the test, testEmail must belong to an active member of the account;
   * otherwise the call fails with VALIDATION_ERROR and a recovery pointing to
   * users.memberships.list. Succeeds only when the copy was sent: a suppressed address fails with
   * RECIPIENT_SUPPRESSED (check suppressions in the moreflow web app), any other unsent outcome with
   * PROVIDER_ERROR.
   *
   * Operation `emailCampaigns.testSends.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `PROVIDER_ERROR`: The email provider failed to deliver the test copy. Recovery:
   *   `operations.discovery.get`.
   * - `RECIPIENT_SUPPRESSED`: The testEmail address is on the account suppression list and cannot
   *   receive email. Recovery: `operations.discovery.get`.
   *
   * @example Send a test of the newsletter to the account owner
   * ```ts
   * await moreflow.emailCampaignsTestSendsCreate({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   testEmail: "inhaberin@nordlicht-consulting.example.com"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsTestSendsCreate({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   testEmail: "team@nordlicht-coaching.de"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsTestSendsCreate(
    input: EmailCampaignsContractMap["emailCampaigns.testSends.create"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.testSends.create"]['output']>;

  /**
   * Update email campaign.
   *
   * Applies the given fields (name, subject, previewText, audienceId, templateId, templateName,
   * fromName, replyTo, senderLocalPart, sendingDomainId, topic, abTest) to the campaign with that id
   * and returns the updated campaign; omitted fields stay unchanged, sendingDomainId null clears the
   * chosen domain, and senderLocalPart null goes back to the account sender settings prefix (the
   * account setting itself never changes). topic is newsletter or product_updates and decides which
   * preference-center opt-outs skip the campaign; it is refused for sequence step campaigns.
   * excludeRoleAddresses true leaves role addresses (info@, noreply@, ...) out (skip reason
   * role_address), false sends to them again. abTest null removes the A/B test. Intended for drafts
   * and scheduled campaigns before they go out; changes are local and can be reverted with another
   * update.
   *
   * Operation `emailCampaigns.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   Recovery: `operations.discovery.get`.
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `CAMPAIGN_AB_TEST_INVALID`: The provided abTest configuration is invalid (for example, missing
   *   variants, invalid split percentage, or unsupported winner metric). Recovery:
   *   `emailCampaigns.update`.
   * - `CAMPAIGN_TOPIC_SEQUENCE_STEP`: The update attempts to change the preference topic on a sequence
   *   step campaign. Recovery: `operations.discovery.get`.
   * - `EMAIL_CAMPAIGN_DELETE_BLOCKED`: The campaign is in a state that blocks deletion or the
   *   requested transition. Recovery: `emailCampaigns.get`.
   * - `EMAIL_CAMPAIGN_STATE_CONFLICT`: Another request changed the campaign status before this update
   *   completed. Recovery: `emailCampaigns.get`.
   *
   * @example Fix the subject line of a draft
   * ```ts
   * await moreflow.emailCampaignsUpdate({
   *   id: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d",
   *   subject: "Neue Termine und Angebote im Herbst 2026"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsUpdate({
   *   id: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsUpdate(
    input: EmailCampaignsContractMap["emailCampaigns.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.update"]['output']>;

  /**
   * List email campaigns verification records.
   *
   * Returns the stored campaign verification records of the account, used to cross-check migrated or
   * synchronized campaign data against the source. Read-only; limit caps the result at 500.
   *
   * Operation `emailCampaigns.verificationRecords.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("emailCampaigns.verificationRecords.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `emailCampaigns.verificationRecords.list`.
   *
   * @example Verification records after a migration
   * ```ts
   * await moreflow.emailCampaignsVerificationRecordsList({
   *   limit: 100
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsVerificationRecordsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsVerificationRecordsList(
    input?: EmailCampaignsContractMap["emailCampaigns.verificationRecords.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.verificationRecords.list"]['output']>;

  /**
   * Get email campaigns video funnel.
   *
   * Returns one row per lead of the campaign (recipient rows and video shares joined by client),
   * with the furthest funnel stage, send and delivery times, the video page facts (opened, play,
   * percent watched, milestones), and booking attribution, plus campaign totals. Opens are an
   * unreliable signal: Apple Mail Privacy Protection and link scanners inflate them, so treat
   * played, watched and booked as the reliable signals. A lead without email tracking consent (and
   * not sent under the all-recipients policy) has opened and clicked set to null; the totals count
   * leads with an open or click on record and report untracked opens and clicks separately as
   * events. Returns a NOT_FOUND failure for an unknown campaign.
   *
   * Operation `emailCampaigns.videoFunnel.get` (query, beta, contract v2).
   *
   * @example Funnel of a video outreach campaign
   * ```ts
   * await moreflow.emailCampaignsVideoFunnelGet({
   *   campaignId: "c9a3e5d7-2b6f-4c1a-9e8d-4f7b0a2c6e1d"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.emailCampaignsVideoFunnelGet({
   *   campaignId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailCampaignsVideoFunnelGet(
    input: EmailCampaignsContractMap["emailCampaigns.videoFunnel.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailCampaignsContractMap["emailCampaigns.videoFunnel.get"]['output']>;
}

export const emailCampaignsMethodEntries: ReadonlyArray<readonly [method: string, operationId: EmailCampaignsOperationId]> = [
  ["emailCampaignsAudiencesCreate", "emailCampaigns.audiences.create"],
  ["emailCampaignsAudiencesDelete", "emailCampaigns.audiences.delete"],
  ["emailCampaignsAudiencesGet", "emailCampaigns.audiences.get"],
  ["emailCampaignsAudiencesList", "emailCampaigns.audiences.list"],
  ["emailCampaignsAudiencesPreviewCountGet", "emailCampaigns.audiences.previewCount.get"],
  ["emailCampaignsAudiencesUpdate", "emailCampaigns.audiences.update"],
  ["emailCampaignsCreate", "emailCampaigns.create"],
  ["emailCampaignsDelete", "emailCampaigns.delete"],
  ["emailCampaignsDeliveryFailuresList", "emailCampaigns.deliveryFailures.list"],
  ["emailCampaignsDomainVerifiedSendsCreate", "emailCampaigns.domainVerifiedSends.create"],
  ["emailCampaignsDoubleOptInSettingsGet", "emailCampaigns.doubleOptInSettings.get"],
  ["emailCampaignsDoubleOptInSettingsUpdate", "emailCampaigns.doubleOptInSettings.update"],
  ["emailCampaignsDuplicate", "emailCampaigns.duplicate"],
  ["emailCampaignsGet", "emailCampaigns.get"],
  ["emailCampaignsLinkClickMetricsGet", "emailCampaigns.linkClickMetrics.get"],
  ["emailCampaignsList", "emailCampaigns.list"],
  ["emailCampaignsPause", "emailCampaigns.pause"],
  ["emailCampaignsReEngagementSequencesCreate", "emailCampaigns.reEngagementSequences.create"],
  ["emailCampaignsReEngagementSequencesGet", "emailCampaigns.reEngagementSequences.get"],
  ["emailCampaignsReEngagementSettingsGet", "emailCampaigns.reEngagementSettings.get"],
  ["emailCampaignsReEngagementSettingsUpdate", "emailCampaigns.reEngagementSettings.update"],
  ["emailCampaignsResume", "emailCampaigns.resume"],
  ["emailCampaignsRevenueGet", "emailCampaigns.revenue.get"],
  ["emailCampaignsRevenuePaymentsList", "emailCampaigns.revenue.payments.list"],
  ["emailCampaignsSchedule", "emailCampaigns.schedule"],
  ["emailCampaignsSchedulesDelete", "emailCampaigns.schedules.delete"],
  ["emailCampaignsSend", "emailCampaigns.send"],
  ["emailCampaignsSequencePausesCreate", "emailCampaigns.sequencePauses.create"],
  ["emailCampaignsSequencesCreate", "emailCampaigns.sequences.create"],
  ["emailCampaignsSequencesEnroll", "emailCampaigns.sequences.enroll"],
  ["emailCampaignsSequencesGet", "emailCampaigns.sequences.get"],
  ["emailCampaignsSequencesList", "emailCampaigns.sequences.list"],
  ["emailCampaignsSequencesMetricsGet", "emailCampaigns.sequences.metrics.get"],
  ["emailCampaignsSequencesPause", "emailCampaigns.sequences.pause"],
  ["emailCampaignsSequencesSummaryGet", "emailCampaigns.sequences.summary.get"],
  ["emailCampaignsSequencesUnenroll", "emailCampaigns.sequences.unenroll"],
  ["emailCampaignsSequencesUpdate", "emailCampaigns.sequences.update"],
  ["emailCampaignsTemplateCampaignsList", "emailCampaigns.templateCampaigns.list"],
  ["emailCampaignsTemplatesCreate", "emailCampaigns.templates.create"],
  ["emailCampaignsTemplatesDelete", "emailCampaigns.templates.delete"],
  ["emailCampaignsTemplatesGet", "emailCampaigns.templates.get"],
  ["emailCampaignsTemplatesList", "emailCampaigns.templates.list"],
  ["emailCampaignsTemplatesUpdate", "emailCampaigns.templates.update"],
  ["emailCampaignsTestSendsCreate", "emailCampaigns.testSends.create"],
  ["emailCampaignsUpdate", "emailCampaigns.update"],
  ["emailCampaignsVerificationRecordsList", "emailCampaigns.verificationRecords.list"],
  ["emailCampaignsVideoFunnelGet", "emailCampaigns.videoFunnel.get"],
];

export function createEmailCampaignsModuleClient(invoker: OperationInvoker): EmailCampaignsModuleClient {
  return {
    audiencesCreate(input, options) {
      return invoker.invokeOperation("emailCampaigns.audiences.create", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.audiences.create"]['output']>;
    },
    audiencesDelete(input, options) {
      return invoker.invokeOperation("emailCampaigns.audiences.delete", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.audiences.delete"]['output']>;
    },
    audiencesGet(input, options) {
      return invoker.invokeOperation("emailCampaigns.audiences.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.audiences.get"]['output']>;
    },
    audiencesList(input = {}, options) {
      return invoker.invokeOperation("emailCampaigns.audiences.list", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.audiences.list"]['output']>;
    },
    audiencesPreviewCountGet(input = {}, options) {
      return invoker.invokeOperation("emailCampaigns.audiences.previewCount.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.audiences.previewCount.get"]['output']>;
    },
    audiencesUpdate(input, options) {
      return invoker.invokeOperation("emailCampaigns.audiences.update", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.audiences.update"]['output']>;
    },
    create(input, options) {
      return invoker.invokeOperation("emailCampaigns.create", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.create"]['output']>;
    },
    delete(input, options) {
      return invoker.invokeOperation("emailCampaigns.delete", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.delete"]['output']>;
    },
    deliveryFailuresList(input, options) {
      return invoker.invokeOperation("emailCampaigns.deliveryFailures.list", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.deliveryFailures.list"]['output']>;
    },
    domainVerifiedSendsCreate(input, options) {
      return invoker.invokeOperation("emailCampaigns.domainVerifiedSends.create", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.domainVerifiedSends.create"]['output']>;
    },
    doubleOptInSettingsGet(input = {}, options) {
      return invoker.invokeOperation("emailCampaigns.doubleOptInSettings.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.get"]['output']>;
    },
    doubleOptInSettingsUpdate(input, options) {
      return invoker.invokeOperation("emailCampaigns.doubleOptInSettings.update", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.doubleOptInSettings.update"]['output']>;
    },
    duplicate(input, options) {
      return invoker.invokeOperation("emailCampaigns.duplicate", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.duplicate"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("emailCampaigns.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.get"]['output']>;
    },
    linkClickMetricsGet(input, options) {
      return invoker.invokeOperation("emailCampaigns.linkClickMetrics.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.linkClickMetrics.get"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("emailCampaigns.list", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.list"]['output']>;
    },
    pause(input, options) {
      return invoker.invokeOperation("emailCampaigns.pause", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.pause"]['output']>;
    },
    reEngagementSequencesCreate(input, options) {
      return invoker.invokeOperation("emailCampaigns.reEngagementSequences.create", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.create"]['output']>;
    },
    reEngagementSequencesGet(input = {}, options) {
      return invoker.invokeOperation("emailCampaigns.reEngagementSequences.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSequences.get"]['output']>;
    },
    reEngagementSettingsGet(input = {}, options) {
      return invoker.invokeOperation("emailCampaigns.reEngagementSettings.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.get"]['output']>;
    },
    reEngagementSettingsUpdate(input, options) {
      return invoker.invokeOperation("emailCampaigns.reEngagementSettings.update", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.reEngagementSettings.update"]['output']>;
    },
    resume(input, options) {
      return invoker.invokeOperation("emailCampaigns.resume", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.resume"]['output']>;
    },
    revenueGet(input, options) {
      return invoker.invokeOperation("emailCampaigns.revenue.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.revenue.get"]['output']>;
    },
    revenuePaymentsList(input, options) {
      return invoker.invokeOperation("emailCampaigns.revenue.payments.list", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.revenue.payments.list"]['output']>;
    },
    schedule(input, options) {
      return invoker.invokeOperation("emailCampaigns.schedule", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.schedule"]['output']>;
    },
    schedulesDelete(input, options) {
      return invoker.invokeOperation("emailCampaigns.schedules.delete", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.schedules.delete"]['output']>;
    },
    send(input, options) {
      return invoker.invokeOperation("emailCampaigns.send", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.send"]['output']>;
    },
    sequencePausesCreate(input, options) {
      return invoker.invokeOperation("emailCampaigns.sequencePauses.create", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequencePauses.create"]['output']>;
    },
    sequencesCreate(input, options) {
      return invoker.invokeOperation("emailCampaigns.sequences.create", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequences.create"]['output']>;
    },
    sequencesEnroll(input, options) {
      return invoker.invokeOperation("emailCampaigns.sequences.enroll", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequences.enroll"]['output']>;
    },
    sequencesGet(input, options) {
      return invoker.invokeOperation("emailCampaigns.sequences.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequences.get"]['output']>;
    },
    sequencesList(input = {}, options) {
      return invoker.invokeOperation("emailCampaigns.sequences.list", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequences.list"]['output']>;
    },
    sequencesMetricsGet(input, options) {
      return invoker.invokeOperation("emailCampaigns.sequences.metrics.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequences.metrics.get"]['output']>;
    },
    sequencesPause(input, options) {
      return invoker.invokeOperation("emailCampaigns.sequences.pause", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequences.pause"]['output']>;
    },
    sequencesSummaryGet(input, options) {
      return invoker.invokeOperation("emailCampaigns.sequences.summary.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequences.summary.get"]['output']>;
    },
    sequencesUnenroll(input, options) {
      return invoker.invokeOperation("emailCampaigns.sequences.unenroll", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequences.unenroll"]['output']>;
    },
    sequencesUpdate(input, options) {
      return invoker.invokeOperation("emailCampaigns.sequences.update", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.sequences.update"]['output']>;
    },
    templateCampaignsList(input, options) {
      return invoker.invokeOperation("emailCampaigns.templateCampaigns.list", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.templateCampaigns.list"]['output']>;
    },
    templatesCreate(input, options) {
      return invoker.invokeOperation("emailCampaigns.templates.create", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.templates.create"]['output']>;
    },
    templatesDelete(input, options) {
      return invoker.invokeOperation("emailCampaigns.templates.delete", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.templates.delete"]['output']>;
    },
    templatesGet(input, options) {
      return invoker.invokeOperation("emailCampaigns.templates.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.templates.get"]['output']>;
    },
    templatesList(input = {}, options) {
      return invoker.invokeOperation("emailCampaigns.templates.list", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.templates.list"]['output']>;
    },
    templatesUpdate(input, options) {
      return invoker.invokeOperation("emailCampaigns.templates.update", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.templates.update"]['output']>;
    },
    testSendsCreate(input, options) {
      return invoker.invokeOperation("emailCampaigns.testSends.create", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.testSends.create"]['output']>;
    },
    update(input, options) {
      return invoker.invokeOperation("emailCampaigns.update", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.update"]['output']>;
    },
    verificationRecordsList(input = {}, options) {
      return invoker.invokeOperation("emailCampaigns.verificationRecords.list", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.verificationRecords.list"]['output']>;
    },
    videoFunnelGet(input, options) {
      return invoker.invokeOperation("emailCampaigns.videoFunnel.get", input, options) as Promise<EmailCampaignsContractMap["emailCampaigns.videoFunnel.get"]['output']>;
    },
  };
}
