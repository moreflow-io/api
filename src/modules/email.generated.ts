// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, EmailDeliverabilityInsightsGetOutputReason, EmailSenderSettingsGetOutput, EmailSendingDomainsWarmupGetOutput, EmailTrackingSettingsGetOutput } from '../shared-types.generated.js';

export type EmailContractMap = {
  "email.deliverability.insights.get": {
    input: { startAt?: string | undefined; endAt?: string | undefined; };
    output: { id: "deliverability_insights"; window: { startAt: string; endAt: string; }; tenant: { status: ("active") | ("paused") | ("reinstated") | ("not_isolated"); statusCheckedAt: (string) | (null); }; ownEvents: { counts: { sent: number; delivered: number; opened: number; clicked: number; bounced: number; complained: number; failed: number; }; rates: { deliveryRate: (number) | (null); openRate: (number) | (null); clickRate: (number) | (null); bounceRate: (number) | (null); complaintRate: (number) | (null); }; }; reputation: ({ status: "available"; findings: Array<{ kind: string; impact: (string) | (null); status: (string) | (null); description: (string) | (null); resourceKind: ("tenant") | ("identity") | ("other"); createdAt: (string) | (null); lastUpdatedAt: (string) | (null); }>; }) | ({ status: "unavailable"; reason: EmailDeliverabilityInsightsGetOutputReason; }); ispBreakdown: ({ status: "available"; isps: Array<{ isp: string; sent: number; openRate: (number) | (null); clickRate: (number) | (null); complaintRate: (number) | (null); bounceRate: (number) | (null); }>; }) | ({ status: "unavailable"; reason: EmailDeliverabilityInsightsGetOutputReason; }); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "email.inboundReplies.status.get": {
    input: Record<string, never>;
    output: { id: "inbound_replies_status"; active: boolean; replyDomain: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "email.newSenderLimit.get": {
    input: Record<string, never>;
    output: { id: "new_sender_limit"; limited: boolean; limit: (number) | (null); rule: { contactLimit: number; requiredCampaigns: number; minDeliveredPerCampaign: number; maxHardBounceRate: number; maxComplaintRate: number; settleHours: number; }; progress: { qualifyingCampaigns: number; requiredCampaigns: number; campaigns: Array<{ campaignId: string; name: string; sentAt: string; deliveredCount: number; hardBounceRate: (number) | (null); complaintRate: (number) | (null); verdict: ("qualifies") | ("settling") | ("too_few_delivered") | ("hard_bounce_rate") | ("complaint_rate"); }>; }; liftsWhen: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "email.senderSettings.get": {
    input: Record<string, never>;
    output: EmailSenderSettingsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "email.senderSettings.update": {
    input: { displayName?: (string) | (null) | undefined; localPart?: (string) | (null) | undefined; domain?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: EmailSenderSettingsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("DEPENDENCY_UNAVAILABLE") | ("EMAIL_SENDER_DOMAIN_NOT_VERIFIED")>;
  };
  "email.sendingDomains.warmup.get": {
    input: { sendingDomainId: string; };
    output: EmailSendingDomainsWarmupGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "email.sendingDomains.warmup.update": {
    input: { sendingDomainId: string; preset: ("conservative") | ("standard") | ("fast"); } & { confirm?: true | undefined; };
    output: EmailSendingDomainsWarmupGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "email.suppressions.delete": {
    input: { suppressionId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_SUPPRESSION_IS_CONSENT")>;
  };
  "email.suppressions.list": {
    input: { email?: string | undefined; kind?: ("deliverability") | ("consent") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; email: (string) | (null); kind: ("deliverability") | ("consent"); reason: (string) | (null); source: (string) | (null); clientId: (ApiClientId) | (null); campaignId: (string) | (null); suppressedAt: string; blocksTransactionalEmail: boolean; removable: boolean; canManage: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "email.trackingSettings.get": {
    input: Record<string, never>;
    output: EmailTrackingSettingsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "email.trackingSettings.update": {
    input: { transactional?: ("off") | ("consent_only") | ("all_recipients") | undefined; campaign?: ("off") | ("consent_only") | ("all_recipients") | undefined; acceptLegalResponsibility?: true | undefined; } & { confirm?: true | undefined; };
    output: EmailTrackingSettingsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("EMAIL_TRACKING_ALL_RECIPIENTS_REQUIRES_OWNER_SESSION") | ("EMAIL_TRACKING_ALL_RECIPIENTS_NOT_ACCEPTED")>;
  };
};

export type EmailOperationId = keyof EmailContractMap;

export const emailOperationIds = [
  "email.deliverability.insights.get",
  "email.inboundReplies.status.get",
  "email.newSenderLimit.get",
  "email.senderSettings.get",
  "email.senderSettings.update",
  "email.sendingDomains.warmup.get",
  "email.sendingDomains.warmup.update",
  "email.suppressions.delete",
  "email.suppressions.list",
  "email.trackingSettings.get",
  "email.trackingSettings.update",
] as const satisfies readonly EmailOperationId[];

export const emailOperationMetadata: Readonly<Record<EmailOperationId, PublicApiOperationMetadata>> = {
  "email.deliverability.insights.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "emailDeliverabilityInsightsGet",
    contractUri: "moreflow://operations/email.deliverability.insights.get/contract",
    outputSchemaUri: "moreflow://operations/email.deliverability.insights.get/output-schema",
    get errors() {
      return declaredErrors("email.deliverability.insights.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "email.inboundReplies.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailInboundRepliesStatusGet",
    contractUri: "moreflow://operations/email.inboundReplies.status.get/contract",
    outputSchemaUri: "moreflow://operations/email.inboundReplies.status.get/output-schema",
    get errors() {
      return declaredErrors("email.inboundReplies.status.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "email.newSenderLimit.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailNewSenderLimitGet",
    contractUri: "moreflow://operations/email.newSenderLimit.get/contract",
    outputSchemaUri: "moreflow://operations/email.newSenderLimit.get/output-schema",
    get errors() {
      return declaredErrors("email.newSenderLimit.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "email.senderSettings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailSenderSettingsGet",
    contractUri: "moreflow://operations/email.senderSettings.get/contract",
    outputSchemaUri: "moreflow://operations/email.senderSettings.get/output-schema",
    get errors() {
      return declaredErrors("email.senderSettings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "email.senderSettings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailSenderSettingsUpdate",
    contractUri: "moreflow://operations/email.senderSettings.update/contract",
    outputSchemaUri: "moreflow://operations/email.senderSettings.update/output-schema",
    get errors() {
      return declaredErrors("email.senderSettings.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,574,575]);
    }
  },
  "email.sendingDomains.warmup.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "emailSendingDomainsWarmupGet",
    contractUri: "moreflow://operations/email.sendingDomains.warmup.get/contract",
    outputSchemaUri: "moreflow://operations/email.sendingDomains.warmup.get/output-schema",
    get errors() {
      return declaredErrors("email.sendingDomains.warmup.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "email.sendingDomains.warmup.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailSendingDomainsWarmupUpdate",
    contractUri: "moreflow://operations/email.sendingDomains.warmup.update/contract",
    outputSchemaUri: "moreflow://operations/email.sendingDomains.warmup.update/output-schema",
    get errors() {
      return declaredErrors("email.sendingDomains.warmup.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "email.suppressions.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailSuppressionsDelete",
    contractUri: "moreflow://operations/email.suppressions.delete/contract",
    outputSchemaUri: "moreflow://operations/email.suppressions.delete/output-schema",
    get errors() {
      return declaredErrors("email.suppressions.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,576]);
    }
  },
  "email.suppressions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "emailSuppressionsList",
    contractUri: "moreflow://operations/email.suppressions.list/contract",
    outputSchemaUri: "moreflow://operations/email.suppressions.list/output-schema",
    get errors() {
      return declaredErrors("email.suppressions.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "email.trackingSettings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "emailTrackingSettingsGet",
    contractUri: "moreflow://operations/email.trackingSettings.get/contract",
    outputSchemaUri: "moreflow://operations/email.trackingSettings.get/output-schema",
    get errors() {
      return declaredErrors("email.trackingSettings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "email.trackingSettings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "emailTrackingSettingsUpdate",
    contractUri: "moreflow://operations/email.trackingSettings.update/contract",
    outputSchemaUri: "moreflow://operations/email.trackingSettings.update/output-schema",
    get errors() {
      return declaredErrors("email.trackingSettings.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,577,578]);
    }
  },
};

/** `client.email` and `createEmailClient()`: methods named without the `email` prefix. */
export interface EmailModuleClient {
  /**
   * Get email deliverability insight.
   *
   * Returns how the account's own email sends perform (open, click, bounce and complaint rates), the
   * sending reputation findings from the email provider, and engagement per inbox provider such as
   * Gmail or Outlook. Parts the provider cannot supply come back with an unavailable reason.
   * Read-only; use it to diagnose why campaign emails land in spam.
   *
   * Operation `email.deliverability.insights.get` (query, beta, contract v2).
   *
   * @example Read deliverability insights
   * ```ts
   * await moreflow.email.deliverabilityInsightsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  deliverabilityInsightsGet(
    input?: EmailContractMap["email.deliverability.insights.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.deliverability.insights.get"]['output']>;

  /**
   * Read email reply routing status.
   *
   * Returns active (replies to outbound CRM mail are recorded into the client conversation) and
   * replyDomain. Open to every account member. Never returns credentials or infrastructure names.
   * Read-only.
   *
   * Operation `email.inboundReplies.status.get` (query, beta, contract v1).
   *
   * @example Read reply routing status
   * ```ts
   * await moreflow.email.inboundRepliesStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  inboundRepliesStatusGet(
    input?: EmailContractMap["email.inboundReplies.status.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.inboundReplies.status.get"]['output']>;

  /**
   * Read the new-sender limit.
   *
   * An account without a clean sending history may import at most 1,000 contacts that count toward
   * the campaign audience (rows with a usable, non-disposable address and marketing consent) per
   * import, and send a campaign or enroll a sequence audience of at most 1,000 recipients. Returns
   * limited, limit (null once lifted), rule (the numbers), progress (qualifyingCampaigns of
   * requiredCampaigns and the newest sent campaigns with their verdict) and liftsWhen. The limit
   * lifts by itself once two campaigns with at least 100 delivered each stayed below 2 % hard
   * bounces and 0.08 % complaints for a day after sending; there is no identity check and nothing to
   * request. Larger imports fail with IMPORT_NEW_SENDER_LIMIT; larger campaign sends or schedules
   * fail with EMAIL_CAMPAIGN_NEW_SENDER_LIMIT. This read never changes data.
   *
   * Operation `email.newSenderLimit.get` (query, beta, contract v1).
   *
   * @example Read the new-sender limit
   * ```ts
   * await moreflow.email.newSenderLimitGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  newSenderLimitGet(
    input?: EmailContractMap["email.newSenderLimit.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.newSenderLimit.get"]['output']>;

  /**
   * Read email sender.
   *
   * Returns displayName and localPart (null when the default applies), domain (the stored default
   * sending domain, null when none), availableDomains (the account verified sending domains, the
   * only valid values for domain), domainStatus (resolved, ambiguous, missing or lookup_unavailable)
   * with domainRecovery (set only when ambiguous, pointing to email.senderSettings.update with
   * domain), the defaults, the verifiedDomain the sender uses, the resulting From and Reply-To,
   * capabilities.canManage (account owner only) and capabilities.canSendTest. displayName replaces
   * the brand name in From (null uses the brand or company name from company settings). localPart
   * replaces "notifications" before the @ of the sending domain (null uses notifications). The
   * sending domain is chosen in this order: a campaign uses its Reply-To domain when that is
   * verified; otherwise the stored default domain (domain) when it is still verified; otherwise the
   * single verified domain; otherwise, with several verified domains and no default, domainStatus is
   * "ambiguous" and mail goes out from the plain moreflow platform sender until a default is chosen.
   * Without any verified domain (domainStatus "missing") mail also uses the platform sender and
   * neither displayName nor localPart has an effect. Campaigns keep their own per-campaign sender
   * name but use localPart. Reply-To stays the company contact e-mail. This read never changes data.
   *
   * Operation `email.senderSettings.get` (query, beta, contract v1).
   *
   * @example Read the email sender
   * ```ts
   * await moreflow.email.senderSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  senderSettingsGet(
    input?: EmailContractMap["email.senderSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.senderSettings.get"]['output']>;

  /**
   * Update email sender.
   *
   * Sets displayName, localPart and/or domain; an omitted field stays unchanged, null or "" resets
   * it to the default (for domain: no default, so the single verified domain or the ambiguous state
   * applies). domain must be one of availableDomains from email.senderSettings.get; any other
   * domain, or a domain that is no longer verified, gives EMAIL_SENDER_DOMAIN_NOT_VERIFIED (400)
   * with a recovery to email.senderSettings.get. When the verified domains cannot be read the update
   * is not saved and returns DEPENDENCY_UNAVAILABLE (503). Requires capabilities.canManage (the
   * account owner); other members get FORBIDDEN with a recovery to email.senderSettings.get. An
   * invalid name gives EMAIL_SENDER_NAME_INVALID, an invalid prefix EMAIL_SENDER_LOCAL_PART_INVALID,
   * an invalid domain EMAIL_SENDER_DOMAIN_INVALID, each with a recovery naming the field.
   * displayName replaces the brand name in From (null uses the brand or company name from company
   * settings). localPart replaces "notifications" before the @ of the sending domain (null uses
   * notifications). The sending domain is chosen in this order: a campaign uses its Reply-To domain
   * when that is verified; otherwise the stored default domain (domain) when it is still verified;
   * otherwise the single verified domain; otherwise, with several verified domains and no default,
   * domainStatus is "ambiguous" and mail goes out from the plain moreflow platform sender until a
   * default is chosen. Without any verified domain (domainStatus "missing") mail also uses the
   * platform sender and neither displayName nor localPart has an effect. Campaigns keep their own
   * per-campaign sender name but use localPart. Reply-To stays the company contact e-mail. Applies
   * to later sends. Returns the same fields as email.senderSettings.get.
   *
   * Operation `email.senderSettings.update` (mutation, beta, contract v2).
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
   * - `DEPENDENCY_UNAVAILABLE`: The verified sending domains could not be read, so the default sending
   *   domain was not saved. Recovery: `email.senderSettings.get`.
   * - `EMAIL_SENDER_DOMAIN_NOT_VERIFIED`: The requested domain is not one of the account verified
   *   sending domains. Recovery: `email.senderSettings.get`.
   *
   * @example Send as "MPU West Termine" from termine@
   * ```ts
   * await moreflow.email.senderSettingsUpdate({
   *   displayName: "MPU West Termine",
   *   localPart: "termine"
   * });
   * ```
   *
   * @example Send tenant mail from mail.mpu-west.de
   * ```ts
   * await moreflow.email.senderSettingsUpdate({
   *   domain: "mail.mpu-west.de"
   * });
   * ```
   *
   * @example Use the brand name again
   * ```ts
   * await moreflow.email.senderSettingsUpdate({
   *   displayName: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  senderSettingsUpdate(
    input?: EmailContractMap["email.senderSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.senderSettings.update"]['output']>;

  /**
   * Read sending-domain warm-up.
   *
   * Returns preset (conservative, standard or fast) with the numbers of every preset, status
   * (established, warming, slowed or paused), dailyLimit and remaining for the current send window
   * (null when established), sentInWindow, reason (the rate that slowed or paused it),
   * windowStartedAt, nextWindowAt (when it sends again), rampStartedAt and rampStartReason (a
   * restart after a large import, or existing_sender for domains that already sent before warm-up),
   * and capabilities.canManage (owners and admins may change the preset with
   * email.sendingDomains.warmup.update). Every sending domain warms up: each send window (08:00 to
   * 08:00 in the account time zone) allows a number of campaign-class e-mails from the domain. The
   * limit starts at the preset initial limit and grows by the preset factor with the volume the
   * domain sent cleanly; it halves when bounces (2 %), deferrals (5 %) or complaints (0.05 %) rise
   * and pauses the next window above 4 % bounces, 15 % deferrals or 0.08 % complaints. A domain is
   * established (no limit) at 50,000 per window or after the preset ramp days with five clean
   * sending windows. Campaign recipients over the limit stay queued without using a delivery attempt
   * and go out, most engaged first, when the next window opens. An unknown sending domain gives
   * NOT_FOUND. This read never changes data.
   *
   * Operation `email.sendingDomains.warmup.get` (query, beta, contract v2).
   *
   * @example Read the warm-up of a sending domain
   * ```ts
   * await moreflow.email.sendingDomainsWarmupGet({
   *   sendingDomainId: "7c9e6679-7425-40de-944b-e07fc1f90ae7"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sendingDomainsWarmupGet(
    input: EmailContractMap["email.sendingDomains.warmup.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.sendingDomains.warmup.get"]['output']>;

  /**
   * Set sending-domain warm-up speed.
   *
   * Sets preset to conservative (100 per window, x1.3, established after 56 days), standard (250,
   * x1.5, 42 days; the default) or fast (1,000, x2, 28 days). Warm-up cannot be turned off. The new
   * preset applies at once: recipients the old limit held are released to be checked against it on
   * the next queue pass. Requires capabilities.canManage from email.sendingDomains.warmup.get
   * (account owners and admins); other members get FORBIDDEN with a recovery to that read. Every
   * sending domain warms up: each send window (08:00 to 08:00 in the account time zone) allows a
   * number of campaign-class e-mails from the domain. The limit starts at the preset initial limit
   * and grows by the preset factor with the volume the domain sent cleanly; it halves when bounces
   * (2 %), deferrals (5 %) or complaints (0.05 %) rise and pauses the next window above 4 % bounces,
   * 15 % deferrals or 0.08 % complaints. A domain is established (no limit) at 50,000 per window or
   * after the preset ramp days with five clean sending windows. Campaign recipients over the limit
   * stay queued without using a delivery attempt and go out, most engaged first, when the next
   * window opens. Returns the same fields as email.sendingDomains.warmup.get.
   *
   * Operation `email.sendingDomains.warmup.update` (mutation, beta, contract v2).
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
   * @example Warm up a domain fast
   * ```ts
   * await moreflow.email.sendingDomainsWarmupUpdate({
   *   sendingDomainId: "7c9e6679-7425-40de-944b-e07fc1f90ae7",
   *   preset: "fast"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  sendingDomainsWarmupUpdate(
    input: EmailContractMap["email.sendingDomains.warmup.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.sendingDomains.warmup.update"]['output']>;

  /**
   * Remove an email suppression.
   *
   * Deletes one deliverability entry. Requires canManage (the account owner); other members get
   * FORBIDDEN. A consent entry returns EMAIL_SUPPRESSION_IS_CONSENT. Remove an entry only after the
   * address was corrected or confirmed working: a new permanent bounce suppresses it again. Campaign
   * and sequence mail skips every entry. All other mail (transactional, system, conversation) skips
   * only deliverability entries: permanent bounces, spam complaints and addresses the provider
   * already suppresses. Consent entries (unsubscribes, opt-outs) are the recipient's decision and
   * cannot be removed here.
   *
   * Operation `email.suppressions.delete` (mutation, beta, contract v2).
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
   * - `EMAIL_SUPPRESSION_IS_CONSENT`: The entry is a recipient unsubscribe or opt-out, which cannot be
   *   removed by staff. Recovery: `email.suppressions.list`.
   *
   * @example Remove a bounce suppression
   * ```ts
   * await moreflow.email.suppressionsDelete({
   *   suppressionId: "8d2f5a7c-1e4b-4c93-b6a0-3f9e7d2c5b18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  suppressionsDelete(
    input: EmailContractMap["email.suppressions.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.suppressions.delete"]['output']>;

  /**
   * List email suppressions.
   *
   * Returns the account suppression entries newest first, paged by cursor, with each entry carrying
   * removable and canManage (true for the account owner). Campaign and sequence mail skips every
   * entry. All other mail (transactional, system, conversation) skips only deliverability entries:
   * permanent bounces, spam complaints and addresses the provider already suppresses. Consent
   * entries (unsubscribes, opt-outs) are the recipient's decision and cannot be removed here. This
   * read never changes data.
   *
   * Operation `email.suppressions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("email.suppressions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `email.suppressions.list`.
   *
   * @example List suppressions
   * ```ts
   * await moreflow.email.suppressionsList({});
   * ```
   *
   * @example Look up one address
   * ```ts
   * await moreflow.email.suppressionsList({
   *   email: "client@example.com"
   * });
   * ```
   *
   * @example Deliverability suppressions only
   * ```ts
   * await moreflow.email.suppressionsList({
   *   kind: "deliverability"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  suppressionsList(
    input?: EmailContractMap["email.suppressions.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.suppressions.list"]['output']>;

  /**
   * Read email tracking policy.
   *
   * Returns transactional and campaign, each with level (off | consent_only | all_recipients) and,
   * while all_recipients, its acceptance (when, by whom, basis owner_session or legacy_default);
   * legacyDefaultClasses lists the classes no owner or admin has confirmed since the policy was
   * introduced; capabilities.canManage is true for the account owner and admins, and
   * capabilities.canAcceptAllRecipients only for them in their own app session. The policy says what
   * the account allows per traffic class. Under consent_only a send is tracked only when it has
   * exactly one recipient without cc or bcc who gave tracking consent; under off nothing is tracked;
   * under all_recipients every send of that class is tracked. The sending domain only selects the
   * tracking host (the branded track.<domain> once active, else the shared Moreflow host), never
   * whether mail is tracked. Untracked sends carry no open pixel and no rewritten links. Clients
   * show the policy as editable only when canManage is true. This read never changes data.
   *
   * Operation `email.trackingSettings.get` (query, beta, contract v1).
   *
   * @example Read email tracking settings
   * ```ts
   * await moreflow.email.trackingSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  trackingSettingsGet(
    input?: EmailContractMap["email.trackingSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.trackingSettings.get"]['output']>;

  /**
   * Update email tracking policy.
   *
   * Sets transactional and/or campaign to off, consent_only or all_recipients; an omitted class
   * stays unchanged. Requires capabilities.canManage (the account owner or an admin); other members
   * get FORBIDDEN with a recovery to email.trackingSettings.get. all_recipients tracks every
   * recipient of that class, also without tracking consent, at the account's own legal risk: raising
   * a class to it, or confirming a legacy_default class, needs acceptLegalResponsibility: true (else
   * EMAIL_TRACKING_ALL_RECIPIENTS_NOT_ACCEPTED) and an owner's or admin's own app session (models,
   * tokens and services get EMAIL_TRACKING_ALL_RECIPIENTS_REQUIRES_OWNER_SESSION); it records when
   * and by whom it was accepted. Re-sending all_recipients without acceptLegalResponsibility leaves
   * an all_recipients class as it is. off and consent_only clear the acceptance and apply to later
   * sends. The policy says what the account allows per traffic class. Under consent_only a send is
   * tracked only when it has exactly one recipient without cc or bcc who gave tracking consent;
   * under off nothing is tracked; under all_recipients every send of that class is tracked. The
   * sending domain only selects the tracking host (the branded track.<domain> once active, else the
   * shared Moreflow host), never whether mail is tracked. Untracked sends carry no open pixel and no
   * rewritten links. Returns the same fields as email.trackingSettings.get.
   *
   * Operation `email.trackingSettings.update` (mutation, beta, contract v2).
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
   * - `EMAIL_TRACKING_ALL_RECIPIENTS_REQUIRES_OWNER_SESSION`: Setting or confirming all_recipients
   *   tracking requires an owner or admin app session. Recovery: `email.trackingSettings.get`.
   * - `EMAIL_TRACKING_ALL_RECIPIENTS_NOT_ACCEPTED`: Raising or confirming all_recipients tracking
   *   requires acceptLegalResponsibility: true. Recovery: `email.trackingSettings.get`.
   *
   * @example Track only recipients with consent
   * ```ts
   * await moreflow.email.trackingSettingsUpdate({
   *   transactional: "consent_only",
   *   campaign: "consent_only"
   * });
   * ```
   *
   * @example Stop tracking campaign mail
   * ```ts
   * await moreflow.email.trackingSettingsUpdate({
   *   campaign: "off"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  trackingSettingsUpdate(
    input?: EmailContractMap["email.trackingSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.trackingSettings.update"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface EmailFlatMethods {
  /**
   * Get email deliverability insight.
   *
   * Returns how the account's own email sends perform (open, click, bounce and complaint rates), the
   * sending reputation findings from the email provider, and engagement per inbox provider such as
   * Gmail or Outlook. Parts the provider cannot supply come back with an unavailable reason.
   * Read-only; use it to diagnose why campaign emails land in spam.
   *
   * Operation `email.deliverability.insights.get` (query, beta, contract v2).
   *
   * @example Read deliverability insights
   * ```ts
   * await moreflow.emailDeliverabilityInsightsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailDeliverabilityInsightsGet(
    input?: EmailContractMap["email.deliverability.insights.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.deliverability.insights.get"]['output']>;

  /**
   * Read email reply routing status.
   *
   * Returns active (replies to outbound CRM mail are recorded into the client conversation) and
   * replyDomain. Open to every account member. Never returns credentials or infrastructure names.
   * Read-only.
   *
   * Operation `email.inboundReplies.status.get` (query, beta, contract v1).
   *
   * @example Read reply routing status
   * ```ts
   * await moreflow.emailInboundRepliesStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailInboundRepliesStatusGet(
    input?: EmailContractMap["email.inboundReplies.status.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.inboundReplies.status.get"]['output']>;

  /**
   * Read the new-sender limit.
   *
   * An account without a clean sending history may import at most 1,000 contacts that count toward
   * the campaign audience (rows with a usable, non-disposable address and marketing consent) per
   * import, and send a campaign or enroll a sequence audience of at most 1,000 recipients. Returns
   * limited, limit (null once lifted), rule (the numbers), progress (qualifyingCampaigns of
   * requiredCampaigns and the newest sent campaigns with their verdict) and liftsWhen. The limit
   * lifts by itself once two campaigns with at least 100 delivered each stayed below 2 % hard
   * bounces and 0.08 % complaints for a day after sending; there is no identity check and nothing to
   * request. Larger imports fail with IMPORT_NEW_SENDER_LIMIT; larger campaign sends or schedules
   * fail with EMAIL_CAMPAIGN_NEW_SENDER_LIMIT. This read never changes data.
   *
   * Operation `email.newSenderLimit.get` (query, beta, contract v1).
   *
   * @example Read the new-sender limit
   * ```ts
   * await moreflow.emailNewSenderLimitGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailNewSenderLimitGet(
    input?: EmailContractMap["email.newSenderLimit.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.newSenderLimit.get"]['output']>;

  /**
   * Read email sender.
   *
   * Returns displayName and localPart (null when the default applies), domain (the stored default
   * sending domain, null when none), availableDomains (the account verified sending domains, the
   * only valid values for domain), domainStatus (resolved, ambiguous, missing or lookup_unavailable)
   * with domainRecovery (set only when ambiguous, pointing to email.senderSettings.update with
   * domain), the defaults, the verifiedDomain the sender uses, the resulting From and Reply-To,
   * capabilities.canManage (account owner only) and capabilities.canSendTest. displayName replaces
   * the brand name in From (null uses the brand or company name from company settings). localPart
   * replaces "notifications" before the @ of the sending domain (null uses notifications). The
   * sending domain is chosen in this order: a campaign uses its Reply-To domain when that is
   * verified; otherwise the stored default domain (domain) when it is still verified; otherwise the
   * single verified domain; otherwise, with several verified domains and no default, domainStatus is
   * "ambiguous" and mail goes out from the plain moreflow platform sender until a default is chosen.
   * Without any verified domain (domainStatus "missing") mail also uses the platform sender and
   * neither displayName nor localPart has an effect. Campaigns keep their own per-campaign sender
   * name but use localPart. Reply-To stays the company contact e-mail. This read never changes data.
   *
   * Operation `email.senderSettings.get` (query, beta, contract v1).
   *
   * @example Read the email sender
   * ```ts
   * await moreflow.emailSenderSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailSenderSettingsGet(
    input?: EmailContractMap["email.senderSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.senderSettings.get"]['output']>;

  /**
   * Update email sender.
   *
   * Sets displayName, localPart and/or domain; an omitted field stays unchanged, null or "" resets
   * it to the default (for domain: no default, so the single verified domain or the ambiguous state
   * applies). domain must be one of availableDomains from email.senderSettings.get; any other
   * domain, or a domain that is no longer verified, gives EMAIL_SENDER_DOMAIN_NOT_VERIFIED (400)
   * with a recovery to email.senderSettings.get. When the verified domains cannot be read the update
   * is not saved and returns DEPENDENCY_UNAVAILABLE (503). Requires capabilities.canManage (the
   * account owner); other members get FORBIDDEN with a recovery to email.senderSettings.get. An
   * invalid name gives EMAIL_SENDER_NAME_INVALID, an invalid prefix EMAIL_SENDER_LOCAL_PART_INVALID,
   * an invalid domain EMAIL_SENDER_DOMAIN_INVALID, each with a recovery naming the field.
   * displayName replaces the brand name in From (null uses the brand or company name from company
   * settings). localPart replaces "notifications" before the @ of the sending domain (null uses
   * notifications). The sending domain is chosen in this order: a campaign uses its Reply-To domain
   * when that is verified; otherwise the stored default domain (domain) when it is still verified;
   * otherwise the single verified domain; otherwise, with several verified domains and no default,
   * domainStatus is "ambiguous" and mail goes out from the plain moreflow platform sender until a
   * default is chosen. Without any verified domain (domainStatus "missing") mail also uses the
   * platform sender and neither displayName nor localPart has an effect. Campaigns keep their own
   * per-campaign sender name but use localPart. Reply-To stays the company contact e-mail. Applies
   * to later sends. Returns the same fields as email.senderSettings.get.
   *
   * Operation `email.senderSettings.update` (mutation, beta, contract v2).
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
   * - `DEPENDENCY_UNAVAILABLE`: The verified sending domains could not be read, so the default sending
   *   domain was not saved. Recovery: `email.senderSettings.get`.
   * - `EMAIL_SENDER_DOMAIN_NOT_VERIFIED`: The requested domain is not one of the account verified
   *   sending domains. Recovery: `email.senderSettings.get`.
   *
   * @example Send as "MPU West Termine" from termine@
   * ```ts
   * await moreflow.emailSenderSettingsUpdate({
   *   displayName: "MPU West Termine",
   *   localPart: "termine"
   * });
   * ```
   *
   * @example Send tenant mail from mail.mpu-west.de
   * ```ts
   * await moreflow.emailSenderSettingsUpdate({
   *   domain: "mail.mpu-west.de"
   * });
   * ```
   *
   * @example Use the brand name again
   * ```ts
   * await moreflow.emailSenderSettingsUpdate({
   *   displayName: null
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailSenderSettingsUpdate(
    input?: EmailContractMap["email.senderSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.senderSettings.update"]['output']>;

  /**
   * Read sending-domain warm-up.
   *
   * Returns preset (conservative, standard or fast) with the numbers of every preset, status
   * (established, warming, slowed or paused), dailyLimit and remaining for the current send window
   * (null when established), sentInWindow, reason (the rate that slowed or paused it),
   * windowStartedAt, nextWindowAt (when it sends again), rampStartedAt and rampStartReason (a
   * restart after a large import, or existing_sender for domains that already sent before warm-up),
   * and capabilities.canManage (owners and admins may change the preset with
   * email.sendingDomains.warmup.update). Every sending domain warms up: each send window (08:00 to
   * 08:00 in the account time zone) allows a number of campaign-class e-mails from the domain. The
   * limit starts at the preset initial limit and grows by the preset factor with the volume the
   * domain sent cleanly; it halves when bounces (2 %), deferrals (5 %) or complaints (0.05 %) rise
   * and pauses the next window above 4 % bounces, 15 % deferrals or 0.08 % complaints. A domain is
   * established (no limit) at 50,000 per window or after the preset ramp days with five clean
   * sending windows. Campaign recipients over the limit stay queued without using a delivery attempt
   * and go out, most engaged first, when the next window opens. An unknown sending domain gives
   * NOT_FOUND. This read never changes data.
   *
   * Operation `email.sendingDomains.warmup.get` (query, beta, contract v2).
   *
   * @example Read the warm-up of a sending domain
   * ```ts
   * await moreflow.emailSendingDomainsWarmupGet({
   *   sendingDomainId: "7c9e6679-7425-40de-944b-e07fc1f90ae7"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailSendingDomainsWarmupGet(
    input: EmailContractMap["email.sendingDomains.warmup.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.sendingDomains.warmup.get"]['output']>;

  /**
   * Set sending-domain warm-up speed.
   *
   * Sets preset to conservative (100 per window, x1.3, established after 56 days), standard (250,
   * x1.5, 42 days; the default) or fast (1,000, x2, 28 days). Warm-up cannot be turned off. The new
   * preset applies at once: recipients the old limit held are released to be checked against it on
   * the next queue pass. Requires capabilities.canManage from email.sendingDomains.warmup.get
   * (account owners and admins); other members get FORBIDDEN with a recovery to that read. Every
   * sending domain warms up: each send window (08:00 to 08:00 in the account time zone) allows a
   * number of campaign-class e-mails from the domain. The limit starts at the preset initial limit
   * and grows by the preset factor with the volume the domain sent cleanly; it halves when bounces
   * (2 %), deferrals (5 %) or complaints (0.05 %) rise and pauses the next window above 4 % bounces,
   * 15 % deferrals or 0.08 % complaints. A domain is established (no limit) at 50,000 per window or
   * after the preset ramp days with five clean sending windows. Campaign recipients over the limit
   * stay queued without using a delivery attempt and go out, most engaged first, when the next
   * window opens. Returns the same fields as email.sendingDomains.warmup.get.
   *
   * Operation `email.sendingDomains.warmup.update` (mutation, beta, contract v2).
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
   * @example Warm up a domain fast
   * ```ts
   * await moreflow.emailSendingDomainsWarmupUpdate({
   *   sendingDomainId: "7c9e6679-7425-40de-944b-e07fc1f90ae7",
   *   preset: "fast"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailSendingDomainsWarmupUpdate(
    input: EmailContractMap["email.sendingDomains.warmup.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.sendingDomains.warmup.update"]['output']>;

  /**
   * Remove an email suppression.
   *
   * Deletes one deliverability entry. Requires canManage (the account owner); other members get
   * FORBIDDEN. A consent entry returns EMAIL_SUPPRESSION_IS_CONSENT. Remove an entry only after the
   * address was corrected or confirmed working: a new permanent bounce suppresses it again. Campaign
   * and sequence mail skips every entry. All other mail (transactional, system, conversation) skips
   * only deliverability entries: permanent bounces, spam complaints and addresses the provider
   * already suppresses. Consent entries (unsubscribes, opt-outs) are the recipient's decision and
   * cannot be removed here.
   *
   * Operation `email.suppressions.delete` (mutation, beta, contract v2).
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
   * - `EMAIL_SUPPRESSION_IS_CONSENT`: The entry is a recipient unsubscribe or opt-out, which cannot be
   *   removed by staff. Recovery: `email.suppressions.list`.
   *
   * @example Remove a bounce suppression
   * ```ts
   * await moreflow.emailSuppressionsDelete({
   *   suppressionId: "8d2f5a7c-1e4b-4c93-b6a0-3f9e7d2c5b18"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailSuppressionsDelete(
    input: EmailContractMap["email.suppressions.delete"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.suppressions.delete"]['output']>;

  /**
   * List email suppressions.
   *
   * Returns the account suppression entries newest first, paged by cursor, with each entry carrying
   * removable and canManage (true for the account owner). Campaign and sequence mail skips every
   * entry. All other mail (transactional, system, conversation) skips only deliverability entries:
   * permanent bounces, spam complaints and addresses the provider already suppresses. Consent
   * entries (unsubscribes, opt-outs) are the recipient's decision and cannot be removed here. This
   * read never changes data.
   *
   * Operation `email.suppressions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("email.suppressions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `email.suppressions.list`.
   *
   * @example List suppressions
   * ```ts
   * await moreflow.emailSuppressionsList({});
   * ```
   *
   * @example Look up one address
   * ```ts
   * await moreflow.emailSuppressionsList({
   *   email: "client@example.com"
   * });
   * ```
   *
   * @example Deliverability suppressions only
   * ```ts
   * await moreflow.emailSuppressionsList({
   *   kind: "deliverability"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailSuppressionsList(
    input?: EmailContractMap["email.suppressions.list"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.suppressions.list"]['output']>;

  /**
   * Read email tracking policy.
   *
   * Returns transactional and campaign, each with level (off | consent_only | all_recipients) and,
   * while all_recipients, its acceptance (when, by whom, basis owner_session or legacy_default);
   * legacyDefaultClasses lists the classes no owner or admin has confirmed since the policy was
   * introduced; capabilities.canManage is true for the account owner and admins, and
   * capabilities.canAcceptAllRecipients only for them in their own app session. The policy says what
   * the account allows per traffic class. Under consent_only a send is tracked only when it has
   * exactly one recipient without cc or bcc who gave tracking consent; under off nothing is tracked;
   * under all_recipients every send of that class is tracked. The sending domain only selects the
   * tracking host (the branded track.<domain> once active, else the shared Moreflow host), never
   * whether mail is tracked. Untracked sends carry no open pixel and no rewritten links. Clients
   * show the policy as editable only when canManage is true. This read never changes data.
   *
   * Operation `email.trackingSettings.get` (query, beta, contract v1).
   *
   * @example Read email tracking settings
   * ```ts
   * await moreflow.emailTrackingSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailTrackingSettingsGet(
    input?: EmailContractMap["email.trackingSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.trackingSettings.get"]['output']>;

  /**
   * Update email tracking policy.
   *
   * Sets transactional and/or campaign to off, consent_only or all_recipients; an omitted class
   * stays unchanged. Requires capabilities.canManage (the account owner or an admin); other members
   * get FORBIDDEN with a recovery to email.trackingSettings.get. all_recipients tracks every
   * recipient of that class, also without tracking consent, at the account's own legal risk: raising
   * a class to it, or confirming a legacy_default class, needs acceptLegalResponsibility: true (else
   * EMAIL_TRACKING_ALL_RECIPIENTS_NOT_ACCEPTED) and an owner's or admin's own app session (models,
   * tokens and services get EMAIL_TRACKING_ALL_RECIPIENTS_REQUIRES_OWNER_SESSION); it records when
   * and by whom it was accepted. Re-sending all_recipients without acceptLegalResponsibility leaves
   * an all_recipients class as it is. off and consent_only clear the acceptance and apply to later
   * sends. The policy says what the account allows per traffic class. Under consent_only a send is
   * tracked only when it has exactly one recipient without cc or bcc who gave tracking consent;
   * under off nothing is tracked; under all_recipients every send of that class is tracked. The
   * sending domain only selects the tracking host (the branded track.<domain> once active, else the
   * shared Moreflow host), never whether mail is tracked. Untracked sends carry no open pixel and no
   * rewritten links. Returns the same fields as email.trackingSettings.get.
   *
   * Operation `email.trackingSettings.update` (mutation, beta, contract v2).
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
   * - `EMAIL_TRACKING_ALL_RECIPIENTS_REQUIRES_OWNER_SESSION`: Setting or confirming all_recipients
   *   tracking requires an owner or admin app session. Recovery: `email.trackingSettings.get`.
   * - `EMAIL_TRACKING_ALL_RECIPIENTS_NOT_ACCEPTED`: Raising or confirming all_recipients tracking
   *   requires acceptLegalResponsibility: true. Recovery: `email.trackingSettings.get`.
   *
   * @example Track only recipients with consent
   * ```ts
   * await moreflow.emailTrackingSettingsUpdate({
   *   transactional: "consent_only",
   *   campaign: "consent_only"
   * });
   * ```
   *
   * @example Stop tracking campaign mail
   * ```ts
   * await moreflow.emailTrackingSettingsUpdate({
   *   campaign: "off"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  emailTrackingSettingsUpdate(
    input?: EmailContractMap["email.trackingSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<EmailContractMap["email.trackingSettings.update"]['output']>;
}

export const emailMethodEntries: ReadonlyArray<readonly [method: string, operationId: EmailOperationId]> = [
  ["emailDeliverabilityInsightsGet", "email.deliverability.insights.get"],
  ["emailInboundRepliesStatusGet", "email.inboundReplies.status.get"],
  ["emailNewSenderLimitGet", "email.newSenderLimit.get"],
  ["emailSenderSettingsGet", "email.senderSettings.get"],
  ["emailSenderSettingsUpdate", "email.senderSettings.update"],
  ["emailSendingDomainsWarmupGet", "email.sendingDomains.warmup.get"],
  ["emailSendingDomainsWarmupUpdate", "email.sendingDomains.warmup.update"],
  ["emailSuppressionsDelete", "email.suppressions.delete"],
  ["emailSuppressionsList", "email.suppressions.list"],
  ["emailTrackingSettingsGet", "email.trackingSettings.get"],
  ["emailTrackingSettingsUpdate", "email.trackingSettings.update"],
];

export function createEmailModuleClient(invoker: OperationInvoker): EmailModuleClient {
  return {
    deliverabilityInsightsGet(input = {}, options) {
      return invoker.invokeOperation("email.deliverability.insights.get", input, options) as Promise<EmailContractMap["email.deliverability.insights.get"]['output']>;
    },
    inboundRepliesStatusGet(input = {}, options) {
      return invoker.invokeOperation("email.inboundReplies.status.get", input, options) as Promise<EmailContractMap["email.inboundReplies.status.get"]['output']>;
    },
    newSenderLimitGet(input = {}, options) {
      return invoker.invokeOperation("email.newSenderLimit.get", input, options) as Promise<EmailContractMap["email.newSenderLimit.get"]['output']>;
    },
    senderSettingsGet(input = {}, options) {
      return invoker.invokeOperation("email.senderSettings.get", input, options) as Promise<EmailContractMap["email.senderSettings.get"]['output']>;
    },
    senderSettingsUpdate(input = {}, options) {
      return invoker.invokeOperation("email.senderSettings.update", input, options) as Promise<EmailContractMap["email.senderSettings.update"]['output']>;
    },
    sendingDomainsWarmupGet(input, options) {
      return invoker.invokeOperation("email.sendingDomains.warmup.get", input, options) as Promise<EmailContractMap["email.sendingDomains.warmup.get"]['output']>;
    },
    sendingDomainsWarmupUpdate(input, options) {
      return invoker.invokeOperation("email.sendingDomains.warmup.update", input, options) as Promise<EmailContractMap["email.sendingDomains.warmup.update"]['output']>;
    },
    suppressionsDelete(input, options) {
      return invoker.invokeOperation("email.suppressions.delete", input, options) as Promise<EmailContractMap["email.suppressions.delete"]['output']>;
    },
    suppressionsList(input = {}, options) {
      return invoker.invokeOperation("email.suppressions.list", input, options) as Promise<EmailContractMap["email.suppressions.list"]['output']>;
    },
    trackingSettingsGet(input = {}, options) {
      return invoker.invokeOperation("email.trackingSettings.get", input, options) as Promise<EmailContractMap["email.trackingSettings.get"]['output']>;
    },
    trackingSettingsUpdate(input = {}, options) {
      return invoker.invokeOperation("email.trackingSettings.update", input, options) as Promise<EmailContractMap["email.trackingSettings.update"]['output']>;
    },
  };
}
