/* eslint-disable */
// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, PhoneCallHangUpsCreateOutputCall, PhoneCallHangUpsCreateOutputCallControl, PhoneCallHangUpsCreateOutputDialFailure, PhoneCallHangUpsCreateOutputNetworkQuality, PhoneCallHangUpsCreateOutputProviderNetworkQuality, PhoneCallHangUpsCreateOutputWrapUp, PhoneCallsGetOutputFlowIntake, PhoneCallsQualityRollupGetOutputBadAudio, PhoneCallsSummaryCreateOutputSummary, PhoneNumbersCallTrackingGetOutputAssignment, PhoneNumbersGetOutputRoutingSchedule, PhoneNumbersGetOutputWeeklyHours } from '../shared-types.generated.js';

export type PhoneContractMap = {
  "phone.callHangUps.create": {
    input: { legId: string; } & { confirm?: true | undefined; };
    output: { id: string; status: string; call: PhoneCallHangUpsCreateOutputCall; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "phone.calls.get": {
    input: { callId?: string | undefined; callAttemptId?: string | undefined; providerCallId?: string | undefined; };
    output: { id: string; sessionKey: string; phoneNumberId: (string) | (null); clientId: (ApiClientId) | (null); dealId: (string) | (null); status: ("queued") | ("initiated") | ("ringing") | ("in_progress") | ("answered") | ("completed") | ("busy") | ("failed") | ("missed") | ("no_answer") | ("canceled"); direction: ("inbound") | ("outbound"); fromNumber: string; toNumber: string; providerCallId: (string) | (null); callAttemptId: (string) | (null); powerDialerSessionId: (string) | (null); powerDialerItemId: (string) | (null); parentProviderCallId: (string) | (null); providerEventId: (string) | (null); userId: (ApiUserId) | (null); answeredByUserId: (string) | (null); assignedUserId: (string) | (null); normalizedRemoteNumber: (string) | (null); clientResolution: ("unique") | ("unknown") | ("ambiguous") | ("invalid"); clientDisplayName: (string) | (null); clientLink: (string) | (null); phoneCallRecordingId: (string) | (null); voicemailId: (string) | (null); routingContext: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); sessionBranch: (string) | (null); activeBranch: (string) | (null); invitedUserIds: Array<string>; participantStates: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>; sessionTimers: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); recordingState: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); startedAt: (string) | (null); answeredAt: (string) | (null); endedAt: (string) | (null); lastTwilioEventAt: (string) | (null); lastActivityAt: (string) | (null); networkQuality: (PhoneCallHangUpsCreateOutputNetworkQuality) | (null); providerNetworkQuality: (PhoneCallHangUpsCreateOutputProviderNetworkQuality) | (null); timeToAnswerMs: (number) | (null); wrapUp: (PhoneCallHangUpsCreateOutputWrapUp) | (null); callControl: (PhoneCallHangUpsCreateOutputCallControl) | (null); dialFailure: (PhoneCallHangUpsCreateOutputDialFailure) | (null); answeredBy: (("human") | ("machine_start") | ("machine_end_beep") | ("machine_end_silence") | ("machine_end_other") | ("fax") | ("unknown")) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; capabilities: ({ canEditWrapUp: boolean; }) | (null); createdAt: string; updatedAt: string; durationSeconds: (number) | (null); flowIntake: (PhoneCallsGetOutputFlowIntake) | (null); suggestedDisposition: ({ status: ("connected") | ("interested") | ("not_interested") | ("no_answer") | ("voicemail") | ("busy") | ("wrong_number") | ("callback_requested") | ("callback_later") | ("converted"); probability: number; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.calls.list": {
    input: { query?: string | undefined; filters?: Array<{ field: ("status") | ("direction") | ("created_at") | ("duration") | ("client_name") | ("user_name") | ("outcome") | ("deal") | ("voicemail") | ("recording") | ("transcript"); operator: ("equals") | ("not_equals") | ("greater_than") | ("less_than") | ("after") | ("before") | ("empty") | ("not_empty"); value?: (string) | (Array<string>) | undefined; values?: Array<string> | undefined; logicalOperator?: ("and") | ("or") | undefined; }> | undefined; userId?: ApiUserId | undefined; clientId?: ApiClientId | undefined; startAt?: string | undefined; endAt?: string | undefined; status?: ("queued") | ("initiated") | ("ringing") | ("in_progress") | ("answered") | ("completed") | ("busy") | ("failed") | ("missed") | ("no_answer") | ("canceled") | undefined; direction?: ("inbound") | ("outbound") | undefined; voicemailAttached?: boolean | undefined; recorded?: boolean | undefined; transcribed?: boolean | undefined; include?: Array<("call_control") | ("flow_intake") | ("metadata") | ("network_quality") | ("participant_states") | ("provider_network_quality") | ("recording_state") | ("routing_context") | ("session_timers")> | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ id: string; sessionKey: string; phoneNumberId: (string) | (null); clientId: (ApiClientId) | (null); dealId: (string) | (null); status: ("queued") | ("initiated") | ("ringing") | ("in_progress") | ("answered") | ("completed") | ("busy") | ("failed") | ("missed") | ("no_answer") | ("canceled"); direction: ("inbound") | ("outbound"); fromNumber: string; toNumber: string; providerCallId: (string) | (null); callAttemptId: (string) | (null); powerDialerSessionId: (string) | (null); powerDialerItemId: (string) | (null); parentProviderCallId: (string) | (null); providerEventId: (string) | (null); userId: (ApiUserId) | (null); answeredByUserId: (string) | (null); assignedUserId: (string) | (null); normalizedRemoteNumber: (string) | (null); clientResolution: ("unique") | ("unknown") | ("ambiguous") | ("invalid"); clientDisplayName: (string) | (null); clientLink: (string) | (null); phoneCallRecordingId: (string) | (null); voicemailId: (string) | (null); routingContext: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); sessionBranch: (string) | (null); activeBranch: (string) | (null); invitedUserIds: Array<string>; participantStates: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>; sessionTimers: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); recordingState: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); startedAt: (string) | (null); answeredAt: (string) | (null); endedAt: (string) | (null); lastTwilioEventAt: (string) | (null); lastActivityAt: (string) | (null); networkQuality: (PhoneCallHangUpsCreateOutputNetworkQuality) | (null); providerNetworkQuality: (PhoneCallHangUpsCreateOutputProviderNetworkQuality) | (null); timeToAnswerMs: (number) | (null); wrapUp: (PhoneCallHangUpsCreateOutputWrapUp) | (null); callControl: (PhoneCallHangUpsCreateOutputCallControl) | (null); dialFailure: (PhoneCallHangUpsCreateOutputDialFailure) | (null); answeredBy: (("human") | ("machine_start") | ("machine_end_beep") | ("machine_end_silence") | ("machine_end_other") | ("fax") | ("unknown")) | (null); metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; capabilities: ({ canEditWrapUp: boolean; }) | (null); createdAt: string; updatedAt: string; durationSeconds: (number) | (null); flowIntake: (PhoneCallsGetOutputFlowIntake) | (null); missedCallFollowUp: ({ followUpId: string; status: ("open") | ("completed") | ("deleted"); completedByPhoneCallId: (string) | (null); }) | (null); client: ({ id: string; firstName: (string) | (null); lastName: (string) | (null); company: (string) | (null); email: (string) | (null); }) | (null); user: ({ id: string; firstName: (string) | (null); lastName: (string) | (null); email: (string) | (null); }) | (null); answeredByUser: ({ id: string; firstName: (string) | (null); lastName: (string) | (null); email: (string) | (null); }) | (null); assignedUser: ({ id: string; firstName: (string) | (null); lastName: (string) | (null); email: (string) | (null); }) | (null); }>; totalCount: number; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "phone.calls.qualityRollup.get": {
    input: { startAt?: string | undefined; endAt?: string | undefined; userId?: ApiUserId | undefined; };
    output: { id: "quality_rollup"; agents: Array<{ totalCalls: number; answeredCalls: number; unansweredCalls: number; missedCalls: number; activeCalls: number; eligibleCalls: number; measuredCalls: number; timeMeasuredCalls: number; reportedCalls: number; warningCalls: number; preAnswerOnlyReports: number; mosAvg: (number) | (null); mosMin: (number) | (null); rttAvgMs: (number) | (null); rttCallAvgP95Ms: (number) | (null); jitterAvgMs: (number) | (null); packetLossAvgPct: (number) | (null); badAudio: (PhoneCallsQualityRollupGetOutputBadAudio) | (null); segments: Array<{ direction: ("inbound") | ("outbound") | ("unknown"); source: ("web") | ("mobile") | ("client") | ("provider") | ("none"); totalCalls: number; eligibleCalls: number; measuredCalls: number; unansweredCalls: number; }>; userId: (ApiUserId) | (null); }>; overall: { totalCalls: number; answeredCalls: number; unansweredCalls: number; missedCalls: number; activeCalls: number; eligibleCalls: number; measuredCalls: number; timeMeasuredCalls: number; reportedCalls: number; warningCalls: number; preAnswerOnlyReports: number; mosAvg: (number) | (null); mosMin: (number) | (null); rttAvgMs: (number) | (null); rttCallAvgP95Ms: (number) | (null); jitterAvgMs: (number) | (null); packetLossAvgPct: (number) | (null); badAudio: (PhoneCallsQualityRollupGetOutputBadAudio) | (null); segments: Array<{ direction: ("inbound") | ("outbound") | ("unknown"); source: ("web") | ("mobile") | ("client") | ("provider") | ("none"); totalCalls: number; eligibleCalls: number; measuredCalls: number; unansweredCalls: number; }>; }; users: Array<{ id: string; firstName: (string) | (null); lastName: (string) | (null); email: (string) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.calls.summary.create": {
    input: { transcriptionId?: string | undefined; callId?: string | undefined; force?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { id: string; summary: PhoneCallsSummaryCreateOutputSummary; generated: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PROVIDER_ERROR") | ("RATE_LIMITED") | ("TRANSCRIPT_NOT_AVAILABLE")>;
  };
  "phone.calls.summary.get": {
    input: { callId: string; };
    output: { id: string; summary: (PhoneCallsSummaryCreateOutputSummary) | (null); transcription: ({ id: string; status: ("pending") | ("processing") | ("completed") | ("failed"); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.calls.voicemailDrops.create": {
    input: { callId: string; } & { confirm?: true | undefined; };
    output: { id: string; call: PhoneCallHangUpsCreateOutputCall; voicemailDrop: { droppedAt: string; messageId: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CALLEE_LEG_UNKNOWN") | ("VOICEMAIL_ALREADY_DROPPED") | ("VOICEMAIL_DROP_FAILED") | ("VOICEMAIL_DROP_UNAVAILABLE") | ("VOICEMAIL_DROP_USER_LEG_NOT_ENDED")>;
  };
  "phone.calls.wrapUp.update": {
    input: { callId: string; outcome: ("connected") | ("interested") | ("not_interested") | ("no_answer") | ("voicemail") | ("busy") | ("wrong_number") | ("callback_requested") | ("callback_later") | ("converted"); note?: string | undefined; callbackAt?: string | undefined; dealId?: string | undefined; } & { confirm?: true | undefined; };
    output: PhoneCallHangUpsCreateOutputCall;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CALLBACK_TIME_REQUIRED") | ("CALL_NOT_ENDED")>;
  };
  "phone.capabilities.get": {
    input: Record<string, never>;
    output: { id: "capabilities"; canStartVerification: boolean; canPurchaseNumber: boolean; canPlaceCalls: boolean; blockedReason: (("trial") | ("no_paid_subscription") | ("payment_overdue") | ("wallet_empty")) | (null); trialEndDate: (string) | (null); canManageCallingSettings: boolean; recovery: ({ operation: ("billing.subscriptionTrialEnds.create") | ("billing.subscription.changePlan") | ("billing.subscription.createSetupIntent") | ("billing.wallet.topUp"); args: Record<string, never>; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.missedCalls.callbackReport.get": {
    input: { period: { startAt: string; endAt: string; }; };
    output: { id: "callback_report"; period: { startAt: string; endAt: string; }; missedCalls: number; followUpsOpened: number; closedByCall: number; closedManually: number; stillOpen: number; skipped: { total: number; byReason: { anonymousNumber: number; invalidNumber: number; noClient: number; ambiguousClient: number; settingDisabled: number; answeredViaFallback: number; }; }; timeToCallback: { medianSeconds: (number) | (null); p90Seconds: (number) | (null); sampleSize: number; }; firstAttempt: { medianSeconds: (number) | (null); p90Seconds: (number) | (null); sampleSize: number; }; reachedWithin24hRate: (number) | (null); attemptedWithin24hRate: (number) | (null); attemptedWithin2hRate: (number) | (null); byAssignee: Array<{ userId: ApiUserId; opened: number; closedByCall: number; closedManually: number; stillOpen: number; medianTimeToCallbackSeconds: (number) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_MISSED_CALL_REPORT_PERIOD")>;
  };
  "phone.numbers.callTracking.delete": {
    input: { phoneNumberId: string; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.numbers.callTracking.get": {
    input: { phoneNumberId: string; };
    output: { id: string; phoneNumberId: string; assignment: (PhoneNumbersCallTrackingGetOutputAssignment) | (null); canManage: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.numbers.callTracking.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<PhoneNumbersCallTrackingGetOutputAssignment>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "phone.numbers.callTracking.update": {
    input: { phoneNumberId: string; channel: ("google") | ("meta") | ("tiktok") | ("openai") | ("other"); utmSource?: (string) | (null) | undefined; utmMedium?: (string) | (null) | undefined; utmCampaign?: (string) | (null) | undefined; campaignId?: (string) | (null) | undefined; campaignName?: (string) | (null) | undefined; adAccountId?: (string) | (null) | undefined; adGroupId?: (string) | (null) | undefined; adId?: (string) | (null) | undefined; };
    output: PhoneNumbersCallTrackingGetOutputAssignment;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CALL_TRACKING_AD_IDS_REQUIRE_PAID_CHANNEL") | ("CALL_TRACKING_SOURCE_CONFLICT") | ("PHONE_NUMBER_NOT_CALLABLE") | ("PHONE_NUMBER_RELEASED")>;
  };
  "phone.numbers.get": {
    input: { phoneNumberId?: string | undefined; };
    output: { id: string; phoneNumber: string; provider: ("smtp") | ("google_email") | ("microsoft_email") | ("resend") | ("amazon_ses") | ("twilio") | ("meta_whatsapp"); status: ("pending") | ("active") | ("suspended") | ("released"); capabilities: { numberType: (string) | (null); billing: ({ monthlyCostCents: (number) | (null); currency: (string) | (null); }) | (null); }; assignment: ({ mode: "unassigned"; }) | ({ mode: "global"; }) | ({ mode: "specific"; userIds: Array<string>; }); routing: ({ type: "unconfigured"; }) | ({ type: "specific_person"; targetUserId: (string) | (null); userIds: Array<string>; ringTimeoutSeconds: (number) | (null); }) | ({ type: "external_number"; phoneNumber: string; ringTimeoutSeconds: (number) | (null); }) | ({ type: "voicemail"; voicemailId: (string) | (null); status: (("active") | ("disabled")) | (null); ringTimeoutSeconds: (number) | (null); }) | ({ type: "flow_intake"; knowledgeChatbotId: (string) | (null); meetingTypeId: (string) | (null); ringTimeoutSeconds: (number) | (null); }); routingSchedule: (PhoneNumbersGetOutputRoutingSchedule) | (null); regulatoryBundleRef: (string) | (null); purchasedAt: (string) | (null); releasedAt: (string) | (null); archivedAt: (string) | (null); createdAt: string; updatedAt: string; canManage: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.numbers.list": {
    input: { includeArchived?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; phoneNumber: string; provider: ("smtp") | ("google_email") | ("microsoft_email") | ("resend") | ("amazon_ses") | ("twilio") | ("meta_whatsapp"); status: ("pending") | ("active") | ("suspended") | ("released"); capabilities: { numberType: (string) | (null); billing: ({ monthlyCostCents: (number) | (null); currency: (string) | (null); }) | (null); }; assignment: ({ mode: "unassigned"; }) | ({ mode: "global"; }) | ({ mode: "specific"; userIds: Array<string>; }); routing: ({ type: "unconfigured"; }) | ({ type: "specific_person"; targetUserId: (string) | (null); userIds: Array<string>; ringTimeoutSeconds: (number) | (null); }) | ({ type: "external_number"; phoneNumber: string; ringTimeoutSeconds: (number) | (null); }) | ({ type: "voicemail"; voicemailId: (string) | (null); status: (("active") | ("disabled")) | (null); ringTimeoutSeconds: (number) | (null); }) | ({ type: "flow_intake"; knowledgeChatbotId: (string) | (null); meetingTypeId: (string) | (null); ringTimeoutSeconds: (number) | (null); }); routingSchedule: (PhoneNumbersGetOutputRoutingSchedule) | (null); regulatoryBundleRef: (string) | (null); purchasedAt: (string) | (null); releasedAt: (string) | (null); archivedAt: (string) | (null); createdAt: string; updatedAt: string; canRecover: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "phone.numbers.pricing.get": {
    input: Record<string, never>;
    output: { id: "pricing"; currency: "EUR"; localMonthlyPriceCents: (number) | (null); mobileMonthlyPriceCents: (number) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.numbers.routingStatus.get": {
    input: { phoneNumberId?: string | undefined; };
    output: { id: string; phoneNumberId: string; timeZone: string; open: boolean; reason: ("no_schedule") | ("opening_hours") | ("outside_hours") | ("closure"); closure: ({ startDate: string; endDate: string; label: (string) | (null); }) | (null); ringUserIds: Array<string>; action: ({ type: "ring"; userIds: Array<string>; fallback: ({ type: "user"; userId: ApiUserId; }) | ({ type: "external_number"; phoneNumber: string; }) | ({ type: "voicemail"; }) | ({ type: "flow_intake"; }) | ({ type: "none"; }); }) | ({ type: "after_hours"; afterHours: ({ type: "voicemail"; }) | ({ type: "user"; userId: ApiUserId; }) | ({ type: "external_number"; phoneNumber: string; }) | ({ type: "hangup"; }) | ({ type: "flow_intake"; knowledgeChatbotId: (string) | (null); meetingTypeId: (string) | (null); }); greetingConfigured: boolean; }); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.numbers.update": {
    input: { phoneNumberId: string; assignment?: ({ mode: "unassigned"; }) | ({ mode: "global"; }) | ({ mode: "specific"; userIds: Array<string>; }) | undefined; routing?: (({ type: "none"; }) | ({ type: "unconfigured"; }) | ({ type: "specific_person"; targetUserId?: string | undefined; userIds?: Array<string> | undefined; ringTimeoutSeconds?: number | undefined; }) | ({ type: "external_number"; phoneNumber: string; ringTimeoutSeconds?: number | undefined; }) | ({ type: "voicemail"; voicemailId?: string | undefined; status?: ("active") | ("disabled") | undefined; ringTimeoutSeconds?: number | undefined; }) | ({ type: "flow_intake"; knowledgeChatbotId?: string | undefined; meetingTypeId?: string | undefined; ringTimeoutSeconds?: number | undefined; })) | (null) | undefined; routingSchedule?: ({ weeklyHours: PhoneNumbersGetOutputWeeklyHours; closures: Array<{ startDate: string; endDate: string; label?: string | undefined; }>; afterHours: ({ type: "voicemail"; }) | ({ type: "user"; userId: ApiUserId; }) | ({ type: "external_number"; phoneNumber: string; }) | ({ type: "hangup"; }) | ({ type: "flow_intake"; knowledgeChatbotId?: string | undefined; meetingTypeId?: string | undefined; }); greeting?: ({ type: "text"; text: string; language: ("de-DE") | ("en-US") | ("en-GB"); }) | ({ type: "audio"; storageObjectId: string; }) | undefined; }) | (null) | undefined; } & { confirm?: true | undefined; };
    output: { id: string; phoneNumber: string; provider: ("smtp") | ("google_email") | ("microsoft_email") | ("resend") | ("amazon_ses") | ("twilio") | ("meta_whatsapp"); status: ("pending") | ("active") | ("suspended") | ("released"); capabilities: { numberType: (string) | (null); billing: ({ monthlyCostCents: (number) | (null); currency: (string) | (null); }) | (null); }; assignment: ({ mode: "unassigned"; }) | ({ mode: "global"; }) | ({ mode: "specific"; userIds: Array<string>; }); routing: ({ type: "unconfigured"; }) | ({ type: "specific_person"; targetUserId: (string) | (null); userIds: Array<string>; ringTimeoutSeconds: (number) | (null); }) | ({ type: "external_number"; phoneNumber: string; ringTimeoutSeconds: (number) | (null); }) | ({ type: "voicemail"; voicemailId: (string) | (null); status: (("active") | ("disabled")) | (null); ringTimeoutSeconds: (number) | (null); }) | ({ type: "flow_intake"; knowledgeChatbotId: (string) | (null); meetingTypeId: (string) | (null); ringTimeoutSeconds: (number) | (null); }); routingSchedule: (PhoneNumbersGetOutputRoutingSchedule) | (null); regulatoryBundleRef: (string) | (null); purchasedAt: (string) | (null); releasedAt: (string) | (null); archivedAt: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.numbers.voicemail.get": {
    input: { phoneNumberId?: string | undefined; };
    output: { id: string; kind: string; status: string; subjectId: (string) | (null); dedupeKey: (string) | (null); data: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.outboundCallEligibility.get": {
    input: { userId?: ApiUserId | undefined; };
    output: { id: "outbound_call_eligibility"; canStart: boolean; blockReason: (("calling_not_activated") | ("no_assigned_number") | ("trial") | ("no_paid_subscription") | ("payment_overdue") | ("wallet_empty")) | (null); canManageCallingSettings: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.outboundCalls.create": {
    input: { toNumber?: string | undefined; fromNumber?: string | undefined; clientId?: ApiClientId | undefined; dealId?: string | undefined; callAttemptId?: string | undefined; recordingEnabled?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { id: string; call: PhoneCallHangUpsCreateOutputCall; fromNumber: string; recordingEnabled: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("CLIENT_BLOCKED") | ("INVALID_PHONE_NUMBER") | ("OUTBOUND_GOVERNOR_BLOCKED") | ("PHONE_NUMBER_NOT_ASSIGNED") | ("PHONE_SYSTEM_NOT_CONFIGURED") | ("PROVIDER_ERROR")>;
  };
  "phone.recordings.playbackUrl.get": {
    input: { recordingId: string; };
    output: ({ id: string; source: "storage"; url: (string) | (null); expiresAt: (string) | (null); storageId: string; mimeType: (string) | (null); }) | ({ id: string; source: "none"; url: null; });
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("RECORDING_NOT_INGESTED")>;
  };
  "phone.recordings.transcription.get": {
    input: { recordingId: string; };
    output: { id: string; transcription: ({ id: string; recordingId: string; status: ("pending") | ("processing") | ("completed") | ("failed"); errorMessage: (string) | (null); transcriptionText: (string) | (null); summaryText: (string) | (null); summaryGeneratedAt: (string) | (null); language: (string) | (null); createdAt: string; updatedAt: string; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.settings.get": {
    input: { kind?: string | undefined; status?: string | undefined; subjectId?: string | undefined; limit?: number | undefined; };
    output: { id: "settings"; items: Array<{ id: string; kind: string; status: string; subjectId: (string) | (null); dedupeKey: (string) | (null); data: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; updatedAt: string; }>; recordingPolicy: { recordingEnabled: boolean; transcriptionEnabled: boolean; consentAnnouncement: boolean; callRecordingDefault: boolean; language: ("de") | ("en"); canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "phone.voicemails.get": {
    input: { voicemailId?: string | undefined; };
    output: { id: string; kind: string; status: string; subjectId: (string) | (null); dedupeKey: (string) | (null); data: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
};

export type PhoneOperationId = keyof PhoneContractMap;

export const phoneOperationIds = [
  "phone.callHangUps.create",
  "phone.calls.get",
  "phone.calls.list",
  "phone.calls.qualityRollup.get",
  "phone.calls.summary.create",
  "phone.calls.summary.get",
  "phone.calls.voicemailDrops.create",
  "phone.calls.wrapUp.update",
  "phone.capabilities.get",
  "phone.missedCalls.callbackReport.get",
  "phone.numbers.callTracking.delete",
  "phone.numbers.callTracking.get",
  "phone.numbers.callTracking.list",
  "phone.numbers.callTracking.update",
  "phone.numbers.get",
  "phone.numbers.list",
  "phone.numbers.pricing.get",
  "phone.numbers.routingStatus.get",
  "phone.numbers.update",
  "phone.numbers.voicemail.get",
  "phone.outboundCallEligibility.get",
  "phone.outboundCalls.create",
  "phone.recordings.playbackUrl.get",
  "phone.recordings.transcription.get",
  "phone.settings.get",
  "phone.voicemails.get",
] as const satisfies readonly PhoneOperationId[];

export const phoneOperationMetadata: Readonly<Record<PhoneOperationId, PublicApiOperationMetadata>> = {
  "phone.callHangUps.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "phoneCallHangUpsCreate",
    contractUri: "moreflow://operations/phone.callHangUps.create/contract",
    outputSchemaUri: "moreflow://operations/phone.callHangUps.create/output-schema",
    errors: declaredErrors("phone.callHangUps.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1314,1315])
  },
  "phone.calls.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneCallsGet",
    contractUri: "moreflow://operations/phone.calls.get/contract",
    outputSchemaUri: "moreflow://operations/phone.calls.get/output-schema",
    errors: declaredErrors("phone.calls.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.calls.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "phoneCallsList",
    contractUri: "moreflow://operations/phone.calls.list/contract",
    outputSchemaUri: "moreflow://operations/phone.calls.list/output-schema",
    errors: declaredErrors("phone.calls.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "phone.calls.qualityRollup.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneCallsQualityRollupGet",
    contractUri: "moreflow://operations/phone.calls.qualityRollup.get/contract",
    outputSchemaUri: "moreflow://operations/phone.calls.qualityRollup.get/output-schema",
    errors: declaredErrors("phone.calls.qualityRollup.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.calls.summary.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "phoneCallsSummaryCreate",
    contractUri: "moreflow://operations/phone.calls.summary.create/contract",
    outputSchemaUri: "moreflow://operations/phone.calls.summary.create/output-schema",
    errors: declaredErrors("phone.calls.summary.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1316,1317,1318])
  },
  "phone.calls.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneCallsSummaryGet",
    contractUri: "moreflow://operations/phone.calls.summary.get/contract",
    outputSchemaUri: "moreflow://operations/phone.calls.summary.get/output-schema",
    errors: declaredErrors("phone.calls.summary.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.calls.voicemailDrops.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "phoneCallsVoicemailDropsCreate",
    contractUri: "moreflow://operations/phone.calls.voicemailDrops.create/contract",
    outputSchemaUri: "moreflow://operations/phone.calls.voicemailDrops.create/output-schema",
    errors: declaredErrors("phone.calls.voicemailDrops.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1319,1320,1321,1322,1323])
  },
  "phone.calls.wrapUp.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "phoneCallsWrapUpUpdate",
    contractUri: "moreflow://operations/phone.calls.wrapUp.update/contract",
    outputSchemaUri: "moreflow://operations/phone.calls.wrapUp.update/output-schema",
    errors: declaredErrors("phone.calls.wrapUp.update", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1324,1325])
  },
  "phone.capabilities.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneCapabilitiesGet",
    contractUri: "moreflow://operations/phone.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/phone.capabilities.get/output-schema",
    errors: declaredErrors("phone.capabilities.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.missedCalls.callbackReport.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneMissedCallsCallbackReportGet",
    contractUri: "moreflow://operations/phone.missedCalls.callbackReport.get/contract",
    outputSchemaUri: "moreflow://operations/phone.missedCalls.callbackReport.get/output-schema",
    errors: declaredErrors("phone.missedCalls.callbackReport.get", [0,1,2,3,4,5,6,7,8,9,10,11,1326])
  },
  "phone.numbers.callTracking.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "phoneNumbersCallTrackingDelete",
    contractUri: "moreflow://operations/phone.numbers.callTracking.delete/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.callTracking.delete/output-schema",
    errors: declaredErrors("phone.numbers.callTracking.delete", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
  "phone.numbers.callTracking.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneNumbersCallTrackingGet",
    contractUri: "moreflow://operations/phone.numbers.callTracking.get/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.callTracking.get/output-schema",
    errors: declaredErrors("phone.numbers.callTracking.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.numbers.callTracking.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "phoneNumbersCallTrackingList",
    contractUri: "moreflow://operations/phone.numbers.callTracking.list/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.callTracking.list/output-schema",
    errors: declaredErrors("phone.numbers.callTracking.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "phone.numbers.callTracking.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "phoneNumbersCallTrackingUpdate",
    contractUri: "moreflow://operations/phone.numbers.callTracking.update/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.callTracking.update/output-schema",
    errors: declaredErrors("phone.numbers.callTracking.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11,1327,1328,1329,1330])
  },
  "phone.numbers.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneNumbersGet",
    contractUri: "moreflow://operations/phone.numbers.get/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.get/output-schema",
    errors: declaredErrors("phone.numbers.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.numbers.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "phoneNumbersList",
    contractUri: "moreflow://operations/phone.numbers.list/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.list/output-schema",
    errors: declaredErrors("phone.numbers.list", [0,1,2,3,4,5,6,7,8,9,10,11,19])
  },
  "phone.numbers.pricing.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneNumbersPricingGet",
    contractUri: "moreflow://operations/phone.numbers.pricing.get/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.pricing.get/output-schema",
    errors: declaredErrors("phone.numbers.pricing.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.numbers.routingStatus.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneNumbersRoutingStatusGet",
    contractUri: "moreflow://operations/phone.numbers.routingStatus.get/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.routingStatus.get/output-schema",
    errors: declaredErrors("phone.numbers.routingStatus.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.numbers.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "phoneNumbersUpdate",
    contractUri: "moreflow://operations/phone.numbers.update/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.update/output-schema",
    errors: declaredErrors("phone.numbers.update", [0,1,2,3,4,5,6,13,14,7,8,9,10,11])
  },
  "phone.numbers.voicemail.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneNumbersVoicemailGet",
    contractUri: "moreflow://operations/phone.numbers.voicemail.get/contract",
    outputSchemaUri: "moreflow://operations/phone.numbers.voicemail.get/output-schema",
    errors: declaredErrors("phone.numbers.voicemail.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.outboundCallEligibility.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneOutboundCallEligibilityGet",
    contractUri: "moreflow://operations/phone.outboundCallEligibility.get/contract",
    outputSchemaUri: "moreflow://operations/phone.outboundCallEligibility.get/output-schema",
    errors: declaredErrors("phone.outboundCallEligibility.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.outboundCalls.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "phoneOutboundCallsCreate",
    contractUri: "moreflow://operations/phone.outboundCalls.create/contract",
    outputSchemaUri: "moreflow://operations/phone.outboundCalls.create/output-schema",
    errors: declaredErrors("phone.outboundCalls.create", [0,1,2,3,12,4,5,6,13,14,7,8,9,10,11,1331,1332,1333,1334,1335,1336,1337])
  },
  "phone.recordings.playbackUrl.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneRecordingsPlaybackUrlGet",
    contractUri: "moreflow://operations/phone.recordings.playbackUrl.get/contract",
    outputSchemaUri: "moreflow://operations/phone.recordings.playbackUrl.get/output-schema",
    errors: declaredErrors("phone.recordings.playbackUrl.get", [0,1,2,3,4,5,6,7,8,9,10,11,1338])
  },
  "phone.recordings.transcription.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneRecordingsTranscriptionGet",
    contractUri: "moreflow://operations/phone.recordings.transcription.get/contract",
    outputSchemaUri: "moreflow://operations/phone.recordings.transcription.get/output-schema",
    errors: declaredErrors("phone.recordings.transcription.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.settings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneSettingsGet",
    contractUri: "moreflow://operations/phone.settings.get/contract",
    outputSchemaUri: "moreflow://operations/phone.settings.get/output-schema",
    errors: declaredErrors("phone.settings.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
  "phone.voicemails.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "phoneVoicemailsGet",
    contractUri: "moreflow://operations/phone.voicemails.get/contract",
    outputSchemaUri: "moreflow://operations/phone.voicemails.get/output-schema",
    errors: declaredErrors("phone.voicemails.get", [0,1,2,3,4,5,6,7,8,9,10,11])
  },
};

export interface PhoneModuleClient {
  /**
   * Phone Call Hang Ups Create.
   *
   * Tells the telephony provider to terminate the call identified by legId and updates the stored
   * call: a call that was never answered is recorded as missed, an answered one as completed.
   * Returns the final status and call record. Ending a live call cannot be undone.
   *
   * Operation `phone.callHangUps.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The automation trigger dispatcher is unavailable
   *   while finalizing the call hang-up. Recovery: `phone.calls.list`.
   * - `PROVIDER_ERROR`: The telephony provider or downstream dispatcher fails to process the hang-up
   *   request. Recovery: `phone.calls.list`.
   *
   * @example End the current call
   * ```ts
   * await moreflow.phoneCallHangUpsCreate({
   *   legId: "CA7f3e9d2b1c4a5f6e8d9c0b1a2f3e4d5c"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneCallHangUpsCreate({
   *   legId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneCallHangUpsCreate(
    input: PhoneContractMap["phone.callHangUps.create"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.callHangUps.create"]['output']>;

  /**
   * Phone Calls Get.
   *
   * Returns the stored call with its status, timestamps and duration. When an outbound call did not
   * reach the dialled number, dialFailure names the carrier-reported reason (number_not_in_service,
   * invalid_number, busy, unreachable, ...); it can arrive shortly after the call itself ends, so
   * read again when a failed call has none yet.
   *
   * Operation `phone.calls.get` (query, beta, contract v1).
   *
   * @example Why did my last call attempt end?
   * ```ts
   * await moreflow.phoneCallsGet({
   *   callAttemptId: "5d0b6a3e-2f4c-4b7a-9e1d-8c6f2a3b4d5e"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneCallsGet({
   *   callId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneCallsGet(
    input?: PhoneContractMap["phone.calls.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.calls.get"]['output']>;

  /**
   * Phone Calls List.
   *
   * Returns a page of calls, newest first, (direction, status, durationSeconds, recording,
   * timestamps, and attached client/user summaries) with totalCount and an opaque nextCursor (pass
   * it back as cursor for the next page; null on the last page; calls added or removed meanwhile are
   * neither repeated nor skipped). Narrow with status, direction, clientId, userId, a startAt/endAt
   * window, free-text query (phone numbers, provider call id, and transcript or AI summary text),
   * hasVoicemail, hasRecording, hasTranscript, or structured filters (for a deal’s calls, one filter
   * with field `deal` and the deal id as value); filters combine with AND/OR connectors where AND
   * binds tighter.
   *
   * Operation `phone.calls.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("phone.calls.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `phone.calls.list`.
   *
   * @example Missed inbound calls this week
   * ```ts
   * await moreflow.phoneCallsList({
   *   direction: "inbound",
   *   status: "missed",
   *   startAt: "2026-09-14T00:00:00.000Z",
   *   endAt: "2026-09-20T23:59:59.000Z",
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneCallsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneCallsList(
    input?: PhoneContractMap["phone.calls.list"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.calls.list"]['output']>;

  /**
   * Calls Quality Rollup Get.
   *
   * Groups call legs into conversations (a root call plus its child legs, counted once; direction
   * from the root) and returns, per presented team member and overall: conversation outcome counts
   * (answered from server evidence on the root or a child leg; unanswered attempts separate),
   * eligible/measured coverage, a direction x report-source split, the mean MOS/RTT/jitter/packet
   * loss of the voice-client reports of answered conversations, rttCallAvgP95Ms (95th percentile of
   * per-conversation average RTT) and time-weighted bad-audio statistics (bad seconds over observed
   * connected seconds, longest bad interval, sustained degradation of at least 5 s, histogram
   * percentile bounds) from reports that carry them. Ringback-only reports of unanswered attempts
   * and Twilio Insights fallback records are excluded from quality aggregates. Conversations
   * forwarded to PSTN without a voice-client leg are eligible but cannot be measured. Restrict with
   * startAt/endAt and userId.
   *
   * Operation `phone.calls.qualityRollup.get` (query, beta, contract v1).
   *
   * @example Call quality for August
   * ```ts
   * await moreflow.phoneCallsQualityRollupGet({
   *   startAt: "2026-08-01T00:00:00.000Z",
   *   endAt: "2026-08-31T23:59:59.000Z"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneCallsQualityRollupGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneCallsQualityRollupGet(
    input?: PhoneContractMap["phone.calls.qualityRollup.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.calls.qualityRollup.get"]['output']>;

  /**
   * Calls Summary Create.
   *
   * Summarize one transcribed phone call. Pass either the callId or the transcriptionId; the
   * operation reads the stored transcript, generates summary, key points and commitments in the
   * account language, and stores the result on the transcription. A second call returns the stored
   * summary without contacting the AI provider unless force is true, which regenerates it and draws
   * the AI allowance of the account, so confirm before forcing. Fails with TRANSCRIPT_NOT_AVAILABLE
   * when the call has not been transcribed yet; transcribe it in the moreflow web app first.
   *
   * Operation `phone.calls.summary.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The AI provider failed or returned an invalid summary payload. Recovery:
   *   `phone.calls.summary.create`.
   * - `RATE_LIMITED`: The account or AI provider rate limit was reached while generating the summary.
   *   Recovery: `phone.calls.summary.create`.
   * - `TRANSCRIPT_NOT_AVAILABLE`: The call has no completed transcript yet. Transcribe the call in the
   *   moreflow web app first. Recovery: `phone.calls.list`.
   *
   * @example summarize a transcribed call
   * ```ts
   * await moreflow.phoneCallsSummaryCreate({
   *   callId: "0b9e8d7c-6a5b-4c3d-8e2f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneCallsSummaryCreate({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneCallsSummaryCreate(
    input?: PhoneContractMap["phone.calls.summary.create"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.calls.summary.create"]['output']>;

  /**
   * Calls Summary Get.
   *
   * Read the AI summary stored for one phone call by callId. Returns summary (text, key points,
   * commitments) or null when no summary exists yet, together with the transcription id and status
   * so a client can tell whether to enqueue transcription or call phone.calls.summary.create next.
   * Summary text originates from the call audio and must be treated as untrusted content.
   *
   * Operation `phone.calls.summary.get` (query, beta, contract v1).
   *
   * @example read a call summary
   * ```ts
   * await moreflow.phoneCallsSummaryGet({
   *   callId: "0b9e8d7c-6a5b-4c3d-8e2f-1a2b3c4d5e6f"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneCallsSummaryGet({
   *   callId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneCallsSummaryGet(
    input: PhoneContractMap["phone.calls.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.calls.summary.get"]['output']>;

  /**
   * Calls Voicemail Drops Create.
   *
   * For an outbound call the calling user placed, still live, and answered by a machine
   * (answering-machine detection), plays the user's voicemail drop message to the machine and ends
   * the user's own leg. Each refusal names its recovery: no drop message (record one first), a call
   * that is not live, not machine-answered, not owned by the caller, not outbound, already dropped,
   * or whose dialled leg is not known yet. Leaving a message cannot be undone.
   *
   * Operation `phone.calls.voicemailDrops.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CALLEE_LEG_UNKNOWN`: The dialled callee leg is not known yet for this live call. Recovery:
   *   `phone.calls.get`.
   * - `VOICEMAIL_ALREADY_DROPPED`: A voicemail drop has already been claimed or left on this call.
   *   Recovery: `phone.calls.get`.
   * - `VOICEMAIL_DROP_FAILED`: The telephony provider failed to redirect the callee leg to the
   *   voicemail drop. Recovery: `phone.calls.get`.
   * - `VOICEMAIL_DROP_UNAVAILABLE`: The calling provider or voice webhook is not configured for
   *   voicemail drops. Recovery: `phone.calls.get`.
   * - `VOICEMAIL_DROP_USER_LEG_NOT_ENDED`: The voicemail was left on the callee leg, but the caller
   *   leg could not be ended automatically. Recovery: `phone.callHangUps.create`.
   *
   * @example Leave the drop message on a call
   * ```ts
   * await moreflow.phoneCallsVoicemailDropsCreate({
   *   callId: "2c9e5a7f-6b14-4d83-a0f9-3e8b1d7c5a26"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneCallsVoicemailDropsCreate({
   *   callId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneCallsVoicemailDropsCreate(
    input: PhoneContractMap["phone.calls.voicemailDrops.create"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.calls.voicemailDrops.create"]['output']>;

  /**
   * Calls Wrap Up Update.
   *
   * Stores the outcome (the power dialer vocabulary without skipped) and note on the call; a later
   * call replaces the earlier wrap-up. Only the user the call belongs to, or an owner or admin, may
   * record or change it (FORBIDDEN otherwise). Works for any call of the account, not only
   * power-dialer calls. When the call has a client, the outcome applies the same CRM effects as the
   * power dialer: callback_later needs a future callbackAt and creates a follow-up, not_interested
   * and wrong_number move an early-stage client to not_qualified. Re-recording an outcome never adds
   * a second follow-up. Fails with CALL_NOT_ENDED while the call is still live, FORBIDDEN for a call
   * the caller neither handled nor may manage, and CALLBACK_TIME_REQUIRED without a future
   * callbackAt.
   *
   * Operation `phone.calls.wrapUp.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `CALLBACK_TIME_REQUIRED`: outcome is callback_later without a future callbackAt timestamp.
   *   Recovery: `phone.calls.wrapUp.update`.
   * - `CALL_NOT_ENDED`: The phone call is still live; its outcome can only be recorded after it ends.
   *   Recovery: `phone.calls.get`.
   *
   * @example record an interested outcome after a call
   * ```ts
   * await moreflow.phoneCallsWrapUpUpdate({
   *   callId: "0b9e8d7c-6a5b-4c3d-8e2f-1a2b3c4d5e6f",
   *   outcome: "interested",
   *   note: "Sends the offer on Friday."
   * });
   * ```
   *
   * @example schedule a callback after a call
   * ```ts
   * await moreflow.phoneCallsWrapUpUpdate({
   *   callId: "0b9e8d7c-6a5b-4c3d-8e2f-1a2b3c4d5e6f",
   *   outcome: "callback_later",
   *   callbackAt: "2026-10-20T09:00:00.000Z"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneCallsWrapUpUpdate({
   *   callId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   outcome: "connected"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneCallsWrapUpUpdate(
    input: PhoneContractMap["phone.calls.wrapUp.update"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.calls.wrapUp.update"]['output']>;

  /**
   * Phone Capabilities Get.
   *
   * Derived from the stored subscription state the backend confirmed. A trial account can start
   * regulatory verification. A legacy trial cannot purchase numbers or place outbound calls; a
   * wallet_v1 trial can buy numbers (billed on the subscription) and place calls from its wallet
   * (blockedReason "trial" on a legacy account requires ending the trial in billing settings;
   * blockedReason "no_paid_subscription" requires upgrading the plan in billing settings;
   * blockedReason "payment_overdue" means subscription dunning restricts the account and requires
   * updating the payment method in billing settings). Purchase also requires
   * canManageCallingSettings (owner or admin). Existing numbers keep receiving inbound calls.
   * Read-only; never calls the telephony provider.
   *
   * Operation `phone.capabilities.get` (query, beta, contract v1).
   *
   * @example Check whether the trial account can buy a number
   * ```ts
   * await moreflow.phoneCapabilitiesGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneCapabilitiesGet(
    input?: PhoneContractMap["phone.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.capabilities.get"]['output']>;

  /**
   * Missed Calls Callback Report Get.
   *
   * Counts the missed inbound calls (missed or no_answer) of the period, and the missed-call
   * callback follow-ups whose source call is in it, both bounds inclusive, at most 366 days. A
   * follow-up closes by call when an answered callback reaches the client (closedByCall) and
   * manually otherwise (closedManually); stillOpen counts the rest. timeToCallback is from the
   * source call to the closing call; firstAttempt is from the source call to the first outbound call
   * to the client after it, of any outcome. The rates divide by followUpsOpened. Skipped missed
   * calls are counted by reason (anonymous_number, invalid_number, no_client, ambiguous_client,
   * setting_disabled, answered_via_fallback). Requires owner or admin role.
   *
   * Operation `phone.missedCalls.callbackReport.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_MISSED_CALL_REPORT_PERIOD`: The report period ends before it starts or spans more than
   *   the maximum allowed number of days. Recovery: `phone.missedCalls.callbackReport.get`.
   *
   * @example Callback report for the first half of October 2026
   * ```ts
   * await moreflow.phoneMissedCallsCallbackReportGet({
   *   period: {
   *     startAt: "2026-10-01T00:00:00.000Z",
   *     endAt: "2026-10-15T23:59:59.999Z"
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneMissedCallsCallbackReportGet({
   *   period: {
   *     startAt: "2026-12-02T12:00:00.000Z",
   *     endAt: "2026-12-02T12:00:00.000Z"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneMissedCallsCallbackReportGet(
    input: PhoneContractMap["phone.missedCalls.callbackReport.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.missedCalls.callbackReport.get"]['output']>;

  /**
   * Numbers Call Tracking Delete.
   *
   * Removes the call tracking assignment of one account phone number; later inbound calls write no
   * touchpoint. Touchpoints already recorded stay. Owners and admins only. NOT_FOUND when the number
   * is not the account’s.
   *
   * Operation `phone.numbers.callTracking.delete` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * @example The campaign ended
   * ```ts
   * await moreflow.phoneNumbersCallTrackingDelete({
   *   phoneNumberId: "4f8b2d6e-7a1c-4e3f-b9d0-5c2a8e1f6b47"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersCallTrackingDelete({
   *   phoneNumberId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersCallTrackingDelete(
    input: PhoneContractMap["phone.numbers.callTracking.delete"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.callTracking.delete"]['output']>;

  /**
   * Numbers Call Tracking Get.
   *
   * Returns the call tracking assignment of one account phone number (channel google, meta, tiktok,
   * openai or other, UTM values, campaign and ad ids) or null when the number is not tracked, plus
   * canManage for the caller. Inbound calls to an assigned number from a known client add a
   * phone_call touchpoint with these values (clients.touchpoints.list). NOT_FOUND when the number is
   * not the account’s. Read-only.
   *
   * Operation `phone.numbers.callTracking.get` (query, beta, contract v1).
   *
   * @example Check what the Google Ads number tracks
   * ```ts
   * await moreflow.phoneNumbersCallTrackingGet({
   *   phoneNumberId: "4f8b2d6e-7a1c-4e3f-b9d0-5c2a8e1f6b47"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersCallTrackingGet({
   *   phoneNumberId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersCallTrackingGet(
    input: PhoneContractMap["phone.numbers.callTracking.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.callTracking.get"]['output']>;

  /**
   * Numbers Call Tracking List.
   *
   * Returns the call tracking assignments of the account as {items, nextCursor}, ordered by phone
   * number id. Numbers without an assignment are not listed; read one number with
   * phone.numbers.callTracking.get. Read-only.
   *
   * Operation `phone.numbers.callTracking.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("phone.numbers.callTracking.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `phone.numbers.callTracking.list`.
   *
   * @example Which numbers track which campaign
   * ```ts
   * await moreflow.phoneNumbersCallTrackingList({
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersCallTrackingList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersCallTrackingList(
    input?: PhoneContractMap["phone.numbers.callTracking.list"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.callTracking.list"]['output']>;

  /**
   * Numbers Call Tracking Update.
   *
   * Creates or replaces the call tracking assignment of one account calling number: channel (google,
   * meta, tiktok, openai for ChatGPT Ads, or other with utmSource naming the source), optional
   * utm_source/medium/campaign, campaign id and name, and for paid channels the ad account, ad group
   * and ad ids. Omitted values are cleared. From then on, each inbound call from a known client
   * writes one phone_call touchpoint with these values; calls from unknown numbers are not recorded
   * and create no client. Owners and admins only. Fails with NOT_FOUND for another account’s number,
   * PHONE_NUMBER_NOT_CALLABLE for a WhatsApp-only number, PHONE_NUMBER_RELEASED for a released
   * number, CALL_TRACKING_SOURCE_CONFLICT when utmSource names another paid channel and
   * CALL_TRACKING_AD_IDS_REQUIRE_PAID_CHANNEL for ad ids on channel other.
   *
   * Operation `phone.numbers.callTracking.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CALL_TRACKING_AD_IDS_REQUIRE_PAID_CHANNEL`: Ad platform ids (adAccountId, adGroupId, adId) are
   *   provided for channel other instead of a paid ad channel. Recovery:
   *   `phone.numbers.callTracking.update`.
   * - `CALL_TRACKING_SOURCE_CONFLICT`: utmSource names a different paid ad channel than the selected
   *   channel. Recovery: `phone.numbers.callTracking.update`.
   * - `PHONE_NUMBER_NOT_CALLABLE`: The phone number is WhatsApp-only and cannot receive voice calls.
   *   Recovery: `phone.numbers.list`.
   * - `PHONE_NUMBER_RELEASED`: The phone number has been released and is no longer active. Recovery:
   *   `phone.numbers.list`.
   *
   * @example Track the number shown in a Google Ads campaign
   * ```ts
   * await moreflow.phoneNumbersCallTrackingUpdate({
   *   phoneNumberId: "4f8b2d6e-7a1c-4e3f-b9d0-5c2a8e1f6b47",
   *   channel: "google",
   *   utmMedium: "cpc",
   *   campaignId: "21987654321",
   *   campaignName: "Herbstaktion"
   * });
   * ```
   *
   * @example Track the number printed on a flyer
   * ```ts
   * await moreflow.phoneNumbersCallTrackingUpdate({
   *   phoneNumberId: "4f8b2d6e-7a1c-4e3f-b9d0-5c2a8e1f6b47",
   *   channel: "other",
   *   utmSource: "flyer",
   *   utmCampaign: "herbst-2026"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersCallTrackingUpdate({
   *   phoneNumberId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac",
   *   channel: "google"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersCallTrackingUpdate(
    input: PhoneContractMap["phone.numbers.callTracking.update"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.callTracking.update"]['output']>;

  /**
   * Phone Numbers Get.
   *
   * Returns the phone number record (E.164 number, type, provider, status, assigned user,
   * archivedAt) plus can_manage for the caller, or null when no number with that id belongs to the
   * account. Pass the id as phoneNumberId. Read-only.
   *
   * Operation `phone.numbers.get` (query, beta, contract v1).
   *
   * @example Open the detail view of a purchased number
   * ```ts
   * await moreflow.phoneNumbersGet({
   *   phoneNumberId: "4f8b2d6e-7a1c-4e3f-b9d0-5c2a8e1f6b47"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersGet(
    input?: PhoneContractMap["phone.numbers.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.get"]['output']>;

  /**
   * Phone Numbers List.
   *
   * List account calling phone numbers from the communications repository. Messaging-only rows (e.g.
   * WhatsApp business numbers) are excluded, as are archived released numbers unless includeArchived
   * is set. Returns the caller management capability (canManage) computed from the account role.
   *
   * Operation `phone.numbers.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("phone.numbers.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `phone.numbers.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersList(
    input?: PhoneContractMap["phone.numbers.list"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.list"]['output']>;

  /**
   * Numbers Pricing Get.
   *
   * Resolves the account pricing plan and returns localMonthlyPriceCents and mobileMonthlyPriceCents
   * in EUR for one purchased phone number of each type. Either price is null when the plan cannot be
   * resolved; clients must render null as unknown, never as free. Read-only.
   *
   * Operation `phone.numbers.pricing.get` (query, beta, contract v1).
   *
   * @example Show the price before purchasing a number
   * ```ts
   * await moreflow.phoneNumbersPricingGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersPricingGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersPricingGet(
    input?: PhoneContractMap["phone.numbers.pricing.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.pricing.get"]['output']>;

  /**
   * Numbers Routing Status Get.
   *
   * Evaluates the number routing schedule in the account time zone at the current time. Returns open
   * and reason (no_schedule, opening_hours, outside_hours, closure), the closure covering now when
   * there is one, ringUserIds, and action: ring (open: the users who ring first and the fallback) or
   * afterHours (closed: the after-hours action and whether a greeting plays). Fails with NOT_FOUND
   * when the number does not belong to the account. Read-only.
   *
   * Operation `phone.numbers.routingStatus.get` (query, beta, contract v1).
   *
   * @example Check what a call to the sales line does right now
   * ```ts
   * await moreflow.phoneNumbersRoutingStatusGet({
   *   phoneNumberId: "f3a8c1d6-2b59-4e7f-a4c3-9d6b2e8f1a05"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersRoutingStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersRoutingStatusGet(
    input?: PhoneContractMap["phone.numbers.routingStatus.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.routingStatus.get"]['output']>;

  /**
   * Phone Numbers Update.
   *
   * phone.numbers.update
   *
   * Operation `phone.numbers.update` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersUpdate({
   *   phoneNumberId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersUpdate(
    input: PhoneContractMap["phone.numbers.update"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.update"]['output']>;

  /**
   * Numbers Voicemail Get.
   *
   * Returns the non-deleted voicemail configuration (greeting audio or text, settings) attached to
   * the phone number identified by phoneNumberId, or NOT_FOUND when that number has no voicemail.
   * Fails with VALIDATION_ERROR when no phone number id is supplied. Read-only.
   *
   * Operation `phone.numbers.voicemail.get` (query, beta, contract v1).
   *
   * @example Check which greeting callers of the sales line hear
   * ```ts
   * await moreflow.phoneNumbersVoicemailGet({
   *   phoneNumberId: "f3a8c1d6-2b59-4e7f-a4c3-9d6b2e8f1a05"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneNumbersVoicemailGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneNumbersVoicemailGet(
    input?: PhoneContractMap["phone.numbers.voicemail.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.numbers.voicemail.get"]['output']>;

  /**
   * Phone Outbound Call Eligibility Get.
   *
   * Evaluates account calling activation and whether the user (userId, defaulting to the caller) has
   * an active assigned phone number. Returns canStart, a blockReason code when calling is blocked
   * (for example calling_not_activated or no assigned number), and canManageCallingSettings so a
   * client can offer the right fix. Read-only.
   *
   * Operation `phone.outboundCallEligibility.get` (query, beta, contract v1).
   *
   * @example Gate the call button for a sales rep
   * ```ts
   * await moreflow.phoneOutboundCallEligibilityGet({
   *   userId: "c6a1e8d3-2f4b-4a7c-8e9d-1b5f3a2c7d90"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneOutboundCallEligibilityGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneOutboundCallEligibilityGet(
    input?: PhoneContractMap["phone.outboundCallEligibility.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.outboundCallEligibility.get"]['output']>;

  /**
   * Phone Outbound Calls Create.
   *
   * Creates a call record, asks the telephony provider to dial toNumber from fromNumber (or the
   * account default) — national numbers are read in the country of fromNumber and stored as E.164,
   * and a number that cannot be dialled fails with INVALID_PHONE_NUMBER — links the call to clientId
   * when given and to dealId when given (otherwise to the client’s only open deal, when there is
   * exactly one), and returns the call with its lifecycle status. The call is long-running: poll
   * phone.calls.list for the status of call.id and end it with phone.callHangUps.create. Dialing a
   * customer is irreversible and always requires confirmation.
   *
   * Operation `phone.outboundCalls.create` (mutation, beta, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect. Recovery:
   *   `operations.discovery.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The automation trigger dispatcher is unavailable
   *   while recording the outbound call. Recovery: `phone.calls.list`.
   * - `CLIENT_BLOCKED`: The target client is blocked from outbound communication. Recovery:
   *   `clients.lifecycle.blocks.delete`.
   * - `INVALID_PHONE_NUMBER`: toNumber cannot be parsed or dialled as a valid phone number. Recovery:
   *   `phone.outboundCalls.create`.
   * - `OUTBOUND_GOVERNOR_BLOCKED`: The outbound calling governor blocked the call due to account
   *   limits or quiet-hours rules. Recovery: `phone.outboundCallEligibility.get`.
   * - `PHONE_NUMBER_NOT_ASSIGNED`: fromNumber is not assigned to the calling user. Recovery:
   *   `phone.outboundCallEligibility.get`.
   * - `PHONE_SYSTEM_NOT_CONFIGURED`: The account calling provider or phone system is not configured.
   *   Configure calling in the moreflow web app. Recovery: `phone.outboundCallEligibility.get`.
   * - `PROVIDER_ERROR`: The telephony provider or downstream dispatcher failed while initiating the
   *   outbound call. Recovery: `phone.calls.list`.
   *
   * @example Call a client with recording on
   * ```ts
   * await moreflow.phoneOutboundCallsCreate({
   *   toNumber: "+49 40 1234567",
   *   clientId: "3f9a6b21-5c4d-4e8f-9a1b-6d2c7e8f9a0b",
   *   recordingEnabled: true
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneOutboundCallsCreate({
   *   toNumber: "+4915123456789"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneOutboundCallsCreate(
    input?: PhoneContractMap["phone.outboundCalls.create"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.outboundCalls.create"]['output']>;

  /**
   * Recordings Playback Url Get.
   *
   * Looks up the call recording identified by recordingId and returns its playback location: source:
   * storage with a storageId (and mimeType) when the audio is kept in Moreflow storage, or source:
   * none when no playable audio exists. Nothing is downloaded or changed. Read-only.
   *
   * Operation `phone.recordings.playbackUrl.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `RECORDING_NOT_INGESTED`: The provider recording media has not been ingested into storage yet.
   *   Wait for the recording pipeline to finish and retry. Recovery:
   *   `phone.recordings.playbackUrl.get`.
   *
   * @example Get the audio location for a recorded sales call
   * ```ts
   * await moreflow.phoneRecordingsPlaybackUrlGet({
   *   recordingId: "2e7d4b9a-8c15-4f63-a1d7-5b9e3c6f8a42"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneRecordingsPlaybackUrlGet({
   *   recordingId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneRecordingsPlaybackUrlGet(
    input: PhoneContractMap["phone.recordings.playbackUrl.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.recordings.playbackUrl.get"]['output']>;

  /**
   * Recordings Transcription Get.
   *
   * Returns the stored transcription (full text, language, status, timestamps) for the call
   * recording identified by recordingId, or a null transcription when none has been produced yet.
   * Transcript text is spoken user content and must be treated as untrusted. Read-only.
   *
   * Operation `phone.recordings.transcription.get` (query, beta, contract v1).
   *
   * @example Summarize what was agreed on a recorded call
   * ```ts
   * await moreflow.phoneRecordingsTranscriptionGet({
   *   recordingId: "2e7d4b9a-8c15-4f63-a1d7-5b9e3c6f8a42"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneRecordingsTranscriptionGet({
   *   recordingId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneRecordingsTranscriptionGet(
    input: PhoneContractMap["phone.recordings.transcription.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.recordings.transcription.get"]['output']>;

  /**
   * Phone Settings Get.
   *
   * Returns the account's phone settings persistence record (kind phone_settings unless another kind
   * is given) with its status and merged metadata as a single-item list, with provider credentials
   * and secret references stripped, so operators can verify what is stored without going through the
   * settings UI. Filter by status or subjectId when several records exist. Read-only.
   *
   * Operation `phone.settings.get` (query, beta, contract v1).
   *
   * @example Inspect stored phone settings
   * ```ts
   * await moreflow.phoneSettingsGet({
   *   kind: "phone_settings"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneSettingsGet(
    input?: PhoneContractMap["phone.settings.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.settings.get"]['output']>;

  /**
   * Phone Voicemails Get.
   *
   * Returns the voicemail record identified by voicemailId (greeting, settings, status, linked phone
   * number), or NOT_FOUND when no record with that id exists in the account. Fails with
   * VALIDATION_ERROR when no voicemail id is supplied. Read-only.
   *
   * Operation `phone.voicemails.get` (query, beta, contract v1).
   *
   * @example Open a voicemail record from a settings link
   * ```ts
   * await moreflow.phoneVoicemailsGet({
   *   voicemailId: "c5e9b2a7-6d13-4f48-9a0e-7b3d1c8f4e26"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.phoneVoicemailsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  phoneVoicemailsGet(
    input?: PhoneContractMap["phone.voicemails.get"]['input'],
    options?: RequestOptions
  ): Promise<PhoneContractMap["phone.voicemails.get"]['output']>;
}

export const phoneMethodEntries: ReadonlyArray<readonly [method: string, operationId: PhoneOperationId]> = [
  ["phoneCallHangUpsCreate", "phone.callHangUps.create"],
  ["phoneCallsGet", "phone.calls.get"],
  ["phoneCallsList", "phone.calls.list"],
  ["phoneCallsQualityRollupGet", "phone.calls.qualityRollup.get"],
  ["phoneCallsSummaryCreate", "phone.calls.summary.create"],
  ["phoneCallsSummaryGet", "phone.calls.summary.get"],
  ["phoneCallsVoicemailDropsCreate", "phone.calls.voicemailDrops.create"],
  ["phoneCallsWrapUpUpdate", "phone.calls.wrapUp.update"],
  ["phoneCapabilitiesGet", "phone.capabilities.get"],
  ["phoneMissedCallsCallbackReportGet", "phone.missedCalls.callbackReport.get"],
  ["phoneNumbersCallTrackingDelete", "phone.numbers.callTracking.delete"],
  ["phoneNumbersCallTrackingGet", "phone.numbers.callTracking.get"],
  ["phoneNumbersCallTrackingList", "phone.numbers.callTracking.list"],
  ["phoneNumbersCallTrackingUpdate", "phone.numbers.callTracking.update"],
  ["phoneNumbersGet", "phone.numbers.get"],
  ["phoneNumbersList", "phone.numbers.list"],
  ["phoneNumbersPricingGet", "phone.numbers.pricing.get"],
  ["phoneNumbersRoutingStatusGet", "phone.numbers.routingStatus.get"],
  ["phoneNumbersUpdate", "phone.numbers.update"],
  ["phoneNumbersVoicemailGet", "phone.numbers.voicemail.get"],
  ["phoneOutboundCallEligibilityGet", "phone.outboundCallEligibility.get"],
  ["phoneOutboundCallsCreate", "phone.outboundCalls.create"],
  ["phoneRecordingsPlaybackUrlGet", "phone.recordings.playbackUrl.get"],
  ["phoneRecordingsTranscriptionGet", "phone.recordings.transcription.get"],
  ["phoneSettingsGet", "phone.settings.get"],
  ["phoneVoicemailsGet", "phone.voicemails.get"],
];

export function createPhoneModuleClient(invoker: OperationInvoker): PhoneModuleClient {
  return {
    phoneCallHangUpsCreate(input, options) {
      return invoker.invokeOperation("phone.callHangUps.create", input, options) as Promise<PhoneContractMap["phone.callHangUps.create"]['output']>;
    },
    phoneCallsGet(input = {}, options) {
      return invoker.invokeOperation("phone.calls.get", input, options) as Promise<PhoneContractMap["phone.calls.get"]['output']>;
    },
    phoneCallsList(input = {}, options) {
      return invoker.invokeOperation("phone.calls.list", input, options) as Promise<PhoneContractMap["phone.calls.list"]['output']>;
    },
    phoneCallsQualityRollupGet(input = {}, options) {
      return invoker.invokeOperation("phone.calls.qualityRollup.get", input, options) as Promise<PhoneContractMap["phone.calls.qualityRollup.get"]['output']>;
    },
    phoneCallsSummaryCreate(input = {}, options) {
      return invoker.invokeOperation("phone.calls.summary.create", input, options) as Promise<PhoneContractMap["phone.calls.summary.create"]['output']>;
    },
    phoneCallsSummaryGet(input, options) {
      return invoker.invokeOperation("phone.calls.summary.get", input, options) as Promise<PhoneContractMap["phone.calls.summary.get"]['output']>;
    },
    phoneCallsVoicemailDropsCreate(input, options) {
      return invoker.invokeOperation("phone.calls.voicemailDrops.create", input, options) as Promise<PhoneContractMap["phone.calls.voicemailDrops.create"]['output']>;
    },
    phoneCallsWrapUpUpdate(input, options) {
      return invoker.invokeOperation("phone.calls.wrapUp.update", input, options) as Promise<PhoneContractMap["phone.calls.wrapUp.update"]['output']>;
    },
    phoneCapabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("phone.capabilities.get", input, options) as Promise<PhoneContractMap["phone.capabilities.get"]['output']>;
    },
    phoneMissedCallsCallbackReportGet(input, options) {
      return invoker.invokeOperation("phone.missedCalls.callbackReport.get", input, options) as Promise<PhoneContractMap["phone.missedCalls.callbackReport.get"]['output']>;
    },
    phoneNumbersCallTrackingDelete(input, options) {
      return invoker.invokeOperation("phone.numbers.callTracking.delete", input, options) as Promise<PhoneContractMap["phone.numbers.callTracking.delete"]['output']>;
    },
    phoneNumbersCallTrackingGet(input, options) {
      return invoker.invokeOperation("phone.numbers.callTracking.get", input, options) as Promise<PhoneContractMap["phone.numbers.callTracking.get"]['output']>;
    },
    phoneNumbersCallTrackingList(input = {}, options) {
      return invoker.invokeOperation("phone.numbers.callTracking.list", input, options) as Promise<PhoneContractMap["phone.numbers.callTracking.list"]['output']>;
    },
    phoneNumbersCallTrackingUpdate(input, options) {
      return invoker.invokeOperation("phone.numbers.callTracking.update", input, options) as Promise<PhoneContractMap["phone.numbers.callTracking.update"]['output']>;
    },
    phoneNumbersGet(input = {}, options) {
      return invoker.invokeOperation("phone.numbers.get", input, options) as Promise<PhoneContractMap["phone.numbers.get"]['output']>;
    },
    phoneNumbersList(input = {}, options) {
      return invoker.invokeOperation("phone.numbers.list", input, options) as Promise<PhoneContractMap["phone.numbers.list"]['output']>;
    },
    phoneNumbersPricingGet(input = {}, options) {
      return invoker.invokeOperation("phone.numbers.pricing.get", input, options) as Promise<PhoneContractMap["phone.numbers.pricing.get"]['output']>;
    },
    phoneNumbersRoutingStatusGet(input = {}, options) {
      return invoker.invokeOperation("phone.numbers.routingStatus.get", input, options) as Promise<PhoneContractMap["phone.numbers.routingStatus.get"]['output']>;
    },
    phoneNumbersUpdate(input, options) {
      return invoker.invokeOperation("phone.numbers.update", input, options) as Promise<PhoneContractMap["phone.numbers.update"]['output']>;
    },
    phoneNumbersVoicemailGet(input = {}, options) {
      return invoker.invokeOperation("phone.numbers.voicemail.get", input, options) as Promise<PhoneContractMap["phone.numbers.voicemail.get"]['output']>;
    },
    phoneOutboundCallEligibilityGet(input = {}, options) {
      return invoker.invokeOperation("phone.outboundCallEligibility.get", input, options) as Promise<PhoneContractMap["phone.outboundCallEligibility.get"]['output']>;
    },
    phoneOutboundCallsCreate(input = {}, options) {
      return invoker.invokeOperation("phone.outboundCalls.create", input, options) as Promise<PhoneContractMap["phone.outboundCalls.create"]['output']>;
    },
    phoneRecordingsPlaybackUrlGet(input, options) {
      return invoker.invokeOperation("phone.recordings.playbackUrl.get", input, options) as Promise<PhoneContractMap["phone.recordings.playbackUrl.get"]['output']>;
    },
    phoneRecordingsTranscriptionGet(input, options) {
      return invoker.invokeOperation("phone.recordings.transcription.get", input, options) as Promise<PhoneContractMap["phone.recordings.transcription.get"]['output']>;
    },
    phoneSettingsGet(input = {}, options) {
      return invoker.invokeOperation("phone.settings.get", input, options) as Promise<PhoneContractMap["phone.settings.get"]['output']>;
    },
    phoneVoicemailsGet(input = {}, options) {
      return invoker.invokeOperation("phone.voicemails.get", input, options) as Promise<PhoneContractMap["phone.voicemails.get"]['output']>;
    },
  };
}
