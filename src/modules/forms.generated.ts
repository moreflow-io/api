// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, ApiAccountId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, FormsDraftGetOutputPages, FormsDraftGetOutputSettings, FormsSubmissionsGetOutput, FormsSubmissionsGetOutputProcessing } from '../shared-types.generated.js';

export type FormsContractMap = {
  "forms.allowedDomains.get": {
    input: { formId: string; };
    output: { id: string; formId: string; allowedDomains: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "forms.allowedDomains.update": {
    input: { formId: string; domains: Array<string>; };
    output: { id: string; formId: string; allowedDomains: Array<string>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "forms.capabilities.get": {
    input: Record<string, never>;
    output: { canConfigure: boolean; canReviewSpam: boolean; canProvisionEmbeddedWidget: boolean; id: "capabilities"; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "forms.conversions.googleAdsAudit.get": {
    input: { formId: string; submittedStartAt?: string | undefined; submittedEndAt?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { id: string; items: Array<{ entryId: string; submittedAt: string; ageMs: number; formVersionId: (string) | (null); conversionAction: (string) | (null); clickIdType: (("gclid") | ("gbraid") | ("wbraid")) | (null); clickId: (string) | (null); eventId: string; ledgerStatus: ("missing") | ("pending") | ("processing") | ("failed") | ("skipped") | ("success"); providerError: (string) | (null); attemptCount: number; lastAttemptAt: (string) | (null); nextRetryAt: (string) | (null); permanentFailure: boolean; replayEligible: boolean; eligibilityReason: ("spam") | ("missing_click_identifier") | ("missing_submitted_version") | ("missing_conversion_action") | ("not_recorded") | ("pending_delivery") | ("retryable_failure") | ("retry_scheduled") | ("permanent_failure") | ("provider_skipped") | ("delivered"); }>; nextCursor: (string) | (null); totalCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ADS_INTELLIGENCE_UNAVAILABLE")>;
  };
  "forms.conversions.untriggered.count.get": {
    input: { formId: string; submittedStartAt?: string | undefined; submittedEndAt?: string | undefined; };
    output: { id: string; count: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ADS_INTELLIGENCE_UNAVAILABLE")>;
  };
  "forms.create": {
    input: { name: string; };
    output: { id: string; name: string; status: ("draft") | ("published") | ("archived"); publishedVersion: ({ version: number; publishedAt: string; }) | (null); draftUpdatedAt: (string) | (null); archivedAt: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "forms.draft.get": {
    input: { formId: string; };
    output: { id: string; formId: string; version: number; settings: FormsDraftGetOutputSettings; pages: Array<FormsDraftGetOutputPages>; fieldMatching: Array<{ formFieldId: string; clientField: string; }>; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "forms.draft.update": {
    input: { formId: string; settings?: { submitButtonText?: string | undefined; continueButtonText?: string | undefined; submitButtonWidth?: string | undefined; submitButtonUppercase?: boolean | undefined; submitButtonBold?: boolean | undefined; borderRadius?: string | undefined; primaryColor?: string | undefined; fontSize?: string | undefined; theme?: string | undefined; themeMode?: ("light") | ("dark") | ("system") | undefined; privacyMode?: boolean | undefined; thankYouPageUrl?: string | undefined; tags?: Array<string> | undefined; metaPixelId?: string | undefined; metaEventFormStarted?: string | undefined; metaEventFormSubmitted?: string | undefined; tiktokPixelId?: string | undefined; tiktokEventFormSubmitted?: string | undefined; googleAdsConversionActionIdFormStarted?: (string) | (null) | undefined; googleAdsConversionActionIdFormSubmitted?: (string) | (null) | undefined; spamProtection?: { honeypotField?: string | undefined; turnstileMode?: string | undefined; captchaMode?: string | undefined; mode?: string | undefined; requireCaptcha?: boolean | undefined; captchaRequired?: boolean | undefined; requireTurnstile?: boolean | undefined; turnstileRequired?: boolean | undefined; } | undefined; } | undefined; pages?: Array<{ id: string; type?: ("regular") | ("thank_you") | undefined; title?: string | undefined; description?: string | undefined; components?: Array<{ id: string; type: string; label?: string | undefined; size?: ("small") | ("medium") | ("large") | ("full") | undefined; required?: boolean | undefined; showLabel?: boolean | undefined; showPlaceholder?: boolean | undefined; placeholder?: string | undefined; options?: (Array<string>) | (Array<{ id: string; value: string; label: string; }>) | undefined; importAs?: string | undefined; storageObjectId?: string | undefined; storageRef?: { kind: "object"; storageObjectId: string; } | undefined; fileName?: string | undefined; contentType?: string | undefined; name?: string | undefined; title?: string | undefined; fieldId?: string | undefined; groupId?: string | undefined; multipleSelect?: boolean | undefined; verifyPhone?: boolean | undefined; checkboxText?: string | undefined; content?: string | undefined; src?: string | undefined; alt?: string | undefined; addressData?: { street: string; postal: string; city: string; state: string; country: string; } | undefined; clientFieldToMap?: string | undefined; sourceClientFieldId?: string | undefined; customFieldDropdown?: boolean | undefined; defaultValue?: string | undefined; tagMapping?: { mode: ("allowlist") | ("match_existing"); allowedTagIds?: Array<string> | undefined; } | undefined; }> | undefined; content?: (Array<{ id: string; type: string; props?: { content?: string | undefined; fontSize?: string | undefined; fontWeight?: string | undefined; fontFamily?: (string) | (null) | undefined; alignment?: string | undefined; src?: string | undefined; alt?: string | undefined; text?: string | undefined; url?: string | undefined; size?: string | undefined; width?: string | undefined; backgroundColor?: string | undefined; textColor?: string | undefined; label?: string | undefined; fields?: Array<{ label: string; value: string; }> | undefined; storageObjectId?: string | undefined; storageRef?: { kind: "object"; storageObjectId: string; } | undefined; fileName?: string | undefined; contentType?: string | undefined; } | undefined; }>) | (string) | undefined; order?: number | undefined; }> | undefined; fieldMatching?: Array<{ formFieldId: string; clientField: string; }> | undefined; };
    output: { id: string; formId: string; version: number; settings: FormsDraftGetOutputSettings; pages: Array<FormsDraftGetOutputPages>; fieldMatching: Array<{ formFieldId: string; clientField: string; }>; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "forms.get": {
    input: { formId: string; };
    output: { id: string; name: string; status: ("draft") | ("published") | ("archived"); publishedVersion: ({ version: number; publishedAt: string; }) | (null); draftUpdatedAt: (string) | (null); archivedAt: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "forms.list": {
    input: { status?: ("draft") | ("published") | ("archived") | undefined; includeArchived?: boolean | undefined; include?: Array<("config") | ("current_version")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; status: ("draft") | ("published") | ("archived"); config: { allowedDomains: Array<string>; spamProtection: ({ honeypotField: (string) | (null); turnstileMode: (string) | (null); captchaMode: (string) | (null); mode: (string) | (null); requireCaptcha: (boolean) | (null); captchaRequired: (boolean) | (null); requireTurnstile: (boolean) | (null); turnstileRequired: (boolean) | (null); }) | (null); metaPixelId: (string) | (null); tiktokPixelId: (string) | (null); migratedFrom: ({ url: string; provider: string; unsupportedFields: Array<string>; }) | (null); }; allowedDomains: Array<string>; currentPublishedVersionId: (string) | (null); currentVersion?: { id: string; formId: string; version: number; status: ("draft") | ("published") | ("archived"); fieldMatching: Array<{ formFieldId: string; clientField: string; }>; settings: FormsDraftGetOutputSettings; pages: Array<FormsDraftGetOutputPages>; createdByActorId: (string) | (null); publishedAt: (string) | (null); createdAt: string; updatedAt: string; } | undefined; createdByActorId: (string) | (null); createdAt: string; updatedAt: string; archivedAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "forms.public.get": {
    input: { formId: string; origin?: string | undefined; visitorKey?: string | undefined; };
    output: { id: string; accountId: ApiAccountId; name: string; status: ("draft") | ("published") | ("archived"); honeypotField: string; spamProtection: { turnstile: { siteKey: string; mode: ("off") | ("challenge") | ("flag") | ("require"); }; }; accountSlug: (string) | (null); companyName: (string) | (null); language: ("en") | ("de"); version: ({ id: string; version: number; publishedAt: (string) | (null); settings: { submitButtonText: (string) | (null); continueButtonText: (string) | (null); submitButtonWidth: (string) | (null); submitButtonUppercase: (boolean) | (null); submitButtonBold: (boolean) | (null); borderRadius: (string) | (null); primaryColor: (string) | (null); fontSize: (string) | (null); theme: (string) | (null); themeMode: (("light") | ("dark") | ("system")) | (null); privacyMode: (boolean) | (null); thankYouPageUrl: (string) | (null); metaPixelId: (string) | (null); metaEventFormStarted: (string) | (null); metaEventFormSubmitted: (string) | (null); tiktokPixelId: (string) | (null); tiktokEventFormSubmitted: (string) | (null); openAiPixelId: (string) | (null); }; pages: Array<{ id: string; type: (("regular") | ("thank_you")) | (null); title: (string) | (null); description: (string) | (null); order: (number) | (null); components: Array<{ id: string; type: string; label: (string) | (null); placeholder: (string) | (null); required: (boolean) | (null); showLabel: (boolean) | (null); showPlaceholder: (boolean) | (null); size: (("small") | ("medium") | ("large") | ("full")) | (null); options: ((Array<string>) | (Array<{ id: string; value: string; label: string; }>)) | (null); multipleSelect: (boolean) | (null); verifyPhone: (boolean) | (null); checkboxText: (string) | (null); content: (string) | (null); src: (string) | (null); alt: (string) | (null); defaultValue: (string) | (null); storageObjectId: (string) | (null); storageRef: ({ kind: "object"; storageObjectId: string; }) | (null); fileName: (string) | (null); contentType: (string) | (null); }>; content: ((Array<{ id: string; type: string; props: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); }>) | (string)) | (null); }>; }) | (null); experiment: ({ key: string; variant: string; }) | (null); analyticsSiteKey: (string) | (null); analyticsTrackerUrl: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORM_NOT_FOUND") | ("FORM_RETIRED") | ("FORM_UNPUBLISHED") | ("ORIGIN_NOT_ALLOWED") | ("INVALID_STATE")>;
  };
  "forms.publish": {
    input: { formId: string; } & { confirm?: true | undefined; };
    output: { id: string; name: string; status: ("draft") | ("published") | ("archived"); publishedVersion: ({ version: number; publishedAt: string; }) | (null); draftUpdatedAt: (string) | (null); archivedAt: (string) | (null); createdAt: string; updatedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND") | ("FORM_PUBLISH_NOT_READY")>;
  };
  "forms.publishReadiness.get": {
    input: { formId: string; };
    output: { id: string; formId: string; ready: boolean; canPublish: boolean; checks: Array<{ code: string; status: ("pass") | ("warning") | ("fail"); message: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "forms.spamProtection.get": {
    input: { formId: string; };
    output: { id: string; formId: string; settings: { mode: ("off") | ("challenge") | ("flag") | ("require"); honeypotField: string; }; capabilities: { canConfigure: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "forms.submissions.get": {
    input: { submissionId: string; };
    output: FormsSubmissionsGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
  "forms.submissions.list": {
    input: { formId?: string | undefined; status?: ("received") | ("processed") | ("failed") | ("spam") | undefined; submittedFrom?: string | undefined; submittedTo?: string | undefined; startedFrom?: string | undefined; startedTo?: string | undefined; utmKey?: string | undefined; utmValue?: string | undefined; utmPresent?: boolean | undefined; userAgentContains?: string | undefined; device?: { operatingSystem: ("ios") | ("ipados") | ("android") | ("macos") | ("windows") | ("linux") | ("unknown"); browser: ("edge") | ("chrome") | ("firefox") | ("safari") | ("unknown"); } | undefined; testMode?: boolean | undefined; include?: Array<("attribution") | ("field_snapshot") | ("form_data") | ("form_version") | ("payload") | ("processing") | ("unparsed_fields") | ("utm_params")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<FormsSubmissionsGetOutput>; nextCursor: (string) | (null); totalCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "forms.submissions.submit": {
    input: { formId: string; data?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; fieldMatching?: Array<{ formFieldId: string; clientField: string; }> | undefined; utmParams?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; tracking?: ({ utmSource?: string | undefined; utmMedium?: string | undefined; utmCampaign?: string | undefined; utmTerm?: string | undefined; utmContent?: string | undefined; utmCampaignId?: string | undefined; gadCampaignId?: string | undefined; gadSource?: string | undefined; metaEventId?: string | undefined; tiktokEventId?: string | undefined; pageUrl?: string | undefined; userAgent?: string | undefined; visitorId?: string | undefined; sessionId?: string | undefined; requestIp?: string | undefined; gclid?: string | undefined; gbraid?: string | undefined; wbraid?: string | undefined; fbclid?: string | undefined; fbp?: string | undefined; fbc?: string | undefined; eventId?: string | undefined; ttclid?: string | undefined; ttp?: string | undefined; oppref?: string | undefined; referrer?: string | undefined; origin?: string | undefined; consent?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; }) & (Record<string, ApiJsonValue>) | undefined; consent?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; experimentVariants?: Array<{ siteKey?: string | undefined; experiment: string; variant: string; }> | undefined; visit?: { eventId: string; at: string; } | undefined; locale?: ("en") | ("de") | undefined; spam?: ({ honeypot?: string | undefined; captchaToken?: string | undefined; turnstileToken?: string | undefined; }) & (Record<string, ApiJsonValue>) | undefined; phoneVerification?: { challengeId: string; } | undefined; origin?: string | undefined; referrer?: string | undefined; userAgent?: string | undefined; requestIp?: string | undefined; testMode?: boolean | undefined; };
    output: { id: string; accountId: ApiAccountId; formId: string; formVersionId: (string) | (null); status: ("received") | ("processed") | ("failed") | ("spam"); lifecycle: ("received") | ("processed") | ("failed") | ("spam"); clientId: (ApiClientId) | (null); progress: (number) | (null); ipAddress: (string) | (null); userAgent: (string) | (null); utmParams: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); referrer: (string) | (null); siteUrl: (string) | (null); landingPageUrl: (string) | (null); formData: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); gclid: (string) | (null); gbraid: (string) | (null); wbraid: (string) | (null); gadSource: (string) | (null); fbclid: (string) | (null); fbp: (string) | (null); fbc: (string) | (null); metaEventId: (string) | (null); ttclid: (string) | (null); ttp: (string) | (null); tiktokEventId: (string) | (null); oppref: (string) | (null); attribution: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); payload: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; payloadHash: (string) | (null); testMode: boolean; processing: (FormsSubmissionsGetOutputProcessing) | (null); antiSpam: ({ reason: string; errorCodes: Array<string>; }) | (null); spamReview: ({ disposition: ("restored") | ("discarded"); reviewedAt: string; reviewedByActorId: string; downstreamEffects: ("replayed") | ("not_replayed") | ("not_applicable"); }) | (null); unparsedFields: Array<{ formFieldId: string; clientField: string; reason: "invalid_phone_number"; }>; origin: (string) | (null); submittedAt: string; processedAt: (string) | (null); createdAt: string; updatedAt: string; form: ({ id: string; name: string; status: ("draft") | ("published") | ("archived"); }) | (null); formVersion: ({ id: string; version: number; status: ("draft") | ("published") | ("archived"); pages: Array<FormsDraftGetOutputPages>; publishedAt: (string) | (null); }) | (null); fieldSnapshot: Array<{ id: string; label: string; type: string; optionLabels: (Record<string, string>) | (null); pageId: (string) | (null); pageTitle: (string) | (null); }>; startedAt: (string) | (null); clientSubmittedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORM_NOT_FOUND") | ("INVALID_STATE") | ("ORIGIN_NOT_ALLOWED") | ("ANTI_SPAM_CHALLENGE_REQUIRED") | ("ANTI_SPAM_REQUIRED") | ("ANTI_SPAM_INVALID") | ("IDEMPOTENCY_CONFLICT") | ("AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "forms.tracking.googleAdsConversionActions.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ resourceName: string; id: string; name: string; type: string; customerId: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "forms.turnstileWidget.get": {
    input: { formId: string; };
    output: { id: string; formId: string; widget: ({ siteKey: string; hostnames: Array<string>; mode: "managed"; }) | (null); capabilities: { canProvisionEmbeddedWidget: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
  };
};

export type FormsOperationId = keyof FormsContractMap;

export const formsOperationIds = [
  "forms.allowedDomains.get",
  "forms.allowedDomains.update",
  "forms.capabilities.get",
  "forms.conversions.googleAdsAudit.get",
  "forms.conversions.untriggered.count.get",
  "forms.create",
  "forms.draft.get",
  "forms.draft.update",
  "forms.get",
  "forms.list",
  "forms.public.get",
  "forms.publish",
  "forms.publishReadiness.get",
  "forms.spamProtection.get",
  "forms.submissions.get",
  "forms.submissions.list",
  "forms.submissions.submit",
  "forms.tracking.googleAdsConversionActions.list",
  "forms.turnstileWidget.get",
] as const satisfies readonly FormsOperationId[];

export const formsOperationMetadata: Readonly<Record<FormsOperationId, PublicApiOperationMetadata>> = {
  "forms.allowedDomains.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "formsAllowedDomainsGet",
    contractUri: "moreflow://operations/forms.allowedDomains.get/contract",
    outputSchemaUri: "moreflow://operations/forms.allowedDomains.get/output-schema",
    get errors() {
      return declaredErrors("forms.allowedDomains.get", [22,25,16,2,3,4,7,8,9,10,11,680]);
    }
  },
  "forms.allowedDomains.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "formsAllowedDomainsUpdate",
    contractUri: "moreflow://operations/forms.allowedDomains.update/contract",
    outputSchemaUri: "moreflow://operations/forms.allowedDomains.update/output-schema",
    get errors() {
      return declaredErrors("forms.allowedDomains.update", [22,25,16,2,3,4,5,6,7,8,9,10,11,680]);
    }
  },
  "forms.capabilities.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "formsCapabilitiesGet",
    contractUri: "moreflow://operations/forms.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/forms.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("forms.capabilities.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "forms.conversions.googleAdsAudit.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "formsConversionsGoogleAdsAuditGet",
    contractUri: "moreflow://operations/forms.conversions.googleAdsAudit.get/contract",
    outputSchemaUri: "moreflow://operations/forms.conversions.googleAdsAudit.get/output-schema",
    get errors() {
      return declaredErrors("forms.conversions.googleAdsAudit.get", [22,25,16,0,2,3,4,7,8,9,10,11,681]);
    }
  },
  "forms.conversions.untriggered.count.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "formsConversionsUntriggeredCountGet",
    contractUri: "moreflow://operations/forms.conversions.untriggered.count.get/contract",
    outputSchemaUri: "moreflow://operations/forms.conversions.untriggered.count.get/output-schema",
    get errors() {
      return declaredErrors("forms.conversions.untriggered.count.get", [22,25,16,0,2,3,4,7,8,9,10,11,681]);
    }
  },
  "forms.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "formsCreate",
    contractUri: "moreflow://operations/forms.create/contract",
    outputSchemaUri: "moreflow://operations/forms.create/output-schema",
    get errors() {
      return declaredErrors("forms.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "forms.draft.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "formsDraftGet",
    contractUri: "moreflow://operations/forms.draft.get/contract",
    outputSchemaUri: "moreflow://operations/forms.draft.get/output-schema",
    get errors() {
      return declaredErrors("forms.draft.get", [22,25,16,2,3,4,7,8,9,10,11,682]);
    }
  },
  "forms.draft.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "formsDraftUpdate",
    contractUri: "moreflow://operations/forms.draft.update/contract",
    outputSchemaUri: "moreflow://operations/forms.draft.update/output-schema",
    get errors() {
      return declaredErrors("forms.draft.update", [22,25,16,2,3,4,5,6,7,8,9,10,11,680]);
    }
  },
  "forms.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "formsGet",
    contractUri: "moreflow://operations/forms.get/contract",
    outputSchemaUri: "moreflow://operations/forms.get/output-schema",
    get errors() {
      return declaredErrors("forms.get", [22,25,16,2,3,4,7,8,9,10,11,680]);
    }
  },
  "forms.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "formsList",
    contractUri: "moreflow://operations/forms.list/contract",
    outputSchemaUri: "moreflow://operations/forms.list/output-schema",
    get errors() {
      return declaredErrors("forms.list", [22,25,16,0,2,3,4,7,8,9,10,11,24]);
    }
  },
  "forms.public.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "formsPublicGet",
    contractUri: "moreflow://operations/forms.public.get/contract",
    outputSchemaUri: "moreflow://operations/forms.public.get/output-schema",
    get errors() {
      return declaredErrors("forms.public.get", [22,25,16,0,2,3,4,7,8,9,10,11,683,684,685,686,687]);
    }
  },
  "forms.publish": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "formsPublish",
    contractUri: "moreflow://operations/forms.publish/contract",
    outputSchemaUri: "moreflow://operations/forms.publish/output-schema",
    get errors() {
      return declaredErrors("forms.publish", [22,25,16,1,2,3,4,5,6,7,8,9,10,11,680,688]);
    }
  },
  "forms.publishReadiness.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "formsPublishReadinessGet",
    contractUri: "moreflow://operations/forms.publishReadiness.get/contract",
    outputSchemaUri: "moreflow://operations/forms.publishReadiness.get/output-schema",
    get errors() {
      return declaredErrors("forms.publishReadiness.get", [22,25,16,2,3,4,7,8,9,10,11,680]);
    }
  },
  "forms.spamProtection.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "formsSpamProtectionGet",
    contractUri: "moreflow://operations/forms.spamProtection.get/contract",
    outputSchemaUri: "moreflow://operations/forms.spamProtection.get/output-schema",
    get errors() {
      return declaredErrors("forms.spamProtection.get", [22,25,16,2,3,4,7,8,9,10,11,689]);
    }
  },
  "forms.submissions.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "formsSubmissionsGet",
    contractUri: "moreflow://operations/forms.submissions.get/contract",
    outputSchemaUri: "moreflow://operations/forms.submissions.get/output-schema",
    get errors() {
      return declaredErrors("forms.submissions.get", [22,25,16,2,3,4,7,8,9,10,11,690]);
    }
  },
  "forms.submissions.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "formsSubmissionsList",
    contractUri: "moreflow://operations/forms.submissions.list/contract",
    outputSchemaUri: "moreflow://operations/forms.submissions.list/output-schema",
    get errors() {
      return declaredErrors("forms.submissions.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "forms.submissions.submit": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "formsSubmissionsSubmit",
    contractUri: "moreflow://operations/forms.submissions.submit/contract",
    outputSchemaUri: "moreflow://operations/forms.submissions.submit/output-schema",
    get errors() {
      return declaredErrors("forms.submissions.submit", [22,25,16,0,2,4,7,8,9,10,11,691,692,693,694,695,696,697,698,699]);
    }
  },
  "forms.tracking.googleAdsConversionActions.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "formsTrackingGoogleAdsConversionActionsList",
    contractUri: "moreflow://operations/forms.tracking.googleAdsConversionActions.list/contract",
    outputSchemaUri: "moreflow://operations/forms.tracking.googleAdsConversionActions.list/output-schema",
    get errors() {
      return declaredErrors("forms.tracking.googleAdsConversionActions.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "forms.turnstileWidget.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "formsTurnstileWidgetGet",
    contractUri: "moreflow://operations/forms.turnstileWidget.get/contract",
    outputSchemaUri: "moreflow://operations/forms.turnstileWidget.get/output-schema",
    get errors() {
      return declaredErrors("forms.turnstileWidget.get", [22,25,16,2,3,4,7,8,9,10,11,680]);
    }
  },
};

/** `client.forms` and `createFormsClient()`: methods named without the `forms` prefix. */
export interface FormsModuleClient {
  /**
   * Get forms allowed domain.
   *
   * Returns the complete list of domains allowed to embed one form. Fails with NOT_FOUND pointing to
   * forms.list for an unknown form. Replace the list with forms.allowedDomains.update.
   *
   * Operation `forms.allowedDomains.get` (query, beta, contract v2).
   *
   * @example Read the allowed embed domains of a form
   * ```ts
   * await moreflow.forms.allowedDomainsGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  allowedDomainsGet(
    input: FormsContractMap["forms.allowedDomains.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.allowedDomains.get"]['output']>;

  /**
   * Update forms allowed domain.
   *
   * Replaces the complete list of domains allowed to embed one form; a domain left out of the list
   * can no longer load the form. The form spam protection is updated to accept the new domains. Read
   * the current list first with forms.allowedDomains.get, and find the form with forms.list.
   *
   * Operation `forms.allowedDomains.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Typical request
   * ```ts
   * await moreflow.forms.allowedDomainsUpdate({
   *   formId: "a1b2c3d4-e5f6-4a7b-8c9d-0000000000d2",
   *   domains: [
   *     "beispiel-coaching.de"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  allowedDomainsUpdate(
    input: FormsContractMap["forms.allowedDomains.update"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.allowedDomains.update"]['output']>;

  /**
   * Get forms capabilities.
   *
   * Returns canConfigure (spam protection settings), canReviewSpam (reviewing and restoring or
   * discarding quarantined submissions) and canProvisionEmbeddedWidget.
   *
   * Operation `forms.capabilities.get` (query, stable, contract v1).
   *
   * @example What the caller may do with form spam protection and quarantined submissions.
   * ```ts
   * await moreflow.forms.capabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  capabilitiesGet(
    input?: FormsContractMap["forms.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.capabilities.get"]['output']>;

  /**
   * Get forms conversions Google ads audit.
   *
   * Returns a cursor-paginated page (up to 100) of one form’s submissions, optionally within
   * submittedStartAt to submittedEndAt, each with its click id, conversion action, ledger status,
   * attempts, provider error, and whether and why it is eligible for replay. Fails with
   * ADS_INTELLIGENCE_UNAVAILABLE when conversion attribution is not available. Use
   * forms.conversions.untriggered.count.get for just the unsent count.
   *
   * Operation `forms.conversions.googleAdsAudit.get` (query, beta, contract v2).
   * Cursor-paginated: `iterate("forms.conversions.googleAdsAudit.get", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ADS_INTELLIGENCE_UNAVAILABLE`: Google Ads conversion attribution is not available in this
   *   runtime. Recovery: `operations.discovery.get`.
   *
   * @example Audit the latest conversions of a form
   * ```ts
   * await moreflow.forms.conversionsGoogleAdsAuditGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46",
   *   limit: 50
   * });
   * ```
   *
   * @example Audit conversions submitted in November
   * ```ts
   * await moreflow.forms.conversionsGoogleAdsAuditGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46",
   *   submittedStartAt: "2026-11-01T00:00:00.000Z",
   *   submittedEndAt: "2026-11-30T23:59:59.999Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversionsGoogleAdsAuditGet(
    input: FormsContractMap["forms.conversions.googleAdsAudit.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.conversions.googleAdsAudit.get"]['output']>;

  /**
   * Get forms conversions untriggered count.
   *
   * Counts the non-spam submissions of one form, optionally within submittedStartAt to
   * submittedEndAt, that carry a Google click id and a mapped conversion action but have not been
   * delivered to Google Ads yet. Fails with ADS_INTELLIGENCE_UNAVAILABLE when conversion attribution
   * is not available. Inspect them with forms.conversions.googleAdsAudit.get.
   *
   * Operation `forms.conversions.untriggered.count.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ADS_INTELLIGENCE_UNAVAILABLE`: Google Ads conversion attribution is not available in this
   *   runtime. Recovery: `operations.discovery.get`.
   *
   * @example Count unsent conversions for a form
   * ```ts
   * await moreflow.forms.conversionsUntriggeredCountGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @example Count unsent conversions in November
   * ```ts
   * await moreflow.forms.conversionsUntriggeredCountGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46",
   *   submittedStartAt: "2026-11-01T00:00:00.000Z",
   *   submittedEndAt: "2026-11-30T23:59:59.999Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  conversionsUntriggeredCountGet(
    input: FormsContractMap["forms.conversions.untriggered.count.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.conversions.untriggered.count.get"]['output']>;

  /**
   * Create form.
   *
   * Create a named account-scoped form in draft status before adding its lead-capture fields.
   *
   * Operation `forms.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Create a lead capture form
   * ```ts
   * await moreflow.forms.create({
   *   name: "Website inquiry"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  create(
    input: FormsContractMap["forms.create"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.create"]['output']>;

  /**
   * Get forms draft.
   *
   * Returns the current saved draft of one form (settings, pages, fieldMatching, version, updatedAt)
   * with image references resolved. Fails with NOT_FOUND if the form does not exist or has no saved
   * draft yet.
   *
   * Operation `forms.draft.get` (query, beta, contract v2).
   *
   * @example Read a form draft
   * ```ts
   * await moreflow.forms.draftGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  draftGet(
    input: FormsContractMap["forms.draft.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.draft.get"]['output']>;

  /**
   * Update forms draft.
   *
   * Save the fields, pages, and settings for an account-scoped lead-capture form draft.
   *
   * Operation `forms.draft.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Save name and email fields
   * ```ts
   * await moreflow.forms.draftUpdate({
   *   formId: "62000000-0000-4000-8000-000000000002",
   *   settings: {
   *     submitButtonText: "Send inquiry"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  draftUpdate(
    input: FormsContractMap["forms.draft.update"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.draft.update"]['output']>;

  /**
   * Get form.
   *
   * Returns one form by formId with its status, publishedVersion summary, and draftUpdatedAt. Fails
   * with NOT_FOUND pointing to forms.list when the form does not exist. Read its draft content with
   * forms.draft.get.
   *
   * Operation `forms.get` (query, beta, contract v2).
   *
   * @example Read a form
   * ```ts
   * await moreflow.forms.get({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  get(
    input: FormsContractMap["forms.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.get"]['output']>;

  /**
   * List forms.
   *
   * Returns one page of the account forms, most recently updated first, each with its status and
   * active published version. Filter by status (draft, published, archived); archived forms are
   * hidden unless includeArchived is true or status is archived. Page with limit (1-100, default
   * 100) and cursor: pass nextCursor back until it is null. Use the returned id as formId for
   * forms.submissions.list and the other form operations.
   *
   * Operation `forms.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("forms.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `forms.list`.
   *
   * @example First page of published forms
   * ```ts
   * await moreflow.forms.list({
   *   status: "published",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  list(
    input?: FormsContractMap["forms.list"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.list"]['output']>;

  /**
   * Get forms public.
   *
   * Returns what a client needs to render and submit the active published form (pages, render
   * settings, browser pixel ids, consent copy inputs and spam-protection settings) when the caller
   * origin is allowed. The stored form configuration, allowed domains and client-field mapping stay
   * server-side. Missing, archived and unpublished forms carry navigational domain errors.
   * Read-only.
   *
   * Operation `forms.public.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FORM_NOT_FOUND`: The form identifier is invalid, deleted or belongs to another account.
   *   Recovery: `forms.public.get`.
   * - `FORM_RETIRED`: The owning account archived the public form. Recovery: `forms.public.get`.
   * - `FORM_UNPUBLISHED`: The form has no currently published version. Recovery: `forms.public.get`.
   * - `ORIGIN_NOT_ALLOWED`: The browser origin is outside the published allowed domains. Recovery:
   *   `forms.public.get`.
   *
   * @example Read the published form
   * ```ts
   * await moreflow.forms.publicGet({
   *   formId: "80000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publicGet(
    input: FormsContractMap["forms.public.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.public.get"]['output']>;

  /**
   * Publish form.
   *
   * Publish the saved draft of a ready form so the account can receive new lead submissions.
   *
   * Operation `forms.publish` (mutation, beta, contract v2).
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
   * - `FORM_PUBLISH_NOT_READY`: The saved form draft is not ready to publish. Recovery:
   *   `forms.publishReadiness.get`.
   *
   * @example Publish the ready lead capture form
   * ```ts
   * await moreflow.forms.publish({
   *   formId: "62000000-0000-4000-8000-000000000002"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publish(
    input: FormsContractMap["forms.publish"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.publish"]['output']>;

  /**
   * Get forms publish readiness.
   *
   * Returns pass, warning, or fail checks (form active, draft exists, at least one page and field,
   * complete field mapping, embed domains) with ready and canPublish true when nothing fails and the
   * caller may publish. Fails with NOT_FOUND pointing to forms.list for an unknown form. When ready,
   * publish with forms.publish; otherwise fix the draft with forms.draft.update.
   *
   * Operation `forms.publishReadiness.get` (query, beta, contract v2).
   *
   * @example Check whether a draft can be published
   * ```ts
   * await moreflow.forms.publishReadinessGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  publishReadinessGet(
    input: FormsContractMap["forms.publishReadiness.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.publishReadiness.get"]['output']>;

  /**
   * Get forms spam protection.
   *
   * Returns the effective Turnstile spam-protection mode and honeypot field of one form, taken from
   * its active published version, plus canConfigure, which is true only for owners and admins.
   * Modes: challenge (default; a submission that trips the honeypot must pass a Turnstile check, or
   * is quarantined when none can be shown), flag (Turnstile on every submission, failures
   * quarantined), require (Turnstile token required), off (no check; honeypot hits quarantined). No
   * mode rejects a lead outright. Fails with NOT_FOUND for an unknown form. The mode is managed via
   * spam protection settings in the moreflow app.
   *
   * Operation `forms.spamProtection.get` (query, beta, contract v3).
   *
   * @example Read spam protection for a form
   * ```ts
   * await moreflow.forms.spamProtectionGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  spamProtectionGet(
    input: FormsContractMap["forms.spamProtection.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.spamProtection.get"]['output']>;

  /**
   * Get forms submission.
   *
   * Loads one submission by submissionId (the id field of a forms.submissions.list item) within the
   * account, returning the submission resource itself with its submitted values, status, UTM and
   * user-agent metadata, and the form plus form-version field definitions needed to label each
   * answer. Errors: NOT_FOUND when the id is unknown or belongs to another account (recovery:
   * forms.submissions.list); FORBIDDEN when the caller is not an active member of the account. Get
   * submission ids from forms.submissions.list; this operation does not page.
   *
   * Operation `forms.submissions.get` (query, stable, contract v1).
   *
   * @example Open one submission
   * ```ts
   * await moreflow.forms.submissionsGet({
   *   submissionId: "9d3c7a1e-4b2f-4c8d-a6e5-1f0b9c8d7e6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  submissionsGet(
    input: FormsContractMap["forms.submissions.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.submissions.get"]['output']>;

  /**
   * List forms submissions.
   *
   * Returns one page of form submissions for the account, newest first, each enriched with the field
   * definitions of the form version that was submitted. Filter by formId, status (received,
   * processed, failed, spam), submittedFrom/submittedTo or startedFrom/startedTo time windows, UTM
   * key/value presence, user agent, classified device, or testMode. Spam is excluded unless status
   * is set explicitly, and discarded spam never appears. Paging: limit (1-100, default 50) and
   * cursor; pass nextCursor back until it is null. totalCount counts every match across pages.
   * Whether the caller may restore or discard quarantined spam: forms.capabilities.get. Errors:
   * FORBIDDEN when the caller is not an active member of the account. Read one row in full with
   * forms.submissions.get and its id.
   *
   * Operation `forms.submissions.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("forms.submissions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `forms.submissions.list`.
   *
   * @example Processed submissions of one form in a week
   * ```ts
   * await moreflow.forms.submissionsList({
   *   formId: "5b8e1c3d-2f4a-4d6e-8b9c-0a1d2e3f4b5c",
   *   status: "processed",
   *   submittedFrom: "2026-09-07T00:00:00.000Z",
   *   submittedTo: "2026-09-14T00:00:00.000Z",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  submissionsList(
    input?: FormsContractMap["forms.submissions.list"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.submissions.list"]['output']>;

  /**
   * Submit forms submission.
   *
   * Validates the published fields, origin, spam protection and idempotency key, then stores the
   * submission and records its CRM processing outcome. Replays return the original submission;
   * provider side-effect failures stay on the stored submission for retry.
   *
   * Operation `forms.submissions.submit` (mutation, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FORM_NOT_FOUND`: The requested public form identifier is invalid. Recovery: `forms.public.get`.
   * - `ORIGIN_NOT_ALLOWED`: The submission origin is not allowed by the form. Recovery:
   *   `forms.public.get`.
   * - `ANTI_SPAM_CHALLENGE_REQUIRED`: The submission looks automated (filled honeypot) and the client
   *   declared spam.challengeSupported: show the Turnstile check for context.siteKey and resubmit with
   *   spam.turnstileToken. Recovery: `forms.submissions.submit`.
   * - `ANTI_SPAM_REQUIRED`: The published form requires a Turnstile token. Recovery:
   *   `forms.public.get`.
   * - `ANTI_SPAM_INVALID`: Turnstile verification rejected the submitted token. Recovery:
   *   `forms.public.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The submission is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not resubmit.
   * - `PROVIDER_ERROR`: The submission is saved, but its automation trigger could not be queued; do
   *   not resubmit. Recovery: `operations.discovery.get`.
   *
   * @example Submit the published email field
   * ```ts
   * await moreflow.forms.submissionsSubmit({
   *   formId: "80000000-0000-4000-8000-000000000001",
   *   data: {
   *     email: "client@example.test"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  submissionsSubmit(
    input: FormsContractMap["forms.submissions.submit"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.submissions.submit"]['output']>;

  /**
   * List forms tracking Google ads conversion actions.
   *
   * Returns conversion actions (resource name, id, name, type, customer id) of the Google Ads
   * customer selected in the account’s Google Ads integration, so a form can be mapped to one.
   * Returns an empty list when Google Ads is not connected or no customer is selected. Paging: limit
   * (1-100, default 100) and cursor; pass nextCursor back until it is null. Requires active account
   * membership.
   *
   * Operation `forms.tracking.googleAdsConversionActions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("forms.tracking.googleAdsConversionActions.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `forms.tracking.googleAdsConversionActions.list`.
   *
   * @example List Google Ads conversion actions
   * ```ts
   * await moreflow.forms.trackingGoogleAdsConversionActionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  trackingGoogleAdsConversionActionsList(
    input?: FormsContractMap["forms.tracking.googleAdsConversionActions.list"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.tracking.googleAdsConversionActions.list"]['output']>;

  /**
   * Get forms turnstile widget.
   *
   * Returns the site key, the hostnames derived from the form’s allowed domains, and the managed
   * mode of the account’s embedded Cloudflare Turnstile widget for one form, or widget null when
   * none is provisioned, plus canProvisionEmbeddedWidget (owners and admins). Fails with NOT_FOUND
   * pointing to forms.list for an unknown form. Provisioning and updates are managed via Turnstile
   * settings in the moreflow app.
   *
   * Operation `forms.turnstileWidget.get` (query, beta, contract v2).
   *
   * @example Read the Turnstile widget for a form
   * ```ts
   * await moreflow.forms.turnstileWidgetGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  turnstileWidgetGet(
    input: FormsContractMap["forms.turnstileWidget.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.turnstileWidget.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface FormsFlatMethods {
  /**
   * Get forms allowed domain.
   *
   * Returns the complete list of domains allowed to embed one form. Fails with NOT_FOUND pointing to
   * forms.list for an unknown form. Replace the list with forms.allowedDomains.update.
   *
   * Operation `forms.allowedDomains.get` (query, beta, contract v2).
   *
   * @example Read the allowed embed domains of a form
   * ```ts
   * await moreflow.formsAllowedDomainsGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsAllowedDomainsGet(
    input: FormsContractMap["forms.allowedDomains.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.allowedDomains.get"]['output']>;

  /**
   * Update forms allowed domain.
   *
   * Replaces the complete list of domains allowed to embed one form; a domain left out of the list
   * can no longer load the form. The form spam protection is updated to accept the new domains. Read
   * the current list first with forms.allowedDomains.get, and find the form with forms.list.
   *
   * Operation `forms.allowedDomains.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Typical request
   * ```ts
   * await moreflow.formsAllowedDomainsUpdate({
   *   formId: "a1b2c3d4-e5f6-4a7b-8c9d-0000000000d2",
   *   domains: [
   *     "beispiel-coaching.de"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsAllowedDomainsUpdate(
    input: FormsContractMap["forms.allowedDomains.update"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.allowedDomains.update"]['output']>;

  /**
   * Get forms capabilities.
   *
   * Returns canConfigure (spam protection settings), canReviewSpam (reviewing and restoring or
   * discarding quarantined submissions) and canProvisionEmbeddedWidget.
   *
   * Operation `forms.capabilities.get` (query, stable, contract v1).
   *
   * @example What the caller may do with form spam protection and quarantined submissions.
   * ```ts
   * await moreflow.formsCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsCapabilitiesGet(
    input?: FormsContractMap["forms.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.capabilities.get"]['output']>;

  /**
   * Get forms conversions Google ads audit.
   *
   * Returns a cursor-paginated page (up to 100) of one form’s submissions, optionally within
   * submittedStartAt to submittedEndAt, each with its click id, conversion action, ledger status,
   * attempts, provider error, and whether and why it is eligible for replay. Fails with
   * ADS_INTELLIGENCE_UNAVAILABLE when conversion attribution is not available. Use
   * forms.conversions.untriggered.count.get for just the unsent count.
   *
   * Operation `forms.conversions.googleAdsAudit.get` (query, beta, contract v2).
   * Cursor-paginated: `iterate("forms.conversions.googleAdsAudit.get", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ADS_INTELLIGENCE_UNAVAILABLE`: Google Ads conversion attribution is not available in this
   *   runtime. Recovery: `operations.discovery.get`.
   *
   * @example Audit the latest conversions of a form
   * ```ts
   * await moreflow.formsConversionsGoogleAdsAuditGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46",
   *   limit: 50
   * });
   * ```
   *
   * @example Audit conversions submitted in November
   * ```ts
   * await moreflow.formsConversionsGoogleAdsAuditGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46",
   *   submittedStartAt: "2026-11-01T00:00:00.000Z",
   *   submittedEndAt: "2026-11-30T23:59:59.999Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsConversionsGoogleAdsAuditGet(
    input: FormsContractMap["forms.conversions.googleAdsAudit.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.conversions.googleAdsAudit.get"]['output']>;

  /**
   * Get forms conversions untriggered count.
   *
   * Counts the non-spam submissions of one form, optionally within submittedStartAt to
   * submittedEndAt, that carry a Google click id and a mapped conversion action but have not been
   * delivered to Google Ads yet. Fails with ADS_INTELLIGENCE_UNAVAILABLE when conversion attribution
   * is not available. Inspect them with forms.conversions.googleAdsAudit.get.
   *
   * Operation `forms.conversions.untriggered.count.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ADS_INTELLIGENCE_UNAVAILABLE`: Google Ads conversion attribution is not available in this
   *   runtime. Recovery: `operations.discovery.get`.
   *
   * @example Count unsent conversions for a form
   * ```ts
   * await moreflow.formsConversionsUntriggeredCountGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @example Count unsent conversions in November
   * ```ts
   * await moreflow.formsConversionsUntriggeredCountGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46",
   *   submittedStartAt: "2026-11-01T00:00:00.000Z",
   *   submittedEndAt: "2026-11-30T23:59:59.999Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsConversionsUntriggeredCountGet(
    input: FormsContractMap["forms.conversions.untriggered.count.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.conversions.untriggered.count.get"]['output']>;

  /**
   * Create form.
   *
   * Create a named account-scoped form in draft status before adding its lead-capture fields.
   *
   * Operation `forms.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Create a lead capture form
   * ```ts
   * await moreflow.formsCreate({
   *   name: "Website inquiry"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsCreate(
    input: FormsContractMap["forms.create"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.create"]['output']>;

  /**
   * Get forms draft.
   *
   * Returns the current saved draft of one form (settings, pages, fieldMatching, version, updatedAt)
   * with image references resolved. Fails with NOT_FOUND if the form does not exist or has no saved
   * draft yet.
   *
   * Operation `forms.draft.get` (query, beta, contract v2).
   *
   * @example Read a form draft
   * ```ts
   * await moreflow.formsDraftGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsDraftGet(
    input: FormsContractMap["forms.draft.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.draft.get"]['output']>;

  /**
   * Update forms draft.
   *
   * Save the fields, pages, and settings for an account-scoped lead-capture form draft.
   *
   * Operation `forms.draft.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   *
   * @example Save name and email fields
   * ```ts
   * await moreflow.formsDraftUpdate({
   *   formId: "62000000-0000-4000-8000-000000000002",
   *   settings: {
   *     submitButtonText: "Send inquiry"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsDraftUpdate(
    input: FormsContractMap["forms.draft.update"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.draft.update"]['output']>;

  /**
   * Get form.
   *
   * Returns one form by formId with its status, publishedVersion summary, and draftUpdatedAt. Fails
   * with NOT_FOUND pointing to forms.list when the form does not exist. Read its draft content with
   * forms.draft.get.
   *
   * Operation `forms.get` (query, beta, contract v2).
   *
   * @example Read a form
   * ```ts
   * await moreflow.formsGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsGet(
    input: FormsContractMap["forms.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.get"]['output']>;

  /**
   * List forms.
   *
   * Returns one page of the account forms, most recently updated first, each with its status and
   * active published version. Filter by status (draft, published, archived); archived forms are
   * hidden unless includeArchived is true or status is archived. Page with limit (1-100, default
   * 100) and cursor: pass nextCursor back until it is null. Use the returned id as formId for
   * forms.submissions.list and the other form operations.
   *
   * Operation `forms.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("forms.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed or expired. Recovery: `forms.list`.
   *
   * @example First page of published forms
   * ```ts
   * await moreflow.formsList({
   *   status: "published",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsList(
    input?: FormsContractMap["forms.list"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.list"]['output']>;

  /**
   * Get forms public.
   *
   * Returns what a client needs to render and submit the active published form (pages, render
   * settings, browser pixel ids, consent copy inputs and spam-protection settings) when the caller
   * origin is allowed. The stored form configuration, allowed domains and client-field mapping stay
   * server-side. Missing, archived and unpublished forms carry navigational domain errors.
   * Read-only.
   *
   * Operation `forms.public.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FORM_NOT_FOUND`: The form identifier is invalid, deleted or belongs to another account.
   *   Recovery: `forms.public.get`.
   * - `FORM_RETIRED`: The owning account archived the public form. Recovery: `forms.public.get`.
   * - `FORM_UNPUBLISHED`: The form has no currently published version. Recovery: `forms.public.get`.
   * - `ORIGIN_NOT_ALLOWED`: The browser origin is outside the published allowed domains. Recovery:
   *   `forms.public.get`.
   *
   * @example Read the published form
   * ```ts
   * await moreflow.formsPublicGet({
   *   formId: "80000000-0000-4000-8000-000000000001"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsPublicGet(
    input: FormsContractMap["forms.public.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.public.get"]['output']>;

  /**
   * Publish form.
   *
   * Publish the saved draft of a ready form so the account can receive new lead submissions.
   *
   * Operation `forms.publish` (mutation, beta, contract v2).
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
   * - `FORM_PUBLISH_NOT_READY`: The saved form draft is not ready to publish. Recovery:
   *   `forms.publishReadiness.get`.
   *
   * @example Publish the ready lead capture form
   * ```ts
   * await moreflow.formsPublish({
   *   formId: "62000000-0000-4000-8000-000000000002"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsPublish(
    input: FormsContractMap["forms.publish"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.publish"]['output']>;

  /**
   * Get forms publish readiness.
   *
   * Returns pass, warning, or fail checks (form active, draft exists, at least one page and field,
   * complete field mapping, embed domains) with ready and canPublish true when nothing fails and the
   * caller may publish. Fails with NOT_FOUND pointing to forms.list for an unknown form. When ready,
   * publish with forms.publish; otherwise fix the draft with forms.draft.update.
   *
   * Operation `forms.publishReadiness.get` (query, beta, contract v2).
   *
   * @example Check whether a draft can be published
   * ```ts
   * await moreflow.formsPublishReadinessGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsPublishReadinessGet(
    input: FormsContractMap["forms.publishReadiness.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.publishReadiness.get"]['output']>;

  /**
   * Get forms spam protection.
   *
   * Returns the effective Turnstile spam-protection mode and honeypot field of one form, taken from
   * its active published version, plus canConfigure, which is true only for owners and admins.
   * Modes: challenge (default; a submission that trips the honeypot must pass a Turnstile check, or
   * is quarantined when none can be shown), flag (Turnstile on every submission, failures
   * quarantined), require (Turnstile token required), off (no check; honeypot hits quarantined). No
   * mode rejects a lead outright. Fails with NOT_FOUND for an unknown form. The mode is managed via
   * spam protection settings in the moreflow app.
   *
   * Operation `forms.spamProtection.get` (query, beta, contract v3).
   *
   * @example Read spam protection for a form
   * ```ts
   * await moreflow.formsSpamProtectionGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsSpamProtectionGet(
    input: FormsContractMap["forms.spamProtection.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.spamProtection.get"]['output']>;

  /**
   * Get forms submission.
   *
   * Loads one submission by submissionId (the id field of a forms.submissions.list item) within the
   * account, returning the submission resource itself with its submitted values, status, UTM and
   * user-agent metadata, and the form plus form-version field definitions needed to label each
   * answer. Errors: NOT_FOUND when the id is unknown or belongs to another account (recovery:
   * forms.submissions.list); FORBIDDEN when the caller is not an active member of the account. Get
   * submission ids from forms.submissions.list; this operation does not page.
   *
   * Operation `forms.submissions.get` (query, stable, contract v1).
   *
   * @example Open one submission
   * ```ts
   * await moreflow.formsSubmissionsGet({
   *   submissionId: "9d3c7a1e-4b2f-4c8d-a6e5-1f0b9c8d7e6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsSubmissionsGet(
    input: FormsContractMap["forms.submissions.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.submissions.get"]['output']>;

  /**
   * List forms submissions.
   *
   * Returns one page of form submissions for the account, newest first, each enriched with the field
   * definitions of the form version that was submitted. Filter by formId, status (received,
   * processed, failed, spam), submittedFrom/submittedTo or startedFrom/startedTo time windows, UTM
   * key/value presence, user agent, classified device, or testMode. Spam is excluded unless status
   * is set explicitly, and discarded spam never appears. Paging: limit (1-100, default 50) and
   * cursor; pass nextCursor back until it is null. totalCount counts every match across pages.
   * Whether the caller may restore or discard quarantined spam: forms.capabilities.get. Errors:
   * FORBIDDEN when the caller is not an active member of the account. Read one row in full with
   * forms.submissions.get and its id.
   *
   * Operation `forms.submissions.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("forms.submissions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `forms.submissions.list`.
   *
   * @example Processed submissions of one form in a week
   * ```ts
   * await moreflow.formsSubmissionsList({
   *   formId: "5b8e1c3d-2f4a-4d6e-8b9c-0a1d2e3f4b5c",
   *   status: "processed",
   *   submittedFrom: "2026-09-07T00:00:00.000Z",
   *   submittedTo: "2026-09-14T00:00:00.000Z",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsSubmissionsList(
    input?: FormsContractMap["forms.submissions.list"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.submissions.list"]['output']>;

  /**
   * Submit forms submission.
   *
   * Validates the published fields, origin, spam protection and idempotency key, then stores the
   * submission and records its CRM processing outcome. Replays return the original submission;
   * provider side-effect failures stay on the stored submission for retry.
   *
   * Operation `forms.submissions.submit` (mutation, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `FORM_NOT_FOUND`: The requested public form identifier is invalid. Recovery: `forms.public.get`.
   * - `ORIGIN_NOT_ALLOWED`: The submission origin is not allowed by the form. Recovery:
   *   `forms.public.get`.
   * - `ANTI_SPAM_CHALLENGE_REQUIRED`: The submission looks automated (filled honeypot) and the client
   *   declared spam.challengeSupported: show the Turnstile check for context.siteKey and resubmit with
   *   spam.turnstileToken. Recovery: `forms.submissions.submit`.
   * - `ANTI_SPAM_REQUIRED`: The published form requires a Turnstile token. Recovery:
   *   `forms.public.get`.
   * - `ANTI_SPAM_INVALID`: Turnstile verification rejected the submitted token. Recovery:
   *   `forms.public.get`.
   * - `AUTOMATION_TRIGGER_DISPATCHER_UNAVAILABLE`: The submission is saved, but this runtime has no
   *   automation trigger dispatcher, so the automations it would start are pending; do not resubmit.
   * - `PROVIDER_ERROR`: The submission is saved, but its automation trigger could not be queued; do
   *   not resubmit. Recovery: `operations.discovery.get`.
   *
   * @example Submit the published email field
   * ```ts
   * await moreflow.formsSubmissionsSubmit({
   *   formId: "80000000-0000-4000-8000-000000000001",
   *   data: {
   *     email: "client@example.test"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsSubmissionsSubmit(
    input: FormsContractMap["forms.submissions.submit"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.submissions.submit"]['output']>;

  /**
   * List forms tracking Google ads conversion actions.
   *
   * Returns conversion actions (resource name, id, name, type, customer id) of the Google Ads
   * customer selected in the account’s Google Ads integration, so a form can be mapped to one.
   * Returns an empty list when Google Ads is not connected or no customer is selected. Paging: limit
   * (1-100, default 100) and cursor; pass nextCursor back until it is null. Requires active account
   * membership.
   *
   * Operation `forms.tracking.googleAdsConversionActions.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("forms.tracking.googleAdsConversionActions.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `forms.tracking.googleAdsConversionActions.list`.
   *
   * @example List Google Ads conversion actions
   * ```ts
   * await moreflow.formsTrackingGoogleAdsConversionActionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsTrackingGoogleAdsConversionActionsList(
    input?: FormsContractMap["forms.tracking.googleAdsConversionActions.list"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.tracking.googleAdsConversionActions.list"]['output']>;

  /**
   * Get forms turnstile widget.
   *
   * Returns the site key, the hostnames derived from the form’s allowed domains, and the managed
   * mode of the account’s embedded Cloudflare Turnstile widget for one form, or widget null when
   * none is provisioned, plus canProvisionEmbeddedWidget (owners and admins). Fails with NOT_FOUND
   * pointing to forms.list for an unknown form. Provisioning and updates are managed via Turnstile
   * settings in the moreflow app.
   *
   * Operation `forms.turnstileWidget.get` (query, beta, contract v2).
   *
   * @example Read the Turnstile widget for a form
   * ```ts
   * await moreflow.formsTurnstileWidgetGet({
   *   formId: "5a8d2c7e-1f4b-4e93-b6a0-7c2e9d3f1b46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  formsTurnstileWidgetGet(
    input: FormsContractMap["forms.turnstileWidget.get"]['input'],
    options?: RequestOptions
  ): Promise<FormsContractMap["forms.turnstileWidget.get"]['output']>;
}

export const formsMethodEntries: ReadonlyArray<readonly [method: string, operationId: FormsOperationId]> = [
  ["formsAllowedDomainsGet", "forms.allowedDomains.get"],
  ["formsAllowedDomainsUpdate", "forms.allowedDomains.update"],
  ["formsCapabilitiesGet", "forms.capabilities.get"],
  ["formsConversionsGoogleAdsAuditGet", "forms.conversions.googleAdsAudit.get"],
  ["formsConversionsUntriggeredCountGet", "forms.conversions.untriggered.count.get"],
  ["formsCreate", "forms.create"],
  ["formsDraftGet", "forms.draft.get"],
  ["formsDraftUpdate", "forms.draft.update"],
  ["formsGet", "forms.get"],
  ["formsList", "forms.list"],
  ["formsPublicGet", "forms.public.get"],
  ["formsPublish", "forms.publish"],
  ["formsPublishReadinessGet", "forms.publishReadiness.get"],
  ["formsSpamProtectionGet", "forms.spamProtection.get"],
  ["formsSubmissionsGet", "forms.submissions.get"],
  ["formsSubmissionsList", "forms.submissions.list"],
  ["formsSubmissionsSubmit", "forms.submissions.submit"],
  ["formsTrackingGoogleAdsConversionActionsList", "forms.tracking.googleAdsConversionActions.list"],
  ["formsTurnstileWidgetGet", "forms.turnstileWidget.get"],
];

export function createFormsModuleClient(invoker: OperationInvoker): FormsModuleClient {
  return {
    allowedDomainsGet(input, options) {
      return invoker.invokeOperation("forms.allowedDomains.get", input, options) as Promise<FormsContractMap["forms.allowedDomains.get"]['output']>;
    },
    allowedDomainsUpdate(input, options) {
      return invoker.invokeOperation("forms.allowedDomains.update", input, options) as Promise<FormsContractMap["forms.allowedDomains.update"]['output']>;
    },
    capabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("forms.capabilities.get", input, options) as Promise<FormsContractMap["forms.capabilities.get"]['output']>;
    },
    conversionsGoogleAdsAuditGet(input, options) {
      return invoker.invokeOperation("forms.conversions.googleAdsAudit.get", input, options) as Promise<FormsContractMap["forms.conversions.googleAdsAudit.get"]['output']>;
    },
    conversionsUntriggeredCountGet(input, options) {
      return invoker.invokeOperation("forms.conversions.untriggered.count.get", input, options) as Promise<FormsContractMap["forms.conversions.untriggered.count.get"]['output']>;
    },
    create(input, options) {
      return invoker.invokeOperation("forms.create", input, options) as Promise<FormsContractMap["forms.create"]['output']>;
    },
    draftGet(input, options) {
      return invoker.invokeOperation("forms.draft.get", input, options) as Promise<FormsContractMap["forms.draft.get"]['output']>;
    },
    draftUpdate(input, options) {
      return invoker.invokeOperation("forms.draft.update", input, options) as Promise<FormsContractMap["forms.draft.update"]['output']>;
    },
    get(input, options) {
      return invoker.invokeOperation("forms.get", input, options) as Promise<FormsContractMap["forms.get"]['output']>;
    },
    list(input = {}, options) {
      return invoker.invokeOperation("forms.list", input, options) as Promise<FormsContractMap["forms.list"]['output']>;
    },
    publicGet(input, options) {
      return invoker.invokeOperation("forms.public.get", input, options) as Promise<FormsContractMap["forms.public.get"]['output']>;
    },
    publish(input, options) {
      return invoker.invokeOperation("forms.publish", input, options) as Promise<FormsContractMap["forms.publish"]['output']>;
    },
    publishReadinessGet(input, options) {
      return invoker.invokeOperation("forms.publishReadiness.get", input, options) as Promise<FormsContractMap["forms.publishReadiness.get"]['output']>;
    },
    spamProtectionGet(input, options) {
      return invoker.invokeOperation("forms.spamProtection.get", input, options) as Promise<FormsContractMap["forms.spamProtection.get"]['output']>;
    },
    submissionsGet(input, options) {
      return invoker.invokeOperation("forms.submissions.get", input, options) as Promise<FormsContractMap["forms.submissions.get"]['output']>;
    },
    submissionsList(input = {}, options) {
      return invoker.invokeOperation("forms.submissions.list", input, options) as Promise<FormsContractMap["forms.submissions.list"]['output']>;
    },
    submissionsSubmit(input, options) {
      return invoker.invokeOperation("forms.submissions.submit", input, options) as Promise<FormsContractMap["forms.submissions.submit"]['output']>;
    },
    trackingGoogleAdsConversionActionsList(input = {}, options) {
      return invoker.invokeOperation("forms.tracking.googleAdsConversionActions.list", input, options) as Promise<FormsContractMap["forms.tracking.googleAdsConversionActions.list"]['output']>;
    },
    turnstileWidgetGet(input, options) {
      return invoker.invokeOperation("forms.turnstileWidget.get", input, options) as Promise<FormsContractMap["forms.turnstileWidget.get"]['output']>;
    },
  };
}
