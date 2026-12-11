// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, EmailCampaignsAudiencesCreateInputFilters, MarketingAdsRecommendationApplicationsCreateOutputRecommendation, MarketingBusinessContextGetOutput, MarketingExperimentsCreateOutput, MarketingGoogleAdsAdsGetOutputItem, MarketingGoogleAdsBidAdjustmentsUpdateInputCriterion, MarketingMetaAdsAdsGetOutputAd, MarketingMetaAdsAdsGetOutputMetrics, MarketingMetaAdsConversionSettingsGetOutputReadiness, MarketingOpenaiAdsAdGroupsCreateOutputAdGroup, MarketingOpenaiAdsAdsCreateOutputAd, MarketingOpenaiAdsCampaignsCreateOutputCampaign, MarketingOpenaiAdsInsightsListOutputMetrics, MarketingPerformanceHistoryGetOutputTotals, MarketingTargetsCreateOutput, MarketingTiktokAdsAdGroupsUpdateOutputPrevious, MarketingTiktokAdsAdsUpdateOutputPrevious, MarketingTiktokAdsSparkPostAuthorizationsCreateOutputPost } from '../shared-types.generated.js';

export type MarketingContractMap = {
  "marketing.ads.clickTaggingApplications.create": {
    input: { provider: "google_ads"; currentFinalUrlSuffix: (string) | (null); proposedFinalUrlSuffix: string; } & { confirm?: true | undefined; };
    output: { id: string; provider: "google_ads"; providerAccountId: string; previousFinalUrlSuffix: (string) | (null); currentFinalUrlSuffix: string; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.ads.clickTaggingProposal.get": {
    input: Record<string, never>;
    output: { id: "click_tagging_proposal"; proposals: Array<{ provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); level: ("account") | ("ad"); setting: ("final_url_suffix") | ("url_tags") | ("landing_page_url_macros"); providerAccountId: (string) | (null); currentSetting: (string) | (null); proposedSetting: string; changeNeeded: boolean; applicable: boolean; appliedBy: string; reason: string; }>; unavailableProviders: Array<{ provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); code: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.ads.creative.get": {
    input: { provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); adId: string; adGroupId?: string | undefined; };
    output: { id: string; provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); adId: string; campaignId: string; headlines: Array<string>; texts: Array<string>; callToAction: (string) | (null); landingUrl: (string) | (null); video: ({ studioVariantId: string; hook: string; transcript: (string) | (null); }) | (null); videoSource: ("studio") | ("not_studio") | ("unavailable") | ("not_applicable"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("PROVIDER_ERROR")>;
  };
  "marketing.ads.finalUrlApplications.create": {
    input: { provider: ("tiktok_ads") | ("google_ads") | ("meta_ads"); adId: string; adGroupId?: string | undefined; currentFinalUrl: string; proposedFinalUrl: string; } & { confirm?: true | undefined; };
    output: { id: string; adId: string; previousFinalUrl: string; currentFinalUrl: string; appliedOperationId: string; result: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE")>;
  };
  "marketing.ads.finalUrlProposal.get": {
    input: { dateFrom: string; dateTo: string; fromUrl: string; toUrl: string; };
    output: { id: "final_url_proposal"; period: { dateFrom: string; dateTo: string; }; proposals: Array<{ provider: ("tiktok_ads") | ("google_ads") | ("meta_ads"); adId: string; adGroupId: (string) | (null); campaignId: string; name: string; currentFinalUrl: string; proposedFinalUrl: string; applicable: boolean; reason: string; }>; unavailableProviders: Array<{ provider: ("tiktok_ads") | ("google_ads") | ("meta_ads"); code: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.ads.recommendationApplications.create": {
    input: ({ recommendationId: string; dateFrom: string; dateTo: string; }) | ({ actionType: "add_negative_keywords"; provider: "google_ads"; adGroupId: string; keywords: Array<{ keywordText: string; matchType?: ("exact") | ("phrase") | ("broad") | undefined; }>; recommendationId?: string | undefined; dateFrom?: string | undefined; dateTo?: string | undefined; }) | ({ actionType: "update_copy_url"; provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); adId: string; adGroupId?: string | undefined; finalUrl?: string | undefined; headlines?: Array<{ text: string; pinnedField?: ("headline_1") | ("headline_2") | ("headline_3") | undefined; }> | undefined; descriptions?: Array<{ text: string; pinnedField?: ("description_1") | ("description_2") | undefined; }> | undefined; adText?: string | undefined; recommendationId?: string | undefined; dateFrom?: string | undefined; dateTo?: string | undefined; }) & { confirm?: true | undefined; };
    output: { id: string; recommendation: MarketingAdsRecommendationApplicationsCreateOutputRecommendation; appliedOperationId: string; result: ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>); capabilities: { apply: { allowed: true; }; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_STATE")>;
  };
  "marketing.ads.recommendationCoverage.get": {
    input: { dateFrom: string; dateTo: string; providers?: Array<("meta_ads") | ("google_ads") | ("tiktok_ads")> | undefined; };
    output: { id: "recommendation_coverage"; providers: Array<{ provider: ("meta_ads") | ("google_ads") | ("tiktok_ads"); status: ("available") | ("unavailable"); error: ({ code: string; message: string; recovery: { operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }; }) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.ads.recommendations.list": {
    input: { dateFrom: string; dateTo: string; providers?: Array<("meta_ads") | ("google_ads") | ("tiktok_ads")> | undefined; includeNarrative?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MarketingAdsRecommendationApplicationsCreateOutputRecommendation>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.attribution.adOutcomes.list": {
    input: { startDate: string; endDate: string; groups: Array<{ key: string; adIds?: Array<string> | undefined; utmContents?: Array<string> | undefined; }>; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ key: string; touches: number; leads: number; dealsCreated: number; dealsWon: number; openDeals: number; wonValue: Array<{ currency: string; amountCents: number; }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.attribution.adsCrmReconciliation.get": {
    input: { startDate: string; endDate: string; channels?: Array<("google_ads") | ("meta_ads") | ("openai_ads")> | undefined; };
    output: { id: "ads_crm_reconciliation"; startDate: string; endDate: string; method: "per_campaign_count"; channels: Array<({ channel: ("google_ads") | ("meta_ads") | ("openai_ads"); status: "connected"; platformConversions: number; crmClientsAttributed: number; crmClientsWithCampaignMatch: number; crmClientsWithoutCampaignMatch: number; crmClientsByEvidence: { clickId: number; utmSource: number; sourceField: number; referrer: number; }; platformConversionsWithoutCrmClient: number; crmClientsWithoutPlatformConversion: number; campaigns: Array<{ campaignId: string; campaignName: string; platformConversions: number; matchedCrmClients: number; platformConversionsWithoutCrmClient: number; crmClientsWithoutPlatformConversion: number; }>; }) | ({ channel: ("google_ads") | ("meta_ads") | ("openai_ads"); status: "unavailable"; code: string; message: string; recovery: ({ operation: string; args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); requiredFields: Array<string>; }) | (null); })>; totals: { platformConversions: number; crmClientsAttributed: number; platformConversionsWithoutCrmClient: number; crmClientsWithoutPlatformConversion: number; }; excluded: { testSubmissions: number; spamSubmissions: number; }; coverage: { crmClientsScanned: number; complete: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_REQUEST_REJECTED") | ("OPENAI_ADS_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "marketing.businessContext.get": {
    input: { objectiveKind?: ("lead_reactivation") | ("lead_acquisition") | ("paid_acquisition") | undefined; seoSiteId?: string | undefined; };
    output: MarketingBusinessContextGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.businessContext.update": {
    input: { seoSiteId?: string | undefined; websiteUrl?: (string) | (null) | undefined; audience?: (string) | (null) | undefined; offer?: (string) | (null) | undefined; services?: Array<string> | undefined; capacity?: ({ newClientsPerWeek: number; }) | (null) | undefined; permittedBudget?: ({ amountCents: number; currency: string; period: "month"; }) | (null) | undefined; offerTiers?: (string) | (null) | undefined; ltv?: (string) | (null) | undefined; funnelStages?: (Array<string>) | (null) | undefined; icpObjections?: (Array<string>) | (null) | undefined; brandVoice?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: MarketingBusinessContextGetOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("BUSINESS_CONTEXT_NOT_FOUND") | ("BUSINESS_CONTEXT_CONFLICT")>;
  };
  "marketing.businessContext.websiteDraft.create": {
    input: { url?: string | undefined; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; seoSiteId: (string) | (null); websiteUrl: (string) | (null); audience: (string) | (null); offer: (string) | (null); services: (Array<string>) | (null); capacity: ({ newClientsPerWeek: number; }) | (null); permittedBudget: ({ amountCents: number; currency: string; period: "month"; }) | (null); offerTiers: (string) | (null); ltv: (string) | (null); funnelStages: (Array<string>) | (null); icpObjections: (Array<string>) | (null); brandVoice: (string) | (null); details: Array<{ field: ("websiteUrl") | ("audience") | ("offer") | ("services"); value: (string) | (Array<string>); provenance: ("inferred") | ("confirmed") | ("user_entered"); sourceUrl: (string) | (null); updatedAt: string; }>; gaps: Array<{ field: ("websiteUrl") | ("audience") | ("offer") | ("services"); reason: "missing"; }>; constraintDetails: Array<{ field: ("capacity") | ("permittedBudget"); value: ({ newClientsPerWeek: number; }) | ({ amountCents: number; currency: string; period: "month"; }); provenance: ("inferred") | ("confirmed") | ("user_entered"); sourceUrl: (string) | (null); updatedAt: string; }>; constraintGaps: Array<{ field: ("capacity") | ("permittedBudget"); reason: "missing"; }>; inferredFields: Array<("websiteUrl") | ("audience") | ("offer") | ("services")>; keptFields: Array<("websiteUrl") | ("audience") | ("offer") | ("services")>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("AI_UNAVAILABLE") | ("BUSINESS_CONTEXT_CONFLICT")>;
  };
  "marketing.experiments.create": {
    input: { hypothesis: string; targetId?: string | undefined; metric: ("cost_per_lead") | ("roas") | ("spend") | ("leads") | ("conversions"); scope: { provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); externalAccountId: string; campaignId?: string | undefined; }; expectedDirection: ("increase") | ("decrease"); expectedMagnitudePct: number; evaluationWindowDays: number; applied?: { operationId: string; input: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; compensationOperationId: string; compensationInput: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; runId?: string | undefined; stepId?: string | undefined; appliedAt: string; } | undefined; } & { confirm?: true | undefined; };
    output: MarketingExperimentsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MARKETING_EXPERIMENT_STEP_REQUIRED") | ("MARKETING_EXPERIMENT_UNSUPPORTED_MUTATION") | ("MARKETING_EXPERIMENT_COMPENSATION_MISMATCH")>;
  };
  "marketing.experiments.get": {
    input: { experimentId: string; };
    output: MarketingExperimentsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.experiments.list": {
    input: { status?: ("proposed") | ("running") | ("evaluating") | ("kept") | ("reverted") | ("inconclusive") | ("closed") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MarketingExperimentsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.experiments.update": {
    input: { experimentId: string; expectedRevision: number; status: "closed"; reason?: string | undefined; } & { confirm?: true | undefined; };
    output: MarketingExperimentsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("MARKETING_EXPERIMENT_NOT_CLOSABLE") | ("CONFLICT")>;
  };
  "marketing.googleAds.accounts.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ customerId: string; resourceName: string; displayName: string; manager: boolean; testAccount: boolean; currencyCode: (string) | (null); timeZone: (string) | (null); selected: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.googleAds.adGroups.create": {
    input: { campaignId: string; name: string; currency?: string | undefined; cpcBidCents?: number | undefined; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_group") | ("keyword") | ("ad") | ("campaign_criterion"); resourceId: string; status: "paused"; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.googleAds.adGroups.list": {
    input: { startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; campaignId: string; };
    output: { items: Array<{ id: string; customerId: string; campaignId: string; name: string; status: string; currency: (string) | (null); cpcBidCents: (number) | (null); metrics: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: (number) | (null); ctr: number; averageCpcCents: number; cpaCents: (number) | (null); roas: (number) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.googleAds.ads.get": {
    input: { startDate: string; endDate: string; adGroupId: string; adId: string; };
    output: { id: string; customerId: string; startDate: string; endDate: string; item: MarketingGoogleAdsAdsGetOutputItem; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.googleAds.ads.list": {
    input: { startDate: string; endDate: string; campaignId?: string | undefined; adGroupId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MarketingGoogleAdsAdsGetOutputItem>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.googleAds.bidAdjustments.update": {
    input: { campaignId: string; bidModifier: number; criterion: ({ type: "device"; deviceType: ("mobile") | ("desktop") | ("tablet"); }) | ({ type: "location"; geoTargetConstantId: string; }) | (MarketingGoogleAdsBidAdjustmentsUpdateInputCriterion); } & { confirm?: true | undefined; };
    output: { id: string; campaignId: string; criterion: ({ type: "device"; deviceType: ("mobile") | ("desktop") | ("tablet"); }) | ({ type: "location"; geoTargetConstantId: string; }) | (MarketingGoogleAdsBidAdjustmentsUpdateInputCriterion); previousBidModifier: (number) | (null); bidModifier: number; created: boolean; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.googleAds.campaignBiddingTarget.update": {
    input: { campaignId: string; targetType: ("target_cpa") | ("target_roas") | ("none"); targetValue: number; } & { confirm?: true | undefined; };
    output: { id: string; campaignId: string; previousTargetType: ("target_cpa") | ("target_roas") | ("none"); previousTargetValue: number; targetType: ("target_cpa") | ("target_roas") | ("none"); targetValue: number; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("BIDDING_TARGET_UNSUPPORTED") | ("CONFIRMATION_REQUIRED")>;
  };
  "marketing.googleAds.campaignBudget.update": {
    input: { campaignId: string; currency?: string | undefined; dailyBudgetCents: number; } & { confirm?: true | undefined; };
    output: { id: string; campaignId: string; currency: (string) | (null); previousDailyBudgetCents: number; dailyBudgetCents: number; changeCents: number; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("CONFIRMATION_REQUIRED")>;
  };
  "marketing.googleAds.campaigns.create": {
    input: { name: string; containsEuPoliticalAdvertising: ("contains_eu_political_advertising") | ("does_not_contain_eu_political_advertising"); currency?: string | undefined; dailyBudgetCents: number; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: "campaign"; resourceId: string; status: "paused"; auditEventId: string; containsEuPoliticalAdvertising: ("contains_eu_political_advertising") | ("does_not_contain_eu_political_advertising"); currency: (string) | (null); dailyBudgetCents: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("COST_BOUNDARY_EXCEEDED")>;
  };
  "marketing.googleAds.campaigns.list": {
    input: { startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; customerId: string; name: string; status: string; channelType: string; currency: (string) | (null); dailyBudgetCents: (number) | (null); biddingStrategyType: (string) | (null); targetCpaCents: (number) | (null); targetRoas: (number) | (null); metrics: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: (number) | (null); ctr: number; averageCpcCents: number; cpaCents: (number) | (null); roas: (number) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.googleAds.connection.status.get": {
    input: Record<string, never>;
    output: { connection: { provider: "google_ads"; integrationId: (string) | (null); status: ("disconnected") | ("needs_account_selection") | ("connected") | ("needs_reconnect"); selectedCustomerId: (string) | (null); scopes: Array<string>; credentialStatus: ("resolved") | ("missing") | ("ambiguous"); recoveryOperationId: ("marketing.googleAds.connection.initiate") | (null); }; capabilities: { canManage: boolean; mobileConnect: ({ mode: "in_app"; }) | ({ mode: "desktop_web"; webUrl: (string) | (null); }); }; id: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.googleAds.diagnosis.get": {
    input: { startDate: string; endDate: string; limit?: number | undefined; };
    output: { id: string; customerId: string; startDate: string; endDate: string; summary: string; totals: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: (number) | (null); ctr: number; averageCpcCents: number; cpaCents: (number) | (null); roas: (number) | (null); }; signals: Array<{ severity: ("info") | ("warning") | ("critical"); code: string; summary: string; campaignId: (string) | (null); evidence: Record<string, (string) | (number) | (boolean) | (null)>; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.googleAds.keywords.create": {
    input: { adGroupId: string; keywordText: string; matchType: ("exact") | ("phrase") | ("broad"); } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_group") | ("keyword") | ("ad") | ("campaign_criterion"); resourceId: string; status: "paused"; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.googleAds.keywords.list": {
    input: { startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; campaignId: string; };
    output: { items: Array<{ resourceName: string; customerId: string; campaignId: string; adGroupId: string; text: string; matchType: string; status: string; qualityScore: (number) | (null); metrics: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: (number) | (null); ctr: number; averageCpcCents: number; cpaCents: (number) | (null); roas: (number) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.googleAds.negativeKeywords.create": {
    input: { adGroupId: string; keywordText: string; matchType: ("exact") | ("phrase") | ("broad"); } & { confirm?: true | undefined; };
    output: { id: string; resourceName: string; adGroupId: string; keywordText: string; matchType: ("exact") | ("phrase") | ("broad"); removed: boolean; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("CONFIRMATION_REQUIRED")>;
  };
  "marketing.googleAds.negativeKeywords.delete": {
    input: { adGroupId: string; keywordText: string; matchType: ("exact") | ("phrase") | ("broad"); resourceName: string; } & { confirm?: true | undefined; };
    output: { id: string; resourceName: string; adGroupId: string; keywordText: string; matchType: ("exact") | ("phrase") | ("broad"); removed: boolean; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("CONFIRMATION_REQUIRED")>;
  };
  "marketing.googleAds.performance.get": {
    input: { startDate: string; endDate: string; };
    output: { id: string; customerId: string; startDate: string; endDate: string; totals: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: (number) | (null); ctr: number; averageCpcCents: number; cpaCents: (number) | (null); roas: (number) | (null); }; daily: Array<{ metricDate: string; metrics: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: (number) | (null); ctr: number; averageCpcCents: number; cpaCents: (number) | (null); roas: (number) | (null); }; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.googleAds.resourceStatus.update": {
    input: { resourceType: ("campaign") | ("ad_group") | ("keyword") | ("ad") | ("campaign_criterion"); resourceId: string; status: ("enabled") | ("paused"); } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_group") | ("keyword") | ("ad") | ("campaign_criterion"); previousStatus: ("enabled") | ("paused"); status: ("enabled") | ("paused"); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("CONFIRMATION_REQUIRED")>;
  };
  "marketing.googleAds.responsiveSearchAds.create": {
    input: { adGroupId: string; headlines: Array<{ text: string; pinnedField?: ("headline_1") | ("headline_2") | ("headline_3") | undefined; }>; descriptions: Array<{ text: string; pinnedField?: ("description_1") | ("description_2") | undefined; }>; finalUrls: Array<string>; path1?: string | undefined; path2?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_group") | ("keyword") | ("ad") | ("campaign_criterion"); resourceId: string; status: "paused"; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.googleAds.responsiveSearchAds.update": {
    input: { adGroupId: string; headlines: Array<{ text: string; pinnedField?: ("headline_1") | ("headline_2") | ("headline_3") | undefined; }>; descriptions: Array<{ text: string; pinnedField?: ("description_1") | ("description_2") | undefined; }>; adId: string; } & { confirm?: true | undefined; };
    output: { id: string; adGroupId: string; adId: string; previousHeadlines: Array<{ text: string; pinnedField: (("headline_1") | ("headline_2") | ("headline_3") | ("description_1") | ("description_2")) | (null); }>; previousDescriptions: Array<{ text: string; pinnedField: (("headline_1") | ("headline_2") | ("headline_3") | ("description_1") | ("description_2")) | (null); }>; headlines: Array<{ text: string; pinnedField: (("headline_1") | ("headline_2") | ("headline_3") | ("description_1") | ("description_2")) | (null); }>; descriptions: Array<{ text: string; pinnedField: (("headline_1") | ("headline_2") | ("headline_3") | ("description_1") | ("description_2")) | (null); }>; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR")>;
  };
  "marketing.googleAds.searchTerms.list": {
    input: { startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; campaignId: string; };
    output: { items: Array<{ customerId: string; campaignId: string; adGroupId: string; text: string; status: string; metrics: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: (number) | (null); ctr: number; averageCpcCents: number; cpaCents: (number) | (null); roas: (number) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("GOOGLE_ADS_CONNECTION_REQUIRED") | ("GOOGLE_ADS_REAUTHENTICATION_REQUIRED") | ("GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED") | ("GOOGLE_ADS_DUPLICATE_NAME") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.metaAds.accounts.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; providerAccountId: string; name: string; currency: (string) | (null); timeZone: (string) | (null); status: (number) | (null); selected: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("META_ADS_ACCOUNT_LIST_FAILED") | ("INVALID_CURSOR")>;
  };
  "marketing.metaAds.ads.create": {
    input: { adSetId: string; creativeId: string; name: string; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_set") | ("ad") | ("creative"); resourceId: string; status: ("paused") | (null); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR")>;
  };
  "marketing.metaAds.ads.get": {
    input: { startDate: string; endDate: string; adId: string; };
    output: { id: string; ad: MarketingMetaAdsAdsGetOutputAd; evidence: { provider: "meta_ads"; adAccountId: string; currency: (string) | (null); startDate: string; endDate: string; measuredAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("META_ADS_INVALID_RESPONSE")>;
  };
  "marketing.metaAds.ads.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; startDate: string; endDate: string; };
    output: { items: Array<MarketingMetaAdsAdsGetOutputAd>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("META_ADS_INVALID_RESPONSE")>;
  };
  "marketing.metaAds.ads.update": {
    input: { adId: string; name?: string | undefined; status?: ("active") | ("paused") | undefined; creativeId?: string | undefined; creative?: { pageId: string; name: string; linkUrl: string; primaryText: string; headline: string; callToAction?: ("learn_more") | ("shop_now") | ("sign_up") | ("contact_us") | undefined; imageHash?: string | undefined; videoId?: string | undefined; thumbnailImageHash?: string | undefined; } | undefined; destinationUrl?: string | undefined; trackingSpecs?: Array<Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; adId: string; changedFields: Array<string>; previous: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; current: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; createdCreativeId: (string) | (null); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("META_ADS_PAGE_VERIFICATION_FAILED") | ("META_ADS_PAGE_UNAVAILABLE") | ("META_ADS_CREATIVE_UNSUPPORTED") | ("CONFLICT")>;
  };
  "marketing.metaAds.adSetBid.update": {
    input: { adSetId: string; bidAmountCents: number; currency?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; adSetId: string; currency: (string) | (null); previousBidAmountCents: number; bidAmountCents: number; changeCents: number; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR")>;
  };
  "marketing.metaAds.adSetBudget.update": {
    input: { adSetId: string; dailyBudgetCents: number; currency?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; adSetId: string; currency: (string) | (null); previousDailyBudgetCents: number; dailyBudgetCents: number; changeCents: number; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR")>;
  };
  "marketing.metaAds.adSets.create": {
    input: { campaignId: string; name: string; dailyBudgetCents: number; currency?: string | undefined; billingEvent?: "impressions" | undefined; destinationType: "website"; optimizationGoal: ("reach") | ("link_clicks") | ("landing_page_views") | ("offsite_conversions"); promotedObject?: { pixelId: string; conversionEvent: ("lead") | ("purchase"); } | undefined; dsaBeneficiary?: string | undefined; dsaPayor?: string | undefined; targeting: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_set") | ("ad") | ("creative"); resourceId: string; status: ("paused") | (null); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("META_ADS_UNSUPPORTED_OBJECTIVE_GOAL") | ("META_ADS_PIXEL_SELECTION_REQUIRED") | ("META_ADS_PIXEL_UNAVAILABLE")>;
  };
  "marketing.metaAds.adSets.list": {
    input: { startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; campaignId: string; name: string; status: string; currency: (string) | (null); dailyBudgetCents: (number) | (null); bidAmountCents: (number) | (null); optimizationGoal: (string) | (null); objective: (string) | (null); conversionEvent: (string) | (null); bidStrategy: (string) | (null); targetCpaCents: (number) | (null); metrics: MarketingMetaAdsAdsGetOutputMetrics; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.metaAds.adSets.update": {
    input: { adSetId: string; name?: string | undefined; status?: ("active") | ("paused") | undefined; dailyBudgetCents?: number | undefined; lifetimeBudgetCents?: number | undefined; bidAmountCents?: number | undefined; currency?: string | undefined; bidStrategy?: ("lowest_cost_without_cap") | ("lowest_cost_with_bid_cap") | ("cost_cap") | ("lowest_cost_with_min_roas") | undefined; optimizationGoal?: ("reach") | ("link_clicks") | ("landing_page_views") | ("offsite_conversions") | ("impressions") | ("lead_generation") | undefined; billingEvent?: ("impressions") | ("link_clicks") | undefined; startAt?: string | undefined; endAt?: (string) | (null) | undefined; targeting?: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; placements?: { publisherPlatforms?: Array<("facebook") | ("instagram") | ("audience_network") | ("messenger")> | undefined; facebookPositions?: Array<string> | undefined; instagramPositions?: Array<string> | undefined; audienceNetworkPositions?: Array<string> | undefined; messengerPositions?: Array<string> | undefined; } | undefined; dsaBeneficiary?: string | undefined; dsaPayor?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; adSetId: string; changedFields: Array<string>; previous: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; current: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("CONFLICT")>;
  };
  "marketing.metaAds.assets.create": {
    input: { mediaAssetId: string; } & { confirm?: true | undefined; };
    output: { id: string; mediaAssetId: string; kind: ("image") | ("video"); providerAssetId: string; imageHash: (string) | (null); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("MEDIA_ASSET_RESOLUTION_UNAVAILABLE") | ("MEDIA_ASSET_NOT_FOUND")>;
  };
  "marketing.metaAds.campaigns.create": {
    input: { name: string; objective: ("outcome_awareness") | ("outcome_traffic") | ("outcome_leads") | ("outcome_sales"); specialAdCategories?: Array<("credit") | ("employment") | ("housing") | ("issues_elections_politics")> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_set") | ("ad") | ("creative"); resourceId: string; status: ("paused") | (null); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR")>;
  };
  "marketing.metaAds.campaigns.list": {
    input: { startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; status: string; objective: (string) | (null); metrics: MarketingMetaAdsAdsGetOutputMetrics; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.metaAds.connection.status.get": {
    input: Record<string, never>;
    output: { connection: { provider: "meta_ads"; integrationId: (string) | (null); status: ("disconnected") | ("needs_account_selection") | ("connected") | ("needs_reconnect"); selectedAdAccountId: (string) | (null); credentialStatus: ("resolved") | ("missing") | ("ambiguous"); recoveryOperationId: ("marketing.metaAds.connection.initiate") | (null); }; capabilities: { canManage: boolean; mobileConnect: ({ mode: "in_app"; }) | ({ mode: "desktop_web"; webUrl: (string) | (null); }); }; id: "meta_ads"; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.metaAds.conversions.backfillRuns.create": {
    input: { nowAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: "meta_ads"; success: boolean; queued: number; processed: number; successful: number; failed: number; remaining: number; rehydrated: number; results: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("META_ADS_BACKFILL_FAILED")>;
  };
  "marketing.metaAds.conversions.backfillStatus.get": {
    input: Record<string, never>;
    output: { id: "meta_ads"; running: false; lastRunAt: (string) | (null); lastError: null; forms: { available: number; triggerable: number; configured: boolean; }; payments: { available: number; triggerable: number; configured: boolean; }; contracts: { available: number; triggerable: number; configured: boolean; }; meetings: { available: number; triggerable: number; configured: boolean; }; totals: { available: number; triggerable: number; configured: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.metaAds.conversionSettings.get": {
    input: Record<string, never>;
    output: { id: "meta_ads"; settings: { pixelId: (string) | (null); eventNames: { paymentReceived: (string) | (null); contractSigned: (string) | (null); meetingBooked: (string) | (null); }; readiness: MarketingMetaAdsConversionSettingsGetOutputReadiness; }; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.metaAds.conversionSettings.update": {
    input: { pixelId?: (string) | (null) | undefined; eventNames?: { paymentReceived?: (string) | (null) | undefined; contractSigned?: (string) | (null) | undefined; meetingBooked?: (string) | (null) | undefined; } | undefined; };
    output: { id: "meta_ads"; settings: { pixelId: (string) | (null); eventNames: { paymentReceived: (string) | (null); contractSigned: (string) | (null); meetingBooked: (string) | (null); }; readiness: MarketingMetaAdsConversionSettingsGetOutputReadiness; }; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("META_ADS_PIXEL_NOT_ACCESSIBLE")>;
  };
  "marketing.metaAds.conversionTracking.status.get": {
    input: Record<string, never>;
    output: { id: "meta_ads"; configured: boolean; settings: { pixelId: (string) | (null); eventNames: { paymentReceived: (string) | (null); contractSigned: (string) | (null); meetingBooked: (string) | (null); }; readiness: MarketingMetaAdsConversionSettingsGetOutputReadiness; }; eventHealth: { status: ("receiving") | ("not_receiving") | ("unknown"); lastEventAt: (string) | (null); windowDays: 7; checkedAt: string; source: ("meta_pixel_last_fired_time") | ("none"); reason: ({ code: string; message: string; }) | (null); recovery: ({ operation: (("marketing.metaAds.connection.initiate") | ("marketing.metaAds.accounts.list") | ("marketing.metaAds.pixels.list") | ("marketing.metaAds.conversionSettings.update") | ("marketing.metaAds.conversionTracking.status.get")) | (null); steps: Array<string>; }) | (null); }; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED")>;
  };
  "marketing.metaAds.creatives.create": {
    input: { pageId: string; name: string; linkUrl: string; primaryText: string; headline: string; callToAction?: ("learn_more") | ("shop_now") | ("sign_up") | ("contact_us") | undefined; imageHash?: string | undefined; videoId?: string | undefined; thumbnailImageHash?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_set") | ("ad") | ("creative"); resourceId: string; status: ("paused") | (null); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("META_ADS_PAGE_VERIFICATION_FAILED") | ("META_ADS_PAGE_UNAVAILABLE")>;
  };
  "marketing.metaAds.creativeSignals.list": {
    input: { startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; adIds?: Array<string> | undefined; };
    output: { items: Array<{ adId: string; adSetId: string; name: string; status: string; creativeName: (string) | (null); fatigueRisk: ("low") | ("medium") | ("high"); signals: { videoViews3s: (number) | (null); threeSecondViewRate: (number) | (null); }; metrics: MarketingMetaAdsAdsGetOutputMetrics; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.metaAds.pages.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; canAdvertise: true; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("META_ADS_INVALID_RESPONSE")>;
  };
  "marketing.metaAds.performance.get": {
    input: { startDate: string; endDate: string; };
    output: { id: string; adAccountId: string; startDate: string; endDate: string; totals: MarketingMetaAdsAdsGetOutputMetrics; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR")>;
  };
  "marketing.metaAds.pixels.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; lastFiredAt: (string) | (null); selected: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("META_ADS_PIXEL_LIST_FAILED") | ("INVALID_CURSOR")>;
  };
  "marketing.metaAds.resourceStatus.update": {
    input: { resourceType: ("campaign") | ("ad_set") | ("ad"); resourceId: string; status: ("active") | ("paused"); } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_set") | ("ad"); resourceId: string; previousStatus: ("active") | ("paused"); status: ("active") | ("paused"); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR")>;
  };
  "marketing.openaiAds.adGroups.create": {
    input: { campaignId: string; name: string; contextHints?: Array<string> | undefined; maxBid: { amountCents: number; currency: string; }; } & { confirm?: true | undefined; };
    output: { id: string; adGroupId: string; campaignId: string; status: string; adGroup: MarketingOpenaiAdsAdGroupsCreateOutputAdGroup; currency: (string) | (null); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_CURRENCY_MISMATCH") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_ARCHIVED") | ("OPENAI_ADS_UPDATE_EMPTY") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.adGroups.get": {
    input: { adGroupId: string; };
    output: { id: string; adGroup: MarketingOpenaiAdsAdGroupsCreateOutputAdGroup; currency: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.adGroups.list": {
    input: { campaignId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MarketingOpenaiAdsAdGroupsCreateOutputAdGroup>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED") | ("INVALID_CURSOR")>;
  };
  "marketing.openaiAds.adGroups.update": {
    input: { adGroupId: string; name?: string | undefined; contextHints?: Array<string> | undefined; maxBid?: { amountCents: number; currency: string; } | undefined; } & { confirm?: true | undefined; };
    output: { id: string; adGroupId: string; previous: { name: string; contextHints: Array<string>; maxBid: ({ amountCents: number; currency: string; }) | (null); }; adGroup: MarketingOpenaiAdsAdGroupsCreateOutputAdGroup; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_CURRENCY_MISMATCH") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_ARCHIVED") | ("OPENAI_ADS_UPDATE_EMPTY") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.ads.create": {
    input: { adGroupId: string; name: string; title: string; body: string; targetUrl: string; fileIds: Array<string>; } & { confirm?: true | undefined; };
    output: { id: string; adId: string; adGroupId: string; status: string; reviewStatus: (string) | (null); ad: MarketingOpenaiAdsAdsCreateOutputAd; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("MEDIA_ASSET_NOT_FOUND") | ("MEDIA_ASSET_RESOLUTION_UNAVAILABLE") | ("OPENAI_ADS_IMAGE_UNSUPPORTED") | ("OPENAI_ADS_ARCHIVED") | ("OPENAI_ADS_UPDATE_EMPTY") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.ads.get": {
    input: { adId: string; };
    output: { id: string; ad: MarketingOpenaiAdsAdsCreateOutputAd; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.ads.list": {
    input: { adGroupId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MarketingOpenaiAdsAdsCreateOutputAd>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED") | ("INVALID_CURSOR")>;
  };
  "marketing.openaiAds.ads.preview.get": {
    input: { adId: string; };
    output: { id: string; adId: string; html: string; expiresAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.ads.update": {
    input: { adId: string; name?: string | undefined; title?: string | undefined; body?: string | undefined; targetUrl?: string | undefined; fileIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; adId: string; previous: { name: string; title: (string) | (null); body: (string) | (null); targetUrl: (string) | (null); fileIds: Array<string>; }; ad: MarketingOpenaiAdsAdsCreateOutputAd; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("MEDIA_ASSET_NOT_FOUND") | ("MEDIA_ASSET_RESOLUTION_UNAVAILABLE") | ("OPENAI_ADS_IMAGE_UNSUPPORTED") | ("OPENAI_ADS_ARCHIVED") | ("OPENAI_ADS_UPDATE_EMPTY") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.campaigns.create": {
    input: { name: string; description?: string | undefined; biddingType: ("impressions") | ("clicks") | ("conversions"); conversionEvent?: ("lead_created") | ("appointment_scheduled") | ("order_created") | undefined; budget: { period: ("daily") | ("lifetime"); amountCents: number; currency: string; }; countries: Array<string>; startAt?: string | undefined; endAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; campaignId: string; status: string; campaign: MarketingOpenaiAdsCampaignsCreateOutputCampaign; currency: (string) | (null); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_CURRENCY_MISMATCH") | ("OPENAI_ADS_CONVERSION_EVENT_UNAVAILABLE") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_ARCHIVED") | ("OPENAI_ADS_UPDATE_EMPTY") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.campaigns.get": {
    input: { campaignId: string; };
    output: { id: string; campaign: MarketingOpenaiAdsCampaignsCreateOutputCampaign; currency: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.campaigns.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MarketingOpenaiAdsCampaignsCreateOutputCampaign>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED") | ("INVALID_CURSOR")>;
  };
  "marketing.openaiAds.campaigns.update": {
    input: { campaignId: string; name?: string | undefined; budget?: { period: ("daily") | ("lifetime"); amountCents: number; currency: string; } | undefined; countries?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; campaignId: string; previous: { name: string; budget: ({ period: ("daily") | ("lifetime"); amountCents: number; currency: string; }) | (null); countries: Array<string>; }; campaign: MarketingOpenaiAdsCampaignsCreateOutputCampaign; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_CURRENCY_MISMATCH") | ("OPENAI_ADS_CONVERSION_EVENT_UNAVAILABLE") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_ARCHIVED") | ("OPENAI_ADS_UPDATE_EMPTY") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.connection.get": {
    input: Record<string, never>;
    output: { id: string; connected: boolean; canManage: boolean; setupStatus: (("ready") | ("needs_conversion_credentials")) | (null); adAccount: ({ id: string; name: (string) | (null); url: (string) | (null); currencyCode: (string) | (null); timezone: (string) | (null); reviewStatus: (string) | (null); reviewReason: (string) | (null); }) | (null); pixelId: (string) | (null); conversionsApiKeyConfigured: boolean; eventSettings: Array<{ eventName: string; eventSettingId: string; }>; eventSettingsIssue: (string) | (null); nextStep: ("connect") | ("paste_conversion_credentials") | ("none"); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN")>;
  };
  "marketing.openaiAds.conversions.retries.create": {
    input: { limit?: number | undefined; requestedAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; success: boolean; queued: number; processed: number; successful: number; failed: number; remaining: number; results: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_TRACKING_NOT_READY") | ("OPENAI_ADS_CONVERSIONS_KEY_UNAVAILABLE")>;
  };
  "marketing.openaiAds.conversions.testEvents.create": {
    input: { confirm?: true | undefined; };
    output: { id: string; accepted: boolean; pixelId: string; eventId: string; httpStatus: (number) | (null); providerMessage: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_TRACKING_NOT_READY") | ("OPENAI_ADS_CONVERSIONS_KEY_UNAVAILABLE")>;
  };
  "marketing.openaiAds.images.create": {
    input: { mediaAssetId: string; } & { confirm?: true | undefined; };
    output: { id: string; mediaAssetId: string; fileId: string; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("MEDIA_ASSET_NOT_FOUND") | ("MEDIA_ASSET_RESOLUTION_UNAVAILABLE") | ("OPENAI_ADS_IMAGE_UNSUPPORTED") | ("OPENAI_ADS_ARCHIVED") | ("OPENAI_ADS_UPDATE_EMPTY") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.insights.list": {
    input: { startDate: string; endDate: string; level?: ("campaign") | ("ad_group") | ("ad") | undefined; granularity?: ("none") | ("daily") | undefined; campaignIds?: Array<string> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ level: ("campaign") | ("ad_group") | ("ad"); id: string; name: (string) | (null); reportDate: (string) | (null); currency: (string) | (null); campaignId: (string) | (null); campaignName: (string) | (null); adGroupId: (string) | (null); adGroupName: (string) | (null); metrics: MarketingOpenaiAdsInsightsListOutputMetrics; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED") | ("INVALID_CURSOR")>;
  };
  "marketing.openaiAds.performance.get": {
    input: { startDate: string; endDate: string; };
    output: { id: string; adAccountId: string; currency: (string) | (null); timeZone: string; startDate: string; endDate: string; dataAsOfAt: string; totals: MarketingOpenaiAdsInsightsListOutputMetrics; };
    error: ApiOperationError<("AUTH_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.openaiAds.resourceStatus.update": {
    input: { resourceType: ("campaign") | ("ad_group") | ("ad"); resourceId: string; status: ("active") | ("paused"); } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_group") | ("ad"); resourceId: string; previousStatus: ("active") | ("paused"); status: ("active") | ("paused"); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("OPENAI_ADS_CONNECTION_REQUIRED") | ("OPENAI_ADS_API_KEY_INVALID") | ("OPENAI_ADS_RESOURCE_NOT_FOUND") | ("OPENAI_ADS_ARCHIVED") | ("OPENAI_ADS_UNAVAILABLE") | ("OPENAI_ADS_REQUEST_REJECTED")>;
  };
  "marketing.performance.history.get": {
    input: { provider?: ("google_ads") | ("meta_ads") | ("tiktok_ads") | ("openai_ads") | ("google_search_console") | undefined; externalAccountId?: string | undefined; entityType?: ("account") | ("campaign") | ("ad_group") | ("property") | undefined; dateFrom?: string | undefined; dateTo?: string | undefined; };
    output: { id: string; timezone: string; dateFrom: string; dateTo: string; filters: { provider: (("google_ads") | ("meta_ads") | ("tiktok_ads") | ("openai_ads") | ("google_search_console")) | (null); externalAccountId: (string) | (null); entityType: (("account") | ("campaign") | ("ad_group") | ("property")) | (null); }; rows: Array<{ id: string; provider: ("google_ads") | ("meta_ads") | ("tiktok_ads") | ("openai_ads") | ("google_search_console"); externalAccountId: string; entityType: ("account") | ("campaign") | ("ad_group") | ("property"); entityId: string; campaignId: (string) | (null); adGroupId: (string) | (null); property: (string) | (null); date: string; currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; leads: number; conversionValueCents: number; ctr: number; position: number; createdAt: string; updatedAt: string; }>; rollup: { providers: Array<{ provider: ("google_ads") | ("meta_ads") | ("tiktok_ads") | ("openai_ads") | ("google_search_console"); entityType: ("account") | ("campaign") | ("ad_group") | ("property"); totals: MarketingPerformanceHistoryGetOutputTotals; }>; overall: MarketingPerformanceHistoryGetOutputTotals; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.targets.create": {
    input: { metric: ("cost_per_lead") | ("roas") | ("spend") | ("leads") | ("conversions") | ("organic_clicks") | ("organic_impressions") | ("average_position") | ("keyword_position"); scope: ({ provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); externalAccountId: string; campaignId?: string | undefined; }) | ({ provider: "google_search_console"; property: string; }) | ({ provider: "dataforseo"; keywordId: string; seoSiteId?: string | undefined; }); targetValue: number; direction: ("at_most") | ("at_least"); evaluationWindowDays: number; seoSiteId?: string | undefined; } & { confirm?: true | undefined; };
    output: MarketingTargetsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INSUFFICIENT_HISTORY")>;
  };
  "marketing.targets.delete": {
    input: { targetId: string; expectedRevision: number; retirementReason?: string | undefined; } & { confirm?: true | undefined; };
    output: MarketingTargetsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "marketing.targets.get": {
    input: { targetId: string; };
    output: MarketingTargetsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "marketing.targets.list": {
    input: { status?: ("active") | ("retired") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; createdByUserId: string; metric: ("cost_per_lead") | ("roas") | ("spend") | ("leads") | ("conversions") | ("organic_clicks") | ("organic_impressions") | ("average_position") | ("keyword_position"); scope: ({ provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); externalAccountId: string; campaignId: (string) | (null); }) | ({ provider: "google_search_console"; property: string; }) | ({ provider: "dataforseo"; keywordId: string; seoSiteId: (string) | (null); }); targetValue: number; direction: ("at_most") | ("at_least"); evaluationWindowDays: number; baseline: number; baselineValue: number; baselineObservedAt: string; currentValue: (number) | (null); currentObservedAt: (string) | (null); delta: (number) | (null); trend: ("up") | ("down") | ("flat") | ("unavailable"); targetMet: (boolean) | (null); status: ("active") | ("retired"); revision: number; retiredByUserId: (string) | (null); retiredAt: (string) | (null); retirementReason: (string) | (null); createdAt: string; updatedAt: string; canManage: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.targets.update": {
    input: { targetId: string; expectedRevision: number; targetValue?: number | undefined; direction?: ("at_most") | ("at_least") | undefined; evaluationWindowDays?: number | undefined; } & { confirm?: true | undefined; };
    output: MarketingTargetsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("CONFLICT")>;
  };
  "marketing.tiktokAds.accounts.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; advertiserId: string; name: string; currency: (string) | (null); timeZone: (string) | (null); status: (string) | (null); selected: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("TIKTOK_ADS_PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.adGroupBid.update": {
    input: { adGroupId: string; bidStrategy: ("lowest_cost") | ("cost_cap") | ("bid_cap"); bidCents?: number | undefined; currency?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; adGroupId: string; currency: (string) | (null); previousBidStrategy: ("lowest_cost") | ("cost_cap") | ("bid_cap"); previousBidCents: number; bidStrategy: ("lowest_cost") | ("cost_cap") | ("bid_cap"); bidCents: number; changeCents: number; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("TIKTOK_BID_ABOVE_BUDGET") | ("TIKTOK_BID_AMOUNT_REQUIRED") | ("TIKTOK_BID_AMOUNT_UNEXPECTED") | ("TIKTOK_BID_SETUP_UNSUPPORTED") | ("TIKTOK_BID_STRATEGY_UNSUPPORTED") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.adGroupBudget.update": {
    input: { adGroupId: string; budgetCents: number; currency?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; adGroupId: string; budgetMode: ("budget_mode_day") | ("budget_mode_total"); currency: (string) | (null); previousBudgetCents: number; budgetCents: number; changeCents: number; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("TIKTOK_CAMPAIGN_BUDGET_REQUIRED") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.adGroups.create": {
    input: { campaignId: string; name: string; budgetMode?: ("daily") | ("total") | undefined; dailyBudgetCents?: number | undefined; totalBudgetCents?: number | undefined; optimizationGoal: ("click") | ("page_visit") | ("convert") | ("lead_generation") | ("reach") | ("show") | ("engaged_view") | ("engaged_view_fifteen"); scheduleStartTime: string; scheduleEndTime?: string | undefined; dayparting?: Array<{ weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); start: string; end: string; }> | undefined; bidStrategy?: ("lowest_cost") | ("cost_cap") | ("bid_cap") | undefined; currency?: string | undefined; bidPriceCents?: number | undefined; conversionBidPriceCents?: number | undefined; pixelId?: string | undefined; optimizationEvent?: string | undefined; locationIds: Array<string>; placements?: Array<("placement_tiktok") | ("placement_pangle") | ("placement_global_app_bundle")> | undefined; gender?: ("gender_unlimited") | ("gender_male") | ("gender_female") | undefined; operatingSystems?: Array<("android") | ("ios")> | undefined; pacing?: ("pacing_mode_smooth") | ("pacing_mode_fast") | undefined; ageGroups?: Array<("age_13_17") | ("age_18_24") | ("age_25_34") | ("age_35_44") | ("age_45_54") | ("age_55_100")> | undefined; languages?: Array<string> | undefined; interestCategoryIds?: Array<string> | undefined; behaviors?: Array<({ actionScene: "video_related"; categoryIds: Array<string>; userActions: Array<("watched_to_end") | ("liked") | ("commented") | ("shared")>; periodDays?: (0) | (7) | (15) | undefined; }) | ({ actionScene: "creator_related"; categoryIds: Array<string>; userActions: Array<("following") | ("view_homepage")>; }) | ({ actionScene: "hashtag_related"; categoryIds: Array<string>; userActions?: Array<"view_hashtag"> | undefined; })> | undefined; audienceIds?: Array<string> | undefined; excludedAudienceIds?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_group") | ("ad"); resourceId: string; status: "disable"; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("TIKTOK_OPTIMIZATION_GOAL_MISMATCH") | ("TIKTOK_CAMPAIGN_BUDGET_OPTIMIZATION_ON") | ("TIKTOK_AD_GROUP_BUDGET_REQUIRED") | ("TIKTOK_BUDGET_MODE_MISMATCH") | ("TIKTOK_SCHEDULE_END_REQUIRED") | ("TIKTOK_SCHEDULE_END_INVALID") | ("TIKTOK_DAYPARTING_INVALID") | ("TIKTOK_BID_STRATEGY_UNSUPPORTED") | ("TIKTOK_BID_AMOUNT_REQUIRED") | ("TIKTOK_BID_AMOUNT_UNEXPECTED") | ("TIKTOK_BID_ABOVE_BUDGET") | ("TIKTOK_PIXEL_REQUIRED") | ("TIKTOK_PIXEL_NOT_FOUND") | ("TIKTOK_AUDIENCE_OVERLAP") | ("TIKTOK_BEHAVIOR_SCENE_REPEATED") | ("TIKTOK_BEHAVIOR_PLACEMENT_UNSUPPORTED") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.adGroups.get": {
    input: { adGroupId: string; };
    output: { id: string; adGroup: { id: string; campaignId: string; advertiserId: string; name: string; status: string; secondaryStatus: (string) | (null); budgetMode: (string) | (null); currency: (string) | (null); budgetCents: (number) | (null); schedule: { type: (string) | (null); startTime: (string) | (null); endTime: (string) | (null); dayparting: (string) | (null); }; optimizationGoal: (string) | (null); optimizationEvent: (string) | (null); pixelId: (string) | (null); billingEvent: (string) | (null); bidType: (string) | (null); bidPriceCents: (number) | (null); conversionBidPriceCents: (number) | (null); deepBidType: (string) | (null); roasBid: (number) | (null); pacing: (string) | (null); placementType: (string) | (null); placements: Array<string>; targeting: { locationIds: Array<string>; gender: (string) | (null); ageGroups: Array<string>; languages: Array<string>; interestCategoryIds: Array<string>; interestKeywordIds: Array<string>; behaviors: Array<{ scene: (string) | (null); periodDays: (number) | (null); userActions: Array<string>; categoryIds: Array<string>; }>; audienceIds: Array<string>; excludedAudienceIds: Array<string>; operatingSystems: Array<string>; networkTypes: Array<string>; devicePriceRanges: Array<number>; spendingPower: (string) | (null); householdIncome: Array<string>; }; createdAt: (string) | (null); modifiedAt: (string) | (null); }; evidence: { provider: "tiktok_ads"; advertiserId: string; fetchedAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("NOT_FOUND")>;
  };
  "marketing.tiktokAds.adGroups.list": {
    input: { startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; campaignId: string; name: string; status: string; currency: (string) | (null); dailyBudgetCents: (number) | (null); budgetMode: (string) | (null); bidType: (string) | (null); bidStrategy: (("lowest_cost") | ("cost_cap") | ("bid_cap")) | (null); bidCents: (number) | (null); optimizationGoal: (string) | (null); metrics: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: number; ctr: number; cpcCents: (number) | (null); cpaCents: (number) | (null); roas: (number) | (null); frequency: (number) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.adGroups.update": {
    input: { name?: string | undefined; scheduleEndTime?: (string) | (null) | undefined; dayparting?: (Array<{ weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); start: string; end: string; }>) | (null) | undefined; pacing?: ("pacing_mode_smooth") | ("pacing_mode_fast") | undefined; locationIds?: Array<string> | undefined; gender?: ("gender_unlimited") | ("gender_male") | ("gender_female") | undefined; operatingSystems?: Array<("android") | ("ios")> | undefined; ageGroups?: Array<("age_13_17") | ("age_18_24") | ("age_25_34") | ("age_35_44") | ("age_45_54") | ("age_55_100")> | undefined; languages?: Array<string> | undefined; interestCategoryIds?: Array<string> | undefined; behaviors?: Array<({ actionScene: "video_related"; categoryIds: Array<string>; userActions: Array<("watched_to_end") | ("liked") | ("commented") | ("shared")>; periodDays?: (0) | (7) | (15) | undefined; }) | ({ actionScene: "creator_related"; categoryIds: Array<string>; userActions: Array<("following") | ("view_homepage")>; }) | ({ actionScene: "hashtag_related"; categoryIds: Array<string>; userActions?: Array<"view_hashtag"> | undefined; })> | undefined; audienceIds?: Array<string> | undefined; excludedAudienceIds?: Array<string> | undefined; adGroupId: string; } & { confirm?: true | undefined; };
    output: { id: string; adGroupId: string; changedFields: Array<string>; previous: MarketingTiktokAdsAdGroupsUpdateOutputPrevious; current: MarketingTiktokAdsAdGroupsUpdateOutputPrevious; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("TIKTOK_AD_GROUP_UPDATE_EMPTY") | ("TIKTOK_SCHEDULE_END_REQUIRED") | ("TIKTOK_SCHEDULE_END_INVALID") | ("TIKTOK_DAYPARTING_INVALID") | ("TIKTOK_AUDIENCE_OVERLAP") | ("TIKTOK_BEHAVIOR_SCENE_REPEATED") | ("TIKTOK_BEHAVIOR_PLACEMENT_UNSUPPORTED") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.ads.create": {
    input: { adGroupId: string; name: string; adFormat?: ("single_video") | ("single_image") | ("carousel_ads") | undefined; videoId?: string | undefined; coverImageId?: string | undefined; imageIds?: Array<string> | undefined; musicId?: string | undefined; tiktokItemId?: string | undefined; adText?: string | undefined; landingPageUrl: string; pageId?: string | undefined; callToAction?: ("apply_now") | ("book_now") | ("call_now") | ("check_availability") | ("contact_us") | ("download_now") | ("experience_now") | ("get_quote") | ("get_showtimes") | ("get_tickets_now") | ("install_now") | ("interested") | ("join_this_hashtag") | ("learn_more") | ("listen_now") | ("order_now") | ("play_game") | ("preorder_now") | ("read_more") | ("send_message") | ("shoot_with_this_effect") | ("shop_now") | ("sign_up") | ("subscribe") | ("view_now") | ("view_profile") | ("view_video_with_this_effect") | ("visit_store") | ("watch_live") | ("watch_now") | undefined; aigcDisclosure?: boolean | undefined; identityType: ("CUSTOMIZED_USER") | ("BC_AUTH_TT") | ("TT_USER") | ("AUTH_CODE"); identityId: string; identityAuthorizedBusinessCenterId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_group") | ("ad"); resourceId: string; status: "disable"; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("INVALID_INPUT") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("TIKTOK_AD_FORMAT_PLACEMENT_MISMATCH") | ("TIKTOK_CUSTOM_IDENTITY_UNAVAILABLE") | ("TIKTOK_LEAD_FORM_REQUIRED") | ("TIKTOK_LEAD_FORM_NOT_SUPPORTED") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.ads.get": {
    input: { adId: string; };
    output: { id: string; ad: { id: string; adGroupId: string; campaignId: string; advertiserId: string; name: string; status: string; secondaryStatus: (string) | (null); adFormat: (string) | (null); videoId: (string) | (null); imageIds: Array<string>; coverImageId: (string) | (null); adText: (string) | (null); callToAction: (string) | (null); callToActionId: (string) | (null); landingPageUrl: (string) | (null); pageId: (string) | (null); displayName: (string) | (null); identityType: (string) | (null); identityId: (string) | (null); identityAuthorizedBusinessCenterId: (string) | (null); tiktokItemId: (string) | (null); trackingPixelId: (string) | (null); deeplink: (string) | (null); createdAt: (string) | (null); modifiedAt: (string) | (null); }; evidence: { provider: "tiktok_ads"; advertiserId: string; fetchedAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("NOT_FOUND")>;
  };
  "marketing.tiktokAds.ads.list": {
    input: { startDate: string; endDate: string; campaignId?: string | undefined; adGroupId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; adGroupId: string; campaignId: string; name: string; status: string; secondaryStatus: (string) | (null); adFormat: (string) | (null); videoId: (string) | (null); imageIds: Array<string>; adText: (string) | (null); landingPageUrl: (string) | (null); callToAction: (string) | (null); identityId: (string) | (null); identityType: (string) | (null); metrics: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: number; ctr: number; cpcCents: (number) | (null); cpaCents: (number) | (null); roas: (number) | (null); frequency: (number) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.ads.update": {
    input: { adId: string; name?: string | undefined; adText?: string | undefined; callToAction?: ("apply_now") | ("book_now") | ("call_now") | ("check_availability") | ("contact_us") | ("download_now") | ("experience_now") | ("get_quote") | ("get_showtimes") | ("get_tickets_now") | ("install_now") | ("interested") | ("join_this_hashtag") | ("learn_more") | ("listen_now") | ("order_now") | ("play_game") | ("preorder_now") | ("read_more") | ("send_message") | ("shoot_with_this_effect") | ("shop_now") | ("sign_up") | ("subscribe") | ("view_now") | ("view_profile") | ("view_video_with_this_effect") | ("visit_store") | ("watch_live") | ("watch_now") | undefined; landingPageUrl?: string | undefined; pageId?: string | undefined; adFormat?: ("single_video") | ("single_image") | ("carousel_ads") | undefined; videoId?: string | undefined; coverImageId?: string | undefined; imageIds?: Array<string> | undefined; musicId?: string | undefined; tiktokItemId?: string | undefined; identityType?: ("CUSTOMIZED_USER") | ("BC_AUTH_TT") | ("TT_USER") | ("AUTH_CODE") | undefined; identityId?: string | undefined; identityAuthorizedBusinessCenterId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; adId: string; adGroupId: string; changedFields: Array<("name") | ("adText") | ("callToAction") | ("landingPageUrl") | ("pageId") | ("creative") | ("identity")>; previous: MarketingTiktokAdsAdsUpdateOutputPrevious; current: MarketingTiktokAdsAdsUpdateOutputPrevious; status: string; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("TIKTOK_AD_UPDATE_NO_CHANGES") | ("TIKTOK_AD_FORMAT_CHANGE_NOT_SUPPORTED") | ("TIKTOK_IDENTITY_REQUIRED") | ("TIKTOK_IDENTITY_CREATIVE_MISMATCH") | ("TIKTOK_LEAD_FORM_REQUIRED") | ("TIKTOK_LEAD_FORM_NOT_SUPPORTED") | ("TIKTOK_LEAD_FORM_AD_LANDING_PAGE") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.assets.create": {
    input: { mediaAssetId: string; forceReupload?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { id: string; mediaAssetId: string; kind: ("video") | ("image"); advertiserId: string; videoId: (string) | (null); imageId: (string) | (null); reused: boolean; uploadedAt: string; specCheck: { aspectRatio: (("9:16") | ("1:1") | ("16:9")) | (null); unverifiedChecks: Array<("format") | ("file_size") | ("duration") | ("aspect_ratio") | ("resolution")>; }; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("MEDIA_ASSET_NOT_FOUND") | ("MEDIA_ASSET_RESOLUTION_UNAVAILABLE") | ("TIKTOK_AD_CREATIVE_SPEC_VIOLATION") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.audiences.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; audienceIds?: Array<string> | undefined; };
    output: { items: Array<{ audienceId: string; name: string; audienceType: (string) | (null); audienceSubType: (string) | (null); coverageCount: (number) | (null); valid: boolean; expiring: boolean; autoRefresh: (boolean) | (null); shared: boolean; creator: (boolean) | (null); ownerAdvertiserId: (string) | (null); calculateType: (string) | (null); rule: (string) | (null); lookalikeSpec: ({ sourceAudienceId: (string) | (null); includeSource: (boolean) | (null); mobileOs: (string) | (null); placements: Array<string>; locationIds: Array<string>; audienceSize: (string) | (null); }) | (null); statusMessage: (string) | (null); errorMessage: (string) | (null); createdAt: (string) | (null); expiresAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("TIKTOK_ADS_PERMISSION_REQUIRED") | ("TIKTOK_TARGETING_REQUEST_INVALID") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.campaignBudget.update": {
    input: { campaignId: string; budgetCents: number; currency?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; campaignId: string; budgetMode: ("budget_mode_day") | ("budget_mode_total"); currency: (string) | (null); budgetOptimizationEnabled: (boolean) | (null); previousBudgetCents: number; budgetCents: number; changeCents: number; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("TIKTOK_AD_GROUP_BUDGET_REQUIRED") | ("TIKTOK_CAMPAIGN_BUDGET_MODE_UNSUPPORTED") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.campaigns.create": {
    input: { name: string; objective: ("reach") | ("traffic") | ("video_views") | ("lead_generation") | ("web_conversions"); campaignBudget?: { budgetMode: ("budget_mode_day") | ("budget_mode_total"); budgetCents: number; currency?: string | undefined; } | undefined; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_group") | ("ad"); resourceId: string; status: "disable"; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.campaigns.get": {
    input: { campaignId: string; };
    output: { id: string; campaign: { id: string; advertiserId: string; name: string; objective: (string) | (null); campaignType: (string) | (null); status: string; secondaryStatus: (string) | (null); budgetMode: (string) | (null); currency: (string) | (null); budgetCents: (number) | (null); budgetOptimizationEnabled: (boolean) | (null); bidType: (string) | (null); optimizationGoal: (string) | (null); smartPerformanceCampaign: (boolean) | (null); createdAt: (string) | (null); modifiedAt: (string) | (null); }; evidence: { provider: "tiktok_ads"; advertiserId: string; fetchedAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("NOT_FOUND")>;
  };
  "marketing.tiktokAds.campaigns.list": {
    input: { startDate: string; endDate: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; name: string; status: string; objective: (string) | (null); budgetMode: (string) | (null); currency: (string) | (null); budgetCents: (number) | (null); budgetOptimizationEnabled: (boolean) | (null); metrics: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: number; ctr: number; cpcCents: (number) | (null); cpaCents: (number) | (null); roas: (number) | (null); frequency: (number) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.campaigns.update": {
    input: { campaignId: string; name: string; } & { confirm?: true | undefined; };
    output: { id: string; campaignId: string; previousName: string; name: string; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.connection.status.get": {
    input: Record<string, never>;
    output: { id: string; connection: { provider: "tiktok_ads"; integrationId: (string) | (null); status: ("disconnected") | ("needs_account_selection") | ("connected") | ("needs_reconnect"); selectedAdvertiserId: (string) | (null); credentialStatus: ("resolved") | ("missing") | ("ambiguous"); recoveryOperationId: ("marketing.tiktokAds.connection.initiate") | (null); }; capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN")>;
  };
  "marketing.tiktokAds.conversions.backfillRuns.create": {
    input: { requestedAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; success: boolean; queued: number; processed: number; successful: number; failed: number; remaining: number; results: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>; materialization: { sourceCandidates: number; sourceRowsTruncated: boolean; created: number; refreshed: number; ready: number; skipped: number; alreadyDelivered: number; processing: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_CONNECTION_REQUIRED") | ("TIKTOK_BACKFILL_FAILED")>;
  };
  "marketing.tiktokAds.conversions.backfillStatus.get": {
    input: Record<string, never>;
    output: { id: string; running: false; lastRunAt: (string) | (null); lastError: null; forms: { available: number; triggerable: number; configured: boolean; }; totals: { available: number; triggerable: number; configured: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN")>;
  };
  "marketing.tiktokAds.conversions.testEvents.create": {
    input: { pixelId?: string | undefined; eventName?: string | undefined; testEventCode?: string | undefined; requestedAt?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; delivered: boolean; pixelId: string; eventName: string; eventId: string; testEventCode: (string) | (null); httpStatus: (number) | (null); providerCode: (number) | (null); providerMessage: (string) | (null); requestId: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_CONNECTION_REQUIRED") | ("TIKTOK_PIXEL_REQUIRED") | ("TIKTOK_ACCESS_TOKEN_UNAVAILABLE") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.creativeSignals.list": {
    input: { startDate: string; endDate: string; campaignId?: string | undefined; adGroupId?: string | undefined; adIds?: Array<string> | undefined; granularity?: ("total") | ("daily") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ adId: string; adGroupId: (string) | (null); campaignId: (string) | (null); name: string; metricDate: (string) | (null); fatigueRisk: ("low") | ("medium") | ("high"); signals: { videoPlays: number; videoWatched2s: number; videoWatched6s: number; videoCompletions: number; twoSecondViewRate: (number) | (null); sixSecondViewRate: (number) | (null); completionRate: (number) | (null); averageWatchSeconds: (number) | (null); }; metrics: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: number; ctr: number; cpcCents: (number) | (null); cpaCents: (number) | (null); roas: (number) | (null); frequency: (number) | (null); }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.identities.list": {
    input: { identityType?: ("CUSTOMIZED_USER") | ("BC_AUTH_TT") | ("TT_USER") | ("AUTH_CODE") | undefined; identityAuthorizedBusinessCenterId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ identityId: string; identityType: ("CUSTOMIZED_USER") | ("BC_AUTH_TT") | ("TT_USER") | ("AUTH_CODE"); displayName: string; username: (string) | (null); avatarUrl: (string) | (null); identityAuthorizedBusinessCenterId: (string) | (null); availableStatus: (string) | (null); usableForAdsCreate: boolean; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.leadForms.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; status?: ("published") | ("edited") | undefined; title?: string | undefined; };
    output: { items: Array<{ pageId: string; title: string; status: (string) | (null); previewUrl: (string) | (null); thumbnailUrl: (string) | (null); templateName: (string) | (null); supportedObjectives: Array<string>; destinationUrls: Array<string>; createdAt: (string) | (null); updatedAt: (string) | (null); publishedAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("TIKTOK_ADS_PERMISSION_REQUIRED") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.leadImports.create": {
    input: { pageId: string; leadRegion?: ("eu") | ("us") | ("other") | undefined; taskId?: string | undefined; } & { confirm?: true | undefined; };
    output: { advertiserId: string; pageId: string; leadRegion: ("eu") | ("us") | ("other"); taskId: string; status: ("pending") | ("completed"); totalLeads: number; created: number; matched: number; alreadyImported: number; skipped: number; remaining: number; leads: Array<{ leadId: string; outcome: ("created") | ("matched") | ("already_imported") | ("skipped"); clientId: (ApiClientId) | (null); reason: (("no_contact_data") | ("ambiguous_contact")) | (null); campaignId: (string) | (null); adGroupId: (string) | (null); adId: (string) | (null); leadCreatedAt: (string) | (null); }>; pendingTriggerDispatches: Array<{ clientId: ApiClientId; triggerEvent: string; sourceEventId: string; errorCode: string; }>; id: string; auditEventId: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.lookalikes.create": {
    input: { name: string; sourceAudienceId: string; locationIds: Array<string>; audienceSize?: ("narrow") | ("balanced") | ("broad") | undefined; mobileOs?: ("all") | ("android") | ("ios") | undefined; placements?: Array<("tiktok") | ("pangle")> | undefined; includeSource?: boolean | undefined; } & { confirm?: true | undefined; };
    output: { id: string; audienceId: string; name: string; sourceAudienceId: string; audienceSize: ("narrow") | ("balanced") | ("broad"); inUse: false; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("TIKTOK_SOURCE_AUDIENCE_NOT_FOUND") | ("TIKTOK_SOURCE_AUDIENCE_IS_LOOKALIKE") | ("TIKTOK_SOURCE_AUDIENCE_TOO_SMALL") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.music.list": {
    input: { query?: string | undefined; imageIds?: Array<string> | undefined; collection?: ("uploaded") | ("liked") | ("recent") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ musicId: string; name: (string) | (null); author: (string) | (null); source: (("user") | ("system")) | (null); style: (string) | (null); durationSeconds: (number) | (null); liked: (boolean) | (null); coverUrl: (string) | (null); previewUrl: (string) | (null); copyright: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("TIKTOK_ADS_PERMISSION_REQUIRED") | ("TIKTOK_AD_CREATIVE_SPEC_VIOLATION") | ("TIKTOK_IMAGE_NOT_FOUND") | ("TIKTOK_MUSIC_REQUEST_INVALID") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.performance.get": {
    input: { startDate: string; endDate: string; };
    output: { id: string; advertiserId: string; startDate: string; endDate: string; totals: { currency: (string) | (null); spendCents: number; impressions: number; clicks: number; conversions: number; conversionValueCents: number; ctr: number; cpcCents: (number) | (null); cpaCents: (number) | (null); roas: (number) | (null); frequency: (number) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.pixels.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ pixelId: string; pixelCode: (string) | (null); name: string; setupMode: (string) | (null); ownedByAdvertiser: (boolean) | (null); events: Array<{ name: (string) | (null); eventType: (string) | (null); optimizationEvent: (string) | (null); }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.resource.delete": {
    input: { resourceType: ("campaign") | ("ad_group") | ("ad"); resourceId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.resourceStatus.update": {
    input: { resourceType: ("campaign") | ("ad_group") | ("ad"); resourceId: string; status: ("enable") | ("disable"); } & { confirm?: true | undefined; };
    output: { id: string; resourceType: ("campaign") | ("ad_group") | ("ad"); resourceId: string; previousStatus: ("enable") | ("disable"); status: ("enable") | ("disable"); auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("NOT_FOUND") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.segmentAudiences.create": {
    input: { name: string; segment?: { filters?: Array<EmailCampaignsAudiencesCreateInputFilters> | undefined; tagIds?: Array<string> | undefined; } | undefined; } & { confirm?: true | undefined; };
    output: { id: string; resourceType: "custom_audience"; audienceId: string; name: string; segmentClientCount: number; uploadedClientCount: number; excludedCount: number; skippedCount: number; hashedEmailCount: number; hashedPhoneCount: number; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("CLIENT_OWNER_FILTER_INVALID") | ("TIKTOK_AUDIENCE_SEGMENT_TOO_LARGE") | ("TIKTOK_AUDIENCE_NO_CONSENTED_CLIENTS") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.sparkPostAuthorizations.create": {
    input: { authCode: string; originalPostAuthCode?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; post: MarketingTiktokAdsSparkPostAuthorizationsCreateOutputPost; auditEventId: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("CONFLICT") | ("TIKTOK_SPARK_AUTH_CODE_REJECTED") | ("TIKTOK_ADS_INVALID_RESPONSE") | ("TIKTOK_ADS_PERMISSION_REQUIRED") | ("TIKTOK_SPARK_POSTS_REQUEST_INVALID") | ("PROVIDER_ERROR")>;
  };
  "marketing.tiktokAds.sparkPosts.list": {
    input: { identityType?: ("TT_USER") | ("BC_AUTH_TT") | undefined; identityId?: string | undefined; identityAuthorizedBusinessCenterId?: string | undefined; itemType?: ("video") | ("carousel") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<MarketingTiktokAdsSparkPostAuthorizationsCreateOutputPost>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("TIKTOK_ADS_PERMISSION_REQUIRED") | ("TIKTOK_SPARK_AUTH_CODE_REJECTED") | ("TIKTOK_SPARK_POSTS_REQUEST_INVALID") | ("PROVIDER_ERROR") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.targeting.interests.list": {
    input: { kinds?: Array<("interest") | ("behavior")> | undefined; language?: ("en") | ("zh") | ("ja") | ("de") | ("es") | ("fr") | ("id") | ("it") | ("ko") | ("ru") | ("th") | ("tr") | ("vi") | ("ar") | ("pt") | ("ms") | undefined; placements?: Array<("placement_tiktok") | ("placement_pangle") | ("placement_global_app_bundle")> | undefined; specialIndustries?: Array<("housing") | ("employment") | ("credit")> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ kind: ("interest") | ("behavior"); id: string; name: string; level: (number) | (null); parentId: (string) | (null); childIds: Array<string>; specialIndustries: Array<string>; placements: Array<string>; actionScene: (string) | (null); description: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("TIKTOK_ADS_PERMISSION_REQUIRED") | ("TIKTOK_TARGETING_REQUEST_INVALID") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.targeting.languages.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ code: string; name: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("TIKTOK_ADS_PERMISSION_REQUIRED") | ("TIKTOK_TARGETING_REQUEST_INVALID") | ("INVALID_CURSOR")>;
  };
  "marketing.tiktokAds.targeting.locations.list": {
    input: { query: string; objective?: ("reach") | ("traffic") | ("video_views") | ("lead_generation") | ("web_conversions") | undefined; placements?: Array<("placement_tiktok") | ("placement_pangle") | ("placement_global_app_bundle")> | undefined; locationTypes?: Array<("country") | ("province") | ("city") | ("district") | ("dma")> | undefined; regionCodes?: Array<string> | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ locationId: string; name: string; type: (string) | (null); regionCode: (string) | (null); parentId: (string) | (null); description: (string) | (null); matchedKeyword: (string) | (null); targetable: boolean; unavailableReason: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("FORBIDDEN") | ("TIKTOK_ADS_CONNECTION_REQUIRED") | ("TIKTOK_ADS_REAUTHENTICATION_REQUIRED") | ("PROVIDER_ERROR") | ("TIKTOK_ADS_PERMISSION_REQUIRED") | ("TIKTOK_TARGETING_REQUEST_INVALID") | ("INVALID_CURSOR")>;
  };
};

export type MarketingOperationId = keyof MarketingContractMap;

export const marketingOperationIds = [
  "marketing.ads.clickTaggingApplications.create",
  "marketing.ads.clickTaggingProposal.get",
  "marketing.ads.creative.get",
  "marketing.ads.finalUrlApplications.create",
  "marketing.ads.finalUrlProposal.get",
  "marketing.ads.recommendationApplications.create",
  "marketing.ads.recommendationCoverage.get",
  "marketing.ads.recommendations.list",
  "marketing.attribution.adOutcomes.list",
  "marketing.attribution.adsCrmReconciliation.get",
  "marketing.businessContext.get",
  "marketing.businessContext.update",
  "marketing.businessContext.websiteDraft.create",
  "marketing.experiments.create",
  "marketing.experiments.get",
  "marketing.experiments.list",
  "marketing.experiments.update",
  "marketing.googleAds.accounts.list",
  "marketing.googleAds.adGroups.create",
  "marketing.googleAds.adGroups.list",
  "marketing.googleAds.ads.get",
  "marketing.googleAds.ads.list",
  "marketing.googleAds.bidAdjustments.update",
  "marketing.googleAds.campaignBiddingTarget.update",
  "marketing.googleAds.campaignBudget.update",
  "marketing.googleAds.campaigns.create",
  "marketing.googleAds.campaigns.list",
  "marketing.googleAds.connection.status.get",
  "marketing.googleAds.diagnosis.get",
  "marketing.googleAds.keywords.create",
  "marketing.googleAds.keywords.list",
  "marketing.googleAds.negativeKeywords.create",
  "marketing.googleAds.negativeKeywords.delete",
  "marketing.googleAds.performance.get",
  "marketing.googleAds.resourceStatus.update",
  "marketing.googleAds.responsiveSearchAds.create",
  "marketing.googleAds.responsiveSearchAds.update",
  "marketing.googleAds.searchTerms.list",
  "marketing.metaAds.accounts.list",
  "marketing.metaAds.ads.create",
  "marketing.metaAds.ads.get",
  "marketing.metaAds.ads.list",
  "marketing.metaAds.ads.update",
  "marketing.metaAds.adSetBid.update",
  "marketing.metaAds.adSetBudget.update",
  "marketing.metaAds.adSets.create",
  "marketing.metaAds.adSets.list",
  "marketing.metaAds.adSets.update",
  "marketing.metaAds.assets.create",
  "marketing.metaAds.campaigns.create",
  "marketing.metaAds.campaigns.list",
  "marketing.metaAds.connection.status.get",
  "marketing.metaAds.conversions.backfillRuns.create",
  "marketing.metaAds.conversions.backfillStatus.get",
  "marketing.metaAds.conversionSettings.get",
  "marketing.metaAds.conversionSettings.update",
  "marketing.metaAds.conversionTracking.status.get",
  "marketing.metaAds.creatives.create",
  "marketing.metaAds.creativeSignals.list",
  "marketing.metaAds.pages.list",
  "marketing.metaAds.performance.get",
  "marketing.metaAds.pixels.list",
  "marketing.metaAds.resourceStatus.update",
  "marketing.openaiAds.adGroups.create",
  "marketing.openaiAds.adGroups.get",
  "marketing.openaiAds.adGroups.list",
  "marketing.openaiAds.adGroups.update",
  "marketing.openaiAds.ads.create",
  "marketing.openaiAds.ads.get",
  "marketing.openaiAds.ads.list",
  "marketing.openaiAds.ads.preview.get",
  "marketing.openaiAds.ads.update",
  "marketing.openaiAds.campaigns.create",
  "marketing.openaiAds.campaigns.get",
  "marketing.openaiAds.campaigns.list",
  "marketing.openaiAds.campaigns.update",
  "marketing.openaiAds.connection.get",
  "marketing.openaiAds.conversions.retries.create",
  "marketing.openaiAds.conversions.testEvents.create",
  "marketing.openaiAds.images.create",
  "marketing.openaiAds.insights.list",
  "marketing.openaiAds.performance.get",
  "marketing.openaiAds.resourceStatus.update",
  "marketing.performance.history.get",
  "marketing.targets.create",
  "marketing.targets.delete",
  "marketing.targets.get",
  "marketing.targets.list",
  "marketing.targets.update",
  "marketing.tiktokAds.accounts.list",
  "marketing.tiktokAds.adGroupBid.update",
  "marketing.tiktokAds.adGroupBudget.update",
  "marketing.tiktokAds.adGroups.create",
  "marketing.tiktokAds.adGroups.get",
  "marketing.tiktokAds.adGroups.list",
  "marketing.tiktokAds.adGroups.update",
  "marketing.tiktokAds.ads.create",
  "marketing.tiktokAds.ads.get",
  "marketing.tiktokAds.ads.list",
  "marketing.tiktokAds.ads.update",
  "marketing.tiktokAds.assets.create",
  "marketing.tiktokAds.audiences.list",
  "marketing.tiktokAds.campaignBudget.update",
  "marketing.tiktokAds.campaigns.create",
  "marketing.tiktokAds.campaigns.get",
  "marketing.tiktokAds.campaigns.list",
  "marketing.tiktokAds.campaigns.update",
  "marketing.tiktokAds.connection.status.get",
  "marketing.tiktokAds.conversions.backfillRuns.create",
  "marketing.tiktokAds.conversions.backfillStatus.get",
  "marketing.tiktokAds.conversions.testEvents.create",
  "marketing.tiktokAds.creativeSignals.list",
  "marketing.tiktokAds.identities.list",
  "marketing.tiktokAds.leadForms.list",
  "marketing.tiktokAds.leadImports.create",
  "marketing.tiktokAds.lookalikes.create",
  "marketing.tiktokAds.music.list",
  "marketing.tiktokAds.performance.get",
  "marketing.tiktokAds.pixels.list",
  "marketing.tiktokAds.resource.delete",
  "marketing.tiktokAds.resourceStatus.update",
  "marketing.tiktokAds.segmentAudiences.create",
  "marketing.tiktokAds.sparkPostAuthorizations.create",
  "marketing.tiktokAds.sparkPosts.list",
  "marketing.tiktokAds.targeting.interests.list",
  "marketing.tiktokAds.targeting.languages.list",
  "marketing.tiktokAds.targeting.locations.list",
] as const satisfies readonly MarketingOperationId[];

export const marketingOperationMetadata: Readonly<Record<MarketingOperationId, PublicApiOperationMetadata>> = {
  "marketing.ads.clickTaggingApplications.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingAdsClickTaggingApplicationsCreate",
    contractUri: "moreflow://operations/marketing.ads.clickTaggingApplications.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.ads.clickTaggingApplications.create/output-schema",
    get errors() {
      return declaredErrors("marketing.ads.clickTaggingApplications.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,841,842,843,844,845,846]);
    }
  },
  "marketing.ads.clickTaggingProposal.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingAdsClickTaggingProposalGet",
    contractUri: "moreflow://operations/marketing.ads.clickTaggingProposal.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.ads.clickTaggingProposal.get/output-schema",
    get errors() {
      return declaredErrors("marketing.ads.clickTaggingProposal.get", [22,25,16,0,2,3,4,7,8,9,10,11,842,843,844,845,846]);
    }
  },
  "marketing.ads.creative.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingAdsCreativeGet",
    contractUri: "moreflow://operations/marketing.ads.creative.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.ads.creative.get/output-schema",
    get errors() {
      return declaredErrors("marketing.ads.creative.get", [22,25,16,0,2,3,4,7,8,9,10,11,847]);
    }
  },
  "marketing.ads.finalUrlApplications.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingAdsFinalUrlApplicationsCreate",
    contractUri: "moreflow://operations/marketing.ads.finalUrlApplications.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.ads.finalUrlApplications.create/output-schema",
    get errors() {
      return declaredErrors("marketing.ads.finalUrlApplications.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,848]);
    }
  },
  "marketing.ads.finalUrlProposal.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingAdsFinalUrlProposalGet",
    contractUri: "moreflow://operations/marketing.ads.finalUrlProposal.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.ads.finalUrlProposal.get/output-schema",
    get errors() {
      return declaredErrors("marketing.ads.finalUrlProposal.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.ads.recommendationApplications.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingAdsRecommendationApplicationsCreate",
    contractUri: "moreflow://operations/marketing.ads.recommendationApplications.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.ads.recommendationApplications.create/output-schema",
    get errors() {
      return declaredErrors("marketing.ads.recommendationApplications.create", [22,25,16,0,1,2,3,4,6,7,8,9,10,11,849]);
    }
  },
  "marketing.ads.recommendationCoverage.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingAdsRecommendationCoverageGet",
    contractUri: "moreflow://operations/marketing.ads.recommendationCoverage.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.ads.recommendationCoverage.get/output-schema",
    get errors() {
      return declaredErrors("marketing.ads.recommendationCoverage.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.ads.recommendations.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingAdsRecommendationsList",
    contractUri: "moreflow://operations/marketing.ads.recommendations.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.ads.recommendations.list/output-schema",
    get errors() {
      return declaredErrors("marketing.ads.recommendations.list", [22,25,16,0,2,3,4,7,8,9,10,11,850]);
    }
  },
  "marketing.attribution.adOutcomes.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingAttributionAdOutcomesList",
    contractUri: "moreflow://operations/marketing.attribution.adOutcomes.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.attribution.adOutcomes.list/output-schema",
    get errors() {
      return declaredErrors("marketing.attribution.adOutcomes.list", [22,25,16,0,2,3,4,7,8,9,10,11,851]);
    }
  },
  "marketing.attribution.adsCrmReconciliation.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingAttributionAdsCrmReconciliationGet",
    contractUri: "moreflow://operations/marketing.attribution.adsCrmReconciliation.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.attribution.adsCrmReconciliation.get/output-schema",
    get errors() {
      return declaredErrors("marketing.attribution.adsCrmReconciliation.get", [22,25,16,0,2,3,4,7,8,9,10,11,852,853,854,855,856,857,858,859,860,861,862]);
    }
  },
  "marketing.businessContext.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingBusinessContextGet",
    contractUri: "moreflow://operations/marketing.businessContext.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.businessContext.get/output-schema",
    get errors() {
      return declaredErrors("marketing.businessContext.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.businessContext.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingBusinessContextUpdate",
    contractUri: "moreflow://operations/marketing.businessContext.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.businessContext.update/output-schema",
    get errors() {
      return declaredErrors("marketing.businessContext.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,863,864]);
    }
  },
  "marketing.businessContext.websiteDraft.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingBusinessContextWebsiteDraftCreate",
    contractUri: "moreflow://operations/marketing.businessContext.websiteDraft.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.businessContext.websiteDraft.create/output-schema",
    get errors() {
      return declaredErrors("marketing.businessContext.websiteDraft.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,865,866]);
    }
  },
  "marketing.experiments.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingExperimentsCreate",
    contractUri: "moreflow://operations/marketing.experiments.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.experiments.create/output-schema",
    get errors() {
      return declaredErrors("marketing.experiments.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,867,868,869]);
    }
  },
  "marketing.experiments.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingExperimentsGet",
    contractUri: "moreflow://operations/marketing.experiments.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.experiments.get/output-schema",
    get errors() {
      return declaredErrors("marketing.experiments.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.experiments.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingExperimentsList",
    contractUri: "moreflow://operations/marketing.experiments.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.experiments.list/output-schema",
    get errors() {
      return declaredErrors("marketing.experiments.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "marketing.experiments.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingExperimentsUpdate",
    contractUri: "moreflow://operations/marketing.experiments.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.experiments.update/output-schema",
    get errors() {
      return declaredErrors("marketing.experiments.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,870,871]);
    }
  },
  "marketing.googleAds.accounts.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingGoogleAdsAccountsList",
    contractUri: "moreflow://operations/marketing.googleAds.accounts.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.accounts.list/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.accounts.list", [22,25,16,0,2,3,4,7,8,9,10,11,872,873,874,17]);
    }
  },
  "marketing.googleAds.adGroups.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsAdGroupsCreate",
    contractUri: "moreflow://operations/marketing.googleAds.adGroups.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.adGroups.create/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.adGroups.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877]);
    }
  },
  "marketing.googleAds.adGroups.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingGoogleAdsAdGroupsList",
    contractUri: "moreflow://operations/marketing.googleAds.adGroups.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.adGroups.list/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.adGroups.list", [22,25,16,0,2,3,4,7,8,9,10,11,872,873,875,876,877,878]);
    }
  },
  "marketing.googleAds.ads.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingGoogleAdsAdsGet",
    contractUri: "moreflow://operations/marketing.googleAds.ads.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.ads.get/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.ads.get", [22,25,16,0,2,3,4,7,8,9,10,11,872,873,875,876,877]);
    }
  },
  "marketing.googleAds.ads.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingGoogleAdsAdsList",
    contractUri: "moreflow://operations/marketing.googleAds.ads.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.ads.list/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.ads.list", [22,25,16,0,2,3,4,7,8,9,10,11,879,872,873,875,876,877]);
    }
  },
  "marketing.googleAds.bidAdjustments.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsBidAdjustmentsUpdate",
    contractUri: "moreflow://operations/marketing.googleAds.bidAdjustments.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.bidAdjustments.update/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.bidAdjustments.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877]);
    }
  },
  "marketing.googleAds.campaignBiddingTarget.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsCampaignBiddingTargetUpdate",
    contractUri: "moreflow://operations/marketing.googleAds.campaignBiddingTarget.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.campaignBiddingTarget.update/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.campaignBiddingTarget.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877,880,881]);
    }
  },
  "marketing.googleAds.campaignBudget.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsCampaignBudgetUpdate",
    contractUri: "moreflow://operations/marketing.googleAds.campaignBudget.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.campaignBudget.update/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.campaignBudget.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877,882]);
    }
  },
  "marketing.googleAds.campaigns.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsCampaignsCreate",
    contractUri: "moreflow://operations/marketing.googleAds.campaigns.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.campaigns.create/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.campaigns.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877,883]);
    }
  },
  "marketing.googleAds.campaigns.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingGoogleAdsCampaignsList",
    contractUri: "moreflow://operations/marketing.googleAds.campaigns.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.campaigns.list/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.campaigns.list", [22,25,16,0,2,3,4,7,8,9,10,11,872,873,875,876,877,879]);
    }
  },
  "marketing.googleAds.connection.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingGoogleAdsConnectionStatusGet",
    contractUri: "moreflow://operations/marketing.googleAds.connection.status.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.connection.status.get/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.connection.status.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.googleAds.diagnosis.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingGoogleAdsDiagnosisGet",
    contractUri: "moreflow://operations/marketing.googleAds.diagnosis.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.diagnosis.get/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.diagnosis.get", [22,25,16,0,2,3,4,7,8,9,10,11,872,873,875,876,877]);
    }
  },
  "marketing.googleAds.keywords.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsKeywordsCreate",
    contractUri: "moreflow://operations/marketing.googleAds.keywords.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.keywords.create/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.keywords.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877]);
    }
  },
  "marketing.googleAds.keywords.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingGoogleAdsKeywordsList",
    contractUri: "moreflow://operations/marketing.googleAds.keywords.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.keywords.list/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.keywords.list", [22,25,16,0,2,3,4,7,8,9,10,11,872,873,875,876,877,878]);
    }
  },
  "marketing.googleAds.negativeKeywords.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsNegativeKeywordsCreate",
    contractUri: "moreflow://operations/marketing.googleAds.negativeKeywords.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.negativeKeywords.create/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.negativeKeywords.create", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877,884]);
    }
  },
  "marketing.googleAds.negativeKeywords.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsNegativeKeywordsDelete",
    contractUri: "moreflow://operations/marketing.googleAds.negativeKeywords.delete/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.negativeKeywords.delete/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.negativeKeywords.delete", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877,885]);
    }
  },
  "marketing.googleAds.performance.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingGoogleAdsPerformanceGet",
    contractUri: "moreflow://operations/marketing.googleAds.performance.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.performance.get/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.performance.get", [22,25,16,0,2,3,4,7,8,9,10,11,872,873,875,876,877]);
    }
  },
  "marketing.googleAds.resourceStatus.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsResourceStatusUpdate",
    contractUri: "moreflow://operations/marketing.googleAds.resourceStatus.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.resourceStatus.update/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.resourceStatus.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877,886]);
    }
  },
  "marketing.googleAds.responsiveSearchAds.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsResponsiveSearchAdsCreate",
    contractUri: "moreflow://operations/marketing.googleAds.responsiveSearchAds.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.responsiveSearchAds.create/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.responsiveSearchAds.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877]);
    }
  },
  "marketing.googleAds.responsiveSearchAds.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingGoogleAdsResponsiveSearchAdsUpdate",
    contractUri: "moreflow://operations/marketing.googleAds.responsiveSearchAds.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.responsiveSearchAds.update/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.responsiveSearchAds.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,872,873,875,876,877]);
    }
  },
  "marketing.googleAds.searchTerms.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingGoogleAdsSearchTermsList",
    contractUri: "moreflow://operations/marketing.googleAds.searchTerms.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.googleAds.searchTerms.list/output-schema",
    get errors() {
      return declaredErrors("marketing.googleAds.searchTerms.list", [22,25,16,0,2,3,4,7,8,9,10,11,872,873,875,876,877,878]);
    }
  },
  "marketing.metaAds.accounts.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingMetaAdsAccountsList",
    contractUri: "moreflow://operations/marketing.metaAds.accounts.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.accounts.list/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.accounts.list", [22,25,16,0,2,3,4,7,8,9,10,11,887,888,889,17]);
    }
  },
  "marketing.metaAds.ads.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsAdsCreate",
    contractUri: "moreflow://operations/marketing.metaAds.ads.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.ads.create/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.ads.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890]);
    }
  },
  "marketing.metaAds.ads.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingMetaAdsAdsGet",
    contractUri: "moreflow://operations/marketing.metaAds.ads.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.ads.get/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.ads.get", [22,25,16,0,2,3,4,7,8,9,10,11,887,888,890,891]);
    }
  },
  "marketing.metaAds.ads.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingMetaAdsAdsList",
    contractUri: "moreflow://operations/marketing.metaAds.ads.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.ads.list/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.ads.list", [22,25,16,0,2,3,4,7,8,9,10,11,879,887,888,890,891]);
    }
  },
  "marketing.metaAds.ads.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsAdsUpdate",
    contractUri: "moreflow://operations/marketing.metaAds.ads.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.ads.update/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.ads.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890,892,893,894,895]);
    }
  },
  "marketing.metaAds.adSetBid.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsAdSetBidUpdate",
    contractUri: "moreflow://operations/marketing.metaAds.adSetBid.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.adSetBid.update/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.adSetBid.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890]);
    }
  },
  "marketing.metaAds.adSetBudget.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsAdSetBudgetUpdate",
    contractUri: "moreflow://operations/marketing.metaAds.adSetBudget.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.adSetBudget.update/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.adSetBudget.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890]);
    }
  },
  "marketing.metaAds.adSets.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsAdSetsCreate",
    contractUri: "moreflow://operations/marketing.metaAds.adSets.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.adSets.create/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.adSets.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890,896,897,898]);
    }
  },
  "marketing.metaAds.adSets.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingMetaAdsAdSetsList",
    contractUri: "moreflow://operations/marketing.metaAds.adSets.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.adSets.list/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.adSets.list", [22,25,16,0,2,3,4,7,8,9,10,11,887,888,890,879]);
    }
  },
  "marketing.metaAds.adSets.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsAdSetsUpdate",
    contractUri: "moreflow://operations/marketing.metaAds.adSets.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.adSets.update/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.adSets.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890,899]);
    }
  },
  "marketing.metaAds.assets.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsAssetsCreate",
    contractUri: "moreflow://operations/marketing.metaAds.assets.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.assets.create/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.assets.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890,900,901]);
    }
  },
  "marketing.metaAds.campaigns.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsCampaignsCreate",
    contractUri: "moreflow://operations/marketing.metaAds.campaigns.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.campaigns.create/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.campaigns.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890]);
    }
  },
  "marketing.metaAds.campaigns.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingMetaAdsCampaignsList",
    contractUri: "moreflow://operations/marketing.metaAds.campaigns.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.campaigns.list/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.campaigns.list", [22,25,16,0,2,3,4,7,8,9,10,11,887,888,890,879]);
    }
  },
  "marketing.metaAds.connection.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingMetaAdsConnectionStatusGet",
    contractUri: "moreflow://operations/marketing.metaAds.connection.status.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.connection.status.get/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.connection.status.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.metaAds.conversions.backfillRuns.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsConversionsBackfillRunsCreate",
    contractUri: "moreflow://operations/marketing.metaAds.conversions.backfillRuns.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.conversions.backfillRuns.create/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.conversions.backfillRuns.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,902]);
    }
  },
  "marketing.metaAds.conversions.backfillStatus.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingMetaAdsConversionsBackfillStatusGet",
    contractUri: "moreflow://operations/marketing.metaAds.conversions.backfillStatus.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.conversions.backfillStatus.get/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.conversions.backfillStatus.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.metaAds.conversionSettings.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingMetaAdsConversionSettingsGet",
    contractUri: "moreflow://operations/marketing.metaAds.conversionSettings.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.conversionSettings.get/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.conversionSettings.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.metaAds.conversionSettings.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsConversionSettingsUpdate",
    contractUri: "moreflow://operations/marketing.metaAds.conversionSettings.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.conversionSettings.update/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.conversionSettings.update", [22,25,16,0,2,3,4,5,6,7,8,9,10,11,887,888,903]);
    }
  },
  "marketing.metaAds.conversionTracking.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingMetaAdsConversionTrackingStatusGet",
    contractUri: "moreflow://operations/marketing.metaAds.conversionTracking.status.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.conversionTracking.status.get/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.conversionTracking.status.get", [22,25,16,0,2,3,4,7,8,9,10,11,887,888]);
    }
  },
  "marketing.metaAds.creatives.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsCreativesCreate",
    contractUri: "moreflow://operations/marketing.metaAds.creatives.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.creatives.create/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.creatives.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890,892,893]);
    }
  },
  "marketing.metaAds.creativeSignals.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingMetaAdsCreativeSignalsList",
    contractUri: "moreflow://operations/marketing.metaAds.creativeSignals.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.creativeSignals.list/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.creativeSignals.list", [22,25,16,0,2,3,4,7,8,9,10,11,887,888,890,879]);
    }
  },
  "marketing.metaAds.pages.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingMetaAdsPagesList",
    contractUri: "moreflow://operations/marketing.metaAds.pages.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.pages.list/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.pages.list", [22,25,16,0,2,3,4,7,8,9,10,11,17,887,888,890,904]);
    }
  },
  "marketing.metaAds.performance.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingMetaAdsPerformanceGet",
    contractUri: "moreflow://operations/marketing.metaAds.performance.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.performance.get/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.performance.get", [22,25,16,0,2,3,4,7,8,9,10,11,887,888,890]);
    }
  },
  "marketing.metaAds.pixels.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingMetaAdsPixelsList",
    contractUri: "moreflow://operations/marketing.metaAds.pixels.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.pixels.list/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.pixels.list", [22,25,16,0,2,3,4,7,8,9,10,11,887,888,905,17]);
    }
  },
  "marketing.metaAds.resourceStatus.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingMetaAdsResourceStatusUpdate",
    contractUri: "moreflow://operations/marketing.metaAds.resourceStatus.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.metaAds.resourceStatus.update/output-schema",
    get errors() {
      return declaredErrors("marketing.metaAds.resourceStatus.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,887,888,890]);
    }
  },
  "marketing.openaiAds.adGroups.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsAdGroupsCreate",
    contractUri: "moreflow://operations/marketing.openaiAds.adGroups.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.adGroups.create/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.adGroups.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,907,908,909,910,911,912,913,914]);
    }
  },
  "marketing.openaiAds.adGroups.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingOpenaiAdsAdGroupsGet",
    contractUri: "moreflow://operations/marketing.openaiAds.adGroups.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.adGroups.get/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.adGroups.get", [22,16,0,2,3,4,7,8,9,10,11,915,907,908,916,913,914]);
    }
  },
  "marketing.openaiAds.adGroups.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingOpenaiAdsAdGroupsList",
    contractUri: "moreflow://operations/marketing.openaiAds.adGroups.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.adGroups.list/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.adGroups.list", [22,16,0,2,3,4,7,8,9,10,11,915,907,908,916,913,914,585]);
    }
  },
  "marketing.openaiAds.adGroups.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsAdGroupsUpdate",
    contractUri: "moreflow://operations/marketing.openaiAds.adGroups.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.adGroups.update/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.adGroups.update", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,907,908,909,910,911,912,913,914]);
    }
  },
  "marketing.openaiAds.ads.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsAdsCreate",
    contractUri: "moreflow://operations/marketing.openaiAds.ads.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.ads.create/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.ads.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,907,908,917,918,919,920,921,912,913,914]);
    }
  },
  "marketing.openaiAds.ads.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingOpenaiAdsAdsGet",
    contractUri: "moreflow://operations/marketing.openaiAds.ads.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.ads.get/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.ads.get", [22,16,0,2,3,4,7,8,9,10,11,915,907,908,916,913,914]);
    }
  },
  "marketing.openaiAds.ads.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingOpenaiAdsAdsList",
    contractUri: "moreflow://operations/marketing.openaiAds.ads.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.ads.list/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.ads.list", [22,16,0,2,3,4,7,8,9,10,11,915,907,908,916,913,914,922]);
    }
  },
  "marketing.openaiAds.ads.preview.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingOpenaiAdsAdsPreviewGet",
    contractUri: "moreflow://operations/marketing.openaiAds.ads.preview.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.ads.preview.get/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.ads.preview.get", [22,16,0,2,3,4,7,8,9,10,11,915,907,908,916,913,914]);
    }
  },
  "marketing.openaiAds.ads.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsAdsUpdate",
    contractUri: "moreflow://operations/marketing.openaiAds.ads.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.ads.update/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.ads.update", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,907,908,917,918,919,920,921,912,913,914]);
    }
  },
  "marketing.openaiAds.campaigns.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsCampaignsCreate",
    contractUri: "moreflow://operations/marketing.openaiAds.campaigns.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.campaigns.create/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.campaigns.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,907,908,909,923,924,925,912,913,914]);
    }
  },
  "marketing.openaiAds.campaigns.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingOpenaiAdsCampaignsGet",
    contractUri: "moreflow://operations/marketing.openaiAds.campaigns.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.campaigns.get/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.campaigns.get", [22,16,0,2,3,4,7,8,9,10,11,915,907,908,916,913,914]);
    }
  },
  "marketing.openaiAds.campaigns.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingOpenaiAdsCampaignsList",
    contractUri: "moreflow://operations/marketing.openaiAds.campaigns.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.campaigns.list/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.campaigns.list", [22,16,0,2,3,4,7,8,9,10,11,915,907,908,916,913,914,17]);
    }
  },
  "marketing.openaiAds.campaigns.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsCampaignsUpdate",
    contractUri: "moreflow://operations/marketing.openaiAds.campaigns.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.campaigns.update/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.campaigns.update", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,907,908,909,923,924,925,912,913,914]);
    }
  },
  "marketing.openaiAds.connection.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingOpenaiAdsConnectionGet",
    contractUri: "moreflow://operations/marketing.openaiAds.connection.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.connection.get/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.connection.get", [22,16,0,2,3,4,7,8,9,10,11,915]);
    }
  },
  "marketing.openaiAds.conversions.retries.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsConversionsRetriesCreate",
    contractUri: "moreflow://operations/marketing.openaiAds.conversions.retries.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.conversions.retries.create/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.conversions.retries.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,926,927]);
    }
  },
  "marketing.openaiAds.conversions.testEvents.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsConversionsTestEventsCreate",
    contractUri: "moreflow://operations/marketing.openaiAds.conversions.testEvents.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.conversions.testEvents.create/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.conversions.testEvents.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,926,928]);
    }
  },
  "marketing.openaiAds.images.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsImagesCreate",
    contractUri: "moreflow://operations/marketing.openaiAds.images.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.images.create/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.images.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,907,908,917,918,919,920,921,912,913,914]);
    }
  },
  "marketing.openaiAds.insights.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingOpenaiAdsInsightsList",
    contractUri: "moreflow://operations/marketing.openaiAds.insights.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.insights.list/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.insights.list", [22,0,2,3,4,7,8,9,10,11,915,929,907,908,930,931,879]);
    }
  },
  "marketing.openaiAds.performance.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingOpenaiAdsPerformanceGet",
    contractUri: "moreflow://operations/marketing.openaiAds.performance.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.performance.get/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.performance.get", [22,0,2,3,4,7,8,9,10,11,915,929,907,908,930,931]);
    }
  },
  "marketing.openaiAds.resourceStatus.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingOpenaiAdsResourceStatusUpdate",
    contractUri: "moreflow://operations/marketing.openaiAds.resourceStatus.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.openaiAds.resourceStatus.update/output-schema",
    get errors() {
      return declaredErrors("marketing.openaiAds.resourceStatus.update", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,907,908,916,932,913,914]);
    }
  },
  "marketing.performance.history.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingPerformanceHistoryGet",
    contractUri: "moreflow://operations/marketing.performance.history.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.performance.history.get/output-schema",
    get errors() {
      return declaredErrors("marketing.performance.history.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.targets.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTargetsCreate",
    contractUri: "moreflow://operations/marketing.targets.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.targets.create/output-schema",
    get errors() {
      return declaredErrors("marketing.targets.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,933]);
    }
  },
  "marketing.targets.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTargetsDelete",
    contractUri: "moreflow://operations/marketing.targets.delete/contract",
    outputSchemaUri: "moreflow://operations/marketing.targets.delete/output-schema",
    get errors() {
      return declaredErrors("marketing.targets.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,934]);
    }
  },
  "marketing.targets.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingTargetsGet",
    contractUri: "moreflow://operations/marketing.targets.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.targets.get/output-schema",
    get errors() {
      return declaredErrors("marketing.targets.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "marketing.targets.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTargetsList",
    contractUri: "moreflow://operations/marketing.targets.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.targets.list/output-schema",
    get errors() {
      return declaredErrors("marketing.targets.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "marketing.targets.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTargetsUpdate",
    contractUri: "moreflow://operations/marketing.targets.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.targets.update/output-schema",
    get errors() {
      return declaredErrors("marketing.targets.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,935]);
    }
  },
  "marketing.tiktokAds.accounts.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsAccountsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.accounts.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.accounts.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.accounts.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,940,17]);
    }
  },
  "marketing.tiktokAds.adGroupBid.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsAdGroupBidUpdate",
    contractUri: "moreflow://operations/marketing.tiktokAds.adGroupBid.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.adGroupBid.update/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.adGroupBid.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,942,943,944,945,946,947,948,939]);
    }
  },
  "marketing.tiktokAds.adGroupBudget.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsAdGroupBudgetUpdate",
    contractUri: "moreflow://operations/marketing.tiktokAds.adGroupBudget.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.adGroupBudget.update/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.adGroupBudget.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,942,949,939]);
    }
  },
  "marketing.tiktokAds.adGroups.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsAdGroupsCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.adGroups.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.adGroups.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.adGroups.create", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,950,951,952,953,954,955,956,957,958,959,960,961,944,962,963,964,965,966,939]);
    }
  },
  "marketing.tiktokAds.adGroups.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingTiktokAdsAdGroupsGet",
    contractUri: "moreflow://operations/marketing.tiktokAds.adGroups.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.adGroups.get/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.adGroups.get", [22,16,2,3,4,7,8,9,10,11,936,937,938,939,967,968]);
    }
  },
  "marketing.tiktokAds.adGroups.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsAdGroupsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.adGroups.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.adGroups.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.adGroups.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,879]);
    }
  },
  "marketing.tiktokAds.adGroups.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsAdGroupsUpdate",
    contractUri: "moreflow://operations/marketing.tiktokAds.adGroups.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.adGroups.update/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.adGroups.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,942,951,969,970,957,971,964,965,966,939]);
    }
  },
  "marketing.tiktokAds.ads.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsAdsCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.ads.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.ads.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.ads.create", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,972,973,951,974,975,976,977,939]);
    }
  },
  "marketing.tiktokAds.ads.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingTiktokAdsAdsGet",
    contractUri: "moreflow://operations/marketing.tiktokAds.ads.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.ads.get/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.ads.get", [22,16,2,3,4,7,8,9,10,11,936,937,938,939,967,968]);
    }
  },
  "marketing.tiktokAds.ads.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsAdsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.ads.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.ads.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.ads.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,879]);
    }
  },
  "marketing.tiktokAds.ads.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsAdsUpdate",
    contractUri: "moreflow://operations/marketing.tiktokAds.ads.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.ads.update/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.ads.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,978,951,979,980,981,982,976,977,983,939]);
    }
  },
  "marketing.tiktokAds.assets.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsAssetsCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.assets.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.assets.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.assets.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,937,938,984,900,985,986]);
    }
  },
  "marketing.tiktokAds.audiences.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsAudiencesList",
    contractUri: "moreflow://operations/marketing.tiktokAds.audiences.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.audiences.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.audiences.list", [22,16,0,2,3,4,7,8,9,10,11,17,936,937,938,987,988,939]);
    }
  },
  "marketing.tiktokAds.campaignBudget.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsCampaignBudgetUpdate",
    contractUri: "moreflow://operations/marketing.tiktokAds.campaignBudget.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.campaignBudget.update/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.campaignBudget.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,989,990,991,992,939]);
    }
  },
  "marketing.tiktokAds.campaigns.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsCampaignsCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.campaigns.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.campaigns.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.campaigns.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,941,939]);
    }
  },
  "marketing.tiktokAds.campaigns.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingTiktokAdsCampaignsGet",
    contractUri: "moreflow://operations/marketing.tiktokAds.campaigns.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.campaigns.get/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.campaigns.get", [22,16,2,3,4,7,8,9,10,11,936,937,938,939,967,968]);
    }
  },
  "marketing.tiktokAds.campaigns.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsCampaignsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.campaigns.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.campaigns.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.campaigns.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,879]);
    }
  },
  "marketing.tiktokAds.campaigns.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsCampaignsUpdate",
    contractUri: "moreflow://operations/marketing.tiktokAds.campaigns.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.campaigns.update/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.campaigns.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,989,990,939]);
    }
  },
  "marketing.tiktokAds.connection.status.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingTiktokAdsConnectionStatusGet",
    contractUri: "moreflow://operations/marketing.tiktokAds.connection.status.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.connection.status.get/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.connection.status.get", [22,16,0,2,3,4,7,8,9,10,11,936]);
    }
  },
  "marketing.tiktokAds.conversions.backfillRuns.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsConversionsBackfillRunsCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.conversions.backfillRuns.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.conversions.backfillRuns.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.conversions.backfillRuns.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,936,993,994]);
    }
  },
  "marketing.tiktokAds.conversions.backfillStatus.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingTiktokAdsConversionsBackfillStatusGet",
    contractUri: "moreflow://operations/marketing.tiktokAds.conversions.backfillStatus.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.conversions.backfillStatus.get/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.conversions.backfillStatus.get", [22,16,0,2,3,4,7,8,9,10,11,936]);
    }
  },
  "marketing.tiktokAds.conversions.testEvents.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsConversionsTestEventsCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.conversions.testEvents.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.conversions.testEvents.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.conversions.testEvents.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,936,993,995,996,939]);
    }
  },
  "marketing.tiktokAds.creativeSignals.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsCreativeSignalsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.creativeSignals.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.creativeSignals.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.creativeSignals.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,879]);
    }
  },
  "marketing.tiktokAds.identities.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsIdentitiesList",
    contractUri: "moreflow://operations/marketing.tiktokAds.identities.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.identities.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.identities.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,17]);
    }
  },
  "marketing.tiktokAds.leadForms.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsLeadFormsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.leadForms.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.leadForms.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.leadForms.list", [22,16,0,2,3,4,7,8,9,10,11,17,936,937,938,997,939]);
    }
  },
  "marketing.tiktokAds.leadImports.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsLeadImportsCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.leadImports.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.leadImports.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.leadImports.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,941,998]);
    }
  },
  "marketing.tiktokAds.lookalikes.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsLookalikesCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.lookalikes.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.lookalikes.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.lookalikes.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,941,999,1000,1001,939]);
    }
  },
  "marketing.tiktokAds.music.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsMusicList",
    contractUri: "moreflow://operations/marketing.tiktokAds.music.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.music.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.music.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,1002,1003,1004,1005,939,656]);
    }
  },
  "marketing.tiktokAds.performance.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "marketingTiktokAdsPerformanceGet",
    contractUri: "moreflow://operations/marketing.tiktokAds.performance.get/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.performance.get/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.performance.get", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939]);
    }
  },
  "marketing.tiktokAds.pixels.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsPixelsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.pixels.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.pixels.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.pixels.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,17]);
    }
  },
  "marketing.tiktokAds.resource.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsResourceDelete",
    contractUri: "moreflow://operations/marketing.tiktokAds.resource.delete/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.resource.delete/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.resource.delete", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,1006,951,939]);
    }
  },
  "marketing.tiktokAds.resourceStatus.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsResourceStatusUpdate",
    contractUri: "moreflow://operations/marketing.tiktokAds.resourceStatus.update/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.resourceStatus.update/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.resourceStatus.update", [22,16,1,2,3,4,5,6,7,8,9,10,11,906,941,1006,939]);
    }
  },
  "marketing.tiktokAds.segmentAudiences.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsSegmentAudiencesCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.segmentAudiences.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.segmentAudiences.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.segmentAudiences.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,906,941,1007,1008,1009,939]);
    }
  },
  "marketing.tiktokAds.sparkPostAuthorizations.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "marketingTiktokAdsSparkPostAuthorizationsCreate",
    contractUri: "moreflow://operations/marketing.tiktokAds.sparkPostAuthorizations.create/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.sparkPostAuthorizations.create/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.sparkPostAuthorizations.create", [22,16,0,1,2,3,4,5,6,7,8,9,10,11,1010,941,1011,1012,1013,1014,939]);
    }
  },
  "marketing.tiktokAds.sparkPosts.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsSparkPostsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.sparkPosts.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.sparkPosts.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.sparkPosts.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,1013,1011,1015,939,17]);
    }
  },
  "marketing.tiktokAds.targeting.interests.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsTargetingInterestsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.targeting.interests.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.targeting.interests.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.targeting.interests.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,1016,1017,17]);
    }
  },
  "marketing.tiktokAds.targeting.languages.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsTargetingLanguagesList",
    contractUri: "moreflow://operations/marketing.tiktokAds.targeting.languages.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.targeting.languages.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.targeting.languages.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,1016,1017,17]);
    }
  },
  "marketing.tiktokAds.targeting.locations.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "marketingTiktokAdsTargetingLocationsList",
    contractUri: "moreflow://operations/marketing.tiktokAds.targeting.locations.list/contract",
    outputSchemaUri: "moreflow://operations/marketing.tiktokAds.targeting.locations.list/output-schema",
    get errors() {
      return declaredErrors("marketing.tiktokAds.targeting.locations.list", [22,16,0,2,3,4,7,8,9,10,11,936,937,938,939,1016,1017,656]);
    }
  },
};

/** `client.marketing` and `createMarketingClient()`: methods named without the `marketing` prefix. */
export interface MarketingModuleClient {
  /**
   * Create marketing ads click tagging application.
   *
   * Writes proposedFinalUrlSuffix, exactly as given, as the final URL suffix of the selected Google
   * Ads account; it applies to every ad without its own suffix. Refused with INVALID_STATE when the
   * live suffix is no longer currentFinalUrlSuffix (propose again with
   * marketing.ads.clickTaggingProposal.get). Returns the previous suffix to change it back and the
   * audit event. Requires an owner or administrator and confirmation.
   *
   * Operation `marketing.ads.clickTaggingApplications.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: No Google Ads integration is connected for this account.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The Google Ads OAuth token is expired or revoked and
   *   must be reconnected. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for this
   *   integration. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the mutation because a resource with the same
   *   name already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: Google Ads returned an upstream error. Recovery: `operations.discovery.get`.
   *
   * @example Apply the proposed suffix
   * ```ts
   * await moreflow.marketing.adsClickTaggingApplicationsCreate({
   *   provider: "google_ads",
   *   currentFinalUrlSuffix: null,
   *   proposedFinalUrlSuffix: "utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={creative}"
   * });
   * ```
   *
   * @example Apply Google Ads click tagging suffix
   * ```ts
   * await moreflow.marketing.adsClickTaggingApplicationsCreate({
   *   provider: "google_ads",
   *   currentFinalUrlSuffix: null,
   *   proposedFinalUrlSuffix: "utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={creative}"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsClickTaggingApplicationsCreate(
    input: MarketingContractMap["marketing.ads.clickTaggingApplications.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.clickTaggingApplications.create"]['output']>;

  /**
   * Get marketing ads click tagging proposal.
   *
   * Proposes the tagging that makes every ad click land with utm_source, utm_medium, utm_campaign
   * and utm_content (the ad id). Google Ads: the account final URL suffix, extended by the missing
   * tags with ValueTrack {campaignid} and {creative}; UTMs already in the suffix are kept. Meta and
   * TikTok have no account-level setting: their proposals show the per-ad tags (Meta url_tags with
   * {{ad.id}} and {{campaign.name}}, TikTok macros __CID__ and __CAMPAIGN_NAME__) that their ad
   * create and update operations already add, and are not applicable. Writes nothing; apply an
   * applicable proposal with marketing.ads.clickTaggingApplications.create, with the currentSetting
   * and proposedSetting shown to the person.
   *
   * Operation `marketing.ads.clickTaggingProposal.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: No Google Ads integration is connected for this account.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The Google Ads OAuth token is expired or revoked and
   *   must be reconnected. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for this
   *   integration. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the mutation because a resource with the same
   *   name already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: Google Ads returned an upstream error. Recovery: `operations.discovery.get`.
   *
   * @example Review click tagging
   * ```ts
   * await moreflow.marketing.adsClickTaggingProposalGet({});
   * ```
   *
   * @example Propose account-level click tagging
   * ```ts
   * await moreflow.marketing.adsClickTaggingProposalGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsClickTaggingProposalGet(
    input?: MarketingContractMap["marketing.ads.clickTaggingProposal.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.clickTaggingProposal.get"]['output']>;

  /**
   * Get marketing ads creative.
   *
   * Returns what the visitor saw: headlines, body texts, call to action and landing URL of one ad of
   * the tenant’s connected ad account, and for a Meta or TikTok video ad Studio made, the spoken
   * hook and transcript (videoSource says whether Studio had it). Google Ads needs adGroupId with
   * adId. An unknown ad fails with NOT_FOUND pointing at the provider’s ads list operation;
   * connection failures keep the provider read’s recovery. Read-only.
   *
   * Operation `marketing.ads.creative.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PROVIDER_ERROR`: The underlying ad provider read returned unreadable creative content.
   *   Recovery: `operations.discovery.get`.
   *
   * @example A TikTok ad
   * ```ts
   * await moreflow.marketing.adsCreativeGet({
   *   provider: "tiktok_ads",
   *   adId: "1798765432109876543"
   * });
   * ```
   *
   * @example A Google search ad
   * ```ts
   * await moreflow.marketing.adsCreativeGet({
   *   provider: "google_ads",
   *   adGroupId: "150932874411",
   *   adId: "698214537702"
   * });
   * ```
   *
   * @example Read TikTok ad creative content
   * ```ts
   * await moreflow.marketing.adsCreativeGet({
   *   provider: "tiktok_ads",
   *   adId: "1798765432109876543"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsCreativeGet(
    input: MarketingContractMap["marketing.ads.creative.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.creative.get"]['output']>;

  /**
   * Create marketing ads final URL application.
   *
   * Changes the final URL of one ad from currentFinalUrl to proposedFinalUrl, with the missing click
   * tags (utm_source, utm_medium, utm_campaign, utm_content = ad id) added and UTMs it already sets
   * kept. Refused with INVALID_STATE when the ad no longer has currentFinalUrl (propose again). The
   * change runs through the underlying provider ad update operation named in appliedOperationId
   * (TikTok landing page URL update, Google Ads responsive search ad final URL update with adGroupId
   * required, or Meta creative link copy with url_tags kept). The provider reviews the ad again and
   * the change is audited; the previous URL is returned to change it back. Requires an owner or
   * administrator and confirmation.
   *
   * Operation `marketing.ads.finalUrlApplications.create` (mutation, beta, contract v2).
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
   * @example Apply one approved change
   * ```ts
   * await moreflow.marketing.adsFinalUrlApplicationsCreate({
   *   provider: "tiktok_ads",
   *   adId: "1798765432109876599",
   *   currentFinalUrl: "https://www.nordlicht-consulting.example/steuerberatung",
   *   proposedFinalUrl: "https://www.nordlicht-consulting.example/steuerberatung-hamburg"
   * });
   * ```
   *
   * @example Apply approved ad final URL change
   * ```ts
   * await moreflow.marketing.adsFinalUrlApplicationsCreate({
   *   provider: "tiktok_ads",
   *   adId: "1798765432109876599",
   *   currentFinalUrl: "https://example.com/old",
   *   proposedFinalUrl: "https://example.com/new"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsFinalUrlApplicationsCreate(
    input: MarketingContractMap["marketing.ads.finalUrlApplications.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.finalUrlApplications.create"]['output']>;

  /**
   * Get marketing ads final URL proposal.
   *
   * Lists the TikTok, Google Ads (responsive search) and Meta ads whose final URL is exactly fromUrl
   * (scheme, host and path; the ad keeps its query string) and proposes toUrl instead. Writes
   * nothing. Each proposal says whether marketing.ads.finalUrlApplications.create can write it.
   * Apply each approved proposal with marketing.ads.finalUrlApplications.create, with the provider,
   * adId, adGroupId, currentFinalUrl and proposedFinalUrl shown to the person.
   *
   * Operation `marketing.ads.finalUrlProposal.get` (query, beta, contract v2).
   *
   * @example Point the ads of the old pricing page at the winner
   * ```ts
   * await moreflow.marketing.adsFinalUrlProposalGet({
   *   dateFrom: "2026-10-01",
   *   dateTo: "2026-11-01",
   *   fromUrl: "https://www.nordlicht-consulting.example/steuerberatung",
   *   toUrl: "https://www.nordlicht-consulting.example/steuerberatung-hamburg"
   * });
   * ```
   *
   * @example Propose ad final URL changes
   * ```ts
   * await moreflow.marketing.adsFinalUrlProposalGet({
   *   dateFrom: "2026-10-01",
   *   dateTo: "2026-11-01",
   *   fromUrl: "https://example.com/old",
   *   toUrl: "https://example.com/new"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsFinalUrlProposalGet(
    input: MarketingContractMap["marketing.ads.finalUrlProposal.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.finalUrlProposal.get"]['output']>;

  /**
   * Create marketing ads recommendation application.
   *
   * Re-derives the recommendation from live metrics and executes it. Refused with NOT_FOUND when
   * live metrics no longer produce that recommendation. The executed write returns the previous
   * value, so the change can be set back with the same underlying operation; spend incurred in
   * between is not recoverable.
   *
   * Operation `marketing.ads.recommendationApplications.create` (mutation, beta, contract v3).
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
   * @example Apply the budget recommendation for one ad set
   * ```ts
   * await moreflow.marketing.adsRecommendationApplicationsCreate({
   *   recommendationId: "meta_ads:ad_set:23851234567890123:INCREASE_BUDGET_PROFITABLE",
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @example Apply an ads budget recommendation
   * ```ts
   * await moreflow.marketing.adsRecommendationApplicationsCreate({
   *   recommendationId: "meta_ads:ad_set:23851234567890123:INCREASE_BUDGET_PROFITABLE",
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsRecommendationApplicationsCreate(
    input: MarketingContractMap["marketing.ads.recommendationApplications.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.recommendationApplications.create"]['output']>;

  /**
   * Get marketing ads recommendation coverage.
   *
   * Reads each requested provider for the same window as `marketing.ads.recommendations.list` (one
   * entry per provider) and reports it available, or unavailable with the failure code, message and
   * the recovery operation (for example reconnecting an expired connection). An empty recommendation
   * list with an unavailable provider means that provider was not analysed, not that it has nothing
   * to change.
   *
   * Operation `marketing.ads.recommendationCoverage.get` (query, beta, contract v1).
   *
   * @example Which ad accounts could be analysed this month?
   * ```ts
   * await moreflow.marketing.adsRecommendationCoverageGet({
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsRecommendationCoverageGet(
    input: MarketingContractMap["marketing.ads.recommendationCoverage.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.recommendationCoverage.get"]['output']>;

  /**
   * List marketing ads recommendations.
   *
   * Deterministic recommendations derived from live ad-set and campaign metrics. Google Ads
   * campaigns whose traffic lands on a variant of a website experiment also get
   * LANDING_VARIANT_LOSES_REVENUE or LANDING_VARIANT_LEADS_REVENUE (revenue per visitor per landing
   * variant; no action, canApply false). A provider that cannot be read (not connected, expired
   * connection) is left out rather than failing the list; `marketing.ads.recommendationCoverage.get`
   * reports which providers the list covers. Each actionable entry carries the exact change to make
   * and can be applied with `marketing.ads.recommendationApplications.create`; `capabilities.apply`
   * reports that applying is allowed. TikTok Ads entries change the daily ad-group budget, the
   * campaign budget under campaign budget optimization (lifetime budgets get no budget change), the
   * cost or bid cap, or pause the ad group; a TikTok finding without an automatic action (creative
   * fatigue) lists `nextOperations` for the detail read and the creative or targeting edit.
   *
   * Operation `marketing.ads.recommendations.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("marketing.ads.recommendations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.ads.recommendations.list`.
   *
   * @example What should I change in my ads this month?
   * ```ts
   * await moreflow.marketing.adsRecommendationsList({
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @example List ads recommendations
   * ```ts
   * await moreflow.marketing.adsRecommendationsList({
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  adsRecommendationsList(
    input: MarketingContractMap["marketing.ads.recommendations.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.recommendations.list"]['output']>;

  /**
   * List marketing attribution ad outcomes.
   *
   * For each group of ads (provider ad ids and/or utm_content tags of their landing URLs) returns
   * the touchpoint-ledger touches in the window (startDate to endDate, inclusive UTC days), the
   * distinct clients they belong to (attributed leads), and the deals credited to those touches:
   * created, won to date, open, and the won amount per currency. Ad leads from Meta Lead Ads and
   * TikTok Instant Forms carry their ad id; website leads count when the ad's landing URL carried
   * the utm_content tag. A touch that matches several groups counts in each. Read-only.
   *
   * Operation `marketing.attribution.adOutcomes.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("marketing.attribution.adOutcomes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.attribution.adOutcomes.list`.
   *
   * @example Leads and won deals of two Studio ad variants in October
   * ```ts
   * await moreflow.marketing.attributionAdOutcomesList({
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   groups: [
   *     {
   *       key: "variant-a",
   *       adIds: [
   *         "120210000000001"
   *       ],
   *       utmContents: [
   *         "mfv-5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d"
   *       ]
   *     },
   *     {
   *       key: "variant-b",
   *       adIds: [
   *         "1798765432109876543"
   *       ],
   *       utmContents: []
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  attributionAdOutcomesList(
    input: MarketingContractMap["marketing.attribution.adOutcomes.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.attribution.adOutcomes.list"]['output']>;

  /**
   * Get marketing attribution ads crm reconciliation.
   *
   * Answers whether ad-platform conversions arrive as CRM clients. For each connected channel
   * (google_ads, meta_ads, openai_ads for ChatGPT Ads) it returns the platform-reported conversions,
   * the CRM clients created in the window and attributed to the channel by click id (gclid, gbraid,
   * wbraid, fbclid, oppref), utm_source, client source field, or ad referrer, per-campaign rows with
   * matched CRM clients, and unmatched counts on both sides. ChatGPT Ads conversions cover full days
   * up to yesterday in the ad account time zone. Test and spam form submissions are excluded. Use
   * this instead of clients.list when asked whether Google, Meta or ChatGPT Ads conversions are
   * matched to CRM clients; clients.list returns raw rows and is far too large for this question. A
   * channel that is not connected returns status unavailable with a recovery operation.
   *
   * Operation `marketing.attribution.adsCrmReconciliation.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: Google Ads is not connected for this account. Recovery:
   *   `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The Google Ads OAuth token expired or was revoked and
   *   must be reconnected. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for this
   *   account. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: The Google Ads provider reported a duplicate-name conflict.
   *   Recovery: `operations.discovery.get`.
   * - `META_ADS_CONNECTION_REQUIRED`: Meta Ads is not connected for this account. Recovery:
   *   `operations.discovery.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The Meta Ads token expired or was revoked and must be
   *   reconnected. Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads (OpenAI Ads) is not connected for this account.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: The stored ChatGPT Ads API key was rejected by the provider.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: The ChatGPT Ads reporting API rejected the request. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: The ChatGPT Ads reporting API is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: An ad platform provider returned an unexpected error while reading
   *   conversions. Recovery: `operations.discovery.get`.
   *
   * @example Google conversions versus CRM clients for August
   * ```ts
   * await moreflow.marketing.attributionAdsCrmReconciliationGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   channels: [
   *     "google_ads"
   *   ]
   * });
   * ```
   *
   * @example All channels for the last seven days
   * ```ts
   * await moreflow.marketing.attributionAdsCrmReconciliationGet({
   *   startDate: "2026-10-02",
   *   endDate: "2026-10-08"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  attributionAdsCrmReconciliationGet(
    input: MarketingContractMap["marketing.attribution.adsCrmReconciliation.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.attribution.adsCrmReconciliation.get"]['output']>;

  /**
   * Get marketing business context.
   *
   * Returns the account business context with each known value and its provenance (inferred from a
   * website, confirmed, or entered) plus the gaps an objective needs filled. Pass `objectiveKind`
   * (lead_reactivation, lead_acquisition, paid_acquisition) to report only the fields that objective
   * requires; fill gaps with marketing.businessContext.update or draft them from the website with
   * marketing.businessContext.websiteDraft.create.
   *
   * Operation `marketing.businessContext.get` (query, stable, contract v1).
   *
   * @example Read the known business context (website, audience, offer, services, capacity, budget) with per-field provenance and material gaps.
   * ```ts
   * await moreflow.marketing.businessContextGet({
   *   objectiveKind: "lead_reactivation"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  businessContextGet(
    input?: MarketingContractMap["marketing.businessContext.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.businessContext.get"]['output']>;

  /**
   * Update marketing business context.
   *
   * Merge-patches websiteUrl, audience, offer, services, capacity (new clients per week), and
   * permittedBudget (monthly amount in cents); omitted fields stay unchanged and null clears one.
   * Creates the context on first save. Recording a budget grants no spend permission. On
   * BUSINESS_CONTEXT_CONFLICT re-read marketing.businessContext.get and retry.
   *
   * Operation `marketing.businessContext.update` (mutation, stable, contract v1).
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
   * - `BUSINESS_CONTEXT_NOT_FOUND`: The business context row no longer exists for this account.
   *   Recovery: `marketing.businessContext.get`.
   * - `BUSINESS_CONTEXT_CONFLICT`: The business context changed concurrently; re-read it before
   *   retrying the correction. Recovery: `marketing.businessContext.get`.
   *
   * @example Correct or add business-context fields. Changed values are user-entered; unchanged inferred values become confirmed.
   * ```ts
   * await moreflow.marketing.businessContextUpdate({
   *   websiteUrl: "https://beispiel-coaching.de/website",
   *   audience: "Self-employed coaches starting out",
   *   offer: "12-week leadership coaching programme",
   *   services: [
   *     "Leadership coaching",
   *     "Team workshops"
   *   ],
   *   capacity: {
   *     newClientsPerWeek: 1
   *   },
   *   permittedBudget: {
   *     amountCents: 4900,
   *     currency: "EUR",
   *     period: "month"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  businessContextUpdate(
    input?: MarketingContractMap["marketing.businessContext.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.businessContext.update"]['output']>;

  /**
   * Create marketing business context website draft.
   *
   * Reads the public website with AI and writes audience and offer as inferred drafts, listing them
   * in `inferredFields`; fields the coach confirmed or entered are reported in `keptFields`. Saves
   * the website url when none is stored. Without any known website it fails with a url field
   * violation; pass `url` or enter the context with marketing.businessContext.update instead.
   *
   * Operation `marketing.businessContext.websiteDraft.create` (mutation, stable, contract v1).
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
   * - `AI_UNAVAILABLE`: Business context generation is not configured on this deployment; retry later.
   *   Recovery: `operations.discovery.get`.
   * - `BUSINESS_CONTEXT_CONFLICT`: The business context changed while the website was read; re-read
   *   it, then retry the import. Recovery: `marketing.businessContext.get`.
   *
   * @example Draft audience and offer from a public company website as inferred context. Without url, uses the saved website or the company profile website. Never overwrites confirmed or entered values.
   * ```ts
   * await moreflow.marketing.businessContextWebsiteDraftCreate({
   *   url: "https://beispiel-coaching.de/seite"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  businessContextWebsiteDraftCreate(
    input?: MarketingContractMap["marketing.businessContext.websiteDraft.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.businessContext.websiteDraft.create"]['output']>;

  /**
   * Create marketing experiment.
   *
   * Creates an experiment in the authenticated account that states a hypothesis about one
   * advertising metric and the expected direction and magnitude of its change. When an applied
   * budget change is supplied, the experiment starts running: its evaluation is due after the
   * evaluation window and is decided from persisted daily performance history. The applied operation
   * must be a supported advertising budget change whose registered compensation matches the recorded
   * one.
   *
   * Operation `marketing.experiments.create` (mutation, beta, contract v1).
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
   * - `MARKETING_EXPERIMENT_STEP_REQUIRED`: An applied experiment references an operation without a
   *   completed execution step. Recovery: `operations.discovery.get`.
   * - `MARKETING_EXPERIMENT_UNSUPPORTED_MUTATION`: The applied operation is not a supported reversible
   *   marketing mutation. Recovery: `operations.discovery.get`.
   * - `MARKETING_EXPERIMENT_COMPENSATION_MISMATCH`: The supplied compensation operation does not match
   *   the applied mutation. Recovery: `operations.discovery.get`.
   *
   * @example Test a campaign budget increase
   * ```ts
   * await moreflow.marketing.experimentsCreate({
   *   hypothesis: "Raising the lead campaign budget buys at least 10% more leads.",
   *   metric: "conversions",
   *   scope: {
   *     provider: "google_ads",
   *     externalAccountId: "123-456-7890",
   *     campaignId: "2048137765"
   *   },
   *   expectedDirection: "increase",
   *   expectedMagnitudePct: 10,
   *   evaluationWindowDays: 7
   * });
   * ```
   *
   * @example Create a marketing experiment
   * ```ts
   * await moreflow.marketing.experimentsCreate({
   *   hypothesis: "Raising the lead campaign budget buys at least 10% more leads.",
   *   metric: "conversions",
   *   scope: {
   *     provider: "google_ads",
   *     externalAccountId: "123-456-7890",
   *     campaignId: "2048137765"
   *   },
   *   expectedDirection: "increase",
   *   expectedMagnitudePct: 10,
   *   evaluationWindowDays: 7
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsCreate(
    input: MarketingContractMap["marketing.experiments.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.experiments.create"]['output']>;

  /**
   * Get marketing experiment.
   *
   * Reads one experiment of the authenticated account, including the applied budget change and its
   * compensation, the baseline and observed values, the decision with its reason, and any last
   * evaluation error.
   *
   * Operation `marketing.experiments.get` (query, beta, contract v1).
   *
   * @example Read an experiment
   * ```ts
   * await moreflow.marketing.experimentsGet({
   *   experimentId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a"
   * });
   * ```
   *
   * @example Get a marketing experiment
   * ```ts
   * await moreflow.marketing.experimentsGet({
   *   experimentId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsGet(
    input: MarketingContractMap["marketing.experiments.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.experiments.get"]['output']>;

  /**
   * List marketing experiments.
   *
   * Lists the marketing experiments of the authenticated account, optionally filtered by status,
   * most recently changed first. Pass the returned nextCursor back as cursor to read the next page;
   * it is null on the last page. Each experiment shows the hypothesis, the expected direction and
   * magnitude, when it is due, and its decision and observed delta once evaluated.
   *
   * Operation `marketing.experiments.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("marketing.experiments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.experiments.list`.
   *
   * @example Running experiments
   * ```ts
   * await moreflow.marketing.experimentsList({
   *   status: "running",
   *   limit: 20
   * });
   * ```
   *
   * @example List marketing experiments
   * ```ts
   * await moreflow.marketing.experimentsList({
   *   status: "proposed",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsList(
    input?: MarketingContractMap["marketing.experiments.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.experiments.list"]['output']>;

  /**
   * Update marketing experiment.
   *
   * Moves an experiment to the closed status when it should no longer be measured, for example after
   * the change was superseded by hand. Closing neither reverts nor keeps the change; the record,
   * applied change and any decision remain readable. expectedRevision prevents overwriting a
   * concurrent evaluation.
   *
   * Operation `marketing.experiments.update` (mutation, beta, contract v2).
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
   * - `MARKETING_EXPERIMENT_NOT_CLOSABLE`: The experiment is already closed or cannot transition to
   *   closed. Recovery: `operations.discovery.get`.
   * - `CONFLICT`: The experiment revision changed before the update could be applied. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Close a superseded experiment
   * ```ts
   * await moreflow.marketing.experimentsUpdate({
   *   experimentId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   status: "closed",
   *   reason: "Budget was changed by hand."
   * });
   * ```
   *
   * @example Close a marketing experiment
   * ```ts
   * await moreflow.marketing.experimentsUpdate({
   *   experimentId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   status: "closed",
   *   reason: "Concluded early"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsUpdate(
    input: MarketingContractMap["marketing.experiments.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.experiments.update"]['output']>;

  /**
   * List marketing Google ads accounts.
   *
   * Calls Google Ads with the tenant credential and returns the customer accounts the connected user
   * can access (customer id, descriptive name, manager flag, currency) together with which one is
   * currently selected. Requires a completed Google Ads OAuth connection; select or change the
   * active customer in the moreflow web app.
   *
   * Operation `marketing.googleAds.accounts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.accounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_PROVIDER_ERROR`: The Google Ads API failed to list accessible accounts. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.accounts.list`.
   *
   * @example List selectable Google Ads customers
   * ```ts
   * await moreflow.marketing.googleAdsAccountsList({});
   * ```
   *
   * @example List selectable Google Ads customer accounts
   * ```ts
   * await moreflow.marketing.googleAdsAccountsList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsAccountsList(
    input?: MarketingContractMap["marketing.googleAds.accounts.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.accounts.list"]['output']>;

  /**
   * Create marketing Google ads ad group.
   *
   * Adds a paused ad group named name to the campaign campaignId, optionally with a default max CPC
   * bid in integer cents (cpcBidCents). Returns the new ad group id. Keywords and responsive search
   * ads are added afterwards with marketing.googleAds.keywords.create and
   * marketing.googleAds.responsiveSearchAds.create; enable the group when it is ready.
   *
   * Operation `marketing.googleAds.adGroups.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Create an ad group with a 1.20 EUR CPC bid
   * ```ts
   * await moreflow.marketing.googleAdsAdGroupsCreate({
   *   campaignId: "2048137765",
   *   name: "Steuerberatung Hamburg",
   *   cpcBidCents: 120
   * });
   * ```
   *
   * @example Create a paused Google Search ad group
   * ```ts
   * await moreflow.marketing.googleAdsAdGroupsCreate({
   *   campaignId: "20481937562",
   *   name: "Core Brand",
   *   currency: "EUR",
   *   cpcBidCents: 120
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsAdGroupsCreate(
    input: MarketingContractMap["marketing.googleAds.adGroups.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.adGroups.create"]['output']>;

  /**
   * List marketing Google ads ad groups.
   *
   * Returns the ad groups of one campaign with status and performance metrics for the date range.
   * campaignId is the Google Ads campaign id as returned by marketing.googleAds.campaigns.list.
   *
   * Operation `marketing.googleAds.adGroups.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.adGroups.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.adGroups.list`.
   *
   * @example Ad groups of the brand campaign
   * ```ts
   * await moreflow.marketing.googleAdsAdGroupsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562"
   * });
   * ```
   *
   * @example List Google Ads ad groups for a campaign
   * ```ts
   * await moreflow.marketing.googleAdsAdGroupsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsAdGroupsList(
    input: MarketingContractMap["marketing.googleAds.adGroups.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.adGroups.list"]['output']>;

  /**
   * Get marketing Google ads ad.
   *
   * Reads the exact adId/adGroupId from the authenticated tenant’s selected Google customer. Returns
   * all current headlines, descriptions and pins, paths, final URLs, status, campaign identity and
   * per-ad metrics for the requested date range, including ads with no activity. Use this copy as
   * evidence before proposing responsiveSearchAds.update; its headline and description arrays
   * replace the entire lists.
   *
   * Operation `marketing.googleAds.ads.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Inspect current copy before proposing an edit
   * ```ts
   * await moreflow.marketing.googleAdsAdsGet({
   *   adGroupId: "150932874411",
   *   adId: "698214537702",
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30"
   * });
   * ```
   *
   * @example Read one responsive Google Search ad
   * ```ts
   * await moreflow.marketing.googleAdsAdsGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   adGroupId: "150932874411",
   *   adId: "698214537702"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsAdsGet(
    input: MarketingContractMap["marketing.googleAds.ads.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.ads.get"]['output']>;

  /**
   * List marketing Google ads ads.
   *
   * Lists responsive search ads in the authenticated tenant’s connected Google customer, including
   * current headlines, descriptions, pins, URLs, paths, campaign/ad-group identities, status, and
   * metrics for the requested dates. Includes ads with no activity. Optional campaignId/adGroupId
   * filters and an opaque cursor return at most 200 ads per page. Read marketing.googleAds.ads.get
   * before proposing existing-copy edits with responsiveSearchAds.update, which replaces every
   * headline and description.
   *
   * Operation `marketing.googleAds.ads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.ads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.ads.list`.
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Read search copy for one ad group
   * ```ts
   * await moreflow.marketing.googleAdsAdsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   adGroupId: "150932874411",
   *   limit: 25
   * });
   * ```
   *
   * @example List responsive Google Search ads
   * ```ts
   * await moreflow.marketing.googleAdsAdsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   adGroupId: "150932874411",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsAdsList(
    input: MarketingContractMap["marketing.googleAds.ads.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.ads.list"]['output']>;

  /**
   * Update marketing Google ads bid adjustment.
   *
   * Creates or updates a campaign criterion with bidModifier between 0.1 and 10 (1.0 means no
   * change, 1.3 means +30 percent) for one criterion: a device (deviceType mobile, desktop, or
   * tablet), a location by geoTargetConstantId, or an ad schedule window with day and start/end
   * hour. Returns the criterion resource name and the previous modifier when one existed. Changes
   * bids and therefore spend; the compensation pauses the criterion.
   *
   * Operation `marketing.googleAds.bidAdjustments.update` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Bid 30 percent more on mobile
   * ```ts
   * await moreflow.marketing.googleAdsBidAdjustmentsUpdate({
   *   campaignId: "2048137765",
   *   bidModifier: 1.3,
   *   criterion: {
   *     type: "device",
   *     deviceType: "mobile"
   *   }
   * });
   * ```
   *
   * @example Set a Google Ads device bid adjustment
   * ```ts
   * await moreflow.marketing.googleAdsBidAdjustmentsUpdate({
   *   campaignId: "20481937562",
   *   bidModifier: 1.3,
   *   criterion: {
   *     type: "device",
   *     deviceType: "mobile"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsBidAdjustmentsUpdate(
    input: MarketingContractMap["marketing.googleAds.bidAdjustments.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.bidAdjustments.update"]['output']>;

  /**
   * Update marketing Google ads campaign bidding target.
   *
   * Sets the bidding target of a campaign: target_cpa with targetValue in integer cents (at least
   * 1), target_roas with targetValue as a ratio between 0 and 100, or none to clear the target. The
   * target type must match the campaign biddingStrategyType from marketing.googleAds.campaigns.list:
   * maximize_conversions accepts target_cpa or none, maximize_conversion_value accepts target_roas
   * or none, target_cpa and target_roas accept only their own type; other strategies have no target.
   * Returns the previous and new target so the change is reversible. Affects how aggressively Google
   * bids and therefore spend; confirm with the user before applying.
   *
   * Operation `marketing.googleAds.campaignBiddingTarget.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `BIDDING_TARGET_UNSUPPORTED`: The campaign bidding strategy does not support the requested
   *   target type. Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The cumulative bidding target shift exceeds the approval boundary or the standing approval no
   *   longer covers the change. Recovery: `operations.discovery.get`.
   *
   * @example Set a 25 EUR target CPA
   * ```ts
   * await moreflow.marketing.googleAdsCampaignBiddingTargetUpdate({
   *   campaignId: "2048137765",
   *   targetType: "target_cpa",
   *   targetValue: 2500
   * });
   * ```
   *
   * @example Update a Google Ads campaign bidding target
   * ```ts
   * await moreflow.marketing.googleAdsCampaignBiddingTargetUpdate({
   *   campaignId: "20481937562",
   *   targetType: "target_cpa",
   *   targetValue: 2500
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsCampaignBiddingTargetUpdate(
    input: MarketingContractMap["marketing.googleAds.campaignBiddingTarget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.campaignBiddingTarget.update"]['output']>;

  /**
   * Update marketing Google ads campaign budget.
   *
   * Updates the shared budget of a Google Ads campaign to dailyBudgetCents (integer cents of the
   * account currency; 1 EUR = 100). Returns the previous and new budget plus the change in cents and
   * an audit event id. This is a financial commitment that takes effect immediately. Increases are
   * measured cumulatively per campaign over a rolling 24 hours against the budget before the first
   * change in that window; an increase of more than 500 units of the account currency (50,000 cents)
   * over that baseline fails with CONFIRMATION_REQUIRED (details.approvalRequirement) until the user
   * approves the exact change, so splitting it into smaller calls does not avoid approval. Decreases
   * never need approval, and the previous value can be restored with the same operation.
   *
   * Operation `marketing.googleAds.campaignBudget.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The cumulative daily budget increase exceeds the approval boundary or the standing approval no
   *   longer covers the change. Recovery: `operations.discovery.get`.
   *
   * @example Raise a campaign budget to 45 EUR per day
   * ```ts
   * await moreflow.marketing.googleAdsCampaignBudgetUpdate({
   *   campaignId: "2048137765",
   *   dailyBudgetCents: 4500
   * });
   * ```
   *
   * @example Update a Google Ads campaign daily budget
   * ```ts
   * await moreflow.marketing.googleAdsCampaignBudgetUpdate({
   *   campaignId: "20481937562",
   *   currency: "EUR",
   *   dailyBudgetCents: 4500
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsCampaignBudgetUpdate(
    input: MarketingContractMap["marketing.googleAds.campaignBudget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.campaignBudget.update"]['output']>;

  /**
   * Create marketing Google ads campaign.
   *
   * Creates a new Search campaign with its own budget of dailyBudgetCents (integer cents of the
   * account currency) in the connected Google Ads customer. Requires an explicit
   * containsEuPoliticalAdvertising self-declaration confirmed by the caller. The campaign starts
   * paused so nothing is spent until it is enabled with marketing.googleAds.resourceStatus.update.
   * Returns the new campaign id plus an audit event id. Needs confirmation; the compensation is
   * pausing the campaign, deletion is not automated.
   *
   * Operation `marketing.googleAds.campaigns.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `COST_BOUNDARY_EXCEEDED`: The requested daily campaign budget exceeds the allowed cost boundary.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Create a paused brand campaign
   * ```ts
   * await moreflow.marketing.googleAdsCampaignsCreate({
   *   name: "Nordlicht Consulting - Brand Search DE",
   *   containsEuPoliticalAdvertising: "does_not_contain_eu_political_advertising",
   *   dailyBudgetCents: 2000
   * });
   * ```
   *
   * @example Create a paused Google Search campaign
   * ```ts
   * await moreflow.marketing.googleAdsCampaignsCreate({
   *   name: "Brand Search DE",
   *   containsEuPoliticalAdvertising: "does_not_contain_eu_political_advertising",
   *   currency: "EUR",
   *   dailyBudgetCents: 2000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsCampaignsCreate(
    input: MarketingContractMap["marketing.googleAds.campaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.campaigns.create"]['output']>;

  /**
   * List marketing Google ads campaigns.
   *
   * Returns every campaign in the connected Google Ads account with status, daily budget, bidding
   * strategy, and performance metrics for the date range (spend, clicks, conversions, CPA, ROAS).
   * Use the campaign ids from the result for the ad group, keyword, and search term operations.
   *
   * Operation `marketing.googleAds.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.campaigns.list`.
   *
   * @example Campaign overview for August
   * ```ts
   * await moreflow.marketing.googleAdsCampaignsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @example List Google Ads campaigns
   * ```ts
   * await moreflow.marketing.googleAdsCampaignsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsCampaignsList(
    input: MarketingContractMap["marketing.googleAds.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.campaigns.list"]['output']>;

  /**
   * Get marketing Google ads connection status.
   *
   * Returns the state of the Google Ads integration for the account: whether OAuth is connected,
   * which customer account is selected, whether the connection is ready for reporting and mutations,
   * and any blocking problem. Also returns a canManage capability telling whether the caller may
   * change the connection. Nothing is changed and Google is not contacted.
   *
   * Operation `marketing.googleAds.connection.status.get` (query, beta, contract v1).
   *
   * @example Check Google Ads readiness
   * ```ts
   * await moreflow.marketing.googleAdsConnectionStatusGet({});
   * ```
   *
   * @example Check Google Ads connection readiness
   * ```ts
   * await moreflow.marketing.googleAdsConnectionStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsConnectionStatusGet(
    input?: MarketingContractMap["marketing.googleAds.connection.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.connection.status.get"]['output']>;

  /**
   * Get marketing Google ads diagnosis.
   *
   * Aggregates account performance, campaigns, keywords, and search terms for the date range into
   * one compact diagnosis: top spenders, wasted spend, weak quality scores, and budget-limited
   * campaigns, sized for use as Flow context. Read-only; use the detailed list operations to drill
   * into a finding.
   *
   * Operation `marketing.googleAds.diagnosis.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Diagnose the account for the last quarter
   * ```ts
   * await moreflow.marketing.googleAdsDiagnosisGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example Diagnose Google Ads account health
   * ```ts
   * await moreflow.marketing.googleAdsDiagnosisGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsDiagnosisGet(
    input: MarketingContractMap["marketing.googleAds.diagnosis.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.diagnosis.get"]['output']>;

  /**
   * Create marketing Google ads keyword.
   *
   * Adds keywordText with matchType exact, phrase, or broad to ad group adGroupId as a paused
   * positive keyword, so it does not trigger ads until enabled with
   * marketing.googleAds.resourceStatus.update. Returns the new criterion id and resource name plus
   * an audit event id.
   *
   * Operation `marketing.googleAds.keywords.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Add a phrase-match keyword
   * ```ts
   * await moreflow.marketing.googleAdsKeywordsCreate({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater hamburg",
   *   matchType: "phrase"
   * });
   * ```
   *
   * @example Add a paused Google Ads keyword
   * ```ts
   * await moreflow.marketing.googleAdsKeywordsCreate({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberatung hamburg",
   *   matchType: "phrase"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsKeywordsCreate(
    input: MarketingContractMap["marketing.googleAds.keywords.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.keywords.create"]['output']>;

  /**
   * List marketing Google ads keywords.
   *
   * Returns the keywords of one campaign with match type, status, quality score components, and
   * performance metrics for the date range, so weak or expensive keywords can be identified.
   * campaignId comes from marketing.googleAds.campaigns.list.
   *
   * Operation `marketing.googleAds.keywords.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.keywords.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.keywords.list`.
   *
   * @example Keywords with quality scores for one campaign
   * ```ts
   * await moreflow.marketing.googleAdsKeywordsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562"
   * });
   * ```
   *
   * @example List Google Ads keywords for a campaign
   * ```ts
   * await moreflow.marketing.googleAdsKeywordsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsKeywordsList(
    input: MarketingContractMap["marketing.googleAds.keywords.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.keywords.list"]['output']>;

  /**
   * Create marketing Google ads negative keyword.
   *
   * Adds keywordText with matchType exact, phrase, or broad as a negative keyword on ad group
   * adGroupId so searches matching it no longer trigger the ads. Returns the criterion resourceName
   * needed for marketing.googleAds.negativeKeywords.delete, which undoes the exclusion.
   *
   * Operation `marketing.googleAds.negativeKeywords.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The standing approval no longer covers this negative keyword change. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Exclude job seekers
   * ```ts
   * await moreflow.marketing.googleAdsNegativeKeywordsCreate({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater jobs",
   *   matchType: "phrase"
   * });
   * ```
   *
   * @example Add a Google Ads negative keyword
   * ```ts
   * await moreflow.marketing.googleAdsNegativeKeywordsCreate({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater jobs",
   *   matchType: "phrase"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsNegativeKeywordsCreate(
    input: MarketingContractMap["marketing.googleAds.negativeKeywords.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.negativeKeywords.create"]['output']>;

  /**
   * Delete marketing Google ads negative keyword.
   *
   * Deletes the ad-group negative keyword identified by resourceName (as returned when it was added)
   * from Google Ads, so the excluded search term can trigger ads again. adGroupId, keywordText, and
   * matchType are echoed back for auditing and for re-adding the keyword with
   * marketing.googleAds.negativeKeywords.create if needed.
   *
   * Operation `marketing.googleAds.negativeKeywords.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The standing approval no longer covers this negative keyword removal. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Lift an exclusion
   * ```ts
   * await moreflow.marketing.googleAdsNegativeKeywordsDelete({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater jobs",
   *   matchType: "phrase",
   *   resourceName: "customers/4471028365/adGroupCriteria/150932874411~318207415922"
   * });
   * ```
   *
   * @example Remove a Google Ads negative keyword
   * ```ts
   * await moreflow.marketing.googleAdsNegativeKeywordsDelete({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater jobs",
   *   matchType: "phrase",
   *   resourceName: "customers/1234567890/adGroupCriteria/150932874411~318207415922"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsNegativeKeywordsDelete(
    input: MarketingContractMap["marketing.googleAds.negativeKeywords.delete"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.negativeKeywords.delete"]['output']>;

  /**
   * Get marketing Google ads performance.
   *
   * Returns account-level Google Ads totals for the date range: spend, impressions, clicks,
   * conversions, conversion value, CTR, CPC, CPA, and ROAS. Requires a connected Google Ads
   * integration; when none is connected the failure points to marketing.googleAds.connection.status.
   *
   * Operation `marketing.googleAds.performance.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Last 30 days of account performance
   * ```ts
   * await moreflow.marketing.googleAdsPerformanceGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example Read Google Ads account performance
   * ```ts
   * await moreflow.marketing.googleAdsPerformanceGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsPerformanceGet(
    input: MarketingContractMap["marketing.googleAds.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.performance.get"]['output']>;

  /**
   * Update marketing Google ads resource status.
   *
   * Sets the status of one Google Ads resource (campaign, ad_group, keyword, ad, or
   * campaign_criterion) to enabled or paused in the connected customer account and records an audit
   * event. Enabling starts spend for that resource; pausing stops it. Returns the previous and new
   * status so the change can be reverted by calling it again. Requires management rights and a ready
   * Google Ads connection.
   *
   * Operation `marketing.googleAds.resourceStatus.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The standing approval no longer covers this status change. Recovery: `operations.discovery.get`.
   *
   * @example Pause a campaign
   * ```ts
   * await moreflow.marketing.googleAdsResourceStatusUpdate({
   *   resourceType: "campaign",
   *   resourceId: "2048137765",
   *   status: "paused"
   * });
   * ```
   *
   * @example Pause a Google Ads campaign
   * ```ts
   * await moreflow.marketing.googleAdsResourceStatusUpdate({
   *   resourceType: "campaign",
   *   resourceId: "20481937562",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsResourceStatusUpdate(
    input: MarketingContractMap["marketing.googleAds.resourceStatus.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.resourceStatus.update"]['output']>;

  /**
   * Create marketing Google ads responsive search ad.
   *
   * Creates a paused responsive search ad in ad group adGroupId with 3 to 15 headlines (max 30
   * characters each), 2 to 4 descriptions (max 90 characters each), 1 to 8 final URLs, and optional
   * display path segments path1/path2 (max 15 characters). Click tagging: Google applies only the
   * lowest-level final URL suffix (ad > ad group > campaign > account), so the create first reads
   * the suffix the ad would inherit. When it already sets utm_source, utm_medium, utm_campaign and
   * utm_content, the ad gets no suffix of its own; otherwise the ad suffix is the inherited suffix
   * with all its parameters kept plus the missing tags (utm_source=google, utm_medium=cpc,
   * utm_campaign={campaignid}, utm_content={creative}, the ad id). UTMs in the final URLs are kept.
   * If the inherited suffix cannot be read, the ad is not created. Individual assets may be pinned
   * (pinnedField) to headline_1, headline_2, headline_3, description_1 or description_2. Returns the
   * new ad id and resource name; Google reviews the ad before it can serve.
   *
   * Operation `marketing.googleAds.responsiveSearchAds.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Create an ad for a tax advisory ad group
   * ```ts
   * await moreflow.marketing.googleAdsResponsiveSearchAdsCreate({
   *   adGroupId: "150932874411",
   *   headlines: [
   *     {
   *       text: "Steuerberatung in Hamburg",
   *       pinnedField: "headline_1"
   *     },
   *     {
   *       text: "Persönlich & digital"
   *     },
   *     {
   *       text: "Jetzt Erstgespräch buchen"
   *     }
   *   ],
   *   descriptions: [
   *     {
   *       text: "Nordlicht Consulting betreut Selbstständige und GmbHs in ganz Hamburg."
   *     },
   *     {
   *       text: "Kostenloses Erstgespräch, feste Ansprechpartner, digitale Belegablage."
   *     }
   *   ],
   *   finalUrls: [
   *     "https://www.nordlicht-consulting.example/steuerberatung"
   *   ],
   *   path1: "steuern",
   *   path2: "hamburg"
   * });
   * ```
   *
   * @example Create a paused responsive Google Search ad
   * ```ts
   * await moreflow.marketing.googleAdsResponsiveSearchAdsCreate({
   *   adGroupId: "150932874411",
   *   headlines: [
   *     {
   *       text: "Steuerberatung in Hamburg",
   *       pinnedField: "headline_1"
   *     },
   *     {
   *       text: "Persönlich & digital"
   *     },
   *     {
   *       text: "Jetzt Erstgespräch buchen"
   *     }
   *   ],
   *   descriptions: [
   *     {
   *       text: "Nordlicht Consulting betreut Selbstständige und GmbHs."
   *     },
   *     {
   *       text: "Kostenloses Erstgespräch und feste Ansprechpartner."
   *     }
   *   ],
   *   finalUrls: [
   *     "https://www.nordlicht-consulting.example/steuerberatung"
   *   ],
   *   path1: "steuern",
   *   path2: "hamburg"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsResponsiveSearchAdsCreate(
    input: MarketingContractMap["marketing.googleAds.responsiveSearchAds.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.responsiveSearchAds.create"]['output']>;

  /**
   * Update marketing Google ads responsive search ad.
   *
   * Replaces the full set of headlines (3 to 15, max 30 characters) and descriptions (2 to 4, max 90
   * characters) of the responsive search ad adId in ad group adGroupId; final URLs and paths stay
   * unchanged. Returns the previous and new assets so the edit can be reverted with the same
   * operation. The ad goes back into Google review after the change; always confirm before applying.
   *
   * Operation `marketing.googleAds.responsiveSearchAds.update` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Refresh the ad copy
   * ```ts
   * await moreflow.marketing.googleAdsResponsiveSearchAdsUpdate({
   *   adGroupId: "150932874411",
   *   adId: "698214537702",
   *   headlines: [
   *     {
   *       text: "Steuerberatung Hamburg",
   *       pinnedField: "headline_1"
   *     },
   *     {
   *       text: "Digital & persönlich"
   *     },
   *     {
   *       text: "Erstgespräch vereinbaren"
   *     }
   *   ],
   *   descriptions: [
   *     {
   *       text: "Feste Ansprechpartner und digitale Buchhaltung für Ihr Unternehmen."
   *     },
   *     {
   *       text: "Jetzt unverbindliches Erstgespräch mit Nordlicht Consulting buchen."
   *     }
   *   ]
   * });
   * ```
   *
   * @example Update a responsive Google Search ad
   * ```ts
   * await moreflow.marketing.googleAdsResponsiveSearchAdsUpdate({
   *   adGroupId: "150932874411",
   *   adId: "698214537702",
   *   headlines: [
   *     {
   *       text: "Steuerberatung Hamburg",
   *       pinnedField: "headline_1"
   *     },
   *     {
   *       text: "Digital & persönlich"
   *     },
   *     {
   *       text: "Erstgespräch vereinbaren"
   *     }
   *   ],
   *   descriptions: [
   *     {
   *       text: "Feste Ansprechpartner und digitale Buchhaltung."
   *     },
   *     {
   *       text: "Jetzt unverbindliches Erstgespräch buchen."
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsResponsiveSearchAdsUpdate(
    input: MarketingContractMap["marketing.googleAds.responsiveSearchAds.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.responsiveSearchAds.update"]['output']>;

  /**
   * List marketing Google ads search terms.
   *
   * Returns the actual search queries that triggered ads in one campaign over the date range, with
   * spend, clicks, and conversions, and flags terms that consumed budget without converting as
   * negative-keyword candidates. campaignId comes from marketing.googleAds.campaigns.list.
   *
   * Operation `marketing.googleAds.searchTerms.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.searchTerms.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.searchTerms.list`.
   *
   * @example Find wasted spend in one campaign
   * ```ts
   * await moreflow.marketing.googleAdsSearchTermsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562"
   * });
   * ```
   *
   * @example List Google Ads search terms for a campaign
   * ```ts
   * await moreflow.marketing.googleAdsSearchTermsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  googleAdsSearchTermsList(
    input: MarketingContractMap["marketing.googleAds.searchTerms.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.searchTerms.list"]['output']>;

  /**
   * List marketing Meta ads accounts.
   *
   * Fetches from Meta the ad accounts the connected user can access (id, name, currency, status) and
   * marks which one is currently selected for the tenant. Requires a valid Meta Ads connection; use
   * the result to choose an ad account with the selection operation. Read-only against the provider.
   *
   * Operation `marketing.metaAds.accounts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.accounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_ACCOUNT_LIST_FAILED`: Meta denied access to the user ad accounts or required scopes
   *   are missing; reconnect Meta Ads in the moreflow web app. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.accounts.list`.
   *
   * @example Show ad accounts to pick from after connecting Meta
   * ```ts
   * await moreflow.marketing.metaAdsAccountsList({});
   * ```
   *
   * @example marketing.metaAds.accounts.list
   * ```ts
   * await moreflow.marketing.metaAdsAccountsList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAccountsList(
    input?: MarketingContractMap["marketing.metaAds.accounts.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.accounts.list"]['output']>;

  /**
   * Create marketing Meta ads ad.
   *
   * Creates an ad that links an existing ad set to an existing creative (both numeric Meta ids)
   * under the given name, paused. Enabling the ad, its ad set, and its campaign with
   * marketing.metaAds.resourceStatus.update starts delivery. Returns the numeric ad id; reversible
   * by pausing. Requires an owner or administrator.
   *
   * Operation `marketing.metaAds.ads.create` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Attach the webinar creative to the German ad set
   * ```ts
   * await moreflow.marketing.metaAdsAdsCreate({
   *   adSetId: "120210987654321098",
   *   creativeId: "120211122334455667",
   *   name: "Webinar Herbst 2026 - Bild 1:1 - DE"
   * });
   * ```
   *
   * @example marketing.metaAds.ads.create
   * ```ts
   * await moreflow.marketing.metaAdsAdsCreate({
   *   adSetId: "120210987654321001",
   *   creativeId: "120211122334455667",
   *   name: "Webinar Ad 1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAdsCreate(
    input: MarketingContractMap["marketing.metaAds.ads.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.ads.create"]['output']>;

  /**
   * Get marketing Meta ads ad.
   *
   * Reads the current ad copy, headline, link, Page identity and image/video references plus
   * date-bounded metrics for one numeric adId. The ad must belong to the tenant-selected Meta ad
   * account even if its token can access other accounts. Unsupported or inaccessible creative
   * content is explicit; do not infer its copy from a creative name.
   *
   * Operation `marketing.metaAds.ads.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_INVALID_RESPONSE`: Meta Ads returned incomplete account or ad identity data. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Inspect one ad before improving its copy
   * ```ts
   * await moreflow.marketing.metaAdsAdsGet({
   *   adId: "120210987654321098",
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30"
   * });
   * ```
   *
   * @example marketing.metaAds.ads.get
   * ```ts
   * await moreflow.marketing.metaAdsAdsGet({
   *   adId: "120210987654321098",
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAdsGet(
    input: MarketingContractMap["marketing.metaAds.ads.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.ads.get"]['output']>;

  /**
   * List marketing Meta ads ads.
   *
   * Reads up to 100 ads from the tenant-selected Meta ad account with ad, ad-set and campaign
   * identity, delivery state, current primary text, headline, destination, Page and image/video
   * references plus date-bounded metrics. Unsupported carousel, dynamic and inaccessible
   * existing-post creatives explicitly report content availability. Follow the opaque cursor for
   * more ads, or use marketing.metaAds.ads.get before proposing copy changes.
   *
   * Operation `marketing.metaAds.ads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.ads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.ads.list`.
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_INVALID_RESPONSE`: Meta Ads returned incomplete account or ad identity data. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Review current ads before suggesting creative improvements
   * ```ts
   * await moreflow.marketing.metaAdsAdsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   limit: 25
   * });
   * ```
   *
   * @example marketing.metaAds.ads.list
   * ```ts
   * await moreflow.marketing.metaAdsAdsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAdsList(
    input: MarketingContractMap["marketing.metaAds.ads.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.ads.list"]['output']>;

  /**
   * Update marketing Meta ads ad.
   *
   * Updates one Meta ad (numeric adId) in place without a 4-step manual recreate cycle: name, status
   * (active or paused), creativeId, an inline creative payload (creating a new Meta creative and
   * attaching it), destinationUrl (copying the current single-link creative with the new URL), or
   * trackingSpecs. Returns previous and current values for rollback. Requires an owner or
   * administrator and confirmation.
   *
   * Operation `marketing.metaAds.ads.update` (mutation, beta, contract v1).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_PAGE_VERIFICATION_FAILED`: Meta Ads could not verify Page advertising access.
   *   Recovery: `marketing.metaAds.pages.list`.
   * - `META_ADS_PAGE_UNAVAILABLE`: The selected Page is not eligible to advertise for the selected
   *   Meta ad account. Recovery: `marketing.metaAds.pages.list`.
   * - `META_ADS_CREATIVE_UNSUPPORTED`: The ad creative has no single website link to copy in place.
   *   Recovery: `operations.discovery.get`.
   * - `CONFLICT`: No changes were detected on the Meta ad. Recovery: `operations.discovery.get`.
   *
   * @example Swap fatigued creative and rename a Meta ad
   * ```ts
   * await moreflow.marketing.metaAdsAdsUpdate({
   *   adId: "120210987654321099",
   *   name: "Fall Offer - Variant B",
   *   creativeId: "120210987654321100"
   * });
   * ```
   *
   * @example marketing.metaAds.ads.update
   * ```ts
   * await moreflow.marketing.metaAdsAdsUpdate({
   *   adId: "120210987654321098",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAdsUpdate(
    input: MarketingContractMap["marketing.metaAds.ads.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.ads.update"]['output']>;

  /**
   * Update marketing Meta ads ad set bid.
   *
   * Updates the manual bid amount of one Meta ad set (numeric Meta id) to bidAmountCents and records
   * an integration audit entry. Returns the previous bid for rollback. Only meaningful for ad sets
   * using a manual bid strategy; a financial commitment that requires an owner or administrator.
   *
   * Operation `marketing.metaAds.adSetBid.update` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Lower the bid cap of an ad set
   * ```ts
   * await moreflow.marketing.metaAdsAdSetBidUpdate({
   *   adSetId: "120210987654321098",
   *   bidAmountCents: 250
   * });
   * ```
   *
   * @example marketing.metaAds.adSetBid.update
   * ```ts
   * await moreflow.marketing.metaAdsAdSetBidUpdate({
   *   adSetId: "120210987654321001",
   *   bidAmountCents: 250
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAdSetBidUpdate(
    input: MarketingContractMap["marketing.metaAds.adSetBid.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSetBid.update"]['output']>;

  /**
   * Update marketing Meta ads ad set budget.
   *
   * Updates the daily budget of one Meta ad set (numeric Meta id) to dailyBudgetCents in the ad
   * account currency and records an integration audit entry. Returns the previous daily budget for
   * rollback. A financial commitment bounded by the account cost policy; requires an owner or
   * administrator.
   *
   * Operation `marketing.metaAds.adSetBudget.update` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Raise a well-performing ad set to 40 EUR per day
   * ```ts
   * await moreflow.marketing.metaAdsAdSetBudgetUpdate({
   *   adSetId: "120210987654321098",
   *   dailyBudgetCents: 4000
   * });
   * ```
   *
   * @example marketing.metaAds.adSetBudget.update
   * ```ts
   * await moreflow.marketing.metaAdsAdSetBudgetUpdate({
   *   adSetId: "120210987654321001",
   *   dailyBudgetCents: 4000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAdSetBudgetUpdate(
    input: MarketingContractMap["marketing.metaAds.adSetBudget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSetBudget.update"]['output']>;

  /**
   * Create marketing Meta ads ad set.
   *
   * Creates a website ad set under an account-owned campaign with a bounded daily budget and
   * impressions billing. Supported objective/optimizationGoal pairs are outcome_awareness/reach,
   * outcome_traffic/link_clicks or landing_page_views, outcome_leads/offsite_conversions with
   * conversionEvent lead, and outcome_sales/offsite_conversions with conversionEvent purchase.
   * Conversions require promotedObject with the account-selected authorized pixelId and
   * conversionEvent. Instant-form lead generation, app and messaging goals are unsupported. Include
   * Meta targeting and reviewed dsaBeneficiary/dsaPayor when targeting an explicit EU country. The
   * ad set is created paused, so no spend occurs until it is enabled. Returns the numeric ad set id.
   * A financial commitment that always requires confirmation and an owner or administrator.
   *
   * Operation `marketing.metaAds.adSets.create` (mutation, beta, contract v1).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_UNSUPPORTED_OBJECTIVE_GOAL`: The campaign objective, optimization goal, and conversion
   *   event combination is unsupported. Recovery: `operations.discovery.get`.
   * - `META_ADS_PIXEL_SELECTION_REQUIRED`: The requested pixel is not selected in conversion settings.
   *   Recovery: `marketing.metaAds.conversionSettings.update`.
   * - `META_ADS_PIXEL_UNAVAILABLE`: The selected pixel is unavailable in the connected Meta ad
   *   account. Recovery: `operations.discovery.get`.
   *
   * @example Ad set targeting adults in Germany with 30 EUR per day
   * ```ts
   * await moreflow.marketing.metaAdsAdSetsCreate({
   *   campaignId: "120209876543210987",
   *   name: "Webinar Herbst 2026 - DE 25-55",
   *   dailyBudgetCents: 3000,
   *   destinationType: "website",
   *   optimizationGoal: "offsite_conversions",
   *   promotedObject: {
   *     pixelId: "1234567890123456",
   *     conversionEvent: "lead"
   *   },
   *   dsaBeneficiary: "Nordlicht Consulting",
   *   dsaPayor: "Nordlicht Consulting",
   *   targeting: {
   *     geo_locations: {
   *       countries: [
   *         "DE"
   *       ]
   *     },
   *     age_min: 25,
   *     age_max: 55
   *   }
   * });
   * ```
   *
   * @example marketing.metaAds.adSets.create
   * ```ts
   * await moreflow.marketing.metaAdsAdSetsCreate({
   *   campaignId: "120209876543210987",
   *   name: "DE 25-55",
   *   dailyBudgetCents: 3000,
   *   destinationType: "website",
   *   optimizationGoal: "link_clicks",
   *   dsaBeneficiary: "Nordlicht GmbH",
   *   dsaPayor: "Nordlicht GmbH",
   *   targeting: {
   *     geo_locations: {
   *       countries: [
   *         "DE"
   *       ]
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAdSetsCreate(
    input: MarketingContractMap["marketing.metaAds.adSets.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSets.create"]['output']>;

  /**
   * List marketing Meta ads ad sets.
   *
   * Lists ad sets of the connected Meta ad account with their campaign, daily or lifetime budget,
   * bid strategy, targeting summary, and metrics aggregated between startDate and endDate. Use it to
   * spot ad sets that overspend or underdeliver. Up to limit ad sets are returned. Read-only;
   * requires the Meta Ads provider connection.
   *
   * Operation `marketing.metaAds.adSets.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.adSets.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.adSets.list`.
   *
   * @example Review ad-set budgets against August results
   * ```ts
   * await moreflow.marketing.metaAdsAdSetsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.metaAds.adSets.list
   * ```ts
   * await moreflow.marketing.metaAdsAdSetsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAdSetsList(
    input: MarketingContractMap["marketing.metaAds.adSets.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSets.list"]['output']>;

  /**
   * Update marketing Meta ads ad set.
   *
   * Updates only the provided fields of one Meta ad set (numeric adSetId) in place: name, status
   * (active or paused), dailyBudgetCents, lifetimeBudgetCents, bidAmountCents, bidStrategy,
   * optimizationGoal, billingEvent, startTime, endTime (null to clear), targeting, placements, and
   * DSA beneficiary/payor for EU targeting. Reads the current ad set first to verify ownership and
   * return previous values for rollback. Requires an owner or administrator.
   *
   * Operation `marketing.metaAds.adSets.update` (mutation, beta, contract v1).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `CONFLICT`: No changes were detected on the Meta ad set. Recovery: `operations.discovery.get`.
   *
   * @example Narrow targeting and update schedule on a Meta ad set
   * ```ts
   * await moreflow.marketing.metaAdsAdSetsUpdate({
   *   adSetId: "120210987654321098",
   *   targeting: {
   *     geo_locations: {
   *       countries: [
   *         "US"
   *       ]
   *     },
   *     age_min: 25,
   *     age_max: 44
   *   },
   *   endAt: "2026-12-31T23:59:59Z"
   * });
   * ```
   *
   * @example marketing.metaAds.adSets.update
   * ```ts
   * await moreflow.marketing.metaAdsAdSetsUpdate({
   *   adSetId: "120210987654321001",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAdSetsUpdate(
    input: MarketingContractMap["marketing.metaAds.adSets.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSets.update"]['output']>;

  /**
   * Create marketing Meta ads asset.
   *
   * Resolves an account-owned media asset UUID to a short-lived URL and uploads it to the selected
   * Meta ad account's media library. Returns the Meta image hash or video id needed by
   * marketing.metaAds.creatives.create. A Studio ad export (or its cover still) is uploaded only
   * once its ad quality check passed; before that it fails with STUDIO_AD_QC_NOT_PASSED and the
   * check's recovery. The uploaded asset stays in the Meta library until removed there.
   *
   * Operation `marketing.metaAds.assets.create` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media asset resolution is unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The selected media asset is unavailable for this account. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Upload a generated cover image for a new creative
   * ```ts
   * await moreflow.marketing.metaAdsAssetsCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @example marketing.metaAds.assets.create
   * ```ts
   * await moreflow.marketing.metaAdsAssetsCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsAssetsCreate(
    input: MarketingContractMap["marketing.metaAds.assets.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.assets.create"]['output']>;

  /**
   * Create marketing Meta ads campaign.
   *
   * Creates a campaign in the selected Meta ad account for website awareness, traffic, leads or
   * sales with the given name, outcome objective (outcome_awareness, outcome_traffic, outcome_leads
   * or outcome_sales), and special ad categories. Engagement, app, messaging and instant-form
   * creation are unsupported. Ad-set budget sharing is disabled. The campaign starts paused so
   * nothing is delivered until an ad set and ad exist and the campaign is enabled explicitly.
   * Returns the numeric campaign id. Reversible by pausing or deleting the campaign in Meta;
   * requires an owner or administrator.
   *
   * Operation `marketing.metaAds.campaigns.create` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Lead generation campaign for the autumn webinar
   * ```ts
   * await moreflow.marketing.metaAdsCampaignsCreate({
   *   name: "Webinar Herbst 2026 - Leads",
   *   objective: "outcome_leads"
   * });
   * ```
   *
   * @example marketing.metaAds.campaigns.create
   * ```ts
   * await moreflow.marketing.metaAdsCampaignsCreate({
   *   name: "Webinar Leads",
   *   objective: "outcome_leads"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsCampaignsCreate(
    input: MarketingContractMap["marketing.metaAds.campaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.campaigns.create"]['output']>;

  /**
   * List marketing Meta ads campaigns.
   *
   * Lists campaigns of the connected Meta ad account with status, objective, and per-campaign
   * metrics (spend, impressions, clicks, results) aggregated between startDate and endDate. Up to
   * limit campaigns (default 100) are returned. Read-only; requires the Meta Ads provider
   * connection.
   *
   * Operation `marketing.metaAds.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.campaigns.list`.
   *
   * @example Compare campaign spend for the last quarter
   * ```ts
   * await moreflow.marketing.metaAdsCampaignsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @example marketing.metaAds.campaigns.list
   * ```ts
   * await moreflow.marketing.metaAdsCampaignsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsCampaignsList(
    input: MarketingContractMap["marketing.metaAds.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.campaigns.list"]['output']>;

  /**
   * Get marketing Meta ads connection status.
   *
   * Reports whether the account has a working Meta (Facebook/Instagram) Ads connection: OAuth
   * status, token validity, the selected ad account, and the next step when something is missing
   * (connect, reauthorize, or select an ad account). Contains no secrets. Call this first when any
   * Meta Ads operation fails with a readiness error.
   *
   * Operation `marketing.metaAds.connection.status.get` (query, beta, contract v1).
   *
   * @example Check Meta Ads readiness before pulling campaign data
   * ```ts
   * await moreflow.marketing.metaAdsConnectionStatusGet({});
   * ```
   *
   * @example marketing.metaAds.connection.status.get
   * ```ts
   * await moreflow.marketing.metaAdsConnectionStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsConnectionStatusGet(
    input?: MarketingContractMap["marketing.metaAds.connection.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.connection.status.get"]['output']>;

  /**
   * Create marketing Meta ads conversions backfill run.
   *
   * Sends every stored CRM conversion event that is still inside Meta's attribution window but was
   * never delivered to the Meta Conversions API, in one run. Sent events cannot be recalled, so
   * inspect what would be sent with marketing.metaAds.conversions.backfillStatus.get first. Requires
   * configured conversion settings.
   *
   * Operation `marketing.metaAds.conversions.backfillRuns.create` (mutation, beta, contract v3).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_BACKFILL_FAILED`: Meta conversion backfill failed while rehydrating or sending events.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   *
   * @example marketing.metaAds.conversions.backfillRuns.create
   * ```ts
   * await moreflow.marketing.metaAdsConversionsBackfillRunsCreate({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsConversionsBackfillRunsCreate(
    input?: MarketingContractMap["marketing.metaAds.conversions.backfillRuns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversions.backfillRuns.create"]['output']>;

  /**
   * Get marketing Meta ads conversions backfill status.
   *
   * Counts and previews CRM conversion events (leads, appointments, contracts, payments) that
   * happened while tracking was not configured but still fall inside Meta's attribution window and
   * could be delivered retroactively. Also reports when the scheduled delivery job last succeeded
   * (lastRunAt) so a stalled worker is visible. Nothing is sent; run the backfill mutation to
   * deliver them.
   *
   * Operation `marketing.metaAds.conversions.backfillStatus.get` (query, beta, contract v1).
   *
   * @example See how many past conversions a backfill would send
   * ```ts
   * await moreflow.marketing.metaAdsConversionsBackfillStatusGet({});
   * ```
   *
   * @example marketing.metaAds.conversions.backfillStatus.get
   * ```ts
   * await moreflow.marketing.metaAdsConversionsBackfillStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsConversionsBackfillStatusGet(
    input?: MarketingContractMap["marketing.metaAds.conversions.backfillStatus.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversions.backfillStatus.get"]['output']>;

  /**
   * Get marketing Meta ads conversion settings.
   *
   * Returns the stored conversion settings for the account: the selected Meta pixel id and the event
   * names mapped to CRM milestones (for example lead created, appointment booked, contract signed,
   * invoice paid). Null values mean the step has not been configured yet. readiness here describes
   * configuration only, not delivery; for whether events are received, read
   * marketing.metaAds.conversionTracking.status.get (eventHealth). Read-only; change them with the
   * conversion settings set operation.
   *
   * Operation `marketing.metaAds.conversionSettings.get` (query, beta, contract v1).
   *
   * @example Show current pixel and event mapping in settings
   * ```ts
   * await moreflow.marketing.metaAdsConversionSettingsGet({});
   * ```
   *
   * @example marketing.metaAds.conversionSettings.get
   * ```ts
   * await moreflow.marketing.metaAdsConversionSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsConversionSettingsGet(
    input?: MarketingContractMap["marketing.metaAds.conversionSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversionSettings.get"]['output']>;

  /**
   * Update marketing Meta ads conversion settings.
   *
   * Stores which Meta pixel receives conversion events and the Meta event name sent for each CRM
   * milestone (lead created, appointment booked, contract signed, invoice paid). Pick the pixel from
   * marketing.metaAds.pixels.list; calling again with the previous values restores them. This
   * changes configuration only and sends no events.
   *
   * Operation `marketing.metaAds.conversionSettings.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_PIXEL_NOT_ACCESSIBLE`: The selected Meta pixel is not accessible to the connected ad
   *   account. Recovery: `marketing.metaAds.connection.status.get`.
   *
   * @example marketing.metaAds.conversionSettings.update
   * ```ts
   * await moreflow.marketing.metaAdsConversionSettingsUpdate({
   *   pixelId: "1234567890123456"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsConversionSettingsUpdate(
    input?: MarketingContractMap["marketing.metaAds.conversionSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversionSettings.update"]['output']>;

  /**
   * Get marketing Meta ads conversion tracking status.
   *
   * Two separate facts. `configured` is setup only (Meta connection, ad account, pixel, event
   * names). `eventHealth.status` is delivery: `receiving` when the selected pixel fired in the last
   * 7 days, `not_receiving` when it did not, `unknown` when it could not be checked.
   * `settings.readiness.ready` is true only when configured AND receiving. A configured setup is NOT
   * evidence that events arrive. If a user reports that the pixel is blocked, paused, or silent,
   * treat that report as the observed state and do not contradict it from configuration. When
   * not_receiving, follow eventHealth.recovery (Events Manager diagnostics, data-sharing
   * restrictions, pixel re-verification). Contains no secrets.
   *
   * Operation `marketing.metaAds.conversionTracking.status.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   *
   * @example Diagnose missing Meta lead events
   * ```ts
   * await moreflow.marketing.metaAdsConversionTrackingStatusGet({});
   * ```
   *
   * @example marketing.metaAds.conversionTracking.status.get
   * ```ts
   * await moreflow.marketing.metaAdsConversionTrackingStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsConversionTrackingStatusGet(
    input?: MarketingContractMap["marketing.metaAds.conversionTracking.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversionTracking.status.get"]['output']>;

  /**
   * Create marketing Meta ads creative.
   *
   * Creates a website image or video ad creative using an explicit authorized pageId from
   * marketing.metaAds.pages.list. The Page is verified against the selected ad account before
   * creation. Provide either an imageHash or a videoId; videos also require an uploaded
   * thumbnailImageHash. Includes link URL, primary text, headline, and call to action. Click
   * tagging: the creative url_tags add the UTMs the link URL does not set (utm_source=meta,
   * utm_medium=paid_social, utm_campaign={{campaign.name}}, utm_content={{ad.id}}); UTMs in the link
   * URL are kept. Returns the creative id for marketing.metaAds.ads.create. Creating a creative does
   * not spend budget; it can be left unused or deleted in Meta.
   *
   * Operation `marketing.metaAds.creatives.create` (mutation, beta, contract v1).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_PAGE_VERIFICATION_FAILED`: Meta Ads could not verify Page advertising access.
   *   Recovery: `marketing.metaAds.pages.list`.
   * - `META_ADS_PAGE_UNAVAILABLE`: The selected Page is not eligible to advertise for the selected
   *   Meta ad account. Recovery: `marketing.metaAds.pages.list`.
   *
   * @example Image creative for a webinar landing page
   * ```ts
   * await moreflow.marketing.metaAdsCreativesCreate({
   *   pageId: "109876543210987",
   *   name: "Webinar Herbst 2026 - Bild 1:1",
   *   linkUrl: "https://www.nordlicht-consulting.example/webinar",
   *   primaryText: "Kostenloses Webinar: So gewinnen Sie planbar neue B2B-Kunden.",
   *   headline: "Jetzt Platz sichern",
   *   callToAction: "sign_up",
   *   imageHash: "3a7f9c2e1b8d4f6a5c0e9b7d2a1f4c8e"
   * });
   * ```
   *
   * @example marketing.metaAds.creatives.create
   * ```ts
   * await moreflow.marketing.metaAdsCreativesCreate({
   *   pageId: "109876543210987",
   *   name: "Webinar Creative 1",
   *   linkUrl: "https://example.com/webinar",
   *   primaryText: "Join our free webinar.",
   *   headline: "Reserve your seat",
   *   callToAction: "sign_up",
   *   imageHash: "3a7f9c2e1b8d4f6a5c0e9b7d2a1f4c8e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsCreativesCreate(
    input: MarketingContractMap["marketing.metaAds.creatives.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.creatives.create"]['output']>;

  /**
   * List marketing Meta ads creative signals.
   *
   * Lists ads of the connected Meta ad account with frequency, CTR trend, and result-cost trend
   * between startDate and endDate, flagging creatives that show fatigue or audience saturation, and
   * the hook signal of each video ad (3-second video plays and their share of impressions). Returns
   * up to limit ads, or only those of the given adIds that Meta returned (compare against adIds to
   * find unread ones). Read-only; requires the Meta Ads provider connection.
   *
   * Operation `marketing.metaAds.creativeSignals.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.creativeSignals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.creativeSignals.list`.
   *
   * @example Find fatigued creatives in the last 30 days
   * ```ts
   * await moreflow.marketing.metaAdsCreativeSignalsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.metaAds.creativeSignals.list
   * ```ts
   * await moreflow.marketing.metaAdsCreativeSignalsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsCreativeSignalsList(
    input: MarketingContractMap["marketing.metaAds.creativeSignals.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.creativeSignals.list"]['output']>;

  /**
   * List marketing Meta ads pages.
   *
   * Reads a bounded page of Pages eligible to advertise for the tenant-selected Meta ad account.
   * Select an explicit returned id as pageId when creating a creative. Cursors remain scoped to this
   * tenant and selected ad account; no account id or Page access token is accepted or returned.
   *
   * Operation `marketing.metaAds.pages.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.pages.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.pages.list`.
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_INVALID_RESPONSE`: Meta Ads returned incomplete Page identity data. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Choose a Page identity for a website creative
   * ```ts
   * await moreflow.marketing.metaAdsPagesList({
   *   limit: 25
   * });
   * ```
   *
   * @example marketing.metaAds.pages.list
   * ```ts
   * await moreflow.marketing.metaAdsPagesList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsPagesList(
    input?: MarketingContractMap["marketing.metaAds.pages.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.pages.list"]['output']>;

  /**
   * Get marketing Meta ads performance.
   *
   * Pulls account-level insights (spend, impressions, clicks, leads, cost per result) from the
   * connected Meta ad account between startDate and endDate, both inclusive calendar dates. Requires
   * a connected Meta Ads provider; check marketing.metaAds.connection.status.get when the readiness
   * requirement fails.
   *
   * Operation `marketing.metaAds.performance.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Monthly spend and results for August
   * ```ts
   * await moreflow.marketing.metaAdsPerformanceGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.metaAds.performance.get
   * ```ts
   * await moreflow.marketing.metaAdsPerformanceGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsPerformanceGet(
    input: MarketingContractMap["marketing.metaAds.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.performance.get"]['output']>;

  /**
   * List marketing Meta ads pixels.
   *
   * Fetches from Meta the pixels (datasets) attached to the tenant's selected ad account with id and
   * name, so one can be chosen for conversion tracking. Requires a working Meta Ads connection and a
   * selected ad account. Read-only against the provider.
   *
   * Operation `marketing.metaAds.pixels.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.pixels.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_PIXEL_LIST_FAILED`: Meta Ads could not list pixels for the selected ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.pixels.list`.
   *
   * @example Choose a pixel for conversion tracking
   * ```ts
   * await moreflow.marketing.metaAdsPixelsList({});
   * ```
   *
   * @example marketing.metaAds.pixels.list
   * ```ts
   * await moreflow.marketing.metaAdsPixelsList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsPixelsList(
    input?: MarketingContractMap["marketing.metaAds.pixels.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.pixels.list"]['output']>;

  /**
   * Update marketing Meta ads resource status.
   *
   * Sets the delivery status of one Meta Ads resource (campaign, ad_set, or ad, addressed by its
   * numeric Meta id) to active or paused through the Marketing API and writes an integration audit
   * entry. Returns the previous status so the change can be reverted with the same operation.
   * Requires an owner or administrator and a connected Meta Ads account; enabling a resource resumes
   * ad spend.
   *
   * Operation `marketing.metaAds.resourceStatus.update` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Pause an underperforming ad set
   * ```ts
   * await moreflow.marketing.metaAdsResourceStatusUpdate({
   *   resourceType: "ad_set",
   *   resourceId: "120210987654321098",
   *   status: "paused"
   * });
   * ```
   *
   * @example marketing.metaAds.resourceStatus.update
   * ```ts
   * await moreflow.marketing.metaAdsResourceStatusUpdate({
   *   resourceType: "ad_set",
   *   resourceId: "120210987654321001",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metaAdsResourceStatusUpdate(
    input: MarketingContractMap["marketing.metaAds.resourceStatus.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.resourceStatus.update"]['output']>;

  /**
   * Create marketing openai ads ad group.
   *
   * Creates a paused ad group under a ChatGPT Ads campaign with a fixed maximum bid in micros of the
   * ad account currency (currency must match the account, at most 500 units) and optional context
   * hints describing the conversations the ads fit. The bid is per 1000 impressions for impressions
   * campaigns, per click for clicks campaigns and the target cost per conversion for conversions
   * campaigns. Nothing is delivered until the campaign, ad group and an ad are active. Requires an
   * owner or administrator.
   *
   * Operation `marketing.openaiAds.adGroups.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CURRENCY_MISMATCH`: The requested currency does not match the ad account currency.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads campaign or ad group was not found.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad group is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Ad group for B2B lead generation questions with a 2 EUR click bid
   * ```ts
   * await moreflow.marketing.openaiAdsAdGroupsCreate({
   *   campaignId: "cmpn_101",
   *   name: "B2B Leadgenerierung",
   *   contextHints: [
   *     "Wie gewinne ich planbar neue B2B-Kunden?"
   *   ],
   *   maxBid: {
   *     amountCents: 200,
   *     currency: "EUR"
   *   }
   * });
   * ```
   *
   * @example Create a paused ad group
   * ```ts
   * await moreflow.marketing.openaiAdsAdGroupsCreate({
   *   campaignId: "cmpn_101",
   *   name: "Trail Running",
   *   contextHints: [
   *     "marathon training"
   *   ],
   *   maxBid: {
   *     amountCents: 200,
   *     currency: "EUR"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsAdGroupsCreate(
    input: MarketingContractMap["marketing.openaiAds.adGroups.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.adGroups.create"]['output']>;

  /**
   * Get marketing openai ads ad group.
   *
   * Returns one ChatGPT Ads ad group with its campaign, status, context hints, billing event and
   * maximum bid in micros of the account currency.
   *
   * Operation `marketing.openaiAds.adGroups.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Ad group before a bid change
   * ```ts
   * await moreflow.marketing.openaiAdsAdGroupsGet({
   *   adGroupId: "adgrp_301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsAdGroupsGet(
    input: MarketingContractMap["marketing.openaiAds.adGroups.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.adGroups.get"]['output']>;

  /**
   * List marketing openai ads ad groups.
   *
   * Returns the ad groups of one ChatGPT Ads campaign with status, context hints and maximum bid in
   * micros of the account currency. Pass nextCursor as cursor for the next page; null on the last
   * page.
   *
   * Operation `marketing.openaiAds.adGroups.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.openaiAds.adGroups.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.openaiAds.adGroups.list`.
   *
   * @example Ad groups of the spring campaign
   * ```ts
   * await moreflow.marketing.openaiAdsAdGroupsList({
   *   campaignId: "cmpn_101",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsAdGroupsList(
    input: MarketingContractMap["marketing.openaiAds.adGroups.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.adGroups.list"]['output']>;

  /**
   * Update marketing openai ads ad group.
   *
   * Updates one ChatGPT Ads ad group. contextHints replaces the complete list; maxBid sets the fixed
   * maximum bid in micros of the ad account currency (at most 500 units) and keeps the billing
   * event. Returns the previous values to revert with the same operation. Requires an owner or
   * administrator.
   *
   * Operation `marketing.openaiAds.adGroups.update` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CURRENCY_MISMATCH`: The requested currency does not match the ad account currency.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads campaign or ad group was not found.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad group is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Lower the click bid to 1.50 EUR
   * ```ts
   * await moreflow.marketing.openaiAdsAdGroupsUpdate({
   *   adGroupId: "adgrp_301",
   *   maxBid: {
   *     amountCents: 150,
   *     currency: "EUR"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsAdGroupsUpdate(
    input: MarketingContractMap["marketing.openaiAds.adGroups.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.adGroups.update"]['output']>;

  /**
   * Create marketing openai ads ad.
   *
   * Creates a paused chat card ad: title (3–50 characters), text (at most 100 characters), an
   * http(s) landing page OpenAI’s crawler can reach, and one image fileId from
   * marketing.openaiAds.images.create, or 4–6 square images where OpenAI enabled multi-image ads.
   * OpenAI reviews the ad (reviewStatus in_review, approved or rejected); check it with
   * marketing.openaiAds.ads.get, render it with marketing.openaiAds.ads.preview.get and activate
   * with marketing.openaiAds.resourceStatus.update. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.ads.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource or media asset was not
   *   found. Recovery: `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The requested media library asset was not found. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media library resolution is temporarily unavailable.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_IMAGE_UNSUPPORTED`: The image format, dimensions, or count is not supported.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Chat card for the autumn webinar
   * ```ts
   * await moreflow.marketing.openaiAdsAdsCreate({
   *   adGroupId: "adgrp_301",
   *   name: "Webinar Herbst - Karte 1",
   *   title: "Kostenloses B2B-Webinar",
   *   body: "So gewinnst du planbar neue Kunden – live am 12. November.",
   *   targetUrl: "https://www.nordlicht-consulting.example/webinar",
   *   fileIds: [
   *     "file_901"
   *   ]
   * });
   * ```
   *
   * @example Create a paused chat card ad
   * ```ts
   * await moreflow.marketing.openaiAdsAdsCreate({
   *   adGroupId: "adgrp_301",
   *   name: "Autumn Card",
   *   title: "Coaching for Founders",
   *   body: "Book your free strategy call today.",
   *   targetUrl: "https://example.com/coaching",
   *   fileIds: [
   *     "file_901"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsAdsCreate(
    input: MarketingContractMap["marketing.openaiAds.ads.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.create"]['output']>;

  /**
   * Get marketing openai ads ad.
   *
   * Returns one ChatGPT chat card ad with status, review status and reasons, creative and the
   * serving issues OpenAI reports (why an active ad does not deliver). A rejected ad must be edited
   * with marketing.openaiAds.ads.update to be reviewed again.
   *
   * Operation `marketing.openaiAds.ads.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Why the new chat card does not serve
   * ```ts
   * await moreflow.marketing.openaiAdsAdsGet({
   *   adId: "ad_501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsAdsGet(
    input: MarketingContractMap["marketing.openaiAds.ads.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.get"]['output']>;

  /**
   * List marketing openai ads ads.
   *
   * Returns the ads of one ChatGPT Ads ad group with status, review status and creative (title,
   * text, landing page, images). Pass nextCursor as cursor for the next page; null on the last page.
   *
   * Operation `marketing.openaiAds.ads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.openaiAds.ads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.openaiAds.ads.list`.
   *
   * @example Ads of the trail running ad group
   * ```ts
   * await moreflow.marketing.openaiAdsAdsList({
   *   adGroupId: "adgrp_301",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsAdsList(
    input: MarketingContractMap["marketing.openaiAds.ads.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.list"]['output']>;

  /**
   * Get marketing openai ads ads preview.
   *
   * Returns OpenAI’s rendered preview of one ad as iframe HTML, valid for 24 hours. A paused,
   * submitted ad can be previewed. The preview shows appearance only; review status and serving
   * issues come from marketing.openaiAds.ads.get.
   *
   * Operation `marketing.openaiAds.ads.preview.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Preview the new chat card before activating it
   * ```ts
   * await moreflow.marketing.openaiAdsAdsPreviewGet({
   *   adId: "ad_501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsAdsPreviewGet(
    input: MarketingContractMap["marketing.openaiAds.ads.preview.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.preview.get"]['output']>;

  /**
   * Update marketing openai ads ad.
   *
   * Updates one ChatGPT chat card ad; fields left out keep their current value. A changed creative
   * is a new version that OpenAI reviews again, also to fix a rejected ad. A single-image ad stays
   * single-image and a multi-image ad keeps 4–6 images; to switch, create a new ad. Returns the
   * previous ad to revert with the same operation. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.ads.update` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource or media asset was not
   *   found. Recovery: `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The requested media library asset was not found. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media library resolution is temporarily unavailable.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_IMAGE_UNSUPPORTED`: The image format, dimensions, or count is not supported.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Shorten the text of a rejected chat card
   * ```ts
   * await moreflow.marketing.openaiAdsAdsUpdate({
   *   adId: "ad_501",
   *   body: "Live-Webinar: planbar neue B2B-Kunden gewinnen."
   * });
   * ```
   *
   * @example Update the chat card copy
   * ```ts
   * await moreflow.marketing.openaiAdsAdsUpdate({
   *   adId: "ad_501",
   *   title: "Executive Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsAdsUpdate(
    input: MarketingContractMap["marketing.openaiAds.ads.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.update"]['output']>;

  /**
   * Create marketing openai ads campaign.
   *
   * Creates a campaign in the connected ChatGPT Ads (OpenAI Ads) account, always paused so nothing
   * is delivered until an ad group and an ad exist and it is activated with
   * marketing.openaiAds.resourceStatus.update. The budget is daily or lifetime in micros of the ad
   * account currency (currency must match the account), at most 500 units. biddingType impressions,
   * clicks or conversions is fixed after creation; conversions optimizes for one standard event
   * (lead_created, appointment_scheduled or order_created) that moreflow set up on connect and needs
   * conversion bidding enabled by OpenAI, otherwise use clicks. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.campaigns.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CURRENCY_MISMATCH`: The requested currency does not match the ad account currency.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_CONVERSION_EVENT_UNAVAILABLE`: The requested conversion event setting is not
   *   configured on the connected ChatGPT Ads account. Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads campaign was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads campaign is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Paused clicks campaign for Germany and Austria with 30 EUR per day
   * ```ts
   * await moreflow.marketing.openaiAdsCampaignsCreate({
   *   name: "Herbstaktion 2026 - ChatGPT",
   *   biddingType: "clicks",
   *   budget: {
   *     period: "daily",
   *     amountCents: 3000,
   *     currency: "EUR"
   *   },
   *   countries: [
   *     "DE",
   *     "AT"
   *   ]
   * });
   * ```
   *
   * @example Lead-optimized campaign with a 400 EUR lifetime budget
   * ```ts
   * await moreflow.marketing.openaiAdsCampaignsCreate({
   *   name: "Webinar Leads - ChatGPT",
   *   biddingType: "conversions",
   *   conversionEvent: "lead_created",
   *   budget: {
   *     period: "lifetime",
   *     amountCents: 40000,
   *     currency: "EUR"
   *   },
   *   countries: [
   *     "DE"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsCampaignsCreate(
    input: MarketingContractMap["marketing.openaiAds.campaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.campaigns.create"]['output']>;

  /**
   * Get marketing openai ads campaign.
   *
   * Returns one ChatGPT Ads campaign with status, bidding type, budget in micros of the account
   * currency, targeted countries and location ids, schedule and conversion event settings.
   *
   * Operation `marketing.openaiAds.campaigns.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Campaign before a budget change
   * ```ts
   * await moreflow.marketing.openaiAdsCampaignsGet({
   *   campaignId: "cmpn_101"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsCampaignsGet(
    input: MarketingContractMap["marketing.openaiAds.campaigns.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.campaigns.get"]['output']>;

  /**
   * List marketing openai ads campaigns.
   *
   * Returns the campaigns of the connected ChatGPT Ads (OpenAI Ads) account, newest first, with
   * status, bidding type, budget in micros of the account currency, targeted countries and
   * conversion event settings. Pass nextCursor as cursor for the next page; null on the last page.
   *
   * Operation `marketing.openaiAds.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.openaiAds.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.openaiAds.campaigns.list`.
   *
   * @example First page of ChatGPT Ads campaigns
   * ```ts
   * await moreflow.marketing.openaiAdsCampaignsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsCampaignsList(
    input?: MarketingContractMap["marketing.openaiAds.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.campaigns.list"]['output']>;

  /**
   * Update marketing openai ads campaign.
   *
   * Updates one ChatGPT Ads campaign. budget replaces the whole budget (daily or lifetime, micros of
   * the ad account currency, at most 500 units); countries replaces the complete list of targeted
   * countries while other targeting (location ids, exclusions, platforms, audiences) is kept.
   * Bidding type and conversion event cannot change; create a new campaign instead. Returns the
   * previous values to revert with the same operation. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.campaigns.update` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CURRENCY_MISMATCH`: The requested currency does not match the ad account currency.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_CONVERSION_EVENT_UNAVAILABLE`: The requested conversion event setting is not
   *   configured on the connected ChatGPT Ads account. Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads campaign was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads campaign is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Raise the daily budget to 45 EUR
   * ```ts
   * await moreflow.marketing.openaiAdsCampaignsUpdate({
   *   campaignId: "cmpn_101",
   *   budget: {
   *     period: "daily",
   *     amountCents: 4500,
   *     currency: "EUR"
   *   }
   * });
   * ```
   *
   * @example Add Switzerland to the targeted countries
   * ```ts
   * await moreflow.marketing.openaiAdsCampaignsUpdate({
   *   campaignId: "cmpn_101",
   *   countries: [
   *     "DE",
   *     "AT",
   *     "CH"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsCampaignsUpdate(
    input: MarketingContractMap["marketing.openaiAds.campaigns.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.campaigns.update"]['output']>;

  /**
   * Get marketing openai ads connection.
   *
   * Returns whether ChatGPT Ads is connected, the ad account, the pixel, the created conversion
   * event settings and the next step (connect, paste_conversion_credentials, none).
   *
   * Operation `marketing.openaiAds.connection.get` (query, beta, contract v1).
   *
   * @example Read the ChatGPT Ads connection
   * ```ts
   * await moreflow.marketing.openaiAdsConnectionGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsConnectionGet(
    input?: MarketingContractMap["marketing.openaiAds.connection.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.connection.get"]['output']>;

  /**
   * Create marketing openai ads conversions retry.
   *
   * Delivers the account’s pending and retryable ChatGPT Ads conversions immediately instead of
   * waiting for the scheduled retry. Events older than 7 days are rejected by OpenAI and stay
   * failed.
   *
   * Operation `marketing.openaiAds.conversions.retries.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_TRACKING_NOT_READY`: ChatGPT Ads conversion tracking is not ready. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CONVERSIONS_KEY_UNAVAILABLE`: The stored Conversions API key could not be read or
   *   delivery failed. Recovery: `operations.discovery.get`.
   *
   * @example Resend pending conversions
   * ```ts
   * await moreflow.marketing.openaiAdsConversionsRetriesCreate({});
   * ```
   *
   * @example Resend up to 50 conversions
   * ```ts
   * await moreflow.marketing.openaiAdsConversionsRetriesCreate({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsConversionsRetriesCreate(
    input?: MarketingContractMap["marketing.openaiAds.conversions.retries.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.conversions.retries.create"]['output']>;

  /**
   * Create marketing openai ads conversions test event.
   *
   * Posts one synthetic lead_created event to the ChatGPT Ads Conversions API with validate_only,
   * using the stored pixel and key. OpenAI checks it without storing it, so it never counts in
   * reporting.
   *
   * Operation `marketing.openaiAds.conversions.testEvents.create` (mutation, beta, contract v1).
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
   * - `OPENAI_ADS_TRACKING_NOT_READY`: ChatGPT Ads conversion tracking is not ready. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CONVERSIONS_KEY_UNAVAILABLE`: The stored Conversions API key could not be read.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Send a test event
   * ```ts
   * await moreflow.marketing.openaiAdsConversionsTestEventsCreate({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsConversionsTestEventsCreate(
    input?: MarketingContractMap["marketing.openaiAds.conversions.testEvents.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.conversions.testEvents.create"]['output']>;

  /**
   * Create marketing openai ads image.
   *
   * Uploads one image of the account media library (JPEG, PNG or WebP, at least 640 × 640 pixels;
   * square for multi-image ads) to the connected ChatGPT Ads account and returns the fileId that
   * marketing.openaiAds.ads.create takes. A Studio ad export is uploaded only once its quality check
   * passed. The upload alone shows nothing to anyone.
   *
   * Operation `marketing.openaiAds.images.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource or media asset was not
   *   found. Recovery: `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The requested media library asset was not found. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media library resolution is temporarily unavailable.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_IMAGE_UNSUPPORTED`: The image format, dimensions, or count is not supported.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Upload the campaign key visual
   * ```ts
   * await moreflow.marketing.openaiAdsImagesCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @example Upload an image for a chat card
   * ```ts
   * await moreflow.marketing.openaiAdsImagesCreate({
   *   mediaAssetId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsImagesCreate(
    input: MarketingContractMap["marketing.openaiAds.images.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.images.create"]['output']>;

  /**
   * List marketing openai ads insights.
   *
   * Reads OpenAI Ads Insights rows of the connected ChatGPT Ads account between startDate and
   * endDate (YYYY-MM-DD in the ad account time zone, full days up to yesterday, at most 365 days) at
   * the chosen level (campaign, ad_group or ad), either one row per entity (granularity none) or per
   * entity and day (daily). Each row carries the entity id and name, its campaign and ad group,
   * spendCents, impressions, clicks, goal conversions with the click-through/view-through split,
   * attributed order_created sales and derived CTR, CPC, CPM, CPA and ROAS. Filter with campaignIds;
   * page with limit and cursor (nextCursor). Requires a connected ChatGPT Ads account. Read-only.
   *
   * Operation `marketing.openaiAds.insights.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.openaiAds.insights.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads reporting is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the report request. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.openaiAds.insights.list`.
   *
   * @example Campaign totals for September so far
   * ```ts
   * await moreflow.marketing.openaiAdsInsightsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-14",
   *   level: "campaign"
   * });
   * ```
   *
   * @example Daily ad-group rows of one campaign
   * ```ts
   * await moreflow.marketing.openaiAdsInsightsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-07",
   *   level: "ad_group",
   *   granularity: "daily",
   *   campaignIds: [
   *     "cmpn_123"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsInsightsList(
    input: MarketingContractMap["marketing.openaiAds.insights.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.insights.list"]['output']>;

  /**
   * Get marketing openai ads performance.
   *
   * Reads the OpenAI Ads Insights API for the connected ChatGPT Ads account between startDate and
   * endDate (YYYY-MM-DD in the ad account time zone, inclusive, full days up to yesterday, at most
   * 365 days). Returns spendCents, impressions, clicks, goal conversions with the
   * click-through/view-through split, attributed order_created sales (conversionValueCents) and
   * derived CTR, CPC, CPM, CPA and ROAS. Uses OpenAI's default 30-day click and 1-day view
   * attribution windows. Requires a connected ChatGPT Ads account; check
   * marketing.openaiAds.connection.get when it fails. Read-only.
   *
   * Operation `marketing.openaiAds.performance.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads reporting is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the report request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example ChatGPT Ads totals for the first week of September
   * ```ts
   * await moreflow.marketing.openaiAdsPerformanceGet({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-07"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsPerformanceGet(
    input: MarketingContractMap["marketing.openaiAds.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.performance.get"]['output']>;

  /**
   * Update marketing openai ads resource status.
   *
   * Sets one ChatGPT Ads campaign, ad group or ad to active or paused. An ad delivers only while its
   * campaign, ad group and the ad itself are active and OpenAI approved it, so launch by activating
   * the ad, then the ad group, then the campaign. Activation starts spend within the campaign
   * budget. Returns the previous status to revert with the same operation. Archived resources cannot
   * change. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.resourceStatus.update` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads resource is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Activate the approved chat card
   * ```ts
   * await moreflow.marketing.openaiAdsResourceStatusUpdate({
   *   resourceType: "ad",
   *   resourceId: "ad_501",
   *   status: "active"
   * });
   * ```
   *
   * @example Pause the campaign over the weekend
   * ```ts
   * await moreflow.marketing.openaiAdsResourceStatusUpdate({
   *   resourceType: "campaign",
   *   resourceId: "cmpn_101",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  openaiAdsResourceStatusUpdate(
    input: MarketingContractMap["marketing.openaiAds.resourceStatus.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.resourceStatus.update"]['output']>;

  /**
   * Get marketing performance history.
   *
   * Returns the stored daily marketing performance rows of an account for a date window, optionally
   * filtered by provider, external account, or entity level. The default window is the 28 days
   * ending yesterday in the account timezone; at most 90 days can be read at once. The per-provider
   * rollup sums each provider at one level (account, or property for Search Console) and reports
   * spend, impressions, clicks, conversions, leads, conversion value, CTR, CPC, CPL, CPA, ROAS, and
   * average position. The overall rollup covers paid ad providers only (Google Ads, Meta Ads, TikTok
   * Ads, ChatGPT Ads as openai_ads); Search Console organic clicks and impressions are reported per
   * provider but never added to overall CTR or CPC. CPL divides only the spend of providers that
   * report leads (cplSpend); Google Ads, TikTok Ads and ChatGPT Ads spend is excluded and their CPL
   * is null, with cplNote explaining the exclusion. Monetary totals are null when the window mixes
   * currencies. Reads persisted history only; a day that was not synced is absent, not estimated.
   *
   * Operation `marketing.performance.history.get` (query, beta, contract v1).
   *
   * @example Last 28 days for every connected provider
   * ```ts
   * await moreflow.marketing.performanceHistoryGet({});
   * ```
   *
   * @example One Meta ad account for a fixed window
   * ```ts
   * await moreflow.marketing.performanceHistoryGet({
   *   provider: "meta_ads",
   *   externalAccountId: "act_123",
   *   dateFrom: "2026-09-01",
   *   dateTo: "2026-09-28"
   * });
   * ```
   *
   * @example Read daily marketing performance history
   * ```ts
   * await moreflow.marketing.performanceHistoryGet({
   *   provider: "meta_ads",
   *   externalAccountId: "act_123",
   *   dateFrom: "2026-09-01",
   *   dateTo: "2026-09-28"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  performanceHistoryGet(
    input?: MarketingContractMap["marketing.performance.history.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.performance.history.get"]['output']>;

  /**
   * Create marketing target.
   *
   * Creates an account-scoped marketing target for an advertising account, campaign, Google Search
   * Console property, or tracked DataForSEO keyword. The target stores the selected metric,
   * threshold direction, evaluation window, and a baseline read from persisted performance or rank
   * history at creation time. A historical measurement is required; this operation does not call
   * providers live.
   *
   * Operation `marketing.targets.create` (mutation, beta, contract v1).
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
   * - `INSUFFICIENT_HISTORY`: Not enough persisted performance history exists to establish a baseline
   *   for the target. Recovery: `operations.discovery.get`.
   *
   * @example Set a Meta cost-per-lead target
   * ```ts
   * await moreflow.marketing.targetsCreate({
   *   metric: "cost_per_lead",
   *   scope: {
   *     provider: "meta_ads",
   *     externalAccountId: "act_123"
   *   },
   *   targetValue: 35,
   *   direction: "at_most",
   *   evaluationWindowDays: 30
   * });
   * ```
   *
   * @example Create a Meta cost-per-lead target
   * ```ts
   * await moreflow.marketing.targetsCreate({
   *   metric: "cost_per_lead",
   *   scope: {
   *     provider: "meta_ads",
   *     externalAccountId: "act_123"
   *   },
   *   targetValue: 35,
   *   direction: "at_most",
   *   evaluationWindowDays: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  targetsCreate(
    input: MarketingContractMap["marketing.targets.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.create"]['output']>;

  /**
   * Delete marketing target.
   *
   * Retires an active marketing target so it no longer represents a current objective. The target,
   * creation baseline, and retirement reason remain readable for review and digest history;
   * expectedRevision prevents a concurrent change from being overwritten.
   *
   * Operation `marketing.targets.delete` (mutation, beta, contract v1).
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
   * - `CONFLICT`: The marketing target revision changed before it could be deleted. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Retire a finished campaign target
   * ```ts
   * await moreflow.marketing.targetsDelete({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 2,
   *   retirementReason: "Campaign completed."
   * });
   * ```
   *
   * @example Retire a marketing target
   * ```ts
   * await moreflow.marketing.targetsDelete({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   retirementReason: "Replaced by Q4 target"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  targetsDelete(
    input: MarketingContractMap["marketing.targets.delete"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.delete"]['output']>;

  /**
   * Get marketing target.
   *
   * Reads an account marketing target and evaluates the same metric and scope over its stored
   * evaluation window using persisted performance history. Returns the baseline captured at
   * creation, current value, signed delta, raw trend, and whether the current value meets the target
   * direction.
   *
   * Operation `marketing.targets.get` (query, beta, contract v1).
   *
   * @example Check a CPL target
   * ```ts
   * await moreflow.marketing.targetsGet({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a"
   * });
   * ```
   *
   * @example Get a marketing target
   * ```ts
   * await moreflow.marketing.targetsGet({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  targetsGet(
    input: MarketingContractMap["marketing.targets.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.get"]['output']>;

  /**
   * List marketing targets.
   *
   * Lists the account marketing targets, optionally filtered by active or retired status. Each
   * target includes its immutable creation baseline, current value over its evaluation window,
   * delta, trend, and whether the caller can manage it. Current values come from persisted marketing
   * performance history.
   *
   * Operation `marketing.targets.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("marketing.targets.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.targets.list`.
   *
   * @example Review active marketing targets
   * ```ts
   * await moreflow.marketing.targetsList({
   *   status: "active"
   * });
   * ```
   *
   * @example List active marketing targets
   * ```ts
   * await moreflow.marketing.targetsList({
   *   status: "active"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  targetsList(
    input?: MarketingContractMap["marketing.targets.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.list"]['output']>;

  /**
   * Update marketing target.
   *
   * Updates the target value, direction, or evaluation window of an active marketing target. The
   * creation baseline remains immutable, and expectedRevision prevents overwriting a concurrent
   * change. Metric and scope stay fixed so the objective retains its original measurement identity.
   *
   * Operation `marketing.targets.update` (mutation, beta, contract v1).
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
   * - `CONFLICT`: The marketing target revision changed before the update could be applied. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Lower the CPL threshold
   * ```ts
   * await moreflow.marketing.targetsUpdate({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   targetValue: 30
   * });
   * ```
   *
   * @example Update a marketing target value
   * ```ts
   * await moreflow.marketing.targetsUpdate({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   targetValue: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  targetsUpdate(
    input: MarketingContractMap["marketing.targets.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.update"]['output']>;

  /**
   * List marketing TikTok ads accounts.
   *
   * Fetches the advertiser accounts reachable with the account's TikTok Ads credential (id, name,
   * currency, status) and marks which one is currently selected. Requires an established connection;
   * change the selected advertiser in the moreflow web app. Read-only against the provider.
   *
   * Operation `marketing.tiktokAds.accounts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.accounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PROVIDER_ERROR`: TikTok Ads advertiser account lookup failed. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.accounts.list`.
   *
   * @example Show advertisers available for selection
   * ```ts
   * await moreflow.marketing.tiktokAdsAccountsList({});
   * ```
   *
   * @example marketing.tiktokAds.accounts.list
   * ```ts
   * await moreflow.marketing.tiktokAdsAccountsList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAccountsList(
    input?: MarketingContractMap["marketing.tiktokAds.accounts.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.accounts.list"]['output']>;

  /**
   * Update marketing TikTok ads ad group bid.
   *
   * Sets the bid of one ad group (numeric adGroupId) of the tenant-selected TikTok advertiser:
   * bidStrategy lowest_cost (no bid), cost_cap with bidCents as the target cost per conversion (oCPM
   * conversion goals such as convert and lead_generation) or bid_cap with bidCents as the bid per
   * click, per 1,000 impressions or per focused view (click, page_visit, reach, show, engaged_view,
   * engaged_view_fifteen; TikTok v1.3 sends both caps as BID_TYPE_CUSTOM, which Ads Manager calls
   * Cost Cap). The bid must stay below the ad group budget. A strategy that does not fit the
   * optimization goal is refused with the fitting one. Increases of more than 500 in the advertiser
   * currency within 24 hours, cumulative across calls, need explicit user approval. Returns the
   * previous strategy and amount for rollback with this same operation and writes an audit entry. A
   * financial commitment that requires an owner or administrator; read the current bid with
   * marketing.tiktokAds.adGroups.get.
   *
   * Operation `marketing.tiktokAds.adGroupBid.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid ad group payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_ABOVE_BUDGET`: The bid cap exceeds the ad group budget. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_AMOUNT_REQUIRED`: A positive bidCents is required for cost_cap or bid_cap. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_AMOUNT_UNEXPECTED`: bidCents must not be set for lowest_cost. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_SETUP_UNSUPPORTED`: The ad group uses a bid setup not managed by this operation.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_BID_STRATEGY_UNSUPPORTED`: The bid strategy does not fit the optimization goal.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Raise the cost cap of a lead ad group to 18 EUR
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupBidUpdate({
   *   adGroupId: "1798765432109876543",
   *   bidStrategy: "cost_cap",
   *   bidCents: 1800
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroupBid.update
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupBidUpdate({
   *   adGroupId: "1798765432109876543",
   *   bidStrategy: "cost_cap",
   *   bidCents: 1800,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdGroupBidUpdate(
    input: MarketingContractMap["marketing.tiktokAds.adGroupBid.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroupBid.update"]['output']>;

  /**
   * Update marketing TikTok ads ad group budget.
   *
   * Updates the budget of one TikTok ad group (numeric id) to budgetCents in the advertiser
   * currency, keeping its existing budget mode: per day for a daily budget, the total for the whole
   * schedule for a lifetime (total) budget. Increases of more than 500 within 24 hours, cumulative
   * across calls and measured on the lifetime amount for total budgets, need explicit user approval.
   * TikTok requires a new budget of at least 105% of the spend so far, which matters for lifetime
   * budgets. Records an integration audit entry and returns the previous budget for rollback. A
   * financial commitment bounded by the account cost policy; requires an owner or administrator.
   *
   * Operation `marketing.tiktokAds.adGroupBudget.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_CAMPAIGN_BUDGET_REQUIRED`: Campaign budget optimization is enabled; update the campaign
   *   budget instead. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Raise an ad group budget to 50 EUR
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupBudgetUpdate({
   *   adGroupId: "1798765432109876543",
   *   budgetCents: 5000
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroupBudget.update
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupBudgetUpdate({
   *   adGroupId: "1798765432109876543",
   *   budgetCents: 5000,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdGroupBudgetUpdate(
    input: MarketingContractMap["marketing.tiktokAds.adGroupBudget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroupBudget.update"]['output']>;

  /**
   * Create marketing TikTok ads ad group.
   *
   * Creates an ad group under an existing TikTok campaign with name, budget, optimization goal,
   * schedule start (UTC, "YYYY-MM-DD HH:mm:ss", sent to TikTok unchanged) and location ids from
   * marketing.tiktokAds.targeting.locations.list. Budget: budgetMode daily with dailyBudgetCents, or
   * total with totalBudgetCents and scheduleEndTime; each is capped by the account cost boundary of
   * 500, and a campaign with budget optimization takes no ad-group budget
   * (TIKTOK_CAMPAIGN_BUDGET_OPTIMIZATION_ON). Optional: scheduleEndTime, dayparting windows per
   * weekday, bidStrategy (lowest_cost, cost_cap with conversionBidPriceCents for convert and
   * lead_generation, bid_cap with bidPriceCents for click, page_visit, reach, show and the
   * engaged_view goals; a mismatch is refused with the fitting strategy), placements, gender,
   * operating systems, pacing, age groups, languages (marketing.tiktokAds.targeting.languages.list),
   * interest and behaviour categories (marketing.tiktokAds.targeting.interests.list) and included or
   * excluded audiences (marketing.tiktokAds.audiences.list). The goal must fit the campaign
   * objective (reach: reach or show; traffic: click; video_views: engaged_view or
   * engaged_view_fifteen; lead_generation: lead_generation, sent as an Instant Form lead ad group;
   * web_conversions: convert), otherwise TIKTOK_OPTIMIZATION_GOAL_MISMATCH names the fitting goal.
   * optimizationGoal convert also needs a pixelId (or pixelCode) of this advertiser and its
   * optimizationEvent from marketing.tiktokAds.pixels.list. Created disabled so no spend occurs
   * until enabled. Returns the numeric ad group id. A financial commitment that always requires
   * confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.adGroups.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_OPTIMIZATION_GOAL_MISMATCH`: Optimization goal does not match the campaign objective.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_CAMPAIGN_BUDGET_OPTIMIZATION_ON`: Campaign budget optimization is enabled; do not pass
   *   an ad group budget. Recovery: `operations.discovery.get`.
   * - `TIKTOK_AD_GROUP_BUDGET_REQUIRED`: An ad group budget is required when campaign budget
   *   optimization is off. Recovery: `operations.discovery.get`.
   * - `TIKTOK_BUDGET_MODE_MISMATCH`: Budget fields do not match the selected budgetMode. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SCHEDULE_END_REQUIRED`: scheduleEndTime is required for a total budget. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SCHEDULE_END_INVALID`: scheduleEndTime must be after scheduleStartTime. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_DAYPARTING_INVALID`: Dayparting windows are invalid or overlapping. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_STRATEGY_UNSUPPORTED`: Bid strategy does not fit the optimization goal. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_AMOUNT_REQUIRED`: A bid amount is required for cost_cap or bid_cap. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_AMOUNT_UNEXPECTED`: A bid amount was provided for lowest_cost or the wrong strategy.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_BID_ABOVE_BUDGET`: The bid cap exceeds the ad group budget. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_PIXEL_REQUIRED`: Conversion optimization requires a pixelId and optimizationEvent.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_PIXEL_NOT_FOUND`: The specified TikTok pixel was not found. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AUDIENCE_OVERLAP`: An audience cannot be both included and excluded. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BEHAVIOR_SCENE_REPEATED`: Each behavior targeting actionScene may appear at most once.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_BEHAVIOR_PLACEMENT_UNSUPPORTED`: Behavior targeting requires the TikTok placement.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Ad group for Germany with 30 EUR per day starting Monday
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupsCreate({
   *   campaignId: "1798765432100000001",
   *   name: "Webinar Herbst 2026 - DE",
   *   dailyBudgetCents: 3000,
   *   optimizationGoal: "lead_generation",
   *   scheduleStartTime: "2026-09-14 09:00:00",
   *   locationIds: [
   *     "2921044"
   *   ]
   * });
   * ```
   *
   * @example Two-week lifetime budget on weekday office hours with a cost cap
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupsCreate({
   *   campaignId: "1798765432100000001",
   *   name: "Beratung Q4 - 25-44",
   *   budgetMode: "total",
   *   totalBudgetCents: 40000,
   *   optimizationGoal: "lead_generation",
   *   scheduleStartTime: "2026-10-05 07:00:00",
   *   scheduleEndTime: "2026-10-19 21:00:00",
   *   dayparting: [
   *     {
   *       weekday: "monday",
   *       start: "08:00",
   *       end: "18:00"
   *     },
   *     {
   *       weekday: "tuesday",
   *       start: "08:00",
   *       end: "18:00"
   *     }
   *   ],
   *   bidStrategy: "cost_cap",
   *   conversionBidPriceCents: 1500,
   *   locationIds: [
   *     "2921044"
   *   ],
   *   ageGroups: [
   *     "age_25_34",
   *     "age_35_44"
   *   ],
   *   languages: [
   *     "de"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroups.create
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupsCreate({
   *   campaignId: "1798765432100000001",
   *   name: "Webinar Herbst 2026 - DE",
   *   dailyBudgetCents: 3000,
   *   currency: "EUR",
   *   optimizationGoal: "lead_generation",
   *   scheduleStartTime: "2026-09-14 09:00:00",
   *   locationIds: [
   *     "2921044"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdGroupsCreate(
    input: MarketingContractMap["marketing.tiktokAds.adGroups.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroups.create"]['output']>;

  /**
   * Get marketing TikTok ads ad group.
   *
   * Reads one ad group of the tenant-selected TikTok advertiser by numeric adGroupId: campaign id,
   * name, status, budget mode with budgetCents, schedule start and end (UTC "YYYY-MM-DD HH:mm:ss")
   * and dayparting, optimization goal and event, pixel, billing event, bid type with bid and
   * cost-cap prices in cents, pacing, placements, and the full targeting (locations, gender, age
   * groups, languages, interest and behaviour categories, included and excluded audiences, operating
   * systems, network types). The ad group must belong to the selected advertiser; otherwise
   * NOT_FOUND points at marketing.tiktokAds.adGroups.list. Requires a connected TikTok Ads account.
   * Read-only.
   *
   * Operation `marketing.tiktokAds.adGroups.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid or incomplete resource payload.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Inspect one ad group before editing its targeting
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupsGet({
   *   adGroupId: "1798765432109876543"
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroups.get
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupsGet({
   *   adGroupId: "1798765432109876543"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdGroupsGet(
    input: MarketingContractMap["marketing.tiktokAds.adGroups.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroups.get"]['output']>;

  /**
   * List marketing TikTok ads ad groups.
   *
   * Lists up to limit (default 50, max 100) ad groups of the selected TikTok advertiser, each with
   * its campaignId, status, dailyBudgetCents with its budgetMode (budget_mode_day, budget_mode_total
   * for lifetime, or budget_mode_infinite under campaign budget optimization), bid type with the
   * bidStrategy and bidCents marketing.tiktokAds.adGroupBid.update changes, optimization goal, and
   * reporting metrics between startDate and endDate (YYYY-MM-DD, at most 365 days). Use it to spot
   * ad groups whose spend or results are out of line with their budget. Requires a connected TikTok
   * Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.adGroups.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.adGroups.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.adGroups.list`.
   *
   * @example Review ad group budgets against last month's results
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroups.list
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdGroupsList(
    input: MarketingContractMap["marketing.tiktokAds.adGroups.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroups.list"]['output']>;

  /**
   * Update marketing TikTok ads ad group.
   *
   * Updates only the given fields of one ad group (numeric adGroupId) of the tenant-selected TikTok
   * advertiser: name, scheduleEndTime (UTC "YYYY-MM-DD HH:mm:ss", null to run continuously; a total
   * budget keeps an end), dayparting windows (null for all day), pacing, locations, gender,
   * operating systems, age groups, languages, interest and behaviour categories and included or
   * excluded audiences; a list replaces the current list and an empty list clears it. Placements and
   * the optimization event cannot change after creation (TikTok v1.3); create a new ad group
   * instead. Read the current values with marketing.tiktokAds.adGroups.get and ids from the
   * targeting and audience lists. Budget and bid change through
   * marketing.tiktokAds.adGroupBudget.update and marketing.tiktokAds.adGroupBid.update. Returns the
   * previous values for rollback with this same operation and writes an audit entry. Requires an
   * owner or administrator.
   *
   * Operation `marketing.tiktokAds.adGroups.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_GROUP_UPDATE_EMPTY`: At least one field to update must be provided. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SCHEDULE_END_REQUIRED`: A total budget ad group must keep a scheduleEndTime. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SCHEDULE_END_INVALID`: scheduleEndTime must be after scheduleStartTime. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_DAYPARTING_INVALID`: Dayparting windows are invalid. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AUDIENCE_OVERLAP`: An audience cannot be both included and excluded. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BEHAVIOR_SCENE_REPEATED`: Each behavior targeting actionScene may appear at most once.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_BEHAVIOR_PLACEMENT_UNSUPPORTED`: Behavior targeting requires the TikTok placement.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Narrow an ad group to German speakers aged 25-44 and end it on Friday
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupsUpdate({
   *   adGroupId: "1798765432109876543",
   *   ageGroups: [
   *     "age_25_34",
   *     "age_35_44"
   *   ],
   *   languages: [
   *     "de"
   *   ],
   *   scheduleEndTime: "2026-10-30 22:00:00"
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroups.update
   * ```ts
   * await moreflow.marketing.tiktokAdsAdGroupsUpdate({
   *   adGroupId: "1798765432109876543",
   *   name: "Webinar Winter 2026 - DE"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdGroupsUpdate(
    input: MarketingContractMap["marketing.tiktokAds.adGroups.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroups.update"]['output']>;

  /**
   * Create marketing TikTok ads ad.
   *
   * Creates one ad under an existing TikTok ad group from exactly one creative source: an uploaded
   * video (videoId plus coverImageId, the video thumbnail with the same aspect ratio, both from
   * marketing.tiktokAds.assets.create; runs on every placement), uploaded images (imageIds from
   * marketing.tiktokAds.assets.create: one image is a single_image ad for Pangle and Global App
   * Bundle placements only, 2-35 images a carousel_ads ad for the TikTok placement only, with
   * musicId from marketing.tiktokAds.music.list), or an existing TikTok post as a Spark Ad
   * (tiktokItemId from marketing.tiktokAds.sparkPosts.list or
   * marketing.tiktokAds.sparkPostAuthorizations.create; a post published from Content Studio has it
   * as the studio.posts.get externalId; TikTok placement only). Also takes ad text (max 100
   * characters; optional for Spark Ads, which show the post caption), landing page URL, a v1.3 call
   * to action, aigcDisclosure (true labels the ad AI-generated with TikTok SELF_DISCLOSURE), and the
   * posting identity from marketing.tiktokAds.identities.list: TT_USER or BC_AUTH_TT (with
   * identityAuthorizedBusinessCenterId) for uploaded creatives or posts, AUTH_CODE for authorized
   * posts, and CUSTOMIZED_USER only for uploaded creatives where TikTok still allows custom
   * identities (ad groups that run only on Pangle or Global App Bundle; an advertiser TikTok reports
   * as unable to use them fails with TIKTOK_CUSTOM_IDENTITY_UNAVAILABLE on the TikTok placement).
   * The identity is verified against the advertiser, image and carousel ads are checked against
   * their specs, and a format the ad group placements cannot serve fails with
   * TIKTOK_AD_FORMAT_PLACEMENT_MISMATCH naming the compatible placements. Created disabled; enable
   * the ad, ad group, and campaign with marketing.tiktokAds.resourceStatus.update to start delivery.
   * Returns the numeric ad id. Click tagging: the landing page URL gets the UTMs it does not set
   * (utm_source=tiktok, utm_medium=paid_social, utm_campaign=__CAMPAIGN_NAME__, utm_content=__CID__,
   * the ad id); UTMs it already sets are kept. Requires confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.ads.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_INPUT`: Ad input failed validation. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_FORMAT_PLACEMENT_MISMATCH`: Ad format is not compatible with the ad group placements.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_CUSTOM_IDENTITY_UNAVAILABLE`: Custom identities are not available for this advertiser or
   *   placement. Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_REQUIRED`: Lead generation ads require a published Instant Form pageId.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_NOT_SUPPORTED`: pageId is only supported for lead generation campaigns.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Video ad for the webinar landing page
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsCreate({
   *   adGroupId: "1798765432109876543",
   *   name: "Webinar Herbst 2026 - Video 9:16",
   *   videoId: "v10033g50000cq1r2a3b4c5d6e7f8g9h",
   *   coverImageId: "ad-image-7a1b2c3d4e5f",
   *   adText: "Kostenloses Webinar: planbar neue B2B-Kunden gewinnen.",
   *   landingPageUrl: "https://www.nordlicht-consulting.example/webinar",
   *   callToAction: "sign_up",
   *   identityType: "CUSTOMIZED_USER",
   *   identityId: "7312345678901234567"
   * });
   * ```
   *
   * @example Spark Ad boosting an authorized TikTok post
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsCreate({
   *   adGroupId: "1798765432109876543",
   *   name: "Webinar Herbst 2026 - Spark",
   *   tiktokItemId: "7429876543210987654",
   *   landingPageUrl: "https://www.nordlicht-consulting.example/webinar",
   *   callToAction: "sign_up",
   *   identityType: "AUTH_CODE",
   *   identityId: "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b"
   * });
   * ```
   *
   * @example marketing.tiktokAds.ads.create
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsCreate({
   *   adGroupId: "1798765432109876543",
   *   name: "Webinar Herbst 2026 - Video 9:16",
   *   videoId: "v10033g50000cq1r2a3b4c5d6e7f8g9h",
   *   coverImageId: "ad-image-7a1b2c3d4e5f",
   *   adText: "Kostenloses Webinar: planbar neue B2B-Kunden gewinnen.",
   *   landingPageUrl: "https://www.nordlicht-consulting.example/webinar",
   *   callToAction: "sign_up",
   *   identityType: "CUSTOMIZED_USER",
   *   identityId: "7312345678901234567"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdsCreate(
    input: MarketingContractMap["marketing.tiktokAds.ads.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.ads.create"]['output']>;

  /**
   * Get marketing TikTok ads ad.
   *
   * Reads one ad of the tenant-selected TikTok advertiser by numeric adId: ad group and campaign
   * ids, name, status, format, videoId, imageIds and the video cover image, ad text, call to action,
   * landing page, display name, posting identity (type, id, Business Center) and Spark Ads post id.
   * The ad must belong to the selected advertiser; otherwise NOT_FOUND points at
   * marketing.tiktokAds.ads.list. Use it before proposing copy or creative changes. Requires a
   * connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.ads.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid or incomplete resource payload.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Inspect one ad before improving its copy
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsGet({
   *   adId: "1798765432109876599"
   * });
   * ```
   *
   * @example marketing.tiktokAds.ads.get
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsGet({
   *   adId: "1798765432109876599"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdsGet(
    input: MarketingContractMap["marketing.tiktokAds.ads.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.ads.get"]['output']>;

  /**
   * List marketing TikTok ads ads.
   *
   * Lists up to limit (default 50, max 100) ads of the selected TikTok advertiser, optionally
   * narrowed to one campaignId and/or adGroupId, with ad, ad group and campaign ids, status and
   * secondary status, format, videoId or imageIds, ad text, landing page, call to action, posting
   * identity, and ad-level reporting metrics (spendCents, impressions, clicks, conversions, CTR,
   * CPA) between startDate and endDate (YYYY-MM-DD, at most 365 days). Use the id with
   * marketing.tiktokAds.resourceStatus.update (resourceType ad) and
   * marketing.tiktokAds.creativeSignals.list for video watch signals. Requires a connected TikTok
   * Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.ads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.ads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.ads.list`.
   *
   * @example Review the ads of one ad group for September
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   adGroupId: "1798765432109876543"
   * });
   * ```
   *
   * @example marketing.tiktokAds.ads.list
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdsList(
    input: MarketingContractMap["marketing.tiktokAds.ads.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.ads.list"]['output']>;

  /**
   * Update marketing TikTok ads ad.
   *
   * Updates one ad of the tenant-selected TikTok advertiser by numeric adId: name, adText (max 100
   * characters), callToAction (v1.3 set), landingPageUrl (or pageId, the Instant Form a
   * lead_generation ad opens instead; the ads.create destination rule applies), and/or the creative,
   * swapped with exactly one ads.create creative source (videoId with coverImageId, imageIds for a
   * single-image or carousel ad with musicId from marketing.tiktokAds.music.list, or tiktokItemId of
   * an authorized post for a Spark Ad), and optionally the posting identity (identityType with
   * identityId, for example AUTH_CODE when swapping in an authorized post). Only the passed fields
   * change; the ad format cannot change (TIKTOK_AD_FORMAT_CHANGE_NOT_SUPPORTED points at
   * ads.create). The current ad is read first (as marketing.tiktokAds.ads.get does); an unknown ad
   * fails with NOT_FOUND pointing at marketing.tiktokAds.ads.list, a request that changes nothing
   * with TIKTOK_AD_UPDATE_NO_CHANGES, an identity that cannot post the creative with
   * TIKTOK_IDENTITY_CREATIVE_MISMATCH, and a format the ad group placements cannot serve with
   * TIKTOK_AD_FORMAT_PLACEMENT_MISMATCH. The ad keeps its status; TikTok reviews the changed ad
   * again, and an active ad may pause delivery until approved. Returns previous and current values
   * (pass previous back to restore) and the audit event. Click tagging: the landing page URL gets
   * the UTMs it does not set (utm_source=tiktok, utm_medium=paid_social,
   * utm_campaign=__CAMPAIGN_NAME__, utm_content=__CID__, the ad id); UTMs it already sets are kept.
   * Requires confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.ads.update` (mutation, beta, contract v3).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_UPDATE_NO_CHANGES`: No fields changed compared to the current ad. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_FORMAT_CHANGE_NOT_SUPPORTED`: Ad format cannot be changed after creation. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_IDENTITY_REQUIRED`: A posting identity is required for the creative update. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_IDENTITY_CREATIVE_MISMATCH`: The posting identity cannot post the requested creative
   *   source. Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_REQUIRED`: Lead generation ads require a published Instant Form pageId.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_NOT_SUPPORTED`: pageId is only supported for lead generation campaigns.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_AD_LANDING_PAGE`: Lead generation ads cannot set a landingPageUrl instead of a
   *   lead form. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Sharper ad text and call to action
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsUpdate({
   *   adId: "1798765432109876599",
   *   adText: "Webinar am 12. November: planbar neue B2B-Kunden gewinnen.",
   *   callToAction: "sign_up"
   * });
   * ```
   *
   * @example Swap the creative for an authorized TikTok post
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsUpdate({
   *   adId: "1798765432109876599",
   *   tiktokItemId: "7429876543210987654",
   *   identityType: "AUTH_CODE",
   *   identityId: "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b"
   * });
   * ```
   *
   * @example marketing.tiktokAds.ads.update
   * ```ts
   * await moreflow.marketing.tiktokAdsAdsUpdate({
   *   adId: "1798765432109876599",
   *   adText: "Neuer Anzeigentext",
   *   callToAction: "sign_up"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAdsUpdate(
    input: MarketingContractMap["marketing.tiktokAds.ads.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.ads.update"]['output']>;

  /**
   * Create marketing TikTok ads asset.
   *
   * Resolves an account-owned media asset UUID, checks TikTok ad specs before uploading (video:
   * MP4/MOV, 9:16 recommended or 1:1/16:9, at least 540x960 for 9:16, 5-60 seconds, at most 500 MB;
   * image: JPG/PNG), and uploads it by URL to the selected advertiser's TikTok asset library
   * (file/video/ad/upload or file/image/ad/upload). Returns videoId for
   * marketing.tiktokAds.ads.create (or imageId for images). The id is stored per asset and
   * advertiser: calling again for the same asset returns the stored id without uploading (reused:
   * true) unless forceReupload is true. A spec violation fails with
   * TIKTOK_AD_CREATIVE_SPEC_VIOLATION listing what to change and nothing is uploaded. A Studio ad
   * export (or its cover still) is uploaded only once its ad quality check passed; before that it
   * fails with STUDIO_AD_QC_NOT_PASSED and the check's recovery. Uploading does not spend budget;
   * the asset stays in the TikTok library until removed there. Requires an owner or administrator.
   *
   * Operation `marketing.tiktokAds.assets.create` (mutation, beta, contract v2).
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
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The requested media asset was not found. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media asset resolution is unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_CREATIVE_SPEC_VIOLATION`: Media asset does not meet TikTok ad creative
   *   specifications. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads asset upload failed. Recovery: `operations.discovery.get`.
   *
   * @example Upload a finished 9:16 video for a TikTok ad
   * ```ts
   * await moreflow.marketing.tiktokAdsAssetsCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @example marketing.tiktokAds.assets.create
   * ```ts
   * await moreflow.marketing.tiktokAdsAssetsCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAssetsCreate(
    input: MarketingContractMap["marketing.tiktokAds.assets.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.assets.create"]['output']>;

  /**
   * List marketing TikTok ads audiences.
   *
   * Reads one page (limit up to 100, continue with cursor = nextCursor) of the custom and lookalike
   * audiences the selected TikTok advertiser owns or was shared, with audienceId, name,
   * audienceType, sub type, coverageCount (matched users), isValid (false while calculating or after
   * expiry), isExpiring, shared and owner flags, lookalike settings, status messages, and create and
   * expiry times, plus nextCursor (null on the last page). Optionally filter by audienceIds. Returns
   * audience metadata only, never customer data. Use a valid audienceId to include or exclude the
   * audience in TikTok ad group targeting. Requires a connected TikTok Ads account authorized for
   * audience management. Read-only.
   *
   * Operation `marketing.tiktokAds.audiences.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.audiences.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.audiences.list`.
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks audience read
   *   permissions. Recovery: `operations.discovery.get`.
   * - `TIKTOK_TARGETING_REQUEST_INVALID`: TikTok Ads rejected the audience lookup parameters.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example List the first page of audiences
   * ```ts
   * await moreflow.marketing.tiktokAdsAudiencesList({
   *   limit: 50
   * });
   * ```
   *
   * @example Read two specific audiences
   * ```ts
   * await moreflow.marketing.tiktokAdsAudiencesList({
   *   audienceIds: [
   *     "6900000000000000001",
   *     "6900000000000000002"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.audiences.list
   * ```ts
   * await moreflow.marketing.tiktokAdsAudiencesList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsAudiencesList(
    input?: MarketingContractMap["marketing.tiktokAds.audiences.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.audiences.list"]['output']>;

  /**
   * Update marketing TikTok ads campaign budget.
   *
   * Updates the campaign budget of one TikTok campaign (numeric campaignId) to budgetCents in the
   * advertiser currency, keeping its budget mode (daily or lifetime), and records an integration
   * audit entry. Returns the previous budget for rollback. With campaign budget optimization this is
   * the only budget of the campaign; a campaign without a campaign budget (BUDGET_MODE_INFINITE)
   * fails with TIKTOK_AD_GROUP_BUDGET_REQUIRED pointing at marketing.tiktokAds.adGroupBudget.update.
   * Increases are measured cumulatively per campaign over a rolling 24 hours; more than the account
   * cost boundary of 500 fails with CONFIRMATION_REQUIRED (details.approvalRequirement) until the
   * user approves the exact change. A financial commitment; requires an owner or administrator.
   *
   * Operation `marketing.tiktokAds.campaignBudget.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid campaign payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_GROUP_BUDGET_REQUIRED`: Campaign has no campaign-level budget; update ad group
   *   budgets instead. Recovery: `operations.discovery.get`.
   * - `TIKTOK_CAMPAIGN_BUDGET_MODE_UNSUPPORTED`: The campaign budget mode is not supported by this
   *   operation. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Raise a campaign budget to 80 EUR
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignBudgetUpdate({
   *   campaignId: "1798765432109876500",
   *   budgetCents: 8000
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaignBudget.update
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignBudgetUpdate({
   *   campaignId: "1798765432109876500",
   *   budgetCents: 8000,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsCampaignBudgetUpdate(
    input: MarketingContractMap["marketing.tiktokAds.campaignBudget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaignBudget.update"]['output']>;

  /**
   * Create marketing TikTok ads campaign.
   *
   * Creates a campaign in the connected TikTok advertiser account with the given name and objective,
   * always disabled so nothing is delivered until an ad group and ad exist and it is enabled
   * explicitly. Optional campaignBudget (budgetMode budget_mode_day or budget_mode_total,
   * budgetCents up to the account cost boundary of 500) turns on campaign budget optimization:
   * TikTok then spreads that budget across the ad groups, which carry no budget of their own, and
   * later changes go through marketing.tiktokAds.campaignBudget.update. Without it each ad group has
   * its own budget. Returns the numeric campaign id. Reversible by disabling; requires confirmation
   * and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.campaigns.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Lead generation campaign for the autumn webinar
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignsCreate({
   *   name: "Webinar Herbst 2026 - TikTok Leads",
   *   objective: "lead_generation"
   * });
   * ```
   *
   * @example Traffic campaign with a 60 EUR daily campaign budget
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignsCreate({
   *   name: "Herbstaktion 2026 - TikTok Traffic",
   *   objective: "traffic",
   *   campaignBudget: {
   *     budgetMode: "budget_mode_day",
   *     budgetCents: 6000
   *   }
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaigns.create
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignsCreate({
   *   name: "Webinar Herbst 2026 - TikTok Leads",
   *   objective: "lead_generation"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsCampaignsCreate(
    input: MarketingContractMap["marketing.tiktokAds.campaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaigns.create"]['output']>;

  /**
   * Get marketing TikTok ads campaign.
   *
   * Reads one campaign of the tenant-selected TikTok advertiser by numeric campaignId: name,
   * objective, campaign type, status and secondary status, budget mode with budgetCents (null
   * without a campaign budget) and whether campaign budget optimization is on. The campaign must
   * belong to the selected advertiser; otherwise NOT_FOUND points at
   * marketing.tiktokAds.campaigns.list. Use it before proposing a campaign change. Requires a
   * connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.campaigns.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid or incomplete resource payload.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Inspect one campaign before changing it
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignsGet({
   *   campaignId: "1798765432109876500"
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaigns.get
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignsGet({
   *   campaignId: "1798765432109876500"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsCampaignsGet(
    input: MarketingContractMap["marketing.tiktokAds.campaigns.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaigns.get"]['output']>;

  /**
   * List marketing TikTok ads campaigns.
   *
   * Lists up to limit (default 50, max 100) campaigns of the selected TikTok advertiser and joins
   * each with its reporting metrics (spendCents, impressions, clicks, conversions) between startDate
   * and endDate (YYYY-MM-DD, at most 365 days). Each item carries the campaign id, name, status,
   * objective, and campaign budget (budgetMode, budgetCents, budgetOptimizationEnabled; with
   * campaign budget optimization the campaign budget is the only budget, changed with
   * marketing.tiktokAds.campaignBudget.update) so under- or over-performing campaigns can be
   * identified. Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.campaigns.list`.
   *
   * @example Compare campaign spend for September so far
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-14",
   *   limit: 50
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaigns.list
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-14",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsCampaignsList(
    input: MarketingContractMap["marketing.tiktokAds.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaigns.list"]['output']>;

  /**
   * Update marketing TikTok ads campaign.
   *
   * Renames one campaign of the tenant-selected TikTok advertiser (numeric campaignId) through
   * campaign/update and writes an integration audit entry with the previous and new name. Returns
   * previousName so the change can be reverted with the same operation. Budget changes use
   * marketing.tiktokAds.campaignBudget.update. The campaign must belong to the selected advertiser;
   * otherwise NOT_FOUND points at marketing.tiktokAds.campaigns.list. Does not change delivery or
   * spend. Requires an owner or administrator and a connected TikTok Ads account.
   *
   * Operation `marketing.tiktokAds.campaigns.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid campaign payload. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Rename a campaign after the offer changed
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignsUpdate({
   *   campaignId: "1798765432109876500",
   *   name: "Webinar Winter 2026 - TikTok Leads"
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaigns.update
   * ```ts
   * await moreflow.marketing.tiktokAdsCampaignsUpdate({
   *   campaignId: "1798765432109876500",
   *   name: "Webinar Winter 2026 - TikTok Leads"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsCampaignsUpdate(
    input: MarketingContractMap["marketing.tiktokAds.campaigns.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaigns.update"]['output']>;

  /**
   * Get marketing TikTok ads connection status.
   *
   * Returns the TikTok Ads connection state of the account: whether an OAuth credential exists,
   * whether it is valid, and which advertiser account is selected, plus capabilities.canManage for
   * connecting or disconnecting. Call it before any marketing.tiktokAds.* reporting operation and
   * use it as the recovery step when those fail for readiness reasons. Read-only.
   *
   * Operation `marketing.tiktokAds.connection.status.get` (query, beta, contract v1).
   *
   * @example Verify TikTok Ads readiness before pulling a report
   * ```ts
   * await moreflow.marketing.tiktokAdsConnectionStatusGet({});
   * ```
   *
   * @example marketing.tiktokAds.connection.status.get
   * ```ts
   * await moreflow.marketing.tiktokAdsConnectionStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsConnectionStatusGet(
    input?: MarketingContractMap["marketing.tiktokAds.connection.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.connection.status.get"]['output']>;

  /**
   * Create marketing TikTok ads conversions backfill run.
   *
   * Sends every eligible historical conversion to the TikTok Events API, records the delivered
   * events, and returns counts of sent, skipped, and failed events. Optional now overrides the
   * reference time. Requires a connected TikTok integration (TIKTOK_CONNECTION_REQUIRED otherwise)
   * and an idempotency key; delivered events cannot be recalled from TikTok, so confirm before
   * running.
   *
   * Operation `marketing.tiktokAds.conversions.backfillRuns.create` (mutation, beta, contract v2).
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
   * - `TIKTOK_CONNECTION_REQUIRED`: TikTok Events API integration is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BACKFILL_FAILED`: TikTok conversion backfill delivery failed. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Deliver the missing conversions after connecting TikTok
   * ```ts
   * await moreflow.marketing.tiktokAdsConversionsBackfillRunsCreate({});
   * ```
   *
   * @example marketing.tiktokAds.conversions.backfillRuns.create
   * ```ts
   * await moreflow.marketing.tiktokAdsConversionsBackfillRunsCreate({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsConversionsBackfillRunsCreate(
    input?: MarketingContractMap["marketing.tiktokAds.conversions.backfillRuns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.conversions.backfillRuns.create"]['output']>;

  /**
   * Get marketing TikTok ads conversions backfill status.
   *
   * Reports how many historical form submissions and attributed conversions could still be delivered
   * to the TikTok Events API, whether the integration is connected, and when the last backfill ran.
   * Read-only; use it before marketing.tiktokAds.conversions.backfillRuns.create to see what a
   * backfill would send.
   *
   * Operation `marketing.tiktokAds.conversions.backfillStatus.get` (query, beta, contract v1).
   *
   * @example Check how many conversions a TikTok backfill would send
   * ```ts
   * await moreflow.marketing.tiktokAdsConversionsBackfillStatusGet({});
   * ```
   *
   * @example marketing.tiktokAds.conversions.backfillStatus.get
   * ```ts
   * await moreflow.marketing.tiktokAdsConversionsBackfillStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsConversionsBackfillStatusGet(
    input?: MarketingContractMap["marketing.tiktokAds.conversions.backfillStatus.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.conversions.backfillStatus.get"]['output']>;

  /**
   * Create marketing TikTok ads conversions test event.
   *
   * Posts one synthetic event (eventName, default SubmitForm) to the TikTok Events API for the
   * configured or given pixelId and returns the provider response, so the pixel and access token can
   * be validated. Pass TikTok’s testEventCode to keep the event out of live reporting. Requires a
   * connected TikTok integration and a pixel id (TIKTOK_PIXEL_REQUIRED otherwise).
   *
   * Operation `marketing.tiktokAds.conversions.testEvents.create` (mutation, beta, contract v2).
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
   * - `TIKTOK_CONNECTION_REQUIRED`: TikTok Events API integration is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_PIXEL_REQUIRED`: No TikTok pixel id is configured. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ACCESS_TOKEN_UNAVAILABLE`: The stored TikTok Events API access token could not be
   *   resolved. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Validate the pixel setup with a test event
   * ```ts
   * await moreflow.marketing.tiktokAdsConversionsTestEventsCreate({
   *   pixelId: "CO4K2Q3C77U9A1B2C3D4",
   *   eventName: "SubmitForm"
   * });
   * ```
   *
   * @example marketing.tiktokAds.conversions.testEvents.create
   * ```ts
   * await moreflow.marketing.tiktokAdsConversionsTestEventsCreate({
   *   pixelId: "CO4K2Q3C77U9A1B2C3D4",
   *   eventName: "SubmitForm"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsConversionsTestEventsCreate(
    input?: MarketingContractMap["marketing.tiktokAds.conversions.testEvents.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.conversions.testEvents.create"]['output']>;

  /**
   * List marketing TikTok ads creative signals.
   *
   * Reads TikTok ad-level reporting (data level AUCTION_AD) for the selected advertiser between
   * startDate and endDate (YYYY-MM-DD), optionally narrowed to one campaignId and/or adGroupId, or
   * to up to 100 adIds. Each item carries the adId, its ad group and campaign, metricDate when
   * granularity is daily (at most 30 days; total allows 365), creative signals (video plays,
   * 2-second and 6-second views and their share of impressions, completion rate, average watch
   * seconds), a frequency-based fatigueRisk, and metrics (spendCents, impressions, clicks, CTR,
   * conversions, CPA, currency). Use it to see which creative hooks viewers and converts, then pause
   * losers with marketing.tiktokAds.resourceStatus.update. Requires a connected TikTok Ads account.
   * Read-only.
   *
   * Operation `marketing.tiktokAds.creativeSignals.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.creativeSignals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.creativeSignals.list`.
   *
   * @example Compare creative hooks over the last two weeks
   * ```ts
   * await moreflow.marketing.tiktokAdsCreativeSignalsList({
   *   startDate: "2026-09-17",
   *   endDate: "2026-09-30"
   * });
   * ```
   *
   * @example Daily trend of one ad group to spot creative fatigue
   * ```ts
   * await moreflow.marketing.tiktokAdsCreativeSignalsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   adGroupId: "1798765432109876543",
   *   granularity: "daily"
   * });
   * ```
   *
   * @example marketing.tiktokAds.creativeSignals.list
   * ```ts
   * await moreflow.marketing.tiktokAdsCreativeSignalsList({
   *   startDate: "2026-09-17",
   *   endDate: "2026-09-30",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsCreativeSignalsList(
    input: MarketingContractMap["marketing.tiktokAds.creativeSignals.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.creativeSignals.list"]['output']>;

  /**
   * List marketing TikTok ads identities.
   *
   * Reads the identities (custom display identities, Business Center TikTok accounts, linked TikTok
   * users, and authorized-code accounts) of the selected TikTok advertiser with identityId,
   * identityType, display name, username, avatar URL (temporary, about 48 hours), the authorizing
   * Business Center id, and availability. Use an item with usableForAdsCreate=true as
   * identityType/identityId (plus identityAuthorizedBusinessCenterId for BC_AUTH_TT) in
   * marketing.tiktokAds.ads.create: CUSTOMIZED_USER posts uploaded videos and images, AUTH_CODE
   * posts the authorized TikTok post it belongs to (Spark Ads), TT_USER and BC_AUTH_TT post either.
   * Optionally filter by identityType; BC_AUTH_TT also needs identityAuthorizedBusinessCenterId.
   * Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.identities.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.identities.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.identities.list`.
   *
   * @example Choose the posting identity before creating a video ad
   * ```ts
   * await moreflow.marketing.tiktokAdsIdentitiesList({
   *   limit: 20
   * });
   * ```
   *
   * @example marketing.tiktokAds.identities.list
   * ```ts
   * await moreflow.marketing.tiktokAdsIdentitiesList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsIdentitiesList(
    input?: MarketingContractMap["marketing.tiktokAds.identities.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.identities.list"]['output']>;

  /**
   * List marketing TikTok ads lead forms.
   *
   * Reads one page (limit up to 100, continue with cursor = nextCursor) of the TikTok Instant Forms
   * of the selected advertiser, with pageId, title, status (published forms are usable in ads,
   * edited ones are drafts), preview link, template, the objectives TikTok reports for the template,
   * destination URLs, and create/update/publish times. Use a published pageId as pageId of
   * marketing.tiktokAds.ads.create for an ad in a lead_generation campaign, and as pageId of
   * marketing.tiktokAds.leadImports.create to import the form leads into the CRM. Forms are created
   * in TikTok Ads Manager. Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.leadForms.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.leadForms.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.leadForms.list`.
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks lead management
   *   permissions. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example List the published lead forms
   * ```ts
   * await moreflow.marketing.tiktokAdsLeadFormsList({
   *   status: "published"
   * });
   * ```
   *
   * @example Find the webinar form by title
   * ```ts
   * await moreflow.marketing.tiktokAdsLeadFormsList({
   *   title: "Webinar Herbst 2026"
   * });
   * ```
   *
   * @example marketing.tiktokAds.leadForms.list
   * ```ts
   * await moreflow.marketing.tiktokAdsLeadFormsList({
   *   status: "published",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsLeadFormsList(
    input?: MarketingContractMap["marketing.tiktokAds.leadForms.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.leadForms.list"]['output']>;

  /**
   * Create marketing TikTok ads lead import.
   *
   * Downloads every lead of one TikTok Instant Form (pageId from marketing.tiktokAds.leadForms.list)
   * for the region the leads are stored in (leadRegion, default eu) and imports them into the CRM.
   * Each TikTok lead id is imported at most once: a new contact becomes a client in status lead with
   * source tiktok, the account's inbound owner, UTM tags (utm_source tiktok, utm_campaignid) and an
   * attribution record with the campaign, ad group, ad and every form answer; a contact matching an
   * existing client by email or phone is attached to it, filling only blank fields; leads imported
   * before are reported as already_imported. TikTok prepares the file asynchronously: when it is not
   * ready in time the result has status pending and a taskId, so call again with that taskId.
   * Returns per-lead outcomes and counts; at most 2000 leads per call (remaining tells how many are
   * left). Leads expire at TikTok 90 days after collection, so import regularly. Requires an owner
   * or administrator, and a TikTok connection by an ad account admin with lead permissions.
   *
   * Operation `marketing.tiktokAds.leadImports.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads lead import request failed. Recovery: `operations.discovery.get`.
   *
   * @example Import the webinar form leads
   * ```ts
   * await moreflow.marketing.tiktokAdsLeadImportsCreate({
   *   pageId: "7301234567890123456"
   * });
   * ```
   *
   * @example Continue a pending import
   * ```ts
   * await moreflow.marketing.tiktokAdsLeadImportsCreate({
   *   pageId: "7301234567890123456",
   *   leadRegion: "eu",
   *   taskId: "7309876543210987654"
   * });
   * ```
   *
   * @example marketing.tiktokAds.leadImports.create
   * ```ts
   * await moreflow.marketing.tiktokAdsLeadImportsCreate({
   *   pageId: "7301234567890123456",
   *   leadRegion: "eu"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsLeadImportsCreate(
    input: MarketingContractMap["marketing.tiktokAds.leadImports.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.leadImports.create"]['output']>;

  /**
   * Create marketing TikTok ads lookalike.
   *
   * Creates a lookalike audience in the selected TikTok advertiser from sourceAudienceId, an
   * existing custom audience from marketing.tiktokAds.audiences.list, modelled on users in
   * locationIds (countries from marketing.tiktokAds.targeting.locations.list) with audienceSize
   * narrow, balanced (default) or broad, mobileOs all, android or ios, placements tiktok or pangle,
   * and optionally the source audience included. The source audience is checked first: an unknown id
   * (TIKTOK_SOURCE_AUDIENCE_NOT_FOUND), a lookalike source (TIKTOK_SOURCE_AUDIENCE_IS_LOOKALIKE) or
   * fewer than 100 matched users (TIKTOK_SOURCE_AUDIENCE_TOO_SMALL) are refused with
   * marketing.tiktokAds.audiences.list as the next step. No customer data is uploaded. The new
   * audience is in no ad group (inUse false), so it reaches nobody and spends nothing until an ad
   * group includes it; TikTok calculates its size in the background. Returns the numeric audienceId.
   * Always requires confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.lookalikes.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SOURCE_AUDIENCE_NOT_FOUND`: Source audience was not found. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SOURCE_AUDIENCE_IS_LOOKALIKE`: Source audience cannot itself be a lookalike audience.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_SOURCE_AUDIENCE_TOO_SMALL`: Source audience has fewer than 100 matched users. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Balanced lookalike of website visitors in Germany
   * ```ts
   * await moreflow.marketing.tiktokAdsLookalikesCreate({
   *   name: "Lookalike DE - Website visitors 30d",
   *   sourceAudienceId: "6900000000000000001",
   *   locationIds: [
   *     "2921044"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.lookalikes.create
   * ```ts
   * await moreflow.marketing.tiktokAdsLookalikesCreate({
   *   name: "Lookalike DE - Website visitors 30d",
   *   sourceAudienceId: "6900000000000000001",
   *   locationIds: [
   *     "2921044"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsLookalikesCreate(
    input: MarketingContractMap["marketing.tiktokAds.lookalikes.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.lookalikes.create"]['output']>;

  /**
   * List marketing TikTok ads music.
   *
   * Lists music the tenant-selected TikTok advertiser can use in carousel ads (TikTok
   * file/music/get, carousel scene), from exactly one source: query searches the Commercial Music
   * Library by keyword, imageIds returns the tracks TikTok recommends for the 2-35 uploaded carousel
   * images (use the same images in the ad), and collection lists the advertiser's uploaded, liked,
   * or recently used music. Each item has the musicId to pass to marketing.tiktokAds.ads.create or
   * ads.update with imageIds and adFormat carousel_ads, plus name, author, source, style, duration,
   * cover, a temporary preview link, and the copyright terms (Commercial Music Library tracks may
   * only be used in ads served on TikTok). Keyword, uploaded, and recent results are paged; pass
   * nextCursor as cursor. Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.music.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.music.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks music read permissions.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_AD_CREATIVE_SPEC_VIOLATION`: An image is not usable in carousel ads. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_IMAGE_NOT_FOUND`: One or more referenced images were not found in the advertiser
   *   library. Recovery: `operations.discovery.get`.
   * - `TIKTOK_MUSIC_REQUEST_INVALID`: TikTok Ads rejected the music search request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.music.list`.
   *
   * @example Search the music library by mood
   * ```ts
   * await moreflow.marketing.tiktokAdsMusicList({
   *   query: "upbeat corporate"
   * });
   * ```
   *
   * @example Tracks TikTok recommends for the carousel images
   * ```ts
   * await moreflow.marketing.tiktokAdsMusicList({
   *   imageIds: [
   *     "ad-image-7a1b2c3d4e5f",
   *     "ad-image-8b2c3d4e5f6a"
   *   ]
   * });
   * ```
   *
   * @example Music the advertiser uploaded
   * ```ts
   * await moreflow.marketing.tiktokAdsMusicList({
   *   collection: "uploaded",
   *   limit: 20
   * });
   * ```
   *
   * @example marketing.tiktokAds.music.list
   * ```ts
   * await moreflow.marketing.tiktokAdsMusicList({
   *   query: "upbeat corporate",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsMusicList(
    input?: MarketingContractMap["marketing.tiktokAds.music.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.music.list"]['output']>;

  /**
   * Get marketing TikTok ads performance.
   *
   * Pulls the TikTok Ads reporting API for the account's selected advertiser between startDate and
   * endDate (YYYY-MM-DD, inclusive, at most 365 days) and returns aggregated totals: spendCents,
   * impressions, clicks, conversions, conversionValueCents, and derived rates. Requires a connected
   * TikTok Ads account; when readiness fails, check marketing.tiktokAds.connection.status.get.
   * Read-only.
   *
   * Operation `marketing.tiktokAds.performance.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Advertiser totals for the last week of August
   * ```ts
   * await moreflow.marketing.tiktokAdsPerformanceGet({
   *   startDate: "2026-08-24",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.tiktokAds.performance.get
   * ```ts
   * await moreflow.marketing.tiktokAdsPerformanceGet({
   *   startDate: "2026-08-24",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsPerformanceGet(
    input: MarketingContractMap["marketing.tiktokAds.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.performance.get"]['output']>;

  /**
   * List marketing TikTok ads pixels.
   *
   * Reads the pixels of the selected TikTok advertiser with pixelId (the value
   * marketing.tiktokAds.adGroups.create expects), pixelCode (the id shown in Events Manager and used
   * by the Events API), name, setup mode, ownership, and the tracked events with the
   * optimizationEvent value to pass when an ad group optimizes for convert. Requires a connected
   * TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.pixels.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.pixels.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.pixels.list`.
   *
   * @example Pick a pixel for a conversion ad group
   * ```ts
   * await moreflow.marketing.tiktokAdsPixelsList({});
   * ```
   *
   * @example marketing.tiktokAds.pixels.list
   * ```ts
   * await moreflow.marketing.tiktokAdsPixelsList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsPixelsList(
    input?: MarketingContractMap["marketing.tiktokAds.pixels.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.pixels.list"]['output']>;

  /**
   * Delete marketing TikTok ads resource.
   *
   * Deletes one resource of the tenant-selected TikTok advertiser (resourceType campaign, ad_group,
   * or ad with its numeric id) by setting operation_status DELETE through the Business API status
   * endpoint. Deleting a campaign also deletes its ad groups and ads; deleting an ad group deletes
   * its ads. Irreversible: TikTok cannot restore deleted resources, so pausing with
   * marketing.tiktokAds.resourceStatus.update (status disable) is the reversible alternative.
   * Returns an empty object; the name, previous status, the child ids read before the delete, and
   * the full previous settings are written to an integration audit entry. The resource must belong
   * to the selected advertiser; otherwise NOT_FOUND points at its list operation. Always requires
   * confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.resource.delete` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Delete an ad that was created by mistake
   * ```ts
   * await moreflow.marketing.tiktokAdsResourceDelete({
   *   resourceType: "ad",
   *   resourceId: "1798765432109876599"
   * });
   * ```
   *
   * @example marketing.tiktokAds.resource.delete
   * ```ts
   * await moreflow.marketing.tiktokAdsResourceDelete({
   *   resourceType: "ad",
   *   resourceId: "1798765432109876599"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsResourceDelete(
    input: MarketingContractMap["marketing.tiktokAds.resource.delete"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.resource.delete"]['output']>;

  /**
   * Update marketing TikTok ads resource status.
   *
   * Sets the operation status of one TikTok Ads resource (campaign, ad_group, or ad, addressed by
   * its numeric TikTok id) to status enable or disable through the Business API and writes an
   * integration audit entry. Returns the previous status so the change can be reverted with the same
   * operation. Requires an owner or administrator and a connected TikTok Ads account; enabling
   * resumes spend.
   *
   * Operation `marketing.tiktokAds.resourceStatus.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Pause a TikTok ad group over the weekend
   * ```ts
   * await moreflow.marketing.tiktokAdsResourceStatusUpdate({
   *   resourceType: "ad_group",
   *   resourceId: "1798765432109876543",
   *   status: "disable"
   * });
   * ```
   *
   * @example marketing.tiktokAds.resourceStatus.update
   * ```ts
   * await moreflow.marketing.tiktokAdsResourceStatusUpdate({
   *   resourceType: "ad_group",
   *   resourceId: "1798765432109876543",
   *   status: "disable"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsResourceStatusUpdate(
    input: MarketingContractMap["marketing.tiktokAds.resourceStatus.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.resourceStatus.update"]['output']>;

  /**
   * Create marketing TikTok ads segment audience.
   *
   * Resolves the CRM segment (segment.filters as in clients.list, segment.tagIds: clients with every
   * tag; empty means all active clients), keeps only clients with recorded marketing consent
   * (privacyConsent) and leaves every other client out, normalises their email addresses (trimmed,
   * lowercased) and phone numbers (E.164) and uploads only their SHA-256 hashes to a new
   * customer-list audience of the connected TikTok advertiser. Returns audienceId plus
   * segmentClientCount, uploadedClientCount, excludedCount (clients without marketing consent),
   * skippedCount (consented but blocked or without email and phone) and the hashed email and phone
   * counts. The audience delivers nothing until an ad group targets it; TikTok then needs some hours
   * to match it (see marketing.tiktokAds.audiences.list). Segments are limited to 50,000 clients.
   * Uploaded data cannot be recalled; requires confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.segmentAudiences.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `CLIENT_OWNER_FILTER_INVALID`: Segment filter specifies an invalid client owner value. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AUDIENCE_SEGMENT_TOO_LARGE`: Segment exceeds the 50,000-client maximum. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AUDIENCE_NO_CONSENTED_CLIENTS`: No client in the segment has recorded marketing consent
   *   and contact details. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Customers tagged for the autumn campaign
   * ```ts
   * await moreflow.marketing.tiktokAdsSegmentAudiencesCreate({
   *   name: "Herbstaktion 2026 - Bestandskunden",
   *   segment: {
   *     tagIds: [
   *       "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *     ]
   *   }
   * });
   * ```
   *
   * @example All won clients
   * ```ts
   * await moreflow.marketing.tiktokAdsSegmentAudiencesCreate({
   *   name: "Kunden - Lookalike-Quelle",
   *   segment: {
   *     filters: [
   *       {
   *         field: "status",
   *         operator: "equals",
   *         value: "won"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @example marketing.tiktokAds.segmentAudiences.create
   * ```ts
   * await moreflow.marketing.tiktokAdsSegmentAudiencesCreate({
   *   name: "Herbstaktion 2026 - Bestandskunden",
   *   segment: {
   *     tagIds: [
   *       "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsSegmentAudiencesCreate(
    input: MarketingContractMap["marketing.tiktokAds.segmentAudiences.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.segmentAudiences.create"]['output']>;

  /**
   * Create marketing TikTok ads spark post authorization.
   *
   * Reads the TikTok post behind a video authorization code (tt_video/info) and authorizes it for
   * the tenant-selected advertiser (tt_video/authorize), so marketing.tiktokAds.ads.create can boost
   * it as a Spark Ad. The TikTok account owner generates the code in the TikTok app: tap the three
   * dots on the post, open Ad settings, turn on Ad authorization, pick a duration, then generate and
   * copy the code. moreflow cannot generate it. This is how a post moreflow published from Content
   * Studio (studio.posts.get externalId) becomes boostable when its account is not a linked TT_USER
   * or BC_AUTH_TT identity. Returns the post with itemId (ads.create tiktokItemId), identityType
   * AUTH_CODE, identityId, caption, video facts, and when the authorization ends. A rejected code
   * fails with TIKTOK_SPARK_AUTH_CODE_REJECTED asking for a new code. Spends nothing; requires an
   * owner or administrator.
   *
   * Operation `marketing.tiktokAds.sparkPostAuthorizations.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SPARK_AUTH_CODE_REJECTED`: The Spark Ads authorization code was rejected by TikTok.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned the post without its item id. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks Spark Ads permissions.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_SPARK_POSTS_REQUEST_INVALID`: TikTok Ads rejected the Spark Ads request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Authorize a published post for boosting
   * ```ts
   * await moreflow.marketing.tiktokAdsSparkPostAuthorizationsCreate({
   *   authCode: "#DzL1mvb7sR4pQ2tXcA9eNkHf3uYwJ8gV"
   * });
   * ```
   *
   * @example marketing.tiktokAds.sparkPostAuthorizations.create
   * ```ts
   * await moreflow.marketing.tiktokAdsSparkPostAuthorizationsCreate({
   *   authCode: "#DzL1mvb7sR4pQ2tXcA9eNkHf3uYwJ8gV"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsSparkPostAuthorizationsCreate(
    input: MarketingContractMap["marketing.tiktokAds.sparkPostAuthorizations.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.sparkPostAuthorizations.create"]['output']>;

  /**
   * List marketing TikTok ads spark posts.
   *
   * Without identityType, lists the posts authorized for the tenant-selected advertiser by auth code
   * (tt_video/list; authorize more with marketing.tiktokAds.sparkPostAuthorizations.create). With
   * identityType TT_USER or BC_AUTH_TT and identityId from marketing.tiktokAds.identities.list,
   * lists the posts of that linked TikTok account (identity/video/get). Each item has itemId
   * (ads.create tiktokItemId), identityType and identityId to post it with, caption, video facts,
   * authorization status and end, and usableForAdsCreate. To find a post moreflow published from
   * Content Studio, match its studio.posts.get externalId with itemId. One page per call; pass
   * nextCursor as cursor to continue (null on the last page). Requires a connected TikTok Ads
   * account. Read-only.
   *
   * Operation `marketing.tiktokAds.sparkPosts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.sparkPosts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks Spark Ads permissions.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_SPARK_AUTH_CODE_REJECTED`: The Spark Ads authorization code was rejected by TikTok.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_SPARK_POSTS_REQUEST_INVALID`: TikTok Ads rejected the Spark Ads list request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.sparkPosts.list`.
   *
   * @example Posts authorized by auth code
   * ```ts
   * await moreflow.marketing.tiktokAdsSparkPostsList({
   *   limit: 20
   * });
   * ```
   *
   * @example Posts of a linked TikTok account
   * ```ts
   * await moreflow.marketing.tiktokAdsSparkPostsList({
   *   identityType: "TT_USER",
   *   identityId: "7311111111111111111"
   * });
   * ```
   *
   * @example marketing.tiktokAds.sparkPosts.list
   * ```ts
   * await moreflow.marketing.tiktokAdsSparkPostsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsSparkPostsList(
    input?: MarketingContractMap["marketing.tiktokAds.sparkPosts.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.sparkPosts.list"]['output']>;

  /**
   * List marketing TikTok ads targeting interests.
   *
   * Reads the complete TikTok interest category tree (version 2) and the behaviour category tree
   * (video, creator, and hashtag interactions) for the selected advertiser, with id, name, level,
   * parentId, childIds, special-industry flags, the placements an interest category supports, and
   * the actionScene of each behaviour category, as one items list where kind tells interest from
   * behavior (the two id spaces are separate). Narrow with kinds; category names come in language
   * (default en). Use the ids as interest or behaviour targeting of a TikTok ad group. Requires a
   * connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.targeting.interests.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.targeting.interests.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks targeting read
   *   permissions. Recovery: `operations.discovery.get`.
   * - `TIKTOK_TARGETING_REQUEST_INVALID`: TikTok Ads rejected the targeting lookup parameters.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.targeting.interests.list`.
   *
   * @example Read interest categories in German
   * ```ts
   * await moreflow.marketing.tiktokAdsTargetingInterestsList({
   *   language: "de"
   * });
   * ```
   *
   * @example Read only the behaviour categories
   * ```ts
   * await moreflow.marketing.tiktokAdsTargetingInterestsList({
   *   kinds: [
   *     "behavior"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.targeting.interests.list
   * ```ts
   * await moreflow.marketing.tiktokAdsTargetingInterestsList({
   *   language: "de",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsTargetingInterestsList(
    input?: MarketingContractMap["marketing.tiktokAds.targeting.interests.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.targeting.interests.list"]['output']>;

  /**
   * List marketing TikTok ads targeting languages.
   *
   * Reads every language TikTok Ads can target for the selected advertiser with its code (for
   * example "de") and English name. Use the codes as the language targeting of a TikTok ad group.
   * Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.targeting.languages.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.targeting.languages.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks targeting read
   *   permissions. Recovery: `operations.discovery.get`.
   * - `TIKTOK_TARGETING_REQUEST_INVALID`: TikTok Ads rejected the targeting lookup parameters.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.targeting.languages.list`.
   *
   * @example Read targetable TikTok languages
   * ```ts
   * await moreflow.marketing.tiktokAdsTargetingLanguagesList({});
   * ```
   *
   * @example marketing.tiktokAds.targeting.languages.list
   * ```ts
   * await moreflow.marketing.tiktokAdsTargetingLanguagesList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsTargetingLanguagesList(
    input?: MarketingContractMap["marketing.tiktokAds.targeting.languages.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.targeting.languages.list"]['output']>;

  /**
   * List marketing TikTok ads targeting locations.
   *
   * Lists the TikTok locations (countries, provinces/states, cities, districts, and DMAs) whose
   * names fuzzy-match query for the selected advertiser, objective, and placements, and returns up
   * to 100 matches with locationId, name, type, regionCode, parentId, and whether the location is
   * targetable with these settings, plus the parent locations of the matches. Pass the chosen
   * locationId values as locationIds to marketing.tiktokAds.adGroups.create; never guess location
   * ids. Do not combine a country with one of its own provinces or cities. Requires a connected
   * TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.targeting.locations.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.targeting.locations.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks targeting read
   *   permissions. Recovery: `operations.discovery.get`.
   * - `TIKTOK_TARGETING_REQUEST_INVALID`: TikTok Ads rejected the targeting lookup parameters.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.targeting.locations.list`.
   *
   * @example Find the location id of Germany before creating an ad group
   * ```ts
   * await moreflow.marketing.tiktokAdsTargetingLocationsList({
   *   query: "Germany",
   *   objective: "web_conversions"
   * });
   * ```
   *
   * @example Find Bavarian cities named München
   * ```ts
   * await moreflow.marketing.tiktokAdsTargetingLocationsList({
   *   query: "München",
   *   locationTypes: [
   *     "city"
   *   ],
   *   regionCodes: [
   *     "DE"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.targeting.locations.list
   * ```ts
   * await moreflow.marketing.tiktokAdsTargetingLocationsList({
   *   query: "Germany",
   *   objective: "web_conversions",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  tiktokAdsTargetingLocationsList(
    input: MarketingContractMap["marketing.tiktokAds.targeting.locations.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.targeting.locations.list"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface MarketingFlatMethods {
  /**
   * Create marketing ads click tagging application.
   *
   * Writes proposedFinalUrlSuffix, exactly as given, as the final URL suffix of the selected Google
   * Ads account; it applies to every ad without its own suffix. Refused with INVALID_STATE when the
   * live suffix is no longer currentFinalUrlSuffix (propose again with
   * marketing.ads.clickTaggingProposal.get). Returns the previous suffix to change it back and the
   * audit event. Requires an owner or administrator and confirmation.
   *
   * Operation `marketing.ads.clickTaggingApplications.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: No Google Ads integration is connected for this account.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The Google Ads OAuth token is expired or revoked and
   *   must be reconnected. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for this
   *   integration. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the mutation because a resource with the same
   *   name already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: Google Ads returned an upstream error. Recovery: `operations.discovery.get`.
   *
   * @example Apply the proposed suffix
   * ```ts
   * await moreflow.marketingAdsClickTaggingApplicationsCreate({
   *   provider: "google_ads",
   *   currentFinalUrlSuffix: null,
   *   proposedFinalUrlSuffix: "utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={creative}"
   * });
   * ```
   *
   * @example Apply Google Ads click tagging suffix
   * ```ts
   * await moreflow.marketingAdsClickTaggingApplicationsCreate({
   *   provider: "google_ads",
   *   currentFinalUrlSuffix: null,
   *   proposedFinalUrlSuffix: "utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={creative}"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAdsClickTaggingApplicationsCreate(
    input: MarketingContractMap["marketing.ads.clickTaggingApplications.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.clickTaggingApplications.create"]['output']>;

  /**
   * Get marketing ads click tagging proposal.
   *
   * Proposes the tagging that makes every ad click land with utm_source, utm_medium, utm_campaign
   * and utm_content (the ad id). Google Ads: the account final URL suffix, extended by the missing
   * tags with ValueTrack {campaignid} and {creative}; UTMs already in the suffix are kept. Meta and
   * TikTok have no account-level setting: their proposals show the per-ad tags (Meta url_tags with
   * {{ad.id}} and {{campaign.name}}, TikTok macros __CID__ and __CAMPAIGN_NAME__) that their ad
   * create and update operations already add, and are not applicable. Writes nothing; apply an
   * applicable proposal with marketing.ads.clickTaggingApplications.create, with the currentSetting
   * and proposedSetting shown to the person.
   *
   * Operation `marketing.ads.clickTaggingProposal.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: No Google Ads integration is connected for this account.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The Google Ads OAuth token is expired or revoked and
   *   must be reconnected. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for this
   *   integration. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the mutation because a resource with the same
   *   name already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: Google Ads returned an upstream error. Recovery: `operations.discovery.get`.
   *
   * @example Review click tagging
   * ```ts
   * await moreflow.marketingAdsClickTaggingProposalGet({});
   * ```
   *
   * @example Propose account-level click tagging
   * ```ts
   * await moreflow.marketingAdsClickTaggingProposalGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAdsClickTaggingProposalGet(
    input?: MarketingContractMap["marketing.ads.clickTaggingProposal.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.clickTaggingProposal.get"]['output']>;

  /**
   * Get marketing ads creative.
   *
   * Returns what the visitor saw: headlines, body texts, call to action and landing URL of one ad of
   * the tenant’s connected ad account, and for a Meta or TikTok video ad Studio made, the spoken
   * hook and transcript (videoSource says whether Studio had it). Google Ads needs adGroupId with
   * adId. An unknown ad fails with NOT_FOUND pointing at the provider’s ads list operation;
   * connection failures keep the provider read’s recovery. Read-only.
   *
   * Operation `marketing.ads.creative.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `PROVIDER_ERROR`: The underlying ad provider read returned unreadable creative content.
   *   Recovery: `operations.discovery.get`.
   *
   * @example A TikTok ad
   * ```ts
   * await moreflow.marketingAdsCreativeGet({
   *   provider: "tiktok_ads",
   *   adId: "1798765432109876543"
   * });
   * ```
   *
   * @example A Google search ad
   * ```ts
   * await moreflow.marketingAdsCreativeGet({
   *   provider: "google_ads",
   *   adGroupId: "150932874411",
   *   adId: "698214537702"
   * });
   * ```
   *
   * @example Read TikTok ad creative content
   * ```ts
   * await moreflow.marketingAdsCreativeGet({
   *   provider: "tiktok_ads",
   *   adId: "1798765432109876543"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAdsCreativeGet(
    input: MarketingContractMap["marketing.ads.creative.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.creative.get"]['output']>;

  /**
   * Create marketing ads final URL application.
   *
   * Changes the final URL of one ad from currentFinalUrl to proposedFinalUrl, with the missing click
   * tags (utm_source, utm_medium, utm_campaign, utm_content = ad id) added and UTMs it already sets
   * kept. Refused with INVALID_STATE when the ad no longer has currentFinalUrl (propose again). The
   * change runs through the underlying provider ad update operation named in appliedOperationId
   * (TikTok landing page URL update, Google Ads responsive search ad final URL update with adGroupId
   * required, or Meta creative link copy with url_tags kept). The provider reviews the ad again and
   * the change is audited; the previous URL is returned to change it back. Requires an owner or
   * administrator and confirmation.
   *
   * Operation `marketing.ads.finalUrlApplications.create` (mutation, beta, contract v2).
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
   * @example Apply one approved change
   * ```ts
   * await moreflow.marketingAdsFinalUrlApplicationsCreate({
   *   provider: "tiktok_ads",
   *   adId: "1798765432109876599",
   *   currentFinalUrl: "https://www.nordlicht-consulting.example/steuerberatung",
   *   proposedFinalUrl: "https://www.nordlicht-consulting.example/steuerberatung-hamburg"
   * });
   * ```
   *
   * @example Apply approved ad final URL change
   * ```ts
   * await moreflow.marketingAdsFinalUrlApplicationsCreate({
   *   provider: "tiktok_ads",
   *   adId: "1798765432109876599",
   *   currentFinalUrl: "https://example.com/old",
   *   proposedFinalUrl: "https://example.com/new"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAdsFinalUrlApplicationsCreate(
    input: MarketingContractMap["marketing.ads.finalUrlApplications.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.finalUrlApplications.create"]['output']>;

  /**
   * Get marketing ads final URL proposal.
   *
   * Lists the TikTok, Google Ads (responsive search) and Meta ads whose final URL is exactly fromUrl
   * (scheme, host and path; the ad keeps its query string) and proposes toUrl instead. Writes
   * nothing. Each proposal says whether marketing.ads.finalUrlApplications.create can write it.
   * Apply each approved proposal with marketing.ads.finalUrlApplications.create, with the provider,
   * adId, adGroupId, currentFinalUrl and proposedFinalUrl shown to the person.
   *
   * Operation `marketing.ads.finalUrlProposal.get` (query, beta, contract v2).
   *
   * @example Point the ads of the old pricing page at the winner
   * ```ts
   * await moreflow.marketingAdsFinalUrlProposalGet({
   *   dateFrom: "2026-10-01",
   *   dateTo: "2026-11-01",
   *   fromUrl: "https://www.nordlicht-consulting.example/steuerberatung",
   *   toUrl: "https://www.nordlicht-consulting.example/steuerberatung-hamburg"
   * });
   * ```
   *
   * @example Propose ad final URL changes
   * ```ts
   * await moreflow.marketingAdsFinalUrlProposalGet({
   *   dateFrom: "2026-10-01",
   *   dateTo: "2026-11-01",
   *   fromUrl: "https://example.com/old",
   *   toUrl: "https://example.com/new"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAdsFinalUrlProposalGet(
    input: MarketingContractMap["marketing.ads.finalUrlProposal.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.finalUrlProposal.get"]['output']>;

  /**
   * Create marketing ads recommendation application.
   *
   * Re-derives the recommendation from live metrics and executes it. Refused with NOT_FOUND when
   * live metrics no longer produce that recommendation. The executed write returns the previous
   * value, so the change can be set back with the same underlying operation; spend incurred in
   * between is not recoverable.
   *
   * Operation `marketing.ads.recommendationApplications.create` (mutation, beta, contract v3).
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
   * @example Apply the budget recommendation for one ad set
   * ```ts
   * await moreflow.marketingAdsRecommendationApplicationsCreate({
   *   recommendationId: "meta_ads:ad_set:23851234567890123:INCREASE_BUDGET_PROFITABLE",
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @example Apply an ads budget recommendation
   * ```ts
   * await moreflow.marketingAdsRecommendationApplicationsCreate({
   *   recommendationId: "meta_ads:ad_set:23851234567890123:INCREASE_BUDGET_PROFITABLE",
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAdsRecommendationApplicationsCreate(
    input: MarketingContractMap["marketing.ads.recommendationApplications.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.recommendationApplications.create"]['output']>;

  /**
   * Get marketing ads recommendation coverage.
   *
   * Reads each requested provider for the same window as `marketing.ads.recommendations.list` (one
   * entry per provider) and reports it available, or unavailable with the failure code, message and
   * the recovery operation (for example reconnecting an expired connection). An empty recommendation
   * list with an unavailable provider means that provider was not analysed, not that it has nothing
   * to change.
   *
   * Operation `marketing.ads.recommendationCoverage.get` (query, beta, contract v1).
   *
   * @example Which ad accounts could be analysed this month?
   * ```ts
   * await moreflow.marketingAdsRecommendationCoverageGet({
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAdsRecommendationCoverageGet(
    input: MarketingContractMap["marketing.ads.recommendationCoverage.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.recommendationCoverage.get"]['output']>;

  /**
   * List marketing ads recommendations.
   *
   * Deterministic recommendations derived from live ad-set and campaign metrics. Google Ads
   * campaigns whose traffic lands on a variant of a website experiment also get
   * LANDING_VARIANT_LOSES_REVENUE or LANDING_VARIANT_LEADS_REVENUE (revenue per visitor per landing
   * variant; no action, canApply false). A provider that cannot be read (not connected, expired
   * connection) is left out rather than failing the list; `marketing.ads.recommendationCoverage.get`
   * reports which providers the list covers. Each actionable entry carries the exact change to make
   * and can be applied with `marketing.ads.recommendationApplications.create`; `capabilities.apply`
   * reports that applying is allowed. TikTok Ads entries change the daily ad-group budget, the
   * campaign budget under campaign budget optimization (lifetime budgets get no budget change), the
   * cost or bid cap, or pause the ad group; a TikTok finding without an automatic action (creative
   * fatigue) lists `nextOperations` for the detail read and the creative or targeting edit.
   *
   * Operation `marketing.ads.recommendations.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("marketing.ads.recommendations.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.ads.recommendations.list`.
   *
   * @example What should I change in my ads this month?
   * ```ts
   * await moreflow.marketingAdsRecommendationsList({
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @example List ads recommendations
   * ```ts
   * await moreflow.marketingAdsRecommendationsList({
   *   dateFrom: "2026-07-01",
   *   dateTo: "2026-07-26"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAdsRecommendationsList(
    input: MarketingContractMap["marketing.ads.recommendations.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.ads.recommendations.list"]['output']>;

  /**
   * List marketing attribution ad outcomes.
   *
   * For each group of ads (provider ad ids and/or utm_content tags of their landing URLs) returns
   * the touchpoint-ledger touches in the window (startDate to endDate, inclusive UTC days), the
   * distinct clients they belong to (attributed leads), and the deals credited to those touches:
   * created, won to date, open, and the won amount per currency. Ad leads from Meta Lead Ads and
   * TikTok Instant Forms carry their ad id; website leads count when the ad's landing URL carried
   * the utm_content tag. A touch that matches several groups counts in each. Read-only.
   *
   * Operation `marketing.attribution.adOutcomes.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("marketing.attribution.adOutcomes.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.attribution.adOutcomes.list`.
   *
   * @example Leads and won deals of two Studio ad variants in October
   * ```ts
   * await moreflow.marketingAttributionAdOutcomesList({
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   groups: [
   *     {
   *       key: "variant-a",
   *       adIds: [
   *         "120210000000001"
   *       ],
   *       utmContents: [
   *         "mfv-5a6b7c8d-9e0f-4a1b-8c2d-3e4f5a6b7c8d"
   *       ]
   *     },
   *     {
   *       key: "variant-b",
   *       adIds: [
   *         "1798765432109876543"
   *       ],
   *       utmContents: []
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAttributionAdOutcomesList(
    input: MarketingContractMap["marketing.attribution.adOutcomes.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.attribution.adOutcomes.list"]['output']>;

  /**
   * Get marketing attribution ads crm reconciliation.
   *
   * Answers whether ad-platform conversions arrive as CRM clients. For each connected channel
   * (google_ads, meta_ads, openai_ads for ChatGPT Ads) it returns the platform-reported conversions,
   * the CRM clients created in the window and attributed to the channel by click id (gclid, gbraid,
   * wbraid, fbclid, oppref), utm_source, client source field, or ad referrer, per-campaign rows with
   * matched CRM clients, and unmatched counts on both sides. ChatGPT Ads conversions cover full days
   * up to yesterday in the ad account time zone. Test and spam form submissions are excluded. Use
   * this instead of clients.list when asked whether Google, Meta or ChatGPT Ads conversions are
   * matched to CRM clients; clients.list returns raw rows and is far too large for this question. A
   * channel that is not connected returns status unavailable with a recovery operation.
   *
   * Operation `marketing.attribution.adsCrmReconciliation.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: Google Ads is not connected for this account. Recovery:
   *   `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The Google Ads OAuth token expired or was revoked and
   *   must be reconnected. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for this
   *   account. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: The Google Ads provider reported a duplicate-name conflict.
   *   Recovery: `operations.discovery.get`.
   * - `META_ADS_CONNECTION_REQUIRED`: Meta Ads is not connected for this account. Recovery:
   *   `operations.discovery.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The Meta Ads token expired or was revoked and must be
   *   reconnected. Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads (OpenAI Ads) is not connected for this account.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: The stored ChatGPT Ads API key was rejected by the provider.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: The ChatGPT Ads reporting API rejected the request. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: The ChatGPT Ads reporting API is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: An ad platform provider returned an unexpected error while reading
   *   conversions. Recovery: `operations.discovery.get`.
   *
   * @example Google conversions versus CRM clients for August
   * ```ts
   * await moreflow.marketingAttributionAdsCrmReconciliationGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   channels: [
   *     "google_ads"
   *   ]
   * });
   * ```
   *
   * @example All channels for the last seven days
   * ```ts
   * await moreflow.marketingAttributionAdsCrmReconciliationGet({
   *   startDate: "2026-10-02",
   *   endDate: "2026-10-08"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingAttributionAdsCrmReconciliationGet(
    input: MarketingContractMap["marketing.attribution.adsCrmReconciliation.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.attribution.adsCrmReconciliation.get"]['output']>;

  /**
   * Get marketing business context.
   *
   * Returns the account business context with each known value and its provenance (inferred from a
   * website, confirmed, or entered) plus the gaps an objective needs filled. Pass `objectiveKind`
   * (lead_reactivation, lead_acquisition, paid_acquisition) to report only the fields that objective
   * requires; fill gaps with marketing.businessContext.update or draft them from the website with
   * marketing.businessContext.websiteDraft.create.
   *
   * Operation `marketing.businessContext.get` (query, stable, contract v1).
   *
   * @example Read the known business context (website, audience, offer, services, capacity, budget) with per-field provenance and material gaps.
   * ```ts
   * await moreflow.marketingBusinessContextGet({
   *   objectiveKind: "lead_reactivation"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingBusinessContextGet(
    input?: MarketingContractMap["marketing.businessContext.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.businessContext.get"]['output']>;

  /**
   * Update marketing business context.
   *
   * Merge-patches websiteUrl, audience, offer, services, capacity (new clients per week), and
   * permittedBudget (monthly amount in cents); omitted fields stay unchanged and null clears one.
   * Creates the context on first save. Recording a budget grants no spend permission. On
   * BUSINESS_CONTEXT_CONFLICT re-read marketing.businessContext.get and retry.
   *
   * Operation `marketing.businessContext.update` (mutation, stable, contract v1).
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
   * - `BUSINESS_CONTEXT_NOT_FOUND`: The business context row no longer exists for this account.
   *   Recovery: `marketing.businessContext.get`.
   * - `BUSINESS_CONTEXT_CONFLICT`: The business context changed concurrently; re-read it before
   *   retrying the correction. Recovery: `marketing.businessContext.get`.
   *
   * @example Correct or add business-context fields. Changed values are user-entered; unchanged inferred values become confirmed.
   * ```ts
   * await moreflow.marketingBusinessContextUpdate({
   *   websiteUrl: "https://beispiel-coaching.de/website",
   *   audience: "Self-employed coaches starting out",
   *   offer: "12-week leadership coaching programme",
   *   services: [
   *     "Leadership coaching",
   *     "Team workshops"
   *   ],
   *   capacity: {
   *     newClientsPerWeek: 1
   *   },
   *   permittedBudget: {
   *     amountCents: 4900,
   *     currency: "EUR",
   *     period: "month"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingBusinessContextUpdate(
    input?: MarketingContractMap["marketing.businessContext.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.businessContext.update"]['output']>;

  /**
   * Create marketing business context website draft.
   *
   * Reads the public website with AI and writes audience and offer as inferred drafts, listing them
   * in `inferredFields`; fields the coach confirmed or entered are reported in `keptFields`. Saves
   * the website url when none is stored. Without any known website it fails with a url field
   * violation; pass `url` or enter the context with marketing.businessContext.update instead.
   *
   * Operation `marketing.businessContext.websiteDraft.create` (mutation, stable, contract v1).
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
   * - `AI_UNAVAILABLE`: Business context generation is not configured on this deployment; retry later.
   *   Recovery: `operations.discovery.get`.
   * - `BUSINESS_CONTEXT_CONFLICT`: The business context changed while the website was read; re-read
   *   it, then retry the import. Recovery: `marketing.businessContext.get`.
   *
   * @example Draft audience and offer from a public company website as inferred context. Without url, uses the saved website or the company profile website. Never overwrites confirmed or entered values.
   * ```ts
   * await moreflow.marketingBusinessContextWebsiteDraftCreate({
   *   url: "https://beispiel-coaching.de/seite"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingBusinessContextWebsiteDraftCreate(
    input?: MarketingContractMap["marketing.businessContext.websiteDraft.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.businessContext.websiteDraft.create"]['output']>;

  /**
   * Create marketing experiment.
   *
   * Creates an experiment in the authenticated account that states a hypothesis about one
   * advertising metric and the expected direction and magnitude of its change. When an applied
   * budget change is supplied, the experiment starts running: its evaluation is due after the
   * evaluation window and is decided from persisted daily performance history. The applied operation
   * must be a supported advertising budget change whose registered compensation matches the recorded
   * one.
   *
   * Operation `marketing.experiments.create` (mutation, beta, contract v1).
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
   * - `MARKETING_EXPERIMENT_STEP_REQUIRED`: An applied experiment references an operation without a
   *   completed execution step. Recovery: `operations.discovery.get`.
   * - `MARKETING_EXPERIMENT_UNSUPPORTED_MUTATION`: The applied operation is not a supported reversible
   *   marketing mutation. Recovery: `operations.discovery.get`.
   * - `MARKETING_EXPERIMENT_COMPENSATION_MISMATCH`: The supplied compensation operation does not match
   *   the applied mutation. Recovery: `operations.discovery.get`.
   *
   * @example Test a campaign budget increase
   * ```ts
   * await moreflow.marketingExperimentsCreate({
   *   hypothesis: "Raising the lead campaign budget buys at least 10% more leads.",
   *   metric: "conversions",
   *   scope: {
   *     provider: "google_ads",
   *     externalAccountId: "123-456-7890",
   *     campaignId: "2048137765"
   *   },
   *   expectedDirection: "increase",
   *   expectedMagnitudePct: 10,
   *   evaluationWindowDays: 7
   * });
   * ```
   *
   * @example Create a marketing experiment
   * ```ts
   * await moreflow.marketingExperimentsCreate({
   *   hypothesis: "Raising the lead campaign budget buys at least 10% more leads.",
   *   metric: "conversions",
   *   scope: {
   *     provider: "google_ads",
   *     externalAccountId: "123-456-7890",
   *     campaignId: "2048137765"
   *   },
   *   expectedDirection: "increase",
   *   expectedMagnitudePct: 10,
   *   evaluationWindowDays: 7
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingExperimentsCreate(
    input: MarketingContractMap["marketing.experiments.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.experiments.create"]['output']>;

  /**
   * Get marketing experiment.
   *
   * Reads one experiment of the authenticated account, including the applied budget change and its
   * compensation, the baseline and observed values, the decision with its reason, and any last
   * evaluation error.
   *
   * Operation `marketing.experiments.get` (query, beta, contract v1).
   *
   * @example Read an experiment
   * ```ts
   * await moreflow.marketingExperimentsGet({
   *   experimentId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a"
   * });
   * ```
   *
   * @example Get a marketing experiment
   * ```ts
   * await moreflow.marketingExperimentsGet({
   *   experimentId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingExperimentsGet(
    input: MarketingContractMap["marketing.experiments.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.experiments.get"]['output']>;

  /**
   * List marketing experiments.
   *
   * Lists the marketing experiments of the authenticated account, optionally filtered by status,
   * most recently changed first. Pass the returned nextCursor back as cursor to read the next page;
   * it is null on the last page. Each experiment shows the hypothesis, the expected direction and
   * magnitude, when it is due, and its decision and observed delta once evaluated.
   *
   * Operation `marketing.experiments.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("marketing.experiments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.experiments.list`.
   *
   * @example Running experiments
   * ```ts
   * await moreflow.marketingExperimentsList({
   *   status: "running",
   *   limit: 20
   * });
   * ```
   *
   * @example List marketing experiments
   * ```ts
   * await moreflow.marketingExperimentsList({
   *   status: "proposed",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingExperimentsList(
    input?: MarketingContractMap["marketing.experiments.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.experiments.list"]['output']>;

  /**
   * Update marketing experiment.
   *
   * Moves an experiment to the closed status when it should no longer be measured, for example after
   * the change was superseded by hand. Closing neither reverts nor keeps the change; the record,
   * applied change and any decision remain readable. expectedRevision prevents overwriting a
   * concurrent evaluation.
   *
   * Operation `marketing.experiments.update` (mutation, beta, contract v2).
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
   * - `MARKETING_EXPERIMENT_NOT_CLOSABLE`: The experiment is already closed or cannot transition to
   *   closed. Recovery: `operations.discovery.get`.
   * - `CONFLICT`: The experiment revision changed before the update could be applied. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Close a superseded experiment
   * ```ts
   * await moreflow.marketingExperimentsUpdate({
   *   experimentId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   status: "closed",
   *   reason: "Budget was changed by hand."
   * });
   * ```
   *
   * @example Close a marketing experiment
   * ```ts
   * await moreflow.marketingExperimentsUpdate({
   *   experimentId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   status: "closed",
   *   reason: "Concluded early"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingExperimentsUpdate(
    input: MarketingContractMap["marketing.experiments.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.experiments.update"]['output']>;

  /**
   * List marketing Google ads accounts.
   *
   * Calls Google Ads with the tenant credential and returns the customer accounts the connected user
   * can access (customer id, descriptive name, manager flag, currency) together with which one is
   * currently selected. Requires a completed Google Ads OAuth connection; select or change the
   * active customer in the moreflow web app.
   *
   * Operation `marketing.googleAds.accounts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.accounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_PROVIDER_ERROR`: The Google Ads API failed to list accessible accounts. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.accounts.list`.
   *
   * @example List selectable Google Ads customers
   * ```ts
   * await moreflow.marketingGoogleAdsAccountsList({});
   * ```
   *
   * @example List selectable Google Ads customer accounts
   * ```ts
   * await moreflow.marketingGoogleAdsAccountsList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsAccountsList(
    input?: MarketingContractMap["marketing.googleAds.accounts.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.accounts.list"]['output']>;

  /**
   * Create marketing Google ads ad group.
   *
   * Adds a paused ad group named name to the campaign campaignId, optionally with a default max CPC
   * bid in integer cents (cpcBidCents). Returns the new ad group id. Keywords and responsive search
   * ads are added afterwards with marketing.googleAds.keywords.create and
   * marketing.googleAds.responsiveSearchAds.create; enable the group when it is ready.
   *
   * Operation `marketing.googleAds.adGroups.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Create an ad group with a 1.20 EUR CPC bid
   * ```ts
   * await moreflow.marketingGoogleAdsAdGroupsCreate({
   *   campaignId: "2048137765",
   *   name: "Steuerberatung Hamburg",
   *   cpcBidCents: 120
   * });
   * ```
   *
   * @example Create a paused Google Search ad group
   * ```ts
   * await moreflow.marketingGoogleAdsAdGroupsCreate({
   *   campaignId: "20481937562",
   *   name: "Core Brand",
   *   currency: "EUR",
   *   cpcBidCents: 120
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsAdGroupsCreate(
    input: MarketingContractMap["marketing.googleAds.adGroups.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.adGroups.create"]['output']>;

  /**
   * List marketing Google ads ad groups.
   *
   * Returns the ad groups of one campaign with status and performance metrics for the date range.
   * campaignId is the Google Ads campaign id as returned by marketing.googleAds.campaigns.list.
   *
   * Operation `marketing.googleAds.adGroups.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.adGroups.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.adGroups.list`.
   *
   * @example Ad groups of the brand campaign
   * ```ts
   * await moreflow.marketingGoogleAdsAdGroupsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562"
   * });
   * ```
   *
   * @example List Google Ads ad groups for a campaign
   * ```ts
   * await moreflow.marketingGoogleAdsAdGroupsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsAdGroupsList(
    input: MarketingContractMap["marketing.googleAds.adGroups.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.adGroups.list"]['output']>;

  /**
   * Get marketing Google ads ad.
   *
   * Reads the exact adId/adGroupId from the authenticated tenant’s selected Google customer. Returns
   * all current headlines, descriptions and pins, paths, final URLs, status, campaign identity and
   * per-ad metrics for the requested date range, including ads with no activity. Use this copy as
   * evidence before proposing responsiveSearchAds.update; its headline and description arrays
   * replace the entire lists.
   *
   * Operation `marketing.googleAds.ads.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Inspect current copy before proposing an edit
   * ```ts
   * await moreflow.marketingGoogleAdsAdsGet({
   *   adGroupId: "150932874411",
   *   adId: "698214537702",
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30"
   * });
   * ```
   *
   * @example Read one responsive Google Search ad
   * ```ts
   * await moreflow.marketingGoogleAdsAdsGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   adGroupId: "150932874411",
   *   adId: "698214537702"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsAdsGet(
    input: MarketingContractMap["marketing.googleAds.ads.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.ads.get"]['output']>;

  /**
   * List marketing Google ads ads.
   *
   * Lists responsive search ads in the authenticated tenant’s connected Google customer, including
   * current headlines, descriptions, pins, URLs, paths, campaign/ad-group identities, status, and
   * metrics for the requested dates. Includes ads with no activity. Optional campaignId/adGroupId
   * filters and an opaque cursor return at most 200 ads per page. Read marketing.googleAds.ads.get
   * before proposing existing-copy edits with responsiveSearchAds.update, which replaces every
   * headline and description.
   *
   * Operation `marketing.googleAds.ads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.ads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.ads.list`.
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Read search copy for one ad group
   * ```ts
   * await moreflow.marketingGoogleAdsAdsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   adGroupId: "150932874411",
   *   limit: 25
   * });
   * ```
   *
   * @example List responsive Google Search ads
   * ```ts
   * await moreflow.marketingGoogleAdsAdsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   adGroupId: "150932874411",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsAdsList(
    input: MarketingContractMap["marketing.googleAds.ads.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.ads.list"]['output']>;

  /**
   * Update marketing Google ads bid adjustment.
   *
   * Creates or updates a campaign criterion with bidModifier between 0.1 and 10 (1.0 means no
   * change, 1.3 means +30 percent) for one criterion: a device (deviceType mobile, desktop, or
   * tablet), a location by geoTargetConstantId, or an ad schedule window with day and start/end
   * hour. Returns the criterion resource name and the previous modifier when one existed. Changes
   * bids and therefore spend; the compensation pauses the criterion.
   *
   * Operation `marketing.googleAds.bidAdjustments.update` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Bid 30 percent more on mobile
   * ```ts
   * await moreflow.marketingGoogleAdsBidAdjustmentsUpdate({
   *   campaignId: "2048137765",
   *   bidModifier: 1.3,
   *   criterion: {
   *     type: "device",
   *     deviceType: "mobile"
   *   }
   * });
   * ```
   *
   * @example Set a Google Ads device bid adjustment
   * ```ts
   * await moreflow.marketingGoogleAdsBidAdjustmentsUpdate({
   *   campaignId: "20481937562",
   *   bidModifier: 1.3,
   *   criterion: {
   *     type: "device",
   *     deviceType: "mobile"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsBidAdjustmentsUpdate(
    input: MarketingContractMap["marketing.googleAds.bidAdjustments.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.bidAdjustments.update"]['output']>;

  /**
   * Update marketing Google ads campaign bidding target.
   *
   * Sets the bidding target of a campaign: target_cpa with targetValue in integer cents (at least
   * 1), target_roas with targetValue as a ratio between 0 and 100, or none to clear the target. The
   * target type must match the campaign biddingStrategyType from marketing.googleAds.campaigns.list:
   * maximize_conversions accepts target_cpa or none, maximize_conversion_value accepts target_roas
   * or none, target_cpa and target_roas accept only their own type; other strategies have no target.
   * Returns the previous and new target so the change is reversible. Affects how aggressively Google
   * bids and therefore spend; confirm with the user before applying.
   *
   * Operation `marketing.googleAds.campaignBiddingTarget.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `BIDDING_TARGET_UNSUPPORTED`: The campaign bidding strategy does not support the requested
   *   target type. Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The cumulative bidding target shift exceeds the approval boundary or the standing approval no
   *   longer covers the change. Recovery: `operations.discovery.get`.
   *
   * @example Set a 25 EUR target CPA
   * ```ts
   * await moreflow.marketingGoogleAdsCampaignBiddingTargetUpdate({
   *   campaignId: "2048137765",
   *   targetType: "target_cpa",
   *   targetValue: 2500
   * });
   * ```
   *
   * @example Update a Google Ads campaign bidding target
   * ```ts
   * await moreflow.marketingGoogleAdsCampaignBiddingTargetUpdate({
   *   campaignId: "20481937562",
   *   targetType: "target_cpa",
   *   targetValue: 2500
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsCampaignBiddingTargetUpdate(
    input: MarketingContractMap["marketing.googleAds.campaignBiddingTarget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.campaignBiddingTarget.update"]['output']>;

  /**
   * Update marketing Google ads campaign budget.
   *
   * Updates the shared budget of a Google Ads campaign to dailyBudgetCents (integer cents of the
   * account currency; 1 EUR = 100). Returns the previous and new budget plus the change in cents and
   * an audit event id. This is a financial commitment that takes effect immediately. Increases are
   * measured cumulatively per campaign over a rolling 24 hours against the budget before the first
   * change in that window; an increase of more than 500 units of the account currency (50,000 cents)
   * over that baseline fails with CONFIRMATION_REQUIRED (details.approvalRequirement) until the user
   * approves the exact change, so splitting it into smaller calls does not avoid approval. Decreases
   * never need approval, and the previous value can be restored with the same operation.
   *
   * Operation `marketing.googleAds.campaignBudget.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The cumulative daily budget increase exceeds the approval boundary or the standing approval no
   *   longer covers the change. Recovery: `operations.discovery.get`.
   *
   * @example Raise a campaign budget to 45 EUR per day
   * ```ts
   * await moreflow.marketingGoogleAdsCampaignBudgetUpdate({
   *   campaignId: "2048137765",
   *   dailyBudgetCents: 4500
   * });
   * ```
   *
   * @example Update a Google Ads campaign daily budget
   * ```ts
   * await moreflow.marketingGoogleAdsCampaignBudgetUpdate({
   *   campaignId: "20481937562",
   *   currency: "EUR",
   *   dailyBudgetCents: 4500
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsCampaignBudgetUpdate(
    input: MarketingContractMap["marketing.googleAds.campaignBudget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.campaignBudget.update"]['output']>;

  /**
   * Create marketing Google ads campaign.
   *
   * Creates a new Search campaign with its own budget of dailyBudgetCents (integer cents of the
   * account currency) in the connected Google Ads customer. Requires an explicit
   * containsEuPoliticalAdvertising self-declaration confirmed by the caller. The campaign starts
   * paused so nothing is spent until it is enabled with marketing.googleAds.resourceStatus.update.
   * Returns the new campaign id plus an audit event id. Needs confirmation; the compensation is
   * pausing the campaign, deletion is not automated.
   *
   * Operation `marketing.googleAds.campaigns.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `COST_BOUNDARY_EXCEEDED`: The requested daily campaign budget exceeds the allowed cost boundary.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Create a paused brand campaign
   * ```ts
   * await moreflow.marketingGoogleAdsCampaignsCreate({
   *   name: "Nordlicht Consulting - Brand Search DE",
   *   containsEuPoliticalAdvertising: "does_not_contain_eu_political_advertising",
   *   dailyBudgetCents: 2000
   * });
   * ```
   *
   * @example Create a paused Google Search campaign
   * ```ts
   * await moreflow.marketingGoogleAdsCampaignsCreate({
   *   name: "Brand Search DE",
   *   containsEuPoliticalAdvertising: "does_not_contain_eu_political_advertising",
   *   currency: "EUR",
   *   dailyBudgetCents: 2000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsCampaignsCreate(
    input: MarketingContractMap["marketing.googleAds.campaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.campaigns.create"]['output']>;

  /**
   * List marketing Google ads campaigns.
   *
   * Returns every campaign in the connected Google Ads account with status, daily budget, bidding
   * strategy, and performance metrics for the date range (spend, clicks, conversions, CPA, ROAS).
   * Use the campaign ids from the result for the ad group, keyword, and search term operations.
   *
   * Operation `marketing.googleAds.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.campaigns.list`.
   *
   * @example Campaign overview for August
   * ```ts
   * await moreflow.marketingGoogleAdsCampaignsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @example List Google Ads campaigns
   * ```ts
   * await moreflow.marketingGoogleAdsCampaignsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsCampaignsList(
    input: MarketingContractMap["marketing.googleAds.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.campaigns.list"]['output']>;

  /**
   * Get marketing Google ads connection status.
   *
   * Returns the state of the Google Ads integration for the account: whether OAuth is connected,
   * which customer account is selected, whether the connection is ready for reporting and mutations,
   * and any blocking problem. Also returns a canManage capability telling whether the caller may
   * change the connection. Nothing is changed and Google is not contacted.
   *
   * Operation `marketing.googleAds.connection.status.get` (query, beta, contract v1).
   *
   * @example Check Google Ads readiness
   * ```ts
   * await moreflow.marketingGoogleAdsConnectionStatusGet({});
   * ```
   *
   * @example Check Google Ads connection readiness
   * ```ts
   * await moreflow.marketingGoogleAdsConnectionStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsConnectionStatusGet(
    input?: MarketingContractMap["marketing.googleAds.connection.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.connection.status.get"]['output']>;

  /**
   * Get marketing Google ads diagnosis.
   *
   * Aggregates account performance, campaigns, keywords, and search terms for the date range into
   * one compact diagnosis: top spenders, wasted spend, weak quality scores, and budget-limited
   * campaigns, sized for use as Flow context. Read-only; use the detailed list operations to drill
   * into a finding.
   *
   * Operation `marketing.googleAds.diagnosis.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Diagnose the account for the last quarter
   * ```ts
   * await moreflow.marketingGoogleAdsDiagnosisGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example Diagnose Google Ads account health
   * ```ts
   * await moreflow.marketingGoogleAdsDiagnosisGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsDiagnosisGet(
    input: MarketingContractMap["marketing.googleAds.diagnosis.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.diagnosis.get"]['output']>;

  /**
   * Create marketing Google ads keyword.
   *
   * Adds keywordText with matchType exact, phrase, or broad to ad group adGroupId as a paused
   * positive keyword, so it does not trigger ads until enabled with
   * marketing.googleAds.resourceStatus.update. Returns the new criterion id and resource name plus
   * an audit event id.
   *
   * Operation `marketing.googleAds.keywords.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Add a phrase-match keyword
   * ```ts
   * await moreflow.marketingGoogleAdsKeywordsCreate({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater hamburg",
   *   matchType: "phrase"
   * });
   * ```
   *
   * @example Add a paused Google Ads keyword
   * ```ts
   * await moreflow.marketingGoogleAdsKeywordsCreate({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberatung hamburg",
   *   matchType: "phrase"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsKeywordsCreate(
    input: MarketingContractMap["marketing.googleAds.keywords.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.keywords.create"]['output']>;

  /**
   * List marketing Google ads keywords.
   *
   * Returns the keywords of one campaign with match type, status, quality score components, and
   * performance metrics for the date range, so weak or expensive keywords can be identified.
   * campaignId comes from marketing.googleAds.campaigns.list.
   *
   * Operation `marketing.googleAds.keywords.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.keywords.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.keywords.list`.
   *
   * @example Keywords with quality scores for one campaign
   * ```ts
   * await moreflow.marketingGoogleAdsKeywordsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562"
   * });
   * ```
   *
   * @example List Google Ads keywords for a campaign
   * ```ts
   * await moreflow.marketingGoogleAdsKeywordsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsKeywordsList(
    input: MarketingContractMap["marketing.googleAds.keywords.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.keywords.list"]['output']>;

  /**
   * Create marketing Google ads negative keyword.
   *
   * Adds keywordText with matchType exact, phrase, or broad as a negative keyword on ad group
   * adGroupId so searches matching it no longer trigger the ads. Returns the criterion resourceName
   * needed for marketing.googleAds.negativeKeywords.delete, which undoes the exclusion.
   *
   * Operation `marketing.googleAds.negativeKeywords.create` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The standing approval no longer covers this negative keyword change. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Exclude job seekers
   * ```ts
   * await moreflow.marketingGoogleAdsNegativeKeywordsCreate({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater jobs",
   *   matchType: "phrase"
   * });
   * ```
   *
   * @example Add a Google Ads negative keyword
   * ```ts
   * await moreflow.marketingGoogleAdsNegativeKeywordsCreate({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater jobs",
   *   matchType: "phrase"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsNegativeKeywordsCreate(
    input: MarketingContractMap["marketing.googleAds.negativeKeywords.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.negativeKeywords.create"]['output']>;

  /**
   * Delete marketing Google ads negative keyword.
   *
   * Deletes the ad-group negative keyword identified by resourceName (as returned when it was added)
   * from Google Ads, so the excluded search term can trigger ads again. adGroupId, keywordText, and
   * matchType are echoed back for auditing and for re-adding the keyword with
   * marketing.googleAds.negativeKeywords.create if needed.
   *
   * Operation `marketing.googleAds.negativeKeywords.delete` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The standing approval no longer covers this negative keyword removal. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Lift an exclusion
   * ```ts
   * await moreflow.marketingGoogleAdsNegativeKeywordsDelete({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater jobs",
   *   matchType: "phrase",
   *   resourceName: "customers/4471028365/adGroupCriteria/150932874411~318207415922"
   * });
   * ```
   *
   * @example Remove a Google Ads negative keyword
   * ```ts
   * await moreflow.marketingGoogleAdsNegativeKeywordsDelete({
   *   adGroupId: "150932874411",
   *   keywordText: "steuerberater jobs",
   *   matchType: "phrase",
   *   resourceName: "customers/1234567890/adGroupCriteria/150932874411~318207415922"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsNegativeKeywordsDelete(
    input: MarketingContractMap["marketing.googleAds.negativeKeywords.delete"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.negativeKeywords.delete"]['output']>;

  /**
   * Get marketing Google ads performance.
   *
   * Returns account-level Google Ads totals for the date range: spend, impressions, clicks,
   * conversions, conversion value, CTR, CPC, CPA, and ROAS. Requires a connected Google Ads
   * integration; when none is connected the failure points to marketing.googleAds.connection.status.
   *
   * Operation `marketing.googleAds.performance.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Last 30 days of account performance
   * ```ts
   * await moreflow.marketingGoogleAdsPerformanceGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example Read Google Ads account performance
   * ```ts
   * await moreflow.marketingGoogleAdsPerformanceGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsPerformanceGet(
    input: MarketingContractMap["marketing.googleAds.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.performance.get"]['output']>;

  /**
   * Update marketing Google ads resource status.
   *
   * Sets the status of one Google Ads resource (campaign, ad_group, keyword, ad, or
   * campaign_criterion) to enabled or paused in the connected customer account and records an audit
   * event. Enabling starts spend for that resource; pausing stops it. Returns the previous and new
   * status so the change can be reverted by calling it again. Requires management rights and a ready
   * Google Ads connection.
   *
   * Operation `marketing.googleAds.resourceStatus.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   * Set `confirm: true` only after explicit user confirmation when a prior call returned
   * `CONFIRMATION_REQUIRED`.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
   *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
   *   retries after a person approves; other callers retry with confirm: true after the user confirms.
   *   The standing approval no longer covers this status change. Recovery: `operations.discovery.get`.
   *
   * @example Pause a campaign
   * ```ts
   * await moreflow.marketingGoogleAdsResourceStatusUpdate({
   *   resourceType: "campaign",
   *   resourceId: "2048137765",
   *   status: "paused"
   * });
   * ```
   *
   * @example Pause a Google Ads campaign
   * ```ts
   * await moreflow.marketingGoogleAdsResourceStatusUpdate({
   *   resourceType: "campaign",
   *   resourceId: "20481937562",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsResourceStatusUpdate(
    input: MarketingContractMap["marketing.googleAds.resourceStatus.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.resourceStatus.update"]['output']>;

  /**
   * Create marketing Google ads responsive search ad.
   *
   * Creates a paused responsive search ad in ad group adGroupId with 3 to 15 headlines (max 30
   * characters each), 2 to 4 descriptions (max 90 characters each), 1 to 8 final URLs, and optional
   * display path segments path1/path2 (max 15 characters). Click tagging: Google applies only the
   * lowest-level final URL suffix (ad > ad group > campaign > account), so the create first reads
   * the suffix the ad would inherit. When it already sets utm_source, utm_medium, utm_campaign and
   * utm_content, the ad gets no suffix of its own; otherwise the ad suffix is the inherited suffix
   * with all its parameters kept plus the missing tags (utm_source=google, utm_medium=cpc,
   * utm_campaign={campaignid}, utm_content={creative}, the ad id). UTMs in the final URLs are kept.
   * If the inherited suffix cannot be read, the ad is not created. Individual assets may be pinned
   * (pinnedField) to headline_1, headline_2, headline_3, description_1 or description_2. Returns the
   * new ad id and resource name; Google reviews the ad before it can serve.
   *
   * Operation `marketing.googleAds.responsiveSearchAds.create` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Create an ad for a tax advisory ad group
   * ```ts
   * await moreflow.marketingGoogleAdsResponsiveSearchAdsCreate({
   *   adGroupId: "150932874411",
   *   headlines: [
   *     {
   *       text: "Steuerberatung in Hamburg",
   *       pinnedField: "headline_1"
   *     },
   *     {
   *       text: "Persönlich & digital"
   *     },
   *     {
   *       text: "Jetzt Erstgespräch buchen"
   *     }
   *   ],
   *   descriptions: [
   *     {
   *       text: "Nordlicht Consulting betreut Selbstständige und GmbHs in ganz Hamburg."
   *     },
   *     {
   *       text: "Kostenloses Erstgespräch, feste Ansprechpartner, digitale Belegablage."
   *     }
   *   ],
   *   finalUrls: [
   *     "https://www.nordlicht-consulting.example/steuerberatung"
   *   ],
   *   path1: "steuern",
   *   path2: "hamburg"
   * });
   * ```
   *
   * @example Create a paused responsive Google Search ad
   * ```ts
   * await moreflow.marketingGoogleAdsResponsiveSearchAdsCreate({
   *   adGroupId: "150932874411",
   *   headlines: [
   *     {
   *       text: "Steuerberatung in Hamburg",
   *       pinnedField: "headline_1"
   *     },
   *     {
   *       text: "Persönlich & digital"
   *     },
   *     {
   *       text: "Jetzt Erstgespräch buchen"
   *     }
   *   ],
   *   descriptions: [
   *     {
   *       text: "Nordlicht Consulting betreut Selbstständige und GmbHs."
   *     },
   *     {
   *       text: "Kostenloses Erstgespräch und feste Ansprechpartner."
   *     }
   *   ],
   *   finalUrls: [
   *     "https://www.nordlicht-consulting.example/steuerberatung"
   *   ],
   *   path1: "steuern",
   *   path2: "hamburg"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsResponsiveSearchAdsCreate(
    input: MarketingContractMap["marketing.googleAds.responsiveSearchAds.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.responsiveSearchAds.create"]['output']>;

  /**
   * Update marketing Google ads responsive search ad.
   *
   * Replaces the full set of headlines (3 to 15, max 30 characters) and descriptions (2 to 4, max 90
   * characters) of the responsive search ad adId in ad group adGroupId; final URLs and paths stay
   * unchanged. Returns the previous and new assets so the edit can be reverted with the same
   * operation. The ad goes back into Google review after the change; always confirm before applying.
   *
   * Operation `marketing.googleAds.responsiveSearchAds.update` (mutation, beta, contract v2).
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
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Refresh the ad copy
   * ```ts
   * await moreflow.marketingGoogleAdsResponsiveSearchAdsUpdate({
   *   adGroupId: "150932874411",
   *   adId: "698214537702",
   *   headlines: [
   *     {
   *       text: "Steuerberatung Hamburg",
   *       pinnedField: "headline_1"
   *     },
   *     {
   *       text: "Digital & persönlich"
   *     },
   *     {
   *       text: "Erstgespräch vereinbaren"
   *     }
   *   ],
   *   descriptions: [
   *     {
   *       text: "Feste Ansprechpartner und digitale Buchhaltung für Ihr Unternehmen."
   *     },
   *     {
   *       text: "Jetzt unverbindliches Erstgespräch mit Nordlicht Consulting buchen."
   *     }
   *   ]
   * });
   * ```
   *
   * @example Update a responsive Google Search ad
   * ```ts
   * await moreflow.marketingGoogleAdsResponsiveSearchAdsUpdate({
   *   adGroupId: "150932874411",
   *   adId: "698214537702",
   *   headlines: [
   *     {
   *       text: "Steuerberatung Hamburg",
   *       pinnedField: "headline_1"
   *     },
   *     {
   *       text: "Digital & persönlich"
   *     },
   *     {
   *       text: "Erstgespräch vereinbaren"
   *     }
   *   ],
   *   descriptions: [
   *     {
   *       text: "Feste Ansprechpartner und digitale Buchhaltung."
   *     },
   *     {
   *       text: "Jetzt unverbindliches Erstgespräch buchen."
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsResponsiveSearchAdsUpdate(
    input: MarketingContractMap["marketing.googleAds.responsiveSearchAds.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.responsiveSearchAds.update"]['output']>;

  /**
   * List marketing Google ads search terms.
   *
   * Returns the actual search queries that triggered ads in one campaign over the date range, with
   * spend, clicks, and conversions, and flags terms that consumed budget without converting as
   * negative-keyword candidates. campaignId comes from marketing.googleAds.campaigns.list.
   *
   * Operation `marketing.googleAds.searchTerms.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.googleAds.searchTerms.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `GOOGLE_ADS_CONNECTION_REQUIRED`: The tenant has not connected a Google Ads integration.
   *   Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_REAUTHENTICATION_REQUIRED`: The stored Google Ads OAuth credential is missing,
   *   expired, or ambiguous. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_ACCOUNT_SELECTION_REQUIRED`: No Google Ads customer account is selected for the
   *   tenant. Recovery: `operations.discovery.get`.
   * - `GOOGLE_ADS_DUPLICATE_NAME`: Google Ads rejected the request because a resource with that name
   *   already exists. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: The Google Ads API returned an upstream error or an incomplete response.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.googleAds.searchTerms.list`.
   *
   * @example Find wasted spend in one campaign
   * ```ts
   * await moreflow.marketingGoogleAdsSearchTermsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562"
   * });
   * ```
   *
   * @example List Google Ads search terms for a campaign
   * ```ts
   * await moreflow.marketingGoogleAdsSearchTermsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   campaignId: "20481937562",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingGoogleAdsSearchTermsList(
    input: MarketingContractMap["marketing.googleAds.searchTerms.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.googleAds.searchTerms.list"]['output']>;

  /**
   * List marketing Meta ads accounts.
   *
   * Fetches from Meta the ad accounts the connected user can access (id, name, currency, status) and
   * marks which one is currently selected for the tenant. Requires a valid Meta Ads connection; use
   * the result to choose an ad account with the selection operation. Read-only against the provider.
   *
   * Operation `marketing.metaAds.accounts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.accounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_ACCOUNT_LIST_FAILED`: Meta denied access to the user ad accounts or required scopes
   *   are missing; reconnect Meta Ads in the moreflow web app. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.accounts.list`.
   *
   * @example Show ad accounts to pick from after connecting Meta
   * ```ts
   * await moreflow.marketingMetaAdsAccountsList({});
   * ```
   *
   * @example marketing.metaAds.accounts.list
   * ```ts
   * await moreflow.marketingMetaAdsAccountsList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAccountsList(
    input?: MarketingContractMap["marketing.metaAds.accounts.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.accounts.list"]['output']>;

  /**
   * Create marketing Meta ads ad.
   *
   * Creates an ad that links an existing ad set to an existing creative (both numeric Meta ids)
   * under the given name, paused. Enabling the ad, its ad set, and its campaign with
   * marketing.metaAds.resourceStatus.update starts delivery. Returns the numeric ad id; reversible
   * by pausing. Requires an owner or administrator.
   *
   * Operation `marketing.metaAds.ads.create` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Attach the webinar creative to the German ad set
   * ```ts
   * await moreflow.marketingMetaAdsAdsCreate({
   *   adSetId: "120210987654321098",
   *   creativeId: "120211122334455667",
   *   name: "Webinar Herbst 2026 - Bild 1:1 - DE"
   * });
   * ```
   *
   * @example marketing.metaAds.ads.create
   * ```ts
   * await moreflow.marketingMetaAdsAdsCreate({
   *   adSetId: "120210987654321001",
   *   creativeId: "120211122334455667",
   *   name: "Webinar Ad 1"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAdsCreate(
    input: MarketingContractMap["marketing.metaAds.ads.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.ads.create"]['output']>;

  /**
   * Get marketing Meta ads ad.
   *
   * Reads the current ad copy, headline, link, Page identity and image/video references plus
   * date-bounded metrics for one numeric adId. The ad must belong to the tenant-selected Meta ad
   * account even if its token can access other accounts. Unsupported or inaccessible creative
   * content is explicit; do not infer its copy from a creative name.
   *
   * Operation `marketing.metaAds.ads.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_INVALID_RESPONSE`: Meta Ads returned incomplete account or ad identity data. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Inspect one ad before improving its copy
   * ```ts
   * await moreflow.marketingMetaAdsAdsGet({
   *   adId: "120210987654321098",
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30"
   * });
   * ```
   *
   * @example marketing.metaAds.ads.get
   * ```ts
   * await moreflow.marketingMetaAdsAdsGet({
   *   adId: "120210987654321098",
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAdsGet(
    input: MarketingContractMap["marketing.metaAds.ads.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.ads.get"]['output']>;

  /**
   * List marketing Meta ads ads.
   *
   * Reads up to 100 ads from the tenant-selected Meta ad account with ad, ad-set and campaign
   * identity, delivery state, current primary text, headline, destination, Page and image/video
   * references plus date-bounded metrics. Unsupported carousel, dynamic and inaccessible
   * existing-post creatives explicitly report content availability. Follow the opaque cursor for
   * more ads, or use marketing.metaAds.ads.get before proposing copy changes.
   *
   * Operation `marketing.metaAds.ads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.ads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.ads.list`.
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_INVALID_RESPONSE`: Meta Ads returned incomplete account or ad identity data. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Review current ads before suggesting creative improvements
   * ```ts
   * await moreflow.marketingMetaAdsAdsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   limit: 25
   * });
   * ```
   *
   * @example marketing.metaAds.ads.list
   * ```ts
   * await moreflow.marketingMetaAdsAdsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAdsList(
    input: MarketingContractMap["marketing.metaAds.ads.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.ads.list"]['output']>;

  /**
   * Update marketing Meta ads ad.
   *
   * Updates one Meta ad (numeric adId) in place without a 4-step manual recreate cycle: name, status
   * (active or paused), creativeId, an inline creative payload (creating a new Meta creative and
   * attaching it), destinationUrl (copying the current single-link creative with the new URL), or
   * trackingSpecs. Returns previous and current values for rollback. Requires an owner or
   * administrator and confirmation.
   *
   * Operation `marketing.metaAds.ads.update` (mutation, beta, contract v1).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_PAGE_VERIFICATION_FAILED`: Meta Ads could not verify Page advertising access.
   *   Recovery: `marketing.metaAds.pages.list`.
   * - `META_ADS_PAGE_UNAVAILABLE`: The selected Page is not eligible to advertise for the selected
   *   Meta ad account. Recovery: `marketing.metaAds.pages.list`.
   * - `META_ADS_CREATIVE_UNSUPPORTED`: The ad creative has no single website link to copy in place.
   *   Recovery: `operations.discovery.get`.
   * - `CONFLICT`: No changes were detected on the Meta ad. Recovery: `operations.discovery.get`.
   *
   * @example Swap fatigued creative and rename a Meta ad
   * ```ts
   * await moreflow.marketingMetaAdsAdsUpdate({
   *   adId: "120210987654321099",
   *   name: "Fall Offer - Variant B",
   *   creativeId: "120210987654321100"
   * });
   * ```
   *
   * @example marketing.metaAds.ads.update
   * ```ts
   * await moreflow.marketingMetaAdsAdsUpdate({
   *   adId: "120210987654321098",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAdsUpdate(
    input: MarketingContractMap["marketing.metaAds.ads.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.ads.update"]['output']>;

  /**
   * Update marketing Meta ads ad set bid.
   *
   * Updates the manual bid amount of one Meta ad set (numeric Meta id) to bidAmountCents and records
   * an integration audit entry. Returns the previous bid for rollback. Only meaningful for ad sets
   * using a manual bid strategy; a financial commitment that requires an owner or administrator.
   *
   * Operation `marketing.metaAds.adSetBid.update` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Lower the bid cap of an ad set
   * ```ts
   * await moreflow.marketingMetaAdsAdSetBidUpdate({
   *   adSetId: "120210987654321098",
   *   bidAmountCents: 250
   * });
   * ```
   *
   * @example marketing.metaAds.adSetBid.update
   * ```ts
   * await moreflow.marketingMetaAdsAdSetBidUpdate({
   *   adSetId: "120210987654321001",
   *   bidAmountCents: 250
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAdSetBidUpdate(
    input: MarketingContractMap["marketing.metaAds.adSetBid.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSetBid.update"]['output']>;

  /**
   * Update marketing Meta ads ad set budget.
   *
   * Updates the daily budget of one Meta ad set (numeric Meta id) to dailyBudgetCents in the ad
   * account currency and records an integration audit entry. Returns the previous daily budget for
   * rollback. A financial commitment bounded by the account cost policy; requires an owner or
   * administrator.
   *
   * Operation `marketing.metaAds.adSetBudget.update` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Raise a well-performing ad set to 40 EUR per day
   * ```ts
   * await moreflow.marketingMetaAdsAdSetBudgetUpdate({
   *   adSetId: "120210987654321098",
   *   dailyBudgetCents: 4000
   * });
   * ```
   *
   * @example marketing.metaAds.adSetBudget.update
   * ```ts
   * await moreflow.marketingMetaAdsAdSetBudgetUpdate({
   *   adSetId: "120210987654321001",
   *   dailyBudgetCents: 4000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAdSetBudgetUpdate(
    input: MarketingContractMap["marketing.metaAds.adSetBudget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSetBudget.update"]['output']>;

  /**
   * Create marketing Meta ads ad set.
   *
   * Creates a website ad set under an account-owned campaign with a bounded daily budget and
   * impressions billing. Supported objective/optimizationGoal pairs are outcome_awareness/reach,
   * outcome_traffic/link_clicks or landing_page_views, outcome_leads/offsite_conversions with
   * conversionEvent lead, and outcome_sales/offsite_conversions with conversionEvent purchase.
   * Conversions require promotedObject with the account-selected authorized pixelId and
   * conversionEvent. Instant-form lead generation, app and messaging goals are unsupported. Include
   * Meta targeting and reviewed dsaBeneficiary/dsaPayor when targeting an explicit EU country. The
   * ad set is created paused, so no spend occurs until it is enabled. Returns the numeric ad set id.
   * A financial commitment that always requires confirmation and an owner or administrator.
   *
   * Operation `marketing.metaAds.adSets.create` (mutation, beta, contract v1).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_UNSUPPORTED_OBJECTIVE_GOAL`: The campaign objective, optimization goal, and conversion
   *   event combination is unsupported. Recovery: `operations.discovery.get`.
   * - `META_ADS_PIXEL_SELECTION_REQUIRED`: The requested pixel is not selected in conversion settings.
   *   Recovery: `marketing.metaAds.conversionSettings.update`.
   * - `META_ADS_PIXEL_UNAVAILABLE`: The selected pixel is unavailable in the connected Meta ad
   *   account. Recovery: `operations.discovery.get`.
   *
   * @example Ad set targeting adults in Germany with 30 EUR per day
   * ```ts
   * await moreflow.marketingMetaAdsAdSetsCreate({
   *   campaignId: "120209876543210987",
   *   name: "Webinar Herbst 2026 - DE 25-55",
   *   dailyBudgetCents: 3000,
   *   destinationType: "website",
   *   optimizationGoal: "offsite_conversions",
   *   promotedObject: {
   *     pixelId: "1234567890123456",
   *     conversionEvent: "lead"
   *   },
   *   dsaBeneficiary: "Nordlicht Consulting",
   *   dsaPayor: "Nordlicht Consulting",
   *   targeting: {
   *     geo_locations: {
   *       countries: [
   *         "DE"
   *       ]
   *     },
   *     age_min: 25,
   *     age_max: 55
   *   }
   * });
   * ```
   *
   * @example marketing.metaAds.adSets.create
   * ```ts
   * await moreflow.marketingMetaAdsAdSetsCreate({
   *   campaignId: "120209876543210987",
   *   name: "DE 25-55",
   *   dailyBudgetCents: 3000,
   *   destinationType: "website",
   *   optimizationGoal: "link_clicks",
   *   dsaBeneficiary: "Nordlicht GmbH",
   *   dsaPayor: "Nordlicht GmbH",
   *   targeting: {
   *     geo_locations: {
   *       countries: [
   *         "DE"
   *       ]
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAdSetsCreate(
    input: MarketingContractMap["marketing.metaAds.adSets.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSets.create"]['output']>;

  /**
   * List marketing Meta ads ad sets.
   *
   * Lists ad sets of the connected Meta ad account with their campaign, daily or lifetime budget,
   * bid strategy, targeting summary, and metrics aggregated between startDate and endDate. Use it to
   * spot ad sets that overspend or underdeliver. Up to limit ad sets are returned. Read-only;
   * requires the Meta Ads provider connection.
   *
   * Operation `marketing.metaAds.adSets.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.adSets.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.adSets.list`.
   *
   * @example Review ad-set budgets against August results
   * ```ts
   * await moreflow.marketingMetaAdsAdSetsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.metaAds.adSets.list
   * ```ts
   * await moreflow.marketingMetaAdsAdSetsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAdSetsList(
    input: MarketingContractMap["marketing.metaAds.adSets.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSets.list"]['output']>;

  /**
   * Update marketing Meta ads ad set.
   *
   * Updates only the provided fields of one Meta ad set (numeric adSetId) in place: name, status
   * (active or paused), dailyBudgetCents, lifetimeBudgetCents, bidAmountCents, bidStrategy,
   * optimizationGoal, billingEvent, startTime, endTime (null to clear), targeting, placements, and
   * DSA beneficiary/payor for EU targeting. Reads the current ad set first to verify ownership and
   * return previous values for rollback. Requires an owner or administrator.
   *
   * Operation `marketing.metaAds.adSets.update` (mutation, beta, contract v1).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `CONFLICT`: No changes were detected on the Meta ad set. Recovery: `operations.discovery.get`.
   *
   * @example Narrow targeting and update schedule on a Meta ad set
   * ```ts
   * await moreflow.marketingMetaAdsAdSetsUpdate({
   *   adSetId: "120210987654321098",
   *   targeting: {
   *     geo_locations: {
   *       countries: [
   *         "US"
   *       ]
   *     },
   *     age_min: 25,
   *     age_max: 44
   *   },
   *   endAt: "2026-12-31T23:59:59Z"
   * });
   * ```
   *
   * @example marketing.metaAds.adSets.update
   * ```ts
   * await moreflow.marketingMetaAdsAdSetsUpdate({
   *   adSetId: "120210987654321001",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAdSetsUpdate(
    input: MarketingContractMap["marketing.metaAds.adSets.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.adSets.update"]['output']>;

  /**
   * Create marketing Meta ads asset.
   *
   * Resolves an account-owned media asset UUID to a short-lived URL and uploads it to the selected
   * Meta ad account's media library. Returns the Meta image hash or video id needed by
   * marketing.metaAds.creatives.create. A Studio ad export (or its cover still) is uploaded only
   * once its ad quality check passed; before that it fails with STUDIO_AD_QC_NOT_PASSED and the
   * check's recovery. The uploaded asset stays in the Meta library until removed there.
   *
   * Operation `marketing.metaAds.assets.create` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media asset resolution is unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The selected media asset is unavailable for this account. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Upload a generated cover image for a new creative
   * ```ts
   * await moreflow.marketingMetaAdsAssetsCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @example marketing.metaAds.assets.create
   * ```ts
   * await moreflow.marketingMetaAdsAssetsCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsAssetsCreate(
    input: MarketingContractMap["marketing.metaAds.assets.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.assets.create"]['output']>;

  /**
   * Create marketing Meta ads campaign.
   *
   * Creates a campaign in the selected Meta ad account for website awareness, traffic, leads or
   * sales with the given name, outcome objective (outcome_awareness, outcome_traffic, outcome_leads
   * or outcome_sales), and special ad categories. Engagement, app, messaging and instant-form
   * creation are unsupported. Ad-set budget sharing is disabled. The campaign starts paused so
   * nothing is delivered until an ad set and ad exist and the campaign is enabled explicitly.
   * Returns the numeric campaign id. Reversible by pausing or deleting the campaign in Meta;
   * requires an owner or administrator.
   *
   * Operation `marketing.metaAds.campaigns.create` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Lead generation campaign for the autumn webinar
   * ```ts
   * await moreflow.marketingMetaAdsCampaignsCreate({
   *   name: "Webinar Herbst 2026 - Leads",
   *   objective: "outcome_leads"
   * });
   * ```
   *
   * @example marketing.metaAds.campaigns.create
   * ```ts
   * await moreflow.marketingMetaAdsCampaignsCreate({
   *   name: "Webinar Leads",
   *   objective: "outcome_leads"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsCampaignsCreate(
    input: MarketingContractMap["marketing.metaAds.campaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.campaigns.create"]['output']>;

  /**
   * List marketing Meta ads campaigns.
   *
   * Lists campaigns of the connected Meta ad account with status, objective, and per-campaign
   * metrics (spend, impressions, clicks, results) aggregated between startDate and endDate. Up to
   * limit campaigns (default 100) are returned. Read-only; requires the Meta Ads provider
   * connection.
   *
   * Operation `marketing.metaAds.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.campaigns.list`.
   *
   * @example Compare campaign spend for the last quarter
   * ```ts
   * await moreflow.marketingMetaAdsCampaignsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @example marketing.metaAds.campaigns.list
   * ```ts
   * await moreflow.marketingMetaAdsCampaignsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsCampaignsList(
    input: MarketingContractMap["marketing.metaAds.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.campaigns.list"]['output']>;

  /**
   * Get marketing Meta ads connection status.
   *
   * Reports whether the account has a working Meta (Facebook/Instagram) Ads connection: OAuth
   * status, token validity, the selected ad account, and the next step when something is missing
   * (connect, reauthorize, or select an ad account). Contains no secrets. Call this first when any
   * Meta Ads operation fails with a readiness error.
   *
   * Operation `marketing.metaAds.connection.status.get` (query, beta, contract v1).
   *
   * @example Check Meta Ads readiness before pulling campaign data
   * ```ts
   * await moreflow.marketingMetaAdsConnectionStatusGet({});
   * ```
   *
   * @example marketing.metaAds.connection.status.get
   * ```ts
   * await moreflow.marketingMetaAdsConnectionStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsConnectionStatusGet(
    input?: MarketingContractMap["marketing.metaAds.connection.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.connection.status.get"]['output']>;

  /**
   * Create marketing Meta ads conversions backfill run.
   *
   * Sends every stored CRM conversion event that is still inside Meta's attribution window but was
   * never delivered to the Meta Conversions API, in one run. Sent events cannot be recalled, so
   * inspect what would be sent with marketing.metaAds.conversions.backfillStatus.get first. Requires
   * configured conversion settings.
   *
   * Operation `marketing.metaAds.conversions.backfillRuns.create` (mutation, beta, contract v3).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_BACKFILL_FAILED`: Meta conversion backfill failed while rehydrating or sending events.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   *
   * @example marketing.metaAds.conversions.backfillRuns.create
   * ```ts
   * await moreflow.marketingMetaAdsConversionsBackfillRunsCreate({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsConversionsBackfillRunsCreate(
    input?: MarketingContractMap["marketing.metaAds.conversions.backfillRuns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversions.backfillRuns.create"]['output']>;

  /**
   * Get marketing Meta ads conversions backfill status.
   *
   * Counts and previews CRM conversion events (leads, appointments, contracts, payments) that
   * happened while tracking was not configured but still fall inside Meta's attribution window and
   * could be delivered retroactively. Also reports when the scheduled delivery job last succeeded
   * (lastRunAt) so a stalled worker is visible. Nothing is sent; run the backfill mutation to
   * deliver them.
   *
   * Operation `marketing.metaAds.conversions.backfillStatus.get` (query, beta, contract v1).
   *
   * @example See how many past conversions a backfill would send
   * ```ts
   * await moreflow.marketingMetaAdsConversionsBackfillStatusGet({});
   * ```
   *
   * @example marketing.metaAds.conversions.backfillStatus.get
   * ```ts
   * await moreflow.marketingMetaAdsConversionsBackfillStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsConversionsBackfillStatusGet(
    input?: MarketingContractMap["marketing.metaAds.conversions.backfillStatus.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversions.backfillStatus.get"]['output']>;

  /**
   * Get marketing Meta ads conversion settings.
   *
   * Returns the stored conversion settings for the account: the selected Meta pixel id and the event
   * names mapped to CRM milestones (for example lead created, appointment booked, contract signed,
   * invoice paid). Null values mean the step has not been configured yet. readiness here describes
   * configuration only, not delivery; for whether events are received, read
   * marketing.metaAds.conversionTracking.status.get (eventHealth). Read-only; change them with the
   * conversion settings set operation.
   *
   * Operation `marketing.metaAds.conversionSettings.get` (query, beta, contract v1).
   *
   * @example Show current pixel and event mapping in settings
   * ```ts
   * await moreflow.marketingMetaAdsConversionSettingsGet({});
   * ```
   *
   * @example marketing.metaAds.conversionSettings.get
   * ```ts
   * await moreflow.marketingMetaAdsConversionSettingsGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsConversionSettingsGet(
    input?: MarketingContractMap["marketing.metaAds.conversionSettings.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversionSettings.get"]['output']>;

  /**
   * Update marketing Meta ads conversion settings.
   *
   * Stores which Meta pixel receives conversion events and the Meta event name sent for each CRM
   * milestone (lead created, appointment booked, contract signed, invoice paid). Pick the pixel from
   * marketing.metaAds.pixels.list; calling again with the previous values restores them. This
   * changes configuration only and sends no events.
   *
   * Operation `marketing.metaAds.conversionSettings.update` (mutation, beta, contract v2).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_PIXEL_NOT_ACCESSIBLE`: The selected Meta pixel is not accessible to the connected ad
   *   account. Recovery: `marketing.metaAds.connection.status.get`.
   *
   * @example marketing.metaAds.conversionSettings.update
   * ```ts
   * await moreflow.marketingMetaAdsConversionSettingsUpdate({
   *   pixelId: "1234567890123456"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsConversionSettingsUpdate(
    input?: MarketingContractMap["marketing.metaAds.conversionSettings.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversionSettings.update"]['output']>;

  /**
   * Get marketing Meta ads conversion tracking status.
   *
   * Two separate facts. `configured` is setup only (Meta connection, ad account, pixel, event
   * names). `eventHealth.status` is delivery: `receiving` when the selected pixel fired in the last
   * 7 days, `not_receiving` when it did not, `unknown` when it could not be checked.
   * `settings.readiness.ready` is true only when configured AND receiving. A configured setup is NOT
   * evidence that events arrive. If a user reports that the pixel is blocked, paused, or silent,
   * treat that report as the observed state and do not contradict it from configuration. When
   * not_receiving, follow eventHealth.recovery (Events Manager diagnostics, data-sharing
   * restrictions, pixel re-verification). Contains no secrets.
   *
   * Operation `marketing.metaAds.conversionTracking.status.get` (query, beta, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   *
   * @example Diagnose missing Meta lead events
   * ```ts
   * await moreflow.marketingMetaAdsConversionTrackingStatusGet({});
   * ```
   *
   * @example marketing.metaAds.conversionTracking.status.get
   * ```ts
   * await moreflow.marketingMetaAdsConversionTrackingStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsConversionTrackingStatusGet(
    input?: MarketingContractMap["marketing.metaAds.conversionTracking.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.conversionTracking.status.get"]['output']>;

  /**
   * Create marketing Meta ads creative.
   *
   * Creates a website image or video ad creative using an explicit authorized pageId from
   * marketing.metaAds.pages.list. The Page is verified against the selected ad account before
   * creation. Provide either an imageHash or a videoId; videos also require an uploaded
   * thumbnailImageHash. Includes link URL, primary text, headline, and call to action. Click
   * tagging: the creative url_tags add the UTMs the link URL does not set (utm_source=meta,
   * utm_medium=paid_social, utm_campaign={{campaign.name}}, utm_content={{ad.id}}); UTMs in the link
   * URL are kept. Returns the creative id for marketing.metaAds.ads.create. Creating a creative does
   * not spend budget; it can be left unused or deleted in Meta.
   *
   * Operation `marketing.metaAds.creatives.create` (mutation, beta, contract v1).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_PAGE_VERIFICATION_FAILED`: Meta Ads could not verify Page advertising access.
   *   Recovery: `marketing.metaAds.pages.list`.
   * - `META_ADS_PAGE_UNAVAILABLE`: The selected Page is not eligible to advertise for the selected
   *   Meta ad account. Recovery: `marketing.metaAds.pages.list`.
   *
   * @example Image creative for a webinar landing page
   * ```ts
   * await moreflow.marketingMetaAdsCreativesCreate({
   *   pageId: "109876543210987",
   *   name: "Webinar Herbst 2026 - Bild 1:1",
   *   linkUrl: "https://www.nordlicht-consulting.example/webinar",
   *   primaryText: "Kostenloses Webinar: So gewinnen Sie planbar neue B2B-Kunden.",
   *   headline: "Jetzt Platz sichern",
   *   callToAction: "sign_up",
   *   imageHash: "3a7f9c2e1b8d4f6a5c0e9b7d2a1f4c8e"
   * });
   * ```
   *
   * @example marketing.metaAds.creatives.create
   * ```ts
   * await moreflow.marketingMetaAdsCreativesCreate({
   *   pageId: "109876543210987",
   *   name: "Webinar Creative 1",
   *   linkUrl: "https://example.com/webinar",
   *   primaryText: "Join our free webinar.",
   *   headline: "Reserve your seat",
   *   callToAction: "sign_up",
   *   imageHash: "3a7f9c2e1b8d4f6a5c0e9b7d2a1f4c8e"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsCreativesCreate(
    input: MarketingContractMap["marketing.metaAds.creatives.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.creatives.create"]['output']>;

  /**
   * List marketing Meta ads creative signals.
   *
   * Lists ads of the connected Meta ad account with frequency, CTR trend, and result-cost trend
   * between startDate and endDate, flagging creatives that show fatigue or audience saturation, and
   * the hook signal of each video ad (3-second video plays and their share of impressions). Returns
   * up to limit ads, or only those of the given adIds that Meta returned (compare against adIds to
   * find unread ones). Read-only; requires the Meta Ads provider connection.
   *
   * Operation `marketing.metaAds.creativeSignals.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.creativeSignals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.creativeSignals.list`.
   *
   * @example Find fatigued creatives in the last 30 days
   * ```ts
   * await moreflow.marketingMetaAdsCreativeSignalsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.metaAds.creativeSignals.list
   * ```ts
   * await moreflow.marketingMetaAdsCreativeSignalsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsCreativeSignalsList(
    input: MarketingContractMap["marketing.metaAds.creativeSignals.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.creativeSignals.list"]['output']>;

  /**
   * List marketing Meta ads pages.
   *
   * Reads a bounded page of Pages eligible to advertise for the tenant-selected Meta ad account.
   * Select an explicit returned id as pageId when creating a creative. Cursors remain scoped to this
   * tenant and selected ad account; no account id or Page access token is accepted or returned.
   *
   * Operation `marketing.metaAds.pages.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.pages.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.pages.list`.
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   * - `META_ADS_INVALID_RESPONSE`: Meta Ads returned incomplete Page identity data. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Choose a Page identity for a website creative
   * ```ts
   * await moreflow.marketingMetaAdsPagesList({
   *   limit: 25
   * });
   * ```
   *
   * @example marketing.metaAds.pages.list
   * ```ts
   * await moreflow.marketingMetaAdsPagesList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsPagesList(
    input?: MarketingContractMap["marketing.metaAds.pages.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.pages.list"]['output']>;

  /**
   * Get marketing Meta ads performance.
   *
   * Pulls account-level insights (spend, impressions, clicks, leads, cost per result) from the
   * connected Meta ad account between startDate and endDate, both inclusive calendar dates. Requires
   * a connected Meta Ads provider; check marketing.metaAds.connection.status.get when the readiness
   * requirement fails.
   *
   * Operation `marketing.metaAds.performance.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Monthly spend and results for August
   * ```ts
   * await moreflow.marketingMetaAdsPerformanceGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.metaAds.performance.get
   * ```ts
   * await moreflow.marketingMetaAdsPerformanceGet({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsPerformanceGet(
    input: MarketingContractMap["marketing.metaAds.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.performance.get"]['output']>;

  /**
   * List marketing Meta ads pixels.
   *
   * Fetches from Meta the pixels (datasets) attached to the tenant's selected ad account with id and
   * name, so one can be chosen for conversion tracking. Requires a working Meta Ads connection and a
   * selected ad account. Read-only against the provider.
   *
   * Operation `marketing.metaAds.pixels.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.metaAds.pixels.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_PIXEL_LIST_FAILED`: Meta Ads could not list pixels for the selected ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.metaAds.pixels.list`.
   *
   * @example Choose a pixel for conversion tracking
   * ```ts
   * await moreflow.marketingMetaAdsPixelsList({});
   * ```
   *
   * @example marketing.metaAds.pixels.list
   * ```ts
   * await moreflow.marketingMetaAdsPixelsList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsPixelsList(
    input?: MarketingContractMap["marketing.metaAds.pixels.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.pixels.list"]['output']>;

  /**
   * Update marketing Meta ads resource status.
   *
   * Sets the delivery status of one Meta Ads resource (campaign, ad_set, or ad, addressed by its
   * numeric Meta id) to active or paused through the Marketing API and writes an integration audit
   * entry. Returns the previous status so the change can be reverted with the same operation.
   * Requires an owner or administrator and a connected Meta Ads account; enabling a resource resumes
   * ad spend.
   *
   * Operation `marketing.metaAds.resourceStatus.update` (mutation, beta, contract v2).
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
   * - `META_ADS_CONNECTION_REQUIRED`: The tenant has not connected Meta Ads or selected an ad account.
   *   Recovery: `marketing.metaAds.connection.status.get`.
   * - `META_ADS_REAUTHENTICATION_REQUIRED`: The stored Meta Ads credential is missing, expired, or
   *   ambiguous. Recovery: `marketing.metaAds.connection.status.get`.
   * - `PROVIDER_ERROR`: Meta Ads rejected or failed to fulfill the request. Recovery:
   *   `marketing.metaAds.connection.status.get`.
   *
   * @example Pause an underperforming ad set
   * ```ts
   * await moreflow.marketingMetaAdsResourceStatusUpdate({
   *   resourceType: "ad_set",
   *   resourceId: "120210987654321098",
   *   status: "paused"
   * });
   * ```
   *
   * @example marketing.metaAds.resourceStatus.update
   * ```ts
   * await moreflow.marketingMetaAdsResourceStatusUpdate({
   *   resourceType: "ad_set",
   *   resourceId: "120210987654321001",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingMetaAdsResourceStatusUpdate(
    input: MarketingContractMap["marketing.metaAds.resourceStatus.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.metaAds.resourceStatus.update"]['output']>;

  /**
   * Create marketing openai ads ad group.
   *
   * Creates a paused ad group under a ChatGPT Ads campaign with a fixed maximum bid in micros of the
   * ad account currency (currency must match the account, at most 500 units) and optional context
   * hints describing the conversations the ads fit. The bid is per 1000 impressions for impressions
   * campaigns, per click for clicks campaigns and the target cost per conversion for conversions
   * campaigns. Nothing is delivered until the campaign, ad group and an ad are active. Requires an
   * owner or administrator.
   *
   * Operation `marketing.openaiAds.adGroups.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CURRENCY_MISMATCH`: The requested currency does not match the ad account currency.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads campaign or ad group was not found.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad group is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Ad group for B2B lead generation questions with a 2 EUR click bid
   * ```ts
   * await moreflow.marketingOpenaiAdsAdGroupsCreate({
   *   campaignId: "cmpn_101",
   *   name: "B2B Leadgenerierung",
   *   contextHints: [
   *     "Wie gewinne ich planbar neue B2B-Kunden?"
   *   ],
   *   maxBid: {
   *     amountCents: 200,
   *     currency: "EUR"
   *   }
   * });
   * ```
   *
   * @example Create a paused ad group
   * ```ts
   * await moreflow.marketingOpenaiAdsAdGroupsCreate({
   *   campaignId: "cmpn_101",
   *   name: "Trail Running",
   *   contextHints: [
   *     "marathon training"
   *   ],
   *   maxBid: {
   *     amountCents: 200,
   *     currency: "EUR"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsAdGroupsCreate(
    input: MarketingContractMap["marketing.openaiAds.adGroups.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.adGroups.create"]['output']>;

  /**
   * Get marketing openai ads ad group.
   *
   * Returns one ChatGPT Ads ad group with its campaign, status, context hints, billing event and
   * maximum bid in micros of the account currency.
   *
   * Operation `marketing.openaiAds.adGroups.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Ad group before a bid change
   * ```ts
   * await moreflow.marketingOpenaiAdsAdGroupsGet({
   *   adGroupId: "adgrp_301"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsAdGroupsGet(
    input: MarketingContractMap["marketing.openaiAds.adGroups.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.adGroups.get"]['output']>;

  /**
   * List marketing openai ads ad groups.
   *
   * Returns the ad groups of one ChatGPT Ads campaign with status, context hints and maximum bid in
   * micros of the account currency. Pass nextCursor as cursor for the next page; null on the last
   * page.
   *
   * Operation `marketing.openaiAds.adGroups.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.openaiAds.adGroups.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.openaiAds.adGroups.list`.
   *
   * @example Ad groups of the spring campaign
   * ```ts
   * await moreflow.marketingOpenaiAdsAdGroupsList({
   *   campaignId: "cmpn_101",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsAdGroupsList(
    input: MarketingContractMap["marketing.openaiAds.adGroups.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.adGroups.list"]['output']>;

  /**
   * Update marketing openai ads ad group.
   *
   * Updates one ChatGPT Ads ad group. contextHints replaces the complete list; maxBid sets the fixed
   * maximum bid in micros of the ad account currency (at most 500 units) and keeps the billing
   * event. Returns the previous values to revert with the same operation. Requires an owner or
   * administrator.
   *
   * Operation `marketing.openaiAds.adGroups.update` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CURRENCY_MISMATCH`: The requested currency does not match the ad account currency.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads campaign or ad group was not found.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad group is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Lower the click bid to 1.50 EUR
   * ```ts
   * await moreflow.marketingOpenaiAdsAdGroupsUpdate({
   *   adGroupId: "adgrp_301",
   *   maxBid: {
   *     amountCents: 150,
   *     currency: "EUR"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsAdGroupsUpdate(
    input: MarketingContractMap["marketing.openaiAds.adGroups.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.adGroups.update"]['output']>;

  /**
   * Create marketing openai ads ad.
   *
   * Creates a paused chat card ad: title (3–50 characters), text (at most 100 characters), an
   * http(s) landing page OpenAI’s crawler can reach, and one image fileId from
   * marketing.openaiAds.images.create, or 4–6 square images where OpenAI enabled multi-image ads.
   * OpenAI reviews the ad (reviewStatus in_review, approved or rejected); check it with
   * marketing.openaiAds.ads.get, render it with marketing.openaiAds.ads.preview.get and activate
   * with marketing.openaiAds.resourceStatus.update. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.ads.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource or media asset was not
   *   found. Recovery: `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The requested media library asset was not found. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media library resolution is temporarily unavailable.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_IMAGE_UNSUPPORTED`: The image format, dimensions, or count is not supported.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Chat card for the autumn webinar
   * ```ts
   * await moreflow.marketingOpenaiAdsAdsCreate({
   *   adGroupId: "adgrp_301",
   *   name: "Webinar Herbst - Karte 1",
   *   title: "Kostenloses B2B-Webinar",
   *   body: "So gewinnst du planbar neue Kunden – live am 12. November.",
   *   targetUrl: "https://www.nordlicht-consulting.example/webinar",
   *   fileIds: [
   *     "file_901"
   *   ]
   * });
   * ```
   *
   * @example Create a paused chat card ad
   * ```ts
   * await moreflow.marketingOpenaiAdsAdsCreate({
   *   adGroupId: "adgrp_301",
   *   name: "Autumn Card",
   *   title: "Coaching for Founders",
   *   body: "Book your free strategy call today.",
   *   targetUrl: "https://example.com/coaching",
   *   fileIds: [
   *     "file_901"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsAdsCreate(
    input: MarketingContractMap["marketing.openaiAds.ads.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.create"]['output']>;

  /**
   * Get marketing openai ads ad.
   *
   * Returns one ChatGPT chat card ad with status, review status and reasons, creative and the
   * serving issues OpenAI reports (why an active ad does not deliver). A rejected ad must be edited
   * with marketing.openaiAds.ads.update to be reviewed again.
   *
   * Operation `marketing.openaiAds.ads.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Why the new chat card does not serve
   * ```ts
   * await moreflow.marketingOpenaiAdsAdsGet({
   *   adId: "ad_501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsAdsGet(
    input: MarketingContractMap["marketing.openaiAds.ads.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.get"]['output']>;

  /**
   * List marketing openai ads ads.
   *
   * Returns the ads of one ChatGPT Ads ad group with status, review status and creative (title,
   * text, landing page, images). Pass nextCursor as cursor for the next page; null on the last page.
   *
   * Operation `marketing.openaiAds.ads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.openaiAds.ads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.openaiAds.ads.list`.
   *
   * @example Ads of the trail running ad group
   * ```ts
   * await moreflow.marketingOpenaiAdsAdsList({
   *   adGroupId: "adgrp_301",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsAdsList(
    input: MarketingContractMap["marketing.openaiAds.ads.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.list"]['output']>;

  /**
   * Get marketing openai ads ads preview.
   *
   * Returns OpenAI’s rendered preview of one ad as iframe HTML, valid for 24 hours. A paused,
   * submitted ad can be previewed. The preview shows appearance only; review status and serving
   * issues come from marketing.openaiAds.ads.get.
   *
   * Operation `marketing.openaiAds.ads.preview.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Preview the new chat card before activating it
   * ```ts
   * await moreflow.marketingOpenaiAdsAdsPreviewGet({
   *   adId: "ad_501"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsAdsPreviewGet(
    input: MarketingContractMap["marketing.openaiAds.ads.preview.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.preview.get"]['output']>;

  /**
   * Update marketing openai ads ad.
   *
   * Updates one ChatGPT chat card ad; fields left out keep their current value. A changed creative
   * is a new version that OpenAI reviews again, also to fix a rejected ad. A single-image ad stays
   * single-image and a multi-image ad keeps 4–6 images; to switch, create a new ad. Returns the
   * previous ad to revert with the same operation. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.ads.update` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource or media asset was not
   *   found. Recovery: `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The requested media library asset was not found. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media library resolution is temporarily unavailable.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_IMAGE_UNSUPPORTED`: The image format, dimensions, or count is not supported.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Shorten the text of a rejected chat card
   * ```ts
   * await moreflow.marketingOpenaiAdsAdsUpdate({
   *   adId: "ad_501",
   *   body: "Live-Webinar: planbar neue B2B-Kunden gewinnen."
   * });
   * ```
   *
   * @example Update the chat card copy
   * ```ts
   * await moreflow.marketingOpenaiAdsAdsUpdate({
   *   adId: "ad_501",
   *   title: "Executive Coaching"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsAdsUpdate(
    input: MarketingContractMap["marketing.openaiAds.ads.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.ads.update"]['output']>;

  /**
   * Create marketing openai ads campaign.
   *
   * Creates a campaign in the connected ChatGPT Ads (OpenAI Ads) account, always paused so nothing
   * is delivered until an ad group and an ad exist and it is activated with
   * marketing.openaiAds.resourceStatus.update. The budget is daily or lifetime in micros of the ad
   * account currency (currency must match the account), at most 500 units. biddingType impressions,
   * clicks or conversions is fixed after creation; conversions optimizes for one standard event
   * (lead_created, appointment_scheduled or order_created) that moreflow set up on connect and needs
   * conversion bidding enabled by OpenAI, otherwise use clicks. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.campaigns.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CURRENCY_MISMATCH`: The requested currency does not match the ad account currency.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_CONVERSION_EVENT_UNAVAILABLE`: The requested conversion event setting is not
   *   configured on the connected ChatGPT Ads account. Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads campaign was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads campaign is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Paused clicks campaign for Germany and Austria with 30 EUR per day
   * ```ts
   * await moreflow.marketingOpenaiAdsCampaignsCreate({
   *   name: "Herbstaktion 2026 - ChatGPT",
   *   biddingType: "clicks",
   *   budget: {
   *     period: "daily",
   *     amountCents: 3000,
   *     currency: "EUR"
   *   },
   *   countries: [
   *     "DE",
   *     "AT"
   *   ]
   * });
   * ```
   *
   * @example Lead-optimized campaign with a 400 EUR lifetime budget
   * ```ts
   * await moreflow.marketingOpenaiAdsCampaignsCreate({
   *   name: "Webinar Leads - ChatGPT",
   *   biddingType: "conversions",
   *   conversionEvent: "lead_created",
   *   budget: {
   *     period: "lifetime",
   *     amountCents: 40000,
   *     currency: "EUR"
   *   },
   *   countries: [
   *     "DE"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsCampaignsCreate(
    input: MarketingContractMap["marketing.openaiAds.campaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.campaigns.create"]['output']>;

  /**
   * Get marketing openai ads campaign.
   *
   * Returns one ChatGPT Ads campaign with status, bidding type, budget in micros of the account
   * currency, targeted countries and location ids, schedule and conversion event settings.
   *
   * Operation `marketing.openaiAds.campaigns.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Campaign before a budget change
   * ```ts
   * await moreflow.marketingOpenaiAdsCampaignsGet({
   *   campaignId: "cmpn_101"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsCampaignsGet(
    input: MarketingContractMap["marketing.openaiAds.campaigns.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.campaigns.get"]['output']>;

  /**
   * List marketing openai ads campaigns.
   *
   * Returns the campaigns of the connected ChatGPT Ads (OpenAI Ads) account, newest first, with
   * status, bidding type, budget in micros of the account currency, targeted countries and
   * conversion event settings. Pass nextCursor as cursor for the next page; null on the last page.
   *
   * Operation `marketing.openaiAds.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.openaiAds.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.openaiAds.campaigns.list`.
   *
   * @example First page of ChatGPT Ads campaigns
   * ```ts
   * await moreflow.marketingOpenaiAdsCampaignsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsCampaignsList(
    input?: MarketingContractMap["marketing.openaiAds.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.campaigns.list"]['output']>;

  /**
   * Update marketing openai ads campaign.
   *
   * Updates one ChatGPT Ads campaign. budget replaces the whole budget (daily or lifetime, micros of
   * the ad account currency, at most 500 units); countries replaces the complete list of targeted
   * countries while other targeting (location ids, exclusions, platforms, audiences) is kept.
   * Bidding type and conversion event cannot change; create a new campaign instead. Returns the
   * previous values to revert with the same operation. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.campaigns.update` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CURRENCY_MISMATCH`: The requested currency does not match the ad account currency.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_CONVERSION_EVENT_UNAVAILABLE`: The requested conversion event setting is not
   *   configured on the connected ChatGPT Ads account. Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads campaign was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads campaign is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Raise the daily budget to 45 EUR
   * ```ts
   * await moreflow.marketingOpenaiAdsCampaignsUpdate({
   *   campaignId: "cmpn_101",
   *   budget: {
   *     period: "daily",
   *     amountCents: 4500,
   *     currency: "EUR"
   *   }
   * });
   * ```
   *
   * @example Add Switzerland to the targeted countries
   * ```ts
   * await moreflow.marketingOpenaiAdsCampaignsUpdate({
   *   campaignId: "cmpn_101",
   *   countries: [
   *     "DE",
   *     "AT",
   *     "CH"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsCampaignsUpdate(
    input: MarketingContractMap["marketing.openaiAds.campaigns.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.campaigns.update"]['output']>;

  /**
   * Get marketing openai ads connection.
   *
   * Returns whether ChatGPT Ads is connected, the ad account, the pixel, the created conversion
   * event settings and the next step (connect, paste_conversion_credentials, none).
   *
   * Operation `marketing.openaiAds.connection.get` (query, beta, contract v1).
   *
   * @example Read the ChatGPT Ads connection
   * ```ts
   * await moreflow.marketingOpenaiAdsConnectionGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsConnectionGet(
    input?: MarketingContractMap["marketing.openaiAds.connection.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.connection.get"]['output']>;

  /**
   * Create marketing openai ads conversions retry.
   *
   * Delivers the account’s pending and retryable ChatGPT Ads conversions immediately instead of
   * waiting for the scheduled retry. Events older than 7 days are rejected by OpenAI and stay
   * failed.
   *
   * Operation `marketing.openaiAds.conversions.retries.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_TRACKING_NOT_READY`: ChatGPT Ads conversion tracking is not ready. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CONVERSIONS_KEY_UNAVAILABLE`: The stored Conversions API key could not be read or
   *   delivery failed. Recovery: `operations.discovery.get`.
   *
   * @example Resend pending conversions
   * ```ts
   * await moreflow.marketingOpenaiAdsConversionsRetriesCreate({});
   * ```
   *
   * @example Resend up to 50 conversions
   * ```ts
   * await moreflow.marketingOpenaiAdsConversionsRetriesCreate({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsConversionsRetriesCreate(
    input?: MarketingContractMap["marketing.openaiAds.conversions.retries.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.conversions.retries.create"]['output']>;

  /**
   * Create marketing openai ads conversions test event.
   *
   * Posts one synthetic lead_created event to the ChatGPT Ads Conversions API with validate_only,
   * using the stored pixel and key. OpenAI checks it without storing it, so it never counts in
   * reporting.
   *
   * Operation `marketing.openaiAds.conversions.testEvents.create` (mutation, beta, contract v1).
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
   * - `OPENAI_ADS_TRACKING_NOT_READY`: ChatGPT Ads conversion tracking is not ready. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_CONVERSIONS_KEY_UNAVAILABLE`: The stored Conversions API key could not be read.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Send a test event
   * ```ts
   * await moreflow.marketingOpenaiAdsConversionsTestEventsCreate({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsConversionsTestEventsCreate(
    input?: MarketingContractMap["marketing.openaiAds.conversions.testEvents.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.conversions.testEvents.create"]['output']>;

  /**
   * Create marketing openai ads image.
   *
   * Uploads one image of the account media library (JPEG, PNG or WebP, at least 640 × 640 pixels;
   * square for multi-image ads) to the connected ChatGPT Ads account and returns the fileId that
   * marketing.openaiAds.ads.create takes. A Studio ad export is uploaded only once its quality check
   * passed. The upload alone shows nothing to anyone.
   *
   * Operation `marketing.openaiAds.images.create` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource or media asset was not
   *   found. Recovery: `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The requested media library asset was not found. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media library resolution is temporarily unavailable.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_IMAGE_UNSUPPORTED`: The image format, dimensions, or count is not supported.
   *   Recovery: `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads ad is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UPDATE_EMPTY`: No fields to update were provided. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Upload the campaign key visual
   * ```ts
   * await moreflow.marketingOpenaiAdsImagesCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @example Upload an image for a chat card
   * ```ts
   * await moreflow.marketingOpenaiAdsImagesCreate({
   *   mediaAssetId: "77be3feb-b7f6-4a26-879a-575f1b95a2ac"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsImagesCreate(
    input: MarketingContractMap["marketing.openaiAds.images.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.images.create"]['output']>;

  /**
   * List marketing openai ads insights.
   *
   * Reads OpenAI Ads Insights rows of the connected ChatGPT Ads account between startDate and
   * endDate (YYYY-MM-DD in the ad account time zone, full days up to yesterday, at most 365 days) at
   * the chosen level (campaign, ad_group or ad), either one row per entity (granularity none) or per
   * entity and day (daily). Each row carries the entity id and name, its campaign and ad group,
   * spendCents, impressions, clicks, goal conversions with the click-through/view-through split,
   * attributed order_created sales and derived CTR, CPC, CPM, CPA and ROAS. Filter with campaignIds;
   * page with limit and cursor (nextCursor). Requires a connected ChatGPT Ads account. Read-only.
   *
   * Operation `marketing.openaiAds.insights.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.openaiAds.insights.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads reporting is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the report request. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.openaiAds.insights.list`.
   *
   * @example Campaign totals for September so far
   * ```ts
   * await moreflow.marketingOpenaiAdsInsightsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-14",
   *   level: "campaign"
   * });
   * ```
   *
   * @example Daily ad-group rows of one campaign
   * ```ts
   * await moreflow.marketingOpenaiAdsInsightsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-07",
   *   level: "ad_group",
   *   granularity: "daily",
   *   campaignIds: [
   *     "cmpn_123"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsInsightsList(
    input: MarketingContractMap["marketing.openaiAds.insights.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.insights.list"]['output']>;

  /**
   * Get marketing openai ads performance.
   *
   * Reads the OpenAI Ads Insights API for the connected ChatGPT Ads account between startDate and
   * endDate (YYYY-MM-DD in the ad account time zone, inclusive, full days up to yesterday, at most
   * 365 days). Returns spendCents, impressions, clicks, goal conversions with the
   * click-through/view-through split, attributed order_created sales (conversionValueCents) and
   * derived CTR, CPC, CPM, CPA and ROAS. Uses OpenAI's default 30-day click and 1-day view
   * attribution windows. Requires a connected ChatGPT Ads account; check
   * marketing.openaiAds.connection.get when it fails. Read-only.
   *
   * Operation `marketing.openaiAds.performance.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads reporting is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the report request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example ChatGPT Ads totals for the first week of September
   * ```ts
   * await moreflow.marketingOpenaiAdsPerformanceGet({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-07"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsPerformanceGet(
    input: MarketingContractMap["marketing.openaiAds.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.performance.get"]['output']>;

  /**
   * Update marketing openai ads resource status.
   *
   * Sets one ChatGPT Ads campaign, ad group or ad to active or paused. An ad delivers only while its
   * campaign, ad group and the ad itself are active and OpenAI approved it, so launch by activating
   * the ad, then the ad group, then the campaign. Activation starts spend within the campaign
   * budget. Returns the previous status to revert with the same operation. Archived resources cannot
   * change. Requires an owner or administrator.
   *
   * Operation `marketing.openaiAds.resourceStatus.update` (mutation, beta, contract v2).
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
   * - `OPENAI_ADS_CONNECTION_REQUIRED`: ChatGPT Ads is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_API_KEY_INVALID`: OpenAI rejected the stored Ads API key. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_RESOURCE_NOT_FOUND`: The requested ChatGPT Ads resource was not found. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_ARCHIVED`: The ChatGPT Ads resource is archived and cannot be modified. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_UNAVAILABLE`: OpenAI Ads is temporarily unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `OPENAI_ADS_REQUEST_REJECTED`: OpenAI Ads rejected the request. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Activate the approved chat card
   * ```ts
   * await moreflow.marketingOpenaiAdsResourceStatusUpdate({
   *   resourceType: "ad",
   *   resourceId: "ad_501",
   *   status: "active"
   * });
   * ```
   *
   * @example Pause the campaign over the weekend
   * ```ts
   * await moreflow.marketingOpenaiAdsResourceStatusUpdate({
   *   resourceType: "campaign",
   *   resourceId: "cmpn_101",
   *   status: "paused"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingOpenaiAdsResourceStatusUpdate(
    input: MarketingContractMap["marketing.openaiAds.resourceStatus.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.openaiAds.resourceStatus.update"]['output']>;

  /**
   * Get marketing performance history.
   *
   * Returns the stored daily marketing performance rows of an account for a date window, optionally
   * filtered by provider, external account, or entity level. The default window is the 28 days
   * ending yesterday in the account timezone; at most 90 days can be read at once. The per-provider
   * rollup sums each provider at one level (account, or property for Search Console) and reports
   * spend, impressions, clicks, conversions, leads, conversion value, CTR, CPC, CPL, CPA, ROAS, and
   * average position. The overall rollup covers paid ad providers only (Google Ads, Meta Ads, TikTok
   * Ads, ChatGPT Ads as openai_ads); Search Console organic clicks and impressions are reported per
   * provider but never added to overall CTR or CPC. CPL divides only the spend of providers that
   * report leads (cplSpend); Google Ads, TikTok Ads and ChatGPT Ads spend is excluded and their CPL
   * is null, with cplNote explaining the exclusion. Monetary totals are null when the window mixes
   * currencies. Reads persisted history only; a day that was not synced is absent, not estimated.
   *
   * Operation `marketing.performance.history.get` (query, beta, contract v1).
   *
   * @example Last 28 days for every connected provider
   * ```ts
   * await moreflow.marketingPerformanceHistoryGet({});
   * ```
   *
   * @example One Meta ad account for a fixed window
   * ```ts
   * await moreflow.marketingPerformanceHistoryGet({
   *   provider: "meta_ads",
   *   externalAccountId: "act_123",
   *   dateFrom: "2026-09-01",
   *   dateTo: "2026-09-28"
   * });
   * ```
   *
   * @example Read daily marketing performance history
   * ```ts
   * await moreflow.marketingPerformanceHistoryGet({
   *   provider: "meta_ads",
   *   externalAccountId: "act_123",
   *   dateFrom: "2026-09-01",
   *   dateTo: "2026-09-28"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingPerformanceHistoryGet(
    input?: MarketingContractMap["marketing.performance.history.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.performance.history.get"]['output']>;

  /**
   * Create marketing target.
   *
   * Creates an account-scoped marketing target for an advertising account, campaign, Google Search
   * Console property, or tracked DataForSEO keyword. The target stores the selected metric,
   * threshold direction, evaluation window, and a baseline read from persisted performance or rank
   * history at creation time. A historical measurement is required; this operation does not call
   * providers live.
   *
   * Operation `marketing.targets.create` (mutation, beta, contract v1).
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
   * - `INSUFFICIENT_HISTORY`: Not enough persisted performance history exists to establish a baseline
   *   for the target. Recovery: `operations.discovery.get`.
   *
   * @example Set a Meta cost-per-lead target
   * ```ts
   * await moreflow.marketingTargetsCreate({
   *   metric: "cost_per_lead",
   *   scope: {
   *     provider: "meta_ads",
   *     externalAccountId: "act_123"
   *   },
   *   targetValue: 35,
   *   direction: "at_most",
   *   evaluationWindowDays: 30
   * });
   * ```
   *
   * @example Create a Meta cost-per-lead target
   * ```ts
   * await moreflow.marketingTargetsCreate({
   *   metric: "cost_per_lead",
   *   scope: {
   *     provider: "meta_ads",
   *     externalAccountId: "act_123"
   *   },
   *   targetValue: 35,
   *   direction: "at_most",
   *   evaluationWindowDays: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTargetsCreate(
    input: MarketingContractMap["marketing.targets.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.create"]['output']>;

  /**
   * Delete marketing target.
   *
   * Retires an active marketing target so it no longer represents a current objective. The target,
   * creation baseline, and retirement reason remain readable for review and digest history;
   * expectedRevision prevents a concurrent change from being overwritten.
   *
   * Operation `marketing.targets.delete` (mutation, beta, contract v1).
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
   * - `CONFLICT`: The marketing target revision changed before it could be deleted. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Retire a finished campaign target
   * ```ts
   * await moreflow.marketingTargetsDelete({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 2,
   *   retirementReason: "Campaign completed."
   * });
   * ```
   *
   * @example Retire a marketing target
   * ```ts
   * await moreflow.marketingTargetsDelete({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   retirementReason: "Replaced by Q4 target"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTargetsDelete(
    input: MarketingContractMap["marketing.targets.delete"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.delete"]['output']>;

  /**
   * Get marketing target.
   *
   * Reads an account marketing target and evaluates the same metric and scope over its stored
   * evaluation window using persisted performance history. Returns the baseline captured at
   * creation, current value, signed delta, raw trend, and whether the current value meets the target
   * direction.
   *
   * Operation `marketing.targets.get` (query, beta, contract v1).
   *
   * @example Check a CPL target
   * ```ts
   * await moreflow.marketingTargetsGet({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a"
   * });
   * ```
   *
   * @example Get a marketing target
   * ```ts
   * await moreflow.marketingTargetsGet({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTargetsGet(
    input: MarketingContractMap["marketing.targets.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.get"]['output']>;

  /**
   * List marketing targets.
   *
   * Lists the account marketing targets, optionally filtered by active or retired status. Each
   * target includes its immutable creation baseline, current value over its evaluation window,
   * delta, trend, and whether the caller can manage it. Current values come from persisted marketing
   * performance history.
   *
   * Operation `marketing.targets.list` (query, beta, contract v1).
   * Cursor-paginated: `iterate("marketing.targets.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.targets.list`.
   *
   * @example Review active marketing targets
   * ```ts
   * await moreflow.marketingTargetsList({
   *   status: "active"
   * });
   * ```
   *
   * @example List active marketing targets
   * ```ts
   * await moreflow.marketingTargetsList({
   *   status: "active"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTargetsList(
    input?: MarketingContractMap["marketing.targets.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.list"]['output']>;

  /**
   * Update marketing target.
   *
   * Updates the target value, direction, or evaluation window of an active marketing target. The
   * creation baseline remains immutable, and expectedRevision prevents overwriting a concurrent
   * change. Metric and scope stay fixed so the objective retains its original measurement identity.
   *
   * Operation `marketing.targets.update` (mutation, beta, contract v1).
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
   * - `CONFLICT`: The marketing target revision changed before the update could be applied. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Lower the CPL threshold
   * ```ts
   * await moreflow.marketingTargetsUpdate({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   targetValue: 30
   * });
   * ```
   *
   * @example Update a marketing target value
   * ```ts
   * await moreflow.marketingTargetsUpdate({
   *   targetId: "d3e4f5a6-b7c8-4d9e-8f0a-1b2c3d4e5f6a",
   *   expectedRevision: 1,
   *   targetValue: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTargetsUpdate(
    input: MarketingContractMap["marketing.targets.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.targets.update"]['output']>;

  /**
   * List marketing TikTok ads accounts.
   *
   * Fetches the advertiser accounts reachable with the account's TikTok Ads credential (id, name,
   * currency, status) and marks which one is currently selected. Requires an established connection;
   * change the selected advertiser in the moreflow web app. Read-only against the provider.
   *
   * Operation `marketing.tiktokAds.accounts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.accounts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PROVIDER_ERROR`: TikTok Ads advertiser account lookup failed. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.accounts.list`.
   *
   * @example Show advertisers available for selection
   * ```ts
   * await moreflow.marketingTiktokAdsAccountsList({});
   * ```
   *
   * @example marketing.tiktokAds.accounts.list
   * ```ts
   * await moreflow.marketingTiktokAdsAccountsList({
   *   limit: 25
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAccountsList(
    input?: MarketingContractMap["marketing.tiktokAds.accounts.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.accounts.list"]['output']>;

  /**
   * Update marketing TikTok ads ad group bid.
   *
   * Sets the bid of one ad group (numeric adGroupId) of the tenant-selected TikTok advertiser:
   * bidStrategy lowest_cost (no bid), cost_cap with bidCents as the target cost per conversion (oCPM
   * conversion goals such as convert and lead_generation) or bid_cap with bidCents as the bid per
   * click, per 1,000 impressions or per focused view (click, page_visit, reach, show, engaged_view,
   * engaged_view_fifteen; TikTok v1.3 sends both caps as BID_TYPE_CUSTOM, which Ads Manager calls
   * Cost Cap). The bid must stay below the ad group budget. A strategy that does not fit the
   * optimization goal is refused with the fitting one. Increases of more than 500 in the advertiser
   * currency within 24 hours, cumulative across calls, need explicit user approval. Returns the
   * previous strategy and amount for rollback with this same operation and writes an audit entry. A
   * financial commitment that requires an owner or administrator; read the current bid with
   * marketing.tiktokAds.adGroups.get.
   *
   * Operation `marketing.tiktokAds.adGroupBid.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid ad group payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_ABOVE_BUDGET`: The bid cap exceeds the ad group budget. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_AMOUNT_REQUIRED`: A positive bidCents is required for cost_cap or bid_cap. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_AMOUNT_UNEXPECTED`: bidCents must not be set for lowest_cost. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_SETUP_UNSUPPORTED`: The ad group uses a bid setup not managed by this operation.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_BID_STRATEGY_UNSUPPORTED`: The bid strategy does not fit the optimization goal.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Raise the cost cap of a lead ad group to 18 EUR
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupBidUpdate({
   *   adGroupId: "1798765432109876543",
   *   bidStrategy: "cost_cap",
   *   bidCents: 1800
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroupBid.update
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupBidUpdate({
   *   adGroupId: "1798765432109876543",
   *   bidStrategy: "cost_cap",
   *   bidCents: 1800,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdGroupBidUpdate(
    input: MarketingContractMap["marketing.tiktokAds.adGroupBid.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroupBid.update"]['output']>;

  /**
   * Update marketing TikTok ads ad group budget.
   *
   * Updates the budget of one TikTok ad group (numeric id) to budgetCents in the advertiser
   * currency, keeping its existing budget mode: per day for a daily budget, the total for the whole
   * schedule for a lifetime (total) budget. Increases of more than 500 within 24 hours, cumulative
   * across calls and measured on the lifetime amount for total budgets, need explicit user approval.
   * TikTok requires a new budget of at least 105% of the spend so far, which matters for lifetime
   * budgets. Records an integration audit entry and returns the previous budget for rollback. A
   * financial commitment bounded by the account cost policy; requires an owner or administrator.
   *
   * Operation `marketing.tiktokAds.adGroupBudget.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_CAMPAIGN_BUDGET_REQUIRED`: Campaign budget optimization is enabled; update the campaign
   *   budget instead. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Raise an ad group budget to 50 EUR
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupBudgetUpdate({
   *   adGroupId: "1798765432109876543",
   *   budgetCents: 5000
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroupBudget.update
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupBudgetUpdate({
   *   adGroupId: "1798765432109876543",
   *   budgetCents: 5000,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdGroupBudgetUpdate(
    input: MarketingContractMap["marketing.tiktokAds.adGroupBudget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroupBudget.update"]['output']>;

  /**
   * Create marketing TikTok ads ad group.
   *
   * Creates an ad group under an existing TikTok campaign with name, budget, optimization goal,
   * schedule start (UTC, "YYYY-MM-DD HH:mm:ss", sent to TikTok unchanged) and location ids from
   * marketing.tiktokAds.targeting.locations.list. Budget: budgetMode daily with dailyBudgetCents, or
   * total with totalBudgetCents and scheduleEndTime; each is capped by the account cost boundary of
   * 500, and a campaign with budget optimization takes no ad-group budget
   * (TIKTOK_CAMPAIGN_BUDGET_OPTIMIZATION_ON). Optional: scheduleEndTime, dayparting windows per
   * weekday, bidStrategy (lowest_cost, cost_cap with conversionBidPriceCents for convert and
   * lead_generation, bid_cap with bidPriceCents for click, page_visit, reach, show and the
   * engaged_view goals; a mismatch is refused with the fitting strategy), placements, gender,
   * operating systems, pacing, age groups, languages (marketing.tiktokAds.targeting.languages.list),
   * interest and behaviour categories (marketing.tiktokAds.targeting.interests.list) and included or
   * excluded audiences (marketing.tiktokAds.audiences.list). The goal must fit the campaign
   * objective (reach: reach or show; traffic: click; video_views: engaged_view or
   * engaged_view_fifteen; lead_generation: lead_generation, sent as an Instant Form lead ad group;
   * web_conversions: convert), otherwise TIKTOK_OPTIMIZATION_GOAL_MISMATCH names the fitting goal.
   * optimizationGoal convert also needs a pixelId (or pixelCode) of this advertiser and its
   * optimizationEvent from marketing.tiktokAds.pixels.list. Created disabled so no spend occurs
   * until enabled. Returns the numeric ad group id. A financial commitment that always requires
   * confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.adGroups.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_OPTIMIZATION_GOAL_MISMATCH`: Optimization goal does not match the campaign objective.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_CAMPAIGN_BUDGET_OPTIMIZATION_ON`: Campaign budget optimization is enabled; do not pass
   *   an ad group budget. Recovery: `operations.discovery.get`.
   * - `TIKTOK_AD_GROUP_BUDGET_REQUIRED`: An ad group budget is required when campaign budget
   *   optimization is off. Recovery: `operations.discovery.get`.
   * - `TIKTOK_BUDGET_MODE_MISMATCH`: Budget fields do not match the selected budgetMode. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SCHEDULE_END_REQUIRED`: scheduleEndTime is required for a total budget. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SCHEDULE_END_INVALID`: scheduleEndTime must be after scheduleStartTime. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_DAYPARTING_INVALID`: Dayparting windows are invalid or overlapping. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_STRATEGY_UNSUPPORTED`: Bid strategy does not fit the optimization goal. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_AMOUNT_REQUIRED`: A bid amount is required for cost_cap or bid_cap. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BID_AMOUNT_UNEXPECTED`: A bid amount was provided for lowest_cost or the wrong strategy.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_BID_ABOVE_BUDGET`: The bid cap exceeds the ad group budget. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_PIXEL_REQUIRED`: Conversion optimization requires a pixelId and optimizationEvent.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_PIXEL_NOT_FOUND`: The specified TikTok pixel was not found. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AUDIENCE_OVERLAP`: An audience cannot be both included and excluded. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BEHAVIOR_SCENE_REPEATED`: Each behavior targeting actionScene may appear at most once.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_BEHAVIOR_PLACEMENT_UNSUPPORTED`: Behavior targeting requires the TikTok placement.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Ad group for Germany with 30 EUR per day starting Monday
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupsCreate({
   *   campaignId: "1798765432100000001",
   *   name: "Webinar Herbst 2026 - DE",
   *   dailyBudgetCents: 3000,
   *   optimizationGoal: "lead_generation",
   *   scheduleStartTime: "2026-09-14 09:00:00",
   *   locationIds: [
   *     "2921044"
   *   ]
   * });
   * ```
   *
   * @example Two-week lifetime budget on weekday office hours with a cost cap
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupsCreate({
   *   campaignId: "1798765432100000001",
   *   name: "Beratung Q4 - 25-44",
   *   budgetMode: "total",
   *   totalBudgetCents: 40000,
   *   optimizationGoal: "lead_generation",
   *   scheduleStartTime: "2026-10-05 07:00:00",
   *   scheduleEndTime: "2026-10-19 21:00:00",
   *   dayparting: [
   *     {
   *       weekday: "monday",
   *       start: "08:00",
   *       end: "18:00"
   *     },
   *     {
   *       weekday: "tuesday",
   *       start: "08:00",
   *       end: "18:00"
   *     }
   *   ],
   *   bidStrategy: "cost_cap",
   *   conversionBidPriceCents: 1500,
   *   locationIds: [
   *     "2921044"
   *   ],
   *   ageGroups: [
   *     "age_25_34",
   *     "age_35_44"
   *   ],
   *   languages: [
   *     "de"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroups.create
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupsCreate({
   *   campaignId: "1798765432100000001",
   *   name: "Webinar Herbst 2026 - DE",
   *   dailyBudgetCents: 3000,
   *   currency: "EUR",
   *   optimizationGoal: "lead_generation",
   *   scheduleStartTime: "2026-09-14 09:00:00",
   *   locationIds: [
   *     "2921044"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdGroupsCreate(
    input: MarketingContractMap["marketing.tiktokAds.adGroups.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroups.create"]['output']>;

  /**
   * Get marketing TikTok ads ad group.
   *
   * Reads one ad group of the tenant-selected TikTok advertiser by numeric adGroupId: campaign id,
   * name, status, budget mode with budgetCents, schedule start and end (UTC "YYYY-MM-DD HH:mm:ss")
   * and dayparting, optimization goal and event, pixel, billing event, bid type with bid and
   * cost-cap prices in cents, pacing, placements, and the full targeting (locations, gender, age
   * groups, languages, interest and behaviour categories, included and excluded audiences, operating
   * systems, network types). The ad group must belong to the selected advertiser; otherwise
   * NOT_FOUND points at marketing.tiktokAds.adGroups.list. Requires a connected TikTok Ads account.
   * Read-only.
   *
   * Operation `marketing.tiktokAds.adGroups.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid or incomplete resource payload.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Inspect one ad group before editing its targeting
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupsGet({
   *   adGroupId: "1798765432109876543"
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroups.get
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupsGet({
   *   adGroupId: "1798765432109876543"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdGroupsGet(
    input: MarketingContractMap["marketing.tiktokAds.adGroups.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroups.get"]['output']>;

  /**
   * List marketing TikTok ads ad groups.
   *
   * Lists up to limit (default 50, max 100) ad groups of the selected TikTok advertiser, each with
   * its campaignId, status, dailyBudgetCents with its budgetMode (budget_mode_day, budget_mode_total
   * for lifetime, or budget_mode_infinite under campaign budget optimization), bid type with the
   * bidStrategy and bidCents marketing.tiktokAds.adGroupBid.update changes, optimization goal, and
   * reporting metrics between startDate and endDate (YYYY-MM-DD, at most 365 days). Use it to spot
   * ad groups whose spend or results are out of line with their budget. Requires a connected TikTok
   * Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.adGroups.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.adGroups.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.adGroups.list`.
   *
   * @example Review ad group budgets against last month's results
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroups.list
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupsList({
   *   startDate: "2026-08-01",
   *   endDate: "2026-08-31",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdGroupsList(
    input: MarketingContractMap["marketing.tiktokAds.adGroups.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroups.list"]['output']>;

  /**
   * Update marketing TikTok ads ad group.
   *
   * Updates only the given fields of one ad group (numeric adGroupId) of the tenant-selected TikTok
   * advertiser: name, scheduleEndTime (UTC "YYYY-MM-DD HH:mm:ss", null to run continuously; a total
   * budget keeps an end), dayparting windows (null for all day), pacing, locations, gender,
   * operating systems, age groups, languages, interest and behaviour categories and included or
   * excluded audiences; a list replaces the current list and an empty list clears it. Placements and
   * the optimization event cannot change after creation (TikTok v1.3); create a new ad group
   * instead. Read the current values with marketing.tiktokAds.adGroups.get and ids from the
   * targeting and audience lists. Budget and bid change through
   * marketing.tiktokAds.adGroupBudget.update and marketing.tiktokAds.adGroupBid.update. Returns the
   * previous values for rollback with this same operation and writes an audit entry. Requires an
   * owner or administrator.
   *
   * Operation `marketing.tiktokAds.adGroups.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_GROUP_UPDATE_EMPTY`: At least one field to update must be provided. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SCHEDULE_END_REQUIRED`: A total budget ad group must keep a scheduleEndTime. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SCHEDULE_END_INVALID`: scheduleEndTime must be after scheduleStartTime. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_DAYPARTING_INVALID`: Dayparting windows are invalid. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AUDIENCE_OVERLAP`: An audience cannot be both included and excluded. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BEHAVIOR_SCENE_REPEATED`: Each behavior targeting actionScene may appear at most once.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_BEHAVIOR_PLACEMENT_UNSUPPORTED`: Behavior targeting requires the TikTok placement.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Narrow an ad group to German speakers aged 25-44 and end it on Friday
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupsUpdate({
   *   adGroupId: "1798765432109876543",
   *   ageGroups: [
   *     "age_25_34",
   *     "age_35_44"
   *   ],
   *   languages: [
   *     "de"
   *   ],
   *   scheduleEndTime: "2026-10-30 22:00:00"
   * });
   * ```
   *
   * @example marketing.tiktokAds.adGroups.update
   * ```ts
   * await moreflow.marketingTiktokAdsAdGroupsUpdate({
   *   adGroupId: "1798765432109876543",
   *   name: "Webinar Winter 2026 - DE"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdGroupsUpdate(
    input: MarketingContractMap["marketing.tiktokAds.adGroups.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.adGroups.update"]['output']>;

  /**
   * Create marketing TikTok ads ad.
   *
   * Creates one ad under an existing TikTok ad group from exactly one creative source: an uploaded
   * video (videoId plus coverImageId, the video thumbnail with the same aspect ratio, both from
   * marketing.tiktokAds.assets.create; runs on every placement), uploaded images (imageIds from
   * marketing.tiktokAds.assets.create: one image is a single_image ad for Pangle and Global App
   * Bundle placements only, 2-35 images a carousel_ads ad for the TikTok placement only, with
   * musicId from marketing.tiktokAds.music.list), or an existing TikTok post as a Spark Ad
   * (tiktokItemId from marketing.tiktokAds.sparkPosts.list or
   * marketing.tiktokAds.sparkPostAuthorizations.create; a post published from Content Studio has it
   * as the studio.posts.get externalId; TikTok placement only). Also takes ad text (max 100
   * characters; optional for Spark Ads, which show the post caption), landing page URL, a v1.3 call
   * to action, aigcDisclosure (true labels the ad AI-generated with TikTok SELF_DISCLOSURE), and the
   * posting identity from marketing.tiktokAds.identities.list: TT_USER or BC_AUTH_TT (with
   * identityAuthorizedBusinessCenterId) for uploaded creatives or posts, AUTH_CODE for authorized
   * posts, and CUSTOMIZED_USER only for uploaded creatives where TikTok still allows custom
   * identities (ad groups that run only on Pangle or Global App Bundle; an advertiser TikTok reports
   * as unable to use them fails with TIKTOK_CUSTOM_IDENTITY_UNAVAILABLE on the TikTok placement).
   * The identity is verified against the advertiser, image and carousel ads are checked against
   * their specs, and a format the ad group placements cannot serve fails with
   * TIKTOK_AD_FORMAT_PLACEMENT_MISMATCH naming the compatible placements. Created disabled; enable
   * the ad, ad group, and campaign with marketing.tiktokAds.resourceStatus.update to start delivery.
   * Returns the numeric ad id. Click tagging: the landing page URL gets the UTMs it does not set
   * (utm_source=tiktok, utm_medium=paid_social, utm_campaign=__CAMPAIGN_NAME__, utm_content=__CID__,
   * the ad id); UTMs it already sets are kept. Requires confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.ads.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `INVALID_INPUT`: Ad input failed validation. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_FORMAT_PLACEMENT_MISMATCH`: Ad format is not compatible with the ad group placements.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_CUSTOM_IDENTITY_UNAVAILABLE`: Custom identities are not available for this advertiser or
   *   placement. Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_REQUIRED`: Lead generation ads require a published Instant Form pageId.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_NOT_SUPPORTED`: pageId is only supported for lead generation campaigns.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Video ad for the webinar landing page
   * ```ts
   * await moreflow.marketingTiktokAdsAdsCreate({
   *   adGroupId: "1798765432109876543",
   *   name: "Webinar Herbst 2026 - Video 9:16",
   *   videoId: "v10033g50000cq1r2a3b4c5d6e7f8g9h",
   *   coverImageId: "ad-image-7a1b2c3d4e5f",
   *   adText: "Kostenloses Webinar: planbar neue B2B-Kunden gewinnen.",
   *   landingPageUrl: "https://www.nordlicht-consulting.example/webinar",
   *   callToAction: "sign_up",
   *   identityType: "CUSTOMIZED_USER",
   *   identityId: "7312345678901234567"
   * });
   * ```
   *
   * @example Spark Ad boosting an authorized TikTok post
   * ```ts
   * await moreflow.marketingTiktokAdsAdsCreate({
   *   adGroupId: "1798765432109876543",
   *   name: "Webinar Herbst 2026 - Spark",
   *   tiktokItemId: "7429876543210987654",
   *   landingPageUrl: "https://www.nordlicht-consulting.example/webinar",
   *   callToAction: "sign_up",
   *   identityType: "AUTH_CODE",
   *   identityId: "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b"
   * });
   * ```
   *
   * @example marketing.tiktokAds.ads.create
   * ```ts
   * await moreflow.marketingTiktokAdsAdsCreate({
   *   adGroupId: "1798765432109876543",
   *   name: "Webinar Herbst 2026 - Video 9:16",
   *   videoId: "v10033g50000cq1r2a3b4c5d6e7f8g9h",
   *   coverImageId: "ad-image-7a1b2c3d4e5f",
   *   adText: "Kostenloses Webinar: planbar neue B2B-Kunden gewinnen.",
   *   landingPageUrl: "https://www.nordlicht-consulting.example/webinar",
   *   callToAction: "sign_up",
   *   identityType: "CUSTOMIZED_USER",
   *   identityId: "7312345678901234567"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdsCreate(
    input: MarketingContractMap["marketing.tiktokAds.ads.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.ads.create"]['output']>;

  /**
   * Get marketing TikTok ads ad.
   *
   * Reads one ad of the tenant-selected TikTok advertiser by numeric adId: ad group and campaign
   * ids, name, status, format, videoId, imageIds and the video cover image, ad text, call to action,
   * landing page, display name, posting identity (type, id, Business Center) and Spark Ads post id.
   * The ad must belong to the selected advertiser; otherwise NOT_FOUND points at
   * marketing.tiktokAds.ads.list. Use it before proposing copy or creative changes. Requires a
   * connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.ads.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid or incomplete resource payload.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Inspect one ad before improving its copy
   * ```ts
   * await moreflow.marketingTiktokAdsAdsGet({
   *   adId: "1798765432109876599"
   * });
   * ```
   *
   * @example marketing.tiktokAds.ads.get
   * ```ts
   * await moreflow.marketingTiktokAdsAdsGet({
   *   adId: "1798765432109876599"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdsGet(
    input: MarketingContractMap["marketing.tiktokAds.ads.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.ads.get"]['output']>;

  /**
   * List marketing TikTok ads ads.
   *
   * Lists up to limit (default 50, max 100) ads of the selected TikTok advertiser, optionally
   * narrowed to one campaignId and/or adGroupId, with ad, ad group and campaign ids, status and
   * secondary status, format, videoId or imageIds, ad text, landing page, call to action, posting
   * identity, and ad-level reporting metrics (spendCents, impressions, clicks, conversions, CTR,
   * CPA) between startDate and endDate (YYYY-MM-DD, at most 365 days). Use the id with
   * marketing.tiktokAds.resourceStatus.update (resourceType ad) and
   * marketing.tiktokAds.creativeSignals.list for video watch signals. Requires a connected TikTok
   * Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.ads.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.ads.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.ads.list`.
   *
   * @example Review the ads of one ad group for September
   * ```ts
   * await moreflow.marketingTiktokAdsAdsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   adGroupId: "1798765432109876543"
   * });
   * ```
   *
   * @example marketing.tiktokAds.ads.list
   * ```ts
   * await moreflow.marketingTiktokAdsAdsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdsList(
    input: MarketingContractMap["marketing.tiktokAds.ads.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.ads.list"]['output']>;

  /**
   * Update marketing TikTok ads ad.
   *
   * Updates one ad of the tenant-selected TikTok advertiser by numeric adId: name, adText (max 100
   * characters), callToAction (v1.3 set), landingPageUrl (or pageId, the Instant Form a
   * lead_generation ad opens instead; the ads.create destination rule applies), and/or the creative,
   * swapped with exactly one ads.create creative source (videoId with coverImageId, imageIds for a
   * single-image or carousel ad with musicId from marketing.tiktokAds.music.list, or tiktokItemId of
   * an authorized post for a Spark Ad), and optionally the posting identity (identityType with
   * identityId, for example AUTH_CODE when swapping in an authorized post). Only the passed fields
   * change; the ad format cannot change (TIKTOK_AD_FORMAT_CHANGE_NOT_SUPPORTED points at
   * ads.create). The current ad is read first (as marketing.tiktokAds.ads.get does); an unknown ad
   * fails with NOT_FOUND pointing at marketing.tiktokAds.ads.list, a request that changes nothing
   * with TIKTOK_AD_UPDATE_NO_CHANGES, an identity that cannot post the creative with
   * TIKTOK_IDENTITY_CREATIVE_MISMATCH, and a format the ad group placements cannot serve with
   * TIKTOK_AD_FORMAT_PLACEMENT_MISMATCH. The ad keeps its status; TikTok reviews the changed ad
   * again, and an active ad may pause delivery until approved. Returns previous and current values
   * (pass previous back to restore) and the audit event. Click tagging: the landing page URL gets
   * the UTMs it does not set (utm_source=tiktok, utm_medium=paid_social,
   * utm_campaign=__CAMPAIGN_NAME__, utm_content=__CID__, the ad id); UTMs it already sets are kept.
   * Requires confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.ads.update` (mutation, beta, contract v3).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_UPDATE_NO_CHANGES`: No fields changed compared to the current ad. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_FORMAT_CHANGE_NOT_SUPPORTED`: Ad format cannot be changed after creation. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_IDENTITY_REQUIRED`: A posting identity is required for the creative update. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_IDENTITY_CREATIVE_MISMATCH`: The posting identity cannot post the requested creative
   *   source. Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_REQUIRED`: Lead generation ads require a published Instant Form pageId.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_NOT_SUPPORTED`: pageId is only supported for lead generation campaigns.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_LEAD_FORM_AD_LANDING_PAGE`: Lead generation ads cannot set a landingPageUrl instead of a
   *   lead form. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Sharper ad text and call to action
   * ```ts
   * await moreflow.marketingTiktokAdsAdsUpdate({
   *   adId: "1798765432109876599",
   *   adText: "Webinar am 12. November: planbar neue B2B-Kunden gewinnen.",
   *   callToAction: "sign_up"
   * });
   * ```
   *
   * @example Swap the creative for an authorized TikTok post
   * ```ts
   * await moreflow.marketingTiktokAdsAdsUpdate({
   *   adId: "1798765432109876599",
   *   tiktokItemId: "7429876543210987654",
   *   identityType: "AUTH_CODE",
   *   identityId: "6f1e2d3c-4b5a-6978-8a9b-0c1d2e3f4a5b"
   * });
   * ```
   *
   * @example marketing.tiktokAds.ads.update
   * ```ts
   * await moreflow.marketingTiktokAdsAdsUpdate({
   *   adId: "1798765432109876599",
   *   adText: "Neuer Anzeigentext",
   *   callToAction: "sign_up"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAdsUpdate(
    input: MarketingContractMap["marketing.tiktokAds.ads.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.ads.update"]['output']>;

  /**
   * Create marketing TikTok ads asset.
   *
   * Resolves an account-owned media asset UUID, checks TikTok ad specs before uploading (video:
   * MP4/MOV, 9:16 recommended or 1:1/16:9, at least 540x960 for 9:16, 5-60 seconds, at most 500 MB;
   * image: JPG/PNG), and uploads it by URL to the selected advertiser's TikTok asset library
   * (file/video/ad/upload or file/image/ad/upload). Returns videoId for
   * marketing.tiktokAds.ads.create (or imageId for images). The id is stored per asset and
   * advertiser: calling again for the same asset returns the stored id without uploading (reused:
   * true) unless forceReupload is true. A spec violation fails with
   * TIKTOK_AD_CREATIVE_SPEC_VIOLATION listing what to change and nothing is uploaded. A Studio ad
   * export (or its cover still) is uploaded only once its ad quality check passed; before that it
   * fails with STUDIO_AD_QC_NOT_PASSED and the check's recovery. Uploading does not spend budget;
   * the asset stays in the TikTok library until removed there. Requires an owner or administrator.
   *
   * Operation `marketing.tiktokAds.assets.create` (mutation, beta, contract v2).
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
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `MEDIA_ASSET_NOT_FOUND`: The requested media asset was not found. Recovery:
   *   `operations.discovery.get`.
   * - `MEDIA_ASSET_RESOLUTION_UNAVAILABLE`: Media asset resolution is unavailable. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_CREATIVE_SPEC_VIOLATION`: Media asset does not meet TikTok ad creative
   *   specifications. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads asset upload failed. Recovery: `operations.discovery.get`.
   *
   * @example Upload a finished 9:16 video for a TikTok ad
   * ```ts
   * await moreflow.marketingTiktokAdsAssetsCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @example marketing.tiktokAds.assets.create
   * ```ts
   * await moreflow.marketingTiktokAdsAssetsCreate({
   *   mediaAssetId: "6e2a9c4b-1d7f-4e3a-8b5c-2f9d0a1e7c46"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAssetsCreate(
    input: MarketingContractMap["marketing.tiktokAds.assets.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.assets.create"]['output']>;

  /**
   * List marketing TikTok ads audiences.
   *
   * Reads one page (limit up to 100, continue with cursor = nextCursor) of the custom and lookalike
   * audiences the selected TikTok advertiser owns or was shared, with audienceId, name,
   * audienceType, sub type, coverageCount (matched users), isValid (false while calculating or after
   * expiry), isExpiring, shared and owner flags, lookalike settings, status messages, and create and
   * expiry times, plus nextCursor (null on the last page). Optionally filter by audienceIds. Returns
   * audience metadata only, never customer data. Use a valid audienceId to include or exclude the
   * audience in TikTok ad group targeting. Requires a connected TikTok Ads account authorized for
   * audience management. Read-only.
   *
   * Operation `marketing.tiktokAds.audiences.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.audiences.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.audiences.list`.
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks audience read
   *   permissions. Recovery: `operations.discovery.get`.
   * - `TIKTOK_TARGETING_REQUEST_INVALID`: TikTok Ads rejected the audience lookup parameters.
   *   Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example List the first page of audiences
   * ```ts
   * await moreflow.marketingTiktokAdsAudiencesList({
   *   limit: 50
   * });
   * ```
   *
   * @example Read two specific audiences
   * ```ts
   * await moreflow.marketingTiktokAdsAudiencesList({
   *   audienceIds: [
   *     "6900000000000000001",
   *     "6900000000000000002"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.audiences.list
   * ```ts
   * await moreflow.marketingTiktokAdsAudiencesList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsAudiencesList(
    input?: MarketingContractMap["marketing.tiktokAds.audiences.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.audiences.list"]['output']>;

  /**
   * Update marketing TikTok ads campaign budget.
   *
   * Updates the campaign budget of one TikTok campaign (numeric campaignId) to budgetCents in the
   * advertiser currency, keeping its budget mode (daily or lifetime), and records an integration
   * audit entry. Returns the previous budget for rollback. With campaign budget optimization this is
   * the only budget of the campaign; a campaign without a campaign budget (BUDGET_MODE_INFINITE)
   * fails with TIKTOK_AD_GROUP_BUDGET_REQUIRED pointing at marketing.tiktokAds.adGroupBudget.update.
   * Increases are measured cumulatively per campaign over a rolling 24 hours; more than the account
   * cost boundary of 500 fails with CONFIRMATION_REQUIRED (details.approvalRequirement) until the
   * user approves the exact change. A financial commitment; requires an owner or administrator.
   *
   * Operation `marketing.tiktokAds.campaignBudget.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid campaign payload. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AD_GROUP_BUDGET_REQUIRED`: Campaign has no campaign-level budget; update ad group
   *   budgets instead. Recovery: `operations.discovery.get`.
   * - `TIKTOK_CAMPAIGN_BUDGET_MODE_UNSUPPORTED`: The campaign budget mode is not supported by this
   *   operation. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Raise a campaign budget to 80 EUR
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignBudgetUpdate({
   *   campaignId: "1798765432109876500",
   *   budgetCents: 8000
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaignBudget.update
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignBudgetUpdate({
   *   campaignId: "1798765432109876500",
   *   budgetCents: 8000,
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsCampaignBudgetUpdate(
    input: MarketingContractMap["marketing.tiktokAds.campaignBudget.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaignBudget.update"]['output']>;

  /**
   * Create marketing TikTok ads campaign.
   *
   * Creates a campaign in the connected TikTok advertiser account with the given name and objective,
   * always disabled so nothing is delivered until an ad group and ad exist and it is enabled
   * explicitly. Optional campaignBudget (budgetMode budget_mode_day or budget_mode_total,
   * budgetCents up to the account cost boundary of 500) turns on campaign budget optimization:
   * TikTok then spreads that budget across the ad groups, which carry no budget of their own, and
   * later changes go through marketing.tiktokAds.campaignBudget.update. Without it each ad group has
   * its own budget. Returns the numeric campaign id. Reversible by disabling; requires confirmation
   * and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.campaigns.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Lead generation campaign for the autumn webinar
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignsCreate({
   *   name: "Webinar Herbst 2026 - TikTok Leads",
   *   objective: "lead_generation"
   * });
   * ```
   *
   * @example Traffic campaign with a 60 EUR daily campaign budget
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignsCreate({
   *   name: "Herbstaktion 2026 - TikTok Traffic",
   *   objective: "traffic",
   *   campaignBudget: {
   *     budgetMode: "budget_mode_day",
   *     budgetCents: 6000
   *   }
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaigns.create
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignsCreate({
   *   name: "Webinar Herbst 2026 - TikTok Leads",
   *   objective: "lead_generation"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsCampaignsCreate(
    input: MarketingContractMap["marketing.tiktokAds.campaigns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaigns.create"]['output']>;

  /**
   * Get marketing TikTok ads campaign.
   *
   * Reads one campaign of the tenant-selected TikTok advertiser by numeric campaignId: name,
   * objective, campaign type, status and secondary status, budget mode with budgetCents (null
   * without a campaign budget) and whether campaign budget optimization is on. The campaign must
   * belong to the selected advertiser; otherwise NOT_FOUND points at
   * marketing.tiktokAds.campaigns.list. Use it before proposing a campaign change. Requires a
   * connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.campaigns.get` (query, beta, contract v3).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid or incomplete resource payload.
   *   Recovery: `operations.discovery.get`.
   *
   * @example Inspect one campaign before changing it
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignsGet({
   *   campaignId: "1798765432109876500"
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaigns.get
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignsGet({
   *   campaignId: "1798765432109876500"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsCampaignsGet(
    input: MarketingContractMap["marketing.tiktokAds.campaigns.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaigns.get"]['output']>;

  /**
   * List marketing TikTok ads campaigns.
   *
   * Lists up to limit (default 50, max 100) campaigns of the selected TikTok advertiser and joins
   * each with its reporting metrics (spendCents, impressions, clicks, conversions) between startDate
   * and endDate (YYYY-MM-DD, at most 365 days). Each item carries the campaign id, name, status,
   * objective, and campaign budget (budgetMode, budgetCents, budgetOptimizationEnabled; with
   * campaign budget optimization the campaign budget is the only budget, changed with
   * marketing.tiktokAds.campaignBudget.update) so under- or over-performing campaigns can be
   * identified. Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.campaigns.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.campaigns.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.campaigns.list`.
   *
   * @example Compare campaign spend for September so far
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-14",
   *   limit: 50
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaigns.list
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-14",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsCampaignsList(
    input: MarketingContractMap["marketing.tiktokAds.campaigns.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaigns.list"]['output']>;

  /**
   * Update marketing TikTok ads campaign.
   *
   * Renames one campaign of the tenant-selected TikTok advertiser (numeric campaignId) through
   * campaign/update and writes an integration audit entry with the previous and new name. Returns
   * previousName so the change can be reverted with the same operation. Budget changes use
   * marketing.tiktokAds.campaignBudget.update. The campaign must belong to the selected advertiser;
   * otherwise NOT_FOUND points at marketing.tiktokAds.campaigns.list. Does not change delivery or
   * spend. Requires an owner or administrator and a connected TikTok Ads account.
   *
   * Operation `marketing.tiktokAds.campaigns.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid campaign payload. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Rename a campaign after the offer changed
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignsUpdate({
   *   campaignId: "1798765432109876500",
   *   name: "Webinar Winter 2026 - TikTok Leads"
   * });
   * ```
   *
   * @example marketing.tiktokAds.campaigns.update
   * ```ts
   * await moreflow.marketingTiktokAdsCampaignsUpdate({
   *   campaignId: "1798765432109876500",
   *   name: "Webinar Winter 2026 - TikTok Leads"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsCampaignsUpdate(
    input: MarketingContractMap["marketing.tiktokAds.campaigns.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.campaigns.update"]['output']>;

  /**
   * Get marketing TikTok ads connection status.
   *
   * Returns the TikTok Ads connection state of the account: whether an OAuth credential exists,
   * whether it is valid, and which advertiser account is selected, plus capabilities.canManage for
   * connecting or disconnecting. Call it before any marketing.tiktokAds.* reporting operation and
   * use it as the recovery step when those fail for readiness reasons. Read-only.
   *
   * Operation `marketing.tiktokAds.connection.status.get` (query, beta, contract v1).
   *
   * @example Verify TikTok Ads readiness before pulling a report
   * ```ts
   * await moreflow.marketingTiktokAdsConnectionStatusGet({});
   * ```
   *
   * @example marketing.tiktokAds.connection.status.get
   * ```ts
   * await moreflow.marketingTiktokAdsConnectionStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsConnectionStatusGet(
    input?: MarketingContractMap["marketing.tiktokAds.connection.status.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.connection.status.get"]['output']>;

  /**
   * Create marketing TikTok ads conversions backfill run.
   *
   * Sends every eligible historical conversion to the TikTok Events API, records the delivered
   * events, and returns counts of sent, skipped, and failed events. Optional now overrides the
   * reference time. Requires a connected TikTok integration (TIKTOK_CONNECTION_REQUIRED otherwise)
   * and an idempotency key; delivered events cannot be recalled from TikTok, so confirm before
   * running.
   *
   * Operation `marketing.tiktokAds.conversions.backfillRuns.create` (mutation, beta, contract v2).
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
   * - `TIKTOK_CONNECTION_REQUIRED`: TikTok Events API integration is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_BACKFILL_FAILED`: TikTok conversion backfill delivery failed. Recovery:
   *   `operations.discovery.get`.
   *
   * @example Deliver the missing conversions after connecting TikTok
   * ```ts
   * await moreflow.marketingTiktokAdsConversionsBackfillRunsCreate({});
   * ```
   *
   * @example marketing.tiktokAds.conversions.backfillRuns.create
   * ```ts
   * await moreflow.marketingTiktokAdsConversionsBackfillRunsCreate({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsConversionsBackfillRunsCreate(
    input?: MarketingContractMap["marketing.tiktokAds.conversions.backfillRuns.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.conversions.backfillRuns.create"]['output']>;

  /**
   * Get marketing TikTok ads conversions backfill status.
   *
   * Reports how many historical form submissions and attributed conversions could still be delivered
   * to the TikTok Events API, whether the integration is connected, and when the last backfill ran.
   * Read-only; use it before marketing.tiktokAds.conversions.backfillRuns.create to see what a
   * backfill would send.
   *
   * Operation `marketing.tiktokAds.conversions.backfillStatus.get` (query, beta, contract v1).
   *
   * @example Check how many conversions a TikTok backfill would send
   * ```ts
   * await moreflow.marketingTiktokAdsConversionsBackfillStatusGet({});
   * ```
   *
   * @example marketing.tiktokAds.conversions.backfillStatus.get
   * ```ts
   * await moreflow.marketingTiktokAdsConversionsBackfillStatusGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsConversionsBackfillStatusGet(
    input?: MarketingContractMap["marketing.tiktokAds.conversions.backfillStatus.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.conversions.backfillStatus.get"]['output']>;

  /**
   * Create marketing TikTok ads conversions test event.
   *
   * Posts one synthetic event (eventName, default SubmitForm) to the TikTok Events API for the
   * configured or given pixelId and returns the provider response, so the pixel and access token can
   * be validated. Pass TikTok’s testEventCode to keep the event out of live reporting. Requires a
   * connected TikTok integration and a pixel id (TIKTOK_PIXEL_REQUIRED otherwise).
   *
   * Operation `marketing.tiktokAds.conversions.testEvents.create` (mutation, beta, contract v2).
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
   * - `TIKTOK_CONNECTION_REQUIRED`: TikTok Events API integration is not connected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_PIXEL_REQUIRED`: No TikTok pixel id is configured. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ACCESS_TOKEN_UNAVAILABLE`: The stored TikTok Events API access token could not be
   *   resolved. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Validate the pixel setup with a test event
   * ```ts
   * await moreflow.marketingTiktokAdsConversionsTestEventsCreate({
   *   pixelId: "CO4K2Q3C77U9A1B2C3D4",
   *   eventName: "SubmitForm"
   * });
   * ```
   *
   * @example marketing.tiktokAds.conversions.testEvents.create
   * ```ts
   * await moreflow.marketingTiktokAdsConversionsTestEventsCreate({
   *   pixelId: "CO4K2Q3C77U9A1B2C3D4",
   *   eventName: "SubmitForm"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsConversionsTestEventsCreate(
    input?: MarketingContractMap["marketing.tiktokAds.conversions.testEvents.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.conversions.testEvents.create"]['output']>;

  /**
   * List marketing TikTok ads creative signals.
   *
   * Reads TikTok ad-level reporting (data level AUCTION_AD) for the selected advertiser between
   * startDate and endDate (YYYY-MM-DD), optionally narrowed to one campaignId and/or adGroupId, or
   * to up to 100 adIds. Each item carries the adId, its ad group and campaign, metricDate when
   * granularity is daily (at most 30 days; total allows 365), creative signals (video plays,
   * 2-second and 6-second views and their share of impressions, completion rate, average watch
   * seconds), a frequency-based fatigueRisk, and metrics (spendCents, impressions, clicks, CTR,
   * conversions, CPA, currency). Use it to see which creative hooks viewers and converts, then pause
   * losers with marketing.tiktokAds.resourceStatus.update. Requires a connected TikTok Ads account.
   * Read-only.
   *
   * Operation `marketing.tiktokAds.creativeSignals.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.creativeSignals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.creativeSignals.list`.
   *
   * @example Compare creative hooks over the last two weeks
   * ```ts
   * await moreflow.marketingTiktokAdsCreativeSignalsList({
   *   startDate: "2026-09-17",
   *   endDate: "2026-09-30"
   * });
   * ```
   *
   * @example Daily trend of one ad group to spot creative fatigue
   * ```ts
   * await moreflow.marketingTiktokAdsCreativeSignalsList({
   *   startDate: "2026-09-01",
   *   endDate: "2026-09-30",
   *   adGroupId: "1798765432109876543",
   *   granularity: "daily"
   * });
   * ```
   *
   * @example marketing.tiktokAds.creativeSignals.list
   * ```ts
   * await moreflow.marketingTiktokAdsCreativeSignalsList({
   *   startDate: "2026-09-17",
   *   endDate: "2026-09-30",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsCreativeSignalsList(
    input: MarketingContractMap["marketing.tiktokAds.creativeSignals.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.creativeSignals.list"]['output']>;

  /**
   * List marketing TikTok ads identities.
   *
   * Reads the identities (custom display identities, Business Center TikTok accounts, linked TikTok
   * users, and authorized-code accounts) of the selected TikTok advertiser with identityId,
   * identityType, display name, username, avatar URL (temporary, about 48 hours), the authorizing
   * Business Center id, and availability. Use an item with usableForAdsCreate=true as
   * identityType/identityId (plus identityAuthorizedBusinessCenterId for BC_AUTH_TT) in
   * marketing.tiktokAds.ads.create: CUSTOMIZED_USER posts uploaded videos and images, AUTH_CODE
   * posts the authorized TikTok post it belongs to (Spark Ads), TT_USER and BC_AUTH_TT post either.
   * Optionally filter by identityType; BC_AUTH_TT also needs identityAuthorizedBusinessCenterId.
   * Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.identities.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.identities.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.identities.list`.
   *
   * @example Choose the posting identity before creating a video ad
   * ```ts
   * await moreflow.marketingTiktokAdsIdentitiesList({
   *   limit: 20
   * });
   * ```
   *
   * @example marketing.tiktokAds.identities.list
   * ```ts
   * await moreflow.marketingTiktokAdsIdentitiesList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsIdentitiesList(
    input?: MarketingContractMap["marketing.tiktokAds.identities.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.identities.list"]['output']>;

  /**
   * List marketing TikTok ads lead forms.
   *
   * Reads one page (limit up to 100, continue with cursor = nextCursor) of the TikTok Instant Forms
   * of the selected advertiser, with pageId, title, status (published forms are usable in ads,
   * edited ones are drafts), preview link, template, the objectives TikTok reports for the template,
   * destination URLs, and create/update/publish times. Use a published pageId as pageId of
   * marketing.tiktokAds.ads.create for an ad in a lead_generation campaign, and as pageId of
   * marketing.tiktokAds.leadImports.create to import the form leads into the CRM. Forms are created
   * in TikTok Ads Manager. Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.leadForms.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.leadForms.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.leadForms.list`.
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks lead management
   *   permissions. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example List the published lead forms
   * ```ts
   * await moreflow.marketingTiktokAdsLeadFormsList({
   *   status: "published"
   * });
   * ```
   *
   * @example Find the webinar form by title
   * ```ts
   * await moreflow.marketingTiktokAdsLeadFormsList({
   *   title: "Webinar Herbst 2026"
   * });
   * ```
   *
   * @example marketing.tiktokAds.leadForms.list
   * ```ts
   * await moreflow.marketingTiktokAdsLeadFormsList({
   *   status: "published",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsLeadFormsList(
    input?: MarketingContractMap["marketing.tiktokAds.leadForms.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.leadForms.list"]['output']>;

  /**
   * Create marketing TikTok ads lead import.
   *
   * Downloads every lead of one TikTok Instant Form (pageId from marketing.tiktokAds.leadForms.list)
   * for the region the leads are stored in (leadRegion, default eu) and imports them into the CRM.
   * Each TikTok lead id is imported at most once: a new contact becomes a client in status lead with
   * source tiktok, the account's inbound owner, UTM tags (utm_source tiktok, utm_campaignid) and an
   * attribution record with the campaign, ad group, ad and every form answer; a contact matching an
   * existing client by email or phone is attached to it, filling only blank fields; leads imported
   * before are reported as already_imported. TikTok prepares the file asynchronously: when it is not
   * ready in time the result has status pending and a taskId, so call again with that taskId.
   * Returns per-lead outcomes and counts; at most 2000 leads per call (remaining tells how many are
   * left). Leads expire at TikTok 90 days after collection, so import regularly. Requires an owner
   * or administrator, and a TikTok connection by an ad account admin with lead permissions.
   *
   * Operation `marketing.tiktokAds.leadImports.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads lead import request failed. Recovery: `operations.discovery.get`.
   *
   * @example Import the webinar form leads
   * ```ts
   * await moreflow.marketingTiktokAdsLeadImportsCreate({
   *   pageId: "7301234567890123456"
   * });
   * ```
   *
   * @example Continue a pending import
   * ```ts
   * await moreflow.marketingTiktokAdsLeadImportsCreate({
   *   pageId: "7301234567890123456",
   *   leadRegion: "eu",
   *   taskId: "7309876543210987654"
   * });
   * ```
   *
   * @example marketing.tiktokAds.leadImports.create
   * ```ts
   * await moreflow.marketingTiktokAdsLeadImportsCreate({
   *   pageId: "7301234567890123456",
   *   leadRegion: "eu"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsLeadImportsCreate(
    input: MarketingContractMap["marketing.tiktokAds.leadImports.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.leadImports.create"]['output']>;

  /**
   * Create marketing TikTok ads lookalike.
   *
   * Creates a lookalike audience in the selected TikTok advertiser from sourceAudienceId, an
   * existing custom audience from marketing.tiktokAds.audiences.list, modelled on users in
   * locationIds (countries from marketing.tiktokAds.targeting.locations.list) with audienceSize
   * narrow, balanced (default) or broad, mobileOs all, android or ios, placements tiktok or pangle,
   * and optionally the source audience included. The source audience is checked first: an unknown id
   * (TIKTOK_SOURCE_AUDIENCE_NOT_FOUND), a lookalike source (TIKTOK_SOURCE_AUDIENCE_IS_LOOKALIKE) or
   * fewer than 100 matched users (TIKTOK_SOURCE_AUDIENCE_TOO_SMALL) are refused with
   * marketing.tiktokAds.audiences.list as the next step. No customer data is uploaded. The new
   * audience is in no ad group (inUse false), so it reaches nobody and spends nothing until an ad
   * group includes it; TikTok calculates its size in the background. Returns the numeric audienceId.
   * Always requires confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.lookalikes.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SOURCE_AUDIENCE_NOT_FOUND`: Source audience was not found. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SOURCE_AUDIENCE_IS_LOOKALIKE`: Source audience cannot itself be a lookalike audience.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_SOURCE_AUDIENCE_TOO_SMALL`: Source audience has fewer than 100 matched users. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Balanced lookalike of website visitors in Germany
   * ```ts
   * await moreflow.marketingTiktokAdsLookalikesCreate({
   *   name: "Lookalike DE - Website visitors 30d",
   *   sourceAudienceId: "6900000000000000001",
   *   locationIds: [
   *     "2921044"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.lookalikes.create
   * ```ts
   * await moreflow.marketingTiktokAdsLookalikesCreate({
   *   name: "Lookalike DE - Website visitors 30d",
   *   sourceAudienceId: "6900000000000000001",
   *   locationIds: [
   *     "2921044"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsLookalikesCreate(
    input: MarketingContractMap["marketing.tiktokAds.lookalikes.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.lookalikes.create"]['output']>;

  /**
   * List marketing TikTok ads music.
   *
   * Lists music the tenant-selected TikTok advertiser can use in carousel ads (TikTok
   * file/music/get, carousel scene), from exactly one source: query searches the Commercial Music
   * Library by keyword, imageIds returns the tracks TikTok recommends for the 2-35 uploaded carousel
   * images (use the same images in the ad), and collection lists the advertiser's uploaded, liked,
   * or recently used music. Each item has the musicId to pass to marketing.tiktokAds.ads.create or
   * ads.update with imageIds and adFormat carousel_ads, plus name, author, source, style, duration,
   * cover, a temporary preview link, and the copyright terms (Commercial Music Library tracks may
   * only be used in ads served on TikTok). Keyword, uploaded, and recent results are paged; pass
   * nextCursor as cursor. Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.music.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.music.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks music read permissions.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_AD_CREATIVE_SPEC_VIOLATION`: An image is not usable in carousel ads. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_IMAGE_NOT_FOUND`: One or more referenced images were not found in the advertiser
   *   library. Recovery: `operations.discovery.get`.
   * - `TIKTOK_MUSIC_REQUEST_INVALID`: TikTok Ads rejected the music search request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.music.list`.
   *
   * @example Search the music library by mood
   * ```ts
   * await moreflow.marketingTiktokAdsMusicList({
   *   query: "upbeat corporate"
   * });
   * ```
   *
   * @example Tracks TikTok recommends for the carousel images
   * ```ts
   * await moreflow.marketingTiktokAdsMusicList({
   *   imageIds: [
   *     "ad-image-7a1b2c3d4e5f",
   *     "ad-image-8b2c3d4e5f6a"
   *   ]
   * });
   * ```
   *
   * @example Music the advertiser uploaded
   * ```ts
   * await moreflow.marketingTiktokAdsMusicList({
   *   collection: "uploaded",
   *   limit: 20
   * });
   * ```
   *
   * @example marketing.tiktokAds.music.list
   * ```ts
   * await moreflow.marketingTiktokAdsMusicList({
   *   query: "upbeat corporate",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsMusicList(
    input?: MarketingContractMap["marketing.tiktokAds.music.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.music.list"]['output']>;

  /**
   * Get marketing TikTok ads performance.
   *
   * Pulls the TikTok Ads reporting API for the account's selected advertiser between startDate and
   * endDate (YYYY-MM-DD, inclusive, at most 365 days) and returns aggregated totals: spendCents,
   * impressions, clicks, conversions, conversionValueCents, and derived rates. Requires a connected
   * TikTok Ads account; when readiness fails, check marketing.tiktokAds.connection.status.get.
   * Read-only.
   *
   * Operation `marketing.tiktokAds.performance.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Advertiser totals for the last week of August
   * ```ts
   * await moreflow.marketingTiktokAdsPerformanceGet({
   *   startDate: "2026-08-24",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @example marketing.tiktokAds.performance.get
   * ```ts
   * await moreflow.marketingTiktokAdsPerformanceGet({
   *   startDate: "2026-08-24",
   *   endDate: "2026-08-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsPerformanceGet(
    input: MarketingContractMap["marketing.tiktokAds.performance.get"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.performance.get"]['output']>;

  /**
   * List marketing TikTok ads pixels.
   *
   * Reads the pixels of the selected TikTok advertiser with pixelId (the value
   * marketing.tiktokAds.adGroups.create expects), pixelCode (the id shown in Events Manager and used
   * by the Events API), name, setup mode, ownership, and the tracked events with the
   * optimizationEvent value to pass when an ad group optimizes for convert. Requires a connected
   * TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.pixels.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.pixels.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.pixels.list`.
   *
   * @example Pick a pixel for a conversion ad group
   * ```ts
   * await moreflow.marketingTiktokAdsPixelsList({});
   * ```
   *
   * @example marketing.tiktokAds.pixels.list
   * ```ts
   * await moreflow.marketingTiktokAdsPixelsList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsPixelsList(
    input?: MarketingContractMap["marketing.tiktokAds.pixels.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.pixels.list"]['output']>;

  /**
   * Delete marketing TikTok ads resource.
   *
   * Deletes one resource of the tenant-selected TikTok advertiser (resourceType campaign, ad_group,
   * or ad with its numeric id) by setting operation_status DELETE through the Business API status
   * endpoint. Deleting a campaign also deletes its ad groups and ads; deleting an ad group deletes
   * its ads. Irreversible: TikTok cannot restore deleted resources, so pausing with
   * marketing.tiktokAds.resourceStatus.update (status disable) is the reversible alternative.
   * Returns an empty object; the name, previous status, the child ids read before the delete, and
   * the full previous settings are written to an integration audit entry. The resource must belong
   * to the selected advertiser; otherwise NOT_FOUND points at its list operation. Always requires
   * confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.resource.delete` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned an invalid resource payload. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Delete an ad that was created by mistake
   * ```ts
   * await moreflow.marketingTiktokAdsResourceDelete({
   *   resourceType: "ad",
   *   resourceId: "1798765432109876599"
   * });
   * ```
   *
   * @example marketing.tiktokAds.resource.delete
   * ```ts
   * await moreflow.marketingTiktokAdsResourceDelete({
   *   resourceType: "ad",
   *   resourceId: "1798765432109876599"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsResourceDelete(
    input: MarketingContractMap["marketing.tiktokAds.resource.delete"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.resource.delete"]['output']>;

  /**
   * Update marketing TikTok ads resource status.
   *
   * Sets the operation status of one TikTok Ads resource (campaign, ad_group, or ad, addressed by
   * its numeric TikTok id) to status enable or disable through the Business API and writes an
   * integration audit entry. Returns the previous status so the change can be reverted with the same
   * operation. Requires an owner or administrator and a connected TikTok Ads account; enabling
   * resumes spend.
   *
   * Operation `marketing.tiktokAds.resourceStatus.update` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Pause a TikTok ad group over the weekend
   * ```ts
   * await moreflow.marketingTiktokAdsResourceStatusUpdate({
   *   resourceType: "ad_group",
   *   resourceId: "1798765432109876543",
   *   status: "disable"
   * });
   * ```
   *
   * @example marketing.tiktokAds.resourceStatus.update
   * ```ts
   * await moreflow.marketingTiktokAdsResourceStatusUpdate({
   *   resourceType: "ad_group",
   *   resourceId: "1798765432109876543",
   *   status: "disable"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsResourceStatusUpdate(
    input: MarketingContractMap["marketing.tiktokAds.resourceStatus.update"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.resourceStatus.update"]['output']>;

  /**
   * Create marketing TikTok ads segment audience.
   *
   * Resolves the CRM segment (segment.filters as in clients.list, segment.tagIds: clients with every
   * tag; empty means all active clients), keeps only clients with recorded marketing consent
   * (privacyConsent) and leaves every other client out, normalises their email addresses (trimmed,
   * lowercased) and phone numbers (E.164) and uploads only their SHA-256 hashes to a new
   * customer-list audience of the connected TikTok advertiser. Returns audienceId plus
   * segmentClientCount, uploadedClientCount, excludedCount (clients without marketing consent),
   * skippedCount (consented but blocked or without email and phone) and the hashed email and phone
   * counts. The audience delivers nothing until an ad group targets it; TikTok then needs some hours
   * to match it (see marketing.tiktokAds.audiences.list). Segments are limited to 50,000 clients.
   * Uploaded data cannot be recalled; requires confirmation and an owner or administrator.
   *
   * Operation `marketing.tiktokAds.segmentAudiences.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `CLIENT_OWNER_FILTER_INVALID`: Segment filter specifies an invalid client owner value. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AUDIENCE_SEGMENT_TOO_LARGE`: Segment exceeds the 50,000-client maximum. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_AUDIENCE_NO_CONSENTED_CLIENTS`: No client in the segment has recorded marketing consent
   *   and contact details. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Customers tagged for the autumn campaign
   * ```ts
   * await moreflow.marketingTiktokAdsSegmentAudiencesCreate({
   *   name: "Herbstaktion 2026 - Bestandskunden",
   *   segment: {
   *     tagIds: [
   *       "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *     ]
   *   }
   * });
   * ```
   *
   * @example All won clients
   * ```ts
   * await moreflow.marketingTiktokAdsSegmentAudiencesCreate({
   *   name: "Kunden - Lookalike-Quelle",
   *   segment: {
   *     filters: [
   *       {
   *         field: "status",
   *         operator: "equals",
   *         value: "won"
   *       }
   *     ]
   *   }
   * });
   * ```
   *
   * @example marketing.tiktokAds.segmentAudiences.create
   * ```ts
   * await moreflow.marketingTiktokAdsSegmentAudiencesCreate({
   *   name: "Herbstaktion 2026 - Bestandskunden",
   *   segment: {
   *     tagIds: [
   *       "0c9e1f2a-3b4c-4d5e-8f6a-7b8c9d0e1f2a"
   *     ]
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsSegmentAudiencesCreate(
    input: MarketingContractMap["marketing.tiktokAds.segmentAudiences.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.segmentAudiences.create"]['output']>;

  /**
   * Create marketing TikTok ads spark post authorization.
   *
   * Reads the TikTok post behind a video authorization code (tt_video/info) and authorizes it for
   * the tenant-selected advertiser (tt_video/authorize), so marketing.tiktokAds.ads.create can boost
   * it as a Spark Ad. The TikTok account owner generates the code in the TikTok app: tap the three
   * dots on the post, open Ad settings, turn on Ad authorization, pick a duration, then generate and
   * copy the code. moreflow cannot generate it. This is how a post moreflow published from Content
   * Studio (studio.posts.get externalId) becomes boostable when its account is not a linked TT_USER
   * or BC_AUTH_TT identity. Returns the post with itemId (ads.create tiktokItemId), identityType
   * AUTH_CODE, identityId, caption, video facts, and when the authorization ends. A rejected code
   * fails with TIKTOK_SPARK_AUTH_CODE_REJECTED asking for a new code. Spends nothing; requires an
   * owner or administrator.
   *
   * Operation `marketing.tiktokAds.sparkPostAuthorizations.create` (mutation, beta, contract v2).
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
   * - `CONFLICT`: TikTok Ads is not connected or no advertiser account is selected. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_SPARK_AUTH_CODE_REJECTED`: The Spark Ads authorization code was rejected by TikTok.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_INVALID_RESPONSE`: TikTok Ads returned the post without its item id. Recovery:
   *   `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks Spark Ads permissions.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_SPARK_POSTS_REQUEST_INVALID`: TikTok Ads rejected the Spark Ads request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   *
   * @example Authorize a published post for boosting
   * ```ts
   * await moreflow.marketingTiktokAdsSparkPostAuthorizationsCreate({
   *   authCode: "#DzL1mvb7sR4pQ2tXcA9eNkHf3uYwJ8gV"
   * });
   * ```
   *
   * @example marketing.tiktokAds.sparkPostAuthorizations.create
   * ```ts
   * await moreflow.marketingTiktokAdsSparkPostAuthorizationsCreate({
   *   authCode: "#DzL1mvb7sR4pQ2tXcA9eNkHf3uYwJ8gV"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsSparkPostAuthorizationsCreate(
    input: MarketingContractMap["marketing.tiktokAds.sparkPostAuthorizations.create"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.sparkPostAuthorizations.create"]['output']>;

  /**
   * List marketing TikTok ads spark posts.
   *
   * Without identityType, lists the posts authorized for the tenant-selected advertiser by auth code
   * (tt_video/list; authorize more with marketing.tiktokAds.sparkPostAuthorizations.create). With
   * identityType TT_USER or BC_AUTH_TT and identityId from marketing.tiktokAds.identities.list,
   * lists the posts of that linked TikTok account (identity/video/get). Each item has itemId
   * (ads.create tiktokItemId), identityType and identityId to post it with, caption, video facts,
   * authorization status and end, and usableForAdsCreate. To find a post moreflow published from
   * Content Studio, match its studio.posts.get externalId with itemId. One page per call; pass
   * nextCursor as cursor to continue (null on the last page). Requires a connected TikTok Ads
   * account. Read-only.
   *
   * Operation `marketing.tiktokAds.sparkPosts.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.sparkPosts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks Spark Ads permissions.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_SPARK_AUTH_CODE_REJECTED`: The Spark Ads authorization code was rejected by TikTok.
   *   Recovery: `operations.discovery.get`.
   * - `TIKTOK_SPARK_POSTS_REQUEST_INVALID`: TikTok Ads rejected the Spark Ads list request. Recovery:
   *   `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.sparkPosts.list`.
   *
   * @example Posts authorized by auth code
   * ```ts
   * await moreflow.marketingTiktokAdsSparkPostsList({
   *   limit: 20
   * });
   * ```
   *
   * @example Posts of a linked TikTok account
   * ```ts
   * await moreflow.marketingTiktokAdsSparkPostsList({
   *   identityType: "TT_USER",
   *   identityId: "7311111111111111111"
   * });
   * ```
   *
   * @example marketing.tiktokAds.sparkPosts.list
   * ```ts
   * await moreflow.marketingTiktokAdsSparkPostsList({
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsSparkPostsList(
    input?: MarketingContractMap["marketing.tiktokAds.sparkPosts.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.sparkPosts.list"]['output']>;

  /**
   * List marketing TikTok ads targeting interests.
   *
   * Reads the complete TikTok interest category tree (version 2) and the behaviour category tree
   * (video, creator, and hashtag interactions) for the selected advertiser, with id, name, level,
   * parentId, childIds, special-industry flags, the placements an interest category supports, and
   * the actionScene of each behaviour category, as one items list where kind tells interest from
   * behavior (the two id spaces are separate). Narrow with kinds; category names come in language
   * (default en). Use the ids as interest or behaviour targeting of a TikTok ad group. Requires a
   * connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.targeting.interests.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.targeting.interests.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks targeting read
   *   permissions. Recovery: `operations.discovery.get`.
   * - `TIKTOK_TARGETING_REQUEST_INVALID`: TikTok Ads rejected the targeting lookup parameters.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.targeting.interests.list`.
   *
   * @example Read interest categories in German
   * ```ts
   * await moreflow.marketingTiktokAdsTargetingInterestsList({
   *   language: "de"
   * });
   * ```
   *
   * @example Read only the behaviour categories
   * ```ts
   * await moreflow.marketingTiktokAdsTargetingInterestsList({
   *   kinds: [
   *     "behavior"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.targeting.interests.list
   * ```ts
   * await moreflow.marketingTiktokAdsTargetingInterestsList({
   *   language: "de",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsTargetingInterestsList(
    input?: MarketingContractMap["marketing.tiktokAds.targeting.interests.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.targeting.interests.list"]['output']>;

  /**
   * List marketing TikTok ads targeting languages.
   *
   * Reads every language TikTok Ads can target for the selected advertiser with its code (for
   * example "de") and English name. Use the codes as the language targeting of a TikTok ad group.
   * Requires a connected TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.targeting.languages.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.targeting.languages.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks targeting read
   *   permissions. Recovery: `operations.discovery.get`.
   * - `TIKTOK_TARGETING_REQUEST_INVALID`: TikTok Ads rejected the targeting lookup parameters.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.targeting.languages.list`.
   *
   * @example Read targetable TikTok languages
   * ```ts
   * await moreflow.marketingTiktokAdsTargetingLanguagesList({});
   * ```
   *
   * @example marketing.tiktokAds.targeting.languages.list
   * ```ts
   * await moreflow.marketingTiktokAdsTargetingLanguagesList({
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsTargetingLanguagesList(
    input?: MarketingContractMap["marketing.tiktokAds.targeting.languages.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.targeting.languages.list"]['output']>;

  /**
   * List marketing TikTok ads targeting locations.
   *
   * Lists the TikTok locations (countries, provinces/states, cities, districts, and DMAs) whose
   * names fuzzy-match query for the selected advertiser, objective, and placements, and returns up
   * to 100 matches with locationId, name, type, regionCode, parentId, and whether the location is
   * targetable with these settings, plus the parent locations of the matches. Pass the chosen
   * locationId values as locationIds to marketing.tiktokAds.adGroups.create; never guess location
   * ids. Do not combine a country with one of its own provinces or cities. Requires a connected
   * TikTok Ads account. Read-only.
   *
   * Operation `marketing.tiktokAds.targeting.locations.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("marketing.tiktokAds.targeting.locations.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `TIKTOK_ADS_CONNECTION_REQUIRED`: TikTok Ads is not connected or no advertiser account is
   *   selected. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_REAUTHENTICATION_REQUIRED`: The stored TikTok Ads credential is missing, expired, or
   *   ambiguous. Recovery: `operations.discovery.get`.
   * - `PROVIDER_ERROR`: TikTok Ads API request failed. Recovery: `operations.discovery.get`.
   * - `TIKTOK_ADS_PERMISSION_REQUIRED`: The connected TikTok Ads token lacks targeting read
   *   permissions. Recovery: `operations.discovery.get`.
   * - `TIKTOK_TARGETING_REQUEST_INVALID`: TikTok Ads rejected the targeting lookup parameters.
   *   Recovery: `operations.discovery.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `marketing.tiktokAds.targeting.locations.list`.
   *
   * @example Find the location id of Germany before creating an ad group
   * ```ts
   * await moreflow.marketingTiktokAdsTargetingLocationsList({
   *   query: "Germany",
   *   objective: "web_conversions"
   * });
   * ```
   *
   * @example Find Bavarian cities named München
   * ```ts
   * await moreflow.marketingTiktokAdsTargetingLocationsList({
   *   query: "München",
   *   locationTypes: [
   *     "city"
   *   ],
   *   regionCodes: [
   *     "DE"
   *   ]
   * });
   * ```
   *
   * @example marketing.tiktokAds.targeting.locations.list
   * ```ts
   * await moreflow.marketingTiktokAdsTargetingLocationsList({
   *   query: "Germany",
   *   objective: "web_conversions",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  marketingTiktokAdsTargetingLocationsList(
    input: MarketingContractMap["marketing.tiktokAds.targeting.locations.list"]['input'],
    options?: RequestOptions
  ): Promise<MarketingContractMap["marketing.tiktokAds.targeting.locations.list"]['output']>;
}

export const marketingMethodEntries: ReadonlyArray<readonly [method: string, operationId: MarketingOperationId]> = [
  ["marketingAdsClickTaggingApplicationsCreate", "marketing.ads.clickTaggingApplications.create"],
  ["marketingAdsClickTaggingProposalGet", "marketing.ads.clickTaggingProposal.get"],
  ["marketingAdsCreativeGet", "marketing.ads.creative.get"],
  ["marketingAdsFinalUrlApplicationsCreate", "marketing.ads.finalUrlApplications.create"],
  ["marketingAdsFinalUrlProposalGet", "marketing.ads.finalUrlProposal.get"],
  ["marketingAdsRecommendationApplicationsCreate", "marketing.ads.recommendationApplications.create"],
  ["marketingAdsRecommendationCoverageGet", "marketing.ads.recommendationCoverage.get"],
  ["marketingAdsRecommendationsList", "marketing.ads.recommendations.list"],
  ["marketingAttributionAdOutcomesList", "marketing.attribution.adOutcomes.list"],
  ["marketingAttributionAdsCrmReconciliationGet", "marketing.attribution.adsCrmReconciliation.get"],
  ["marketingBusinessContextGet", "marketing.businessContext.get"],
  ["marketingBusinessContextUpdate", "marketing.businessContext.update"],
  ["marketingBusinessContextWebsiteDraftCreate", "marketing.businessContext.websiteDraft.create"],
  ["marketingExperimentsCreate", "marketing.experiments.create"],
  ["marketingExperimentsGet", "marketing.experiments.get"],
  ["marketingExperimentsList", "marketing.experiments.list"],
  ["marketingExperimentsUpdate", "marketing.experiments.update"],
  ["marketingGoogleAdsAccountsList", "marketing.googleAds.accounts.list"],
  ["marketingGoogleAdsAdGroupsCreate", "marketing.googleAds.adGroups.create"],
  ["marketingGoogleAdsAdGroupsList", "marketing.googleAds.adGroups.list"],
  ["marketingGoogleAdsAdsGet", "marketing.googleAds.ads.get"],
  ["marketingGoogleAdsAdsList", "marketing.googleAds.ads.list"],
  ["marketingGoogleAdsBidAdjustmentsUpdate", "marketing.googleAds.bidAdjustments.update"],
  ["marketingGoogleAdsCampaignBiddingTargetUpdate", "marketing.googleAds.campaignBiddingTarget.update"],
  ["marketingGoogleAdsCampaignBudgetUpdate", "marketing.googleAds.campaignBudget.update"],
  ["marketingGoogleAdsCampaignsCreate", "marketing.googleAds.campaigns.create"],
  ["marketingGoogleAdsCampaignsList", "marketing.googleAds.campaigns.list"],
  ["marketingGoogleAdsConnectionStatusGet", "marketing.googleAds.connection.status.get"],
  ["marketingGoogleAdsDiagnosisGet", "marketing.googleAds.diagnosis.get"],
  ["marketingGoogleAdsKeywordsCreate", "marketing.googleAds.keywords.create"],
  ["marketingGoogleAdsKeywordsList", "marketing.googleAds.keywords.list"],
  ["marketingGoogleAdsNegativeKeywordsCreate", "marketing.googleAds.negativeKeywords.create"],
  ["marketingGoogleAdsNegativeKeywordsDelete", "marketing.googleAds.negativeKeywords.delete"],
  ["marketingGoogleAdsPerformanceGet", "marketing.googleAds.performance.get"],
  ["marketingGoogleAdsResourceStatusUpdate", "marketing.googleAds.resourceStatus.update"],
  ["marketingGoogleAdsResponsiveSearchAdsCreate", "marketing.googleAds.responsiveSearchAds.create"],
  ["marketingGoogleAdsResponsiveSearchAdsUpdate", "marketing.googleAds.responsiveSearchAds.update"],
  ["marketingGoogleAdsSearchTermsList", "marketing.googleAds.searchTerms.list"],
  ["marketingMetaAdsAccountsList", "marketing.metaAds.accounts.list"],
  ["marketingMetaAdsAdsCreate", "marketing.metaAds.ads.create"],
  ["marketingMetaAdsAdsGet", "marketing.metaAds.ads.get"],
  ["marketingMetaAdsAdsList", "marketing.metaAds.ads.list"],
  ["marketingMetaAdsAdsUpdate", "marketing.metaAds.ads.update"],
  ["marketingMetaAdsAdSetBidUpdate", "marketing.metaAds.adSetBid.update"],
  ["marketingMetaAdsAdSetBudgetUpdate", "marketing.metaAds.adSetBudget.update"],
  ["marketingMetaAdsAdSetsCreate", "marketing.metaAds.adSets.create"],
  ["marketingMetaAdsAdSetsList", "marketing.metaAds.adSets.list"],
  ["marketingMetaAdsAdSetsUpdate", "marketing.metaAds.adSets.update"],
  ["marketingMetaAdsAssetsCreate", "marketing.metaAds.assets.create"],
  ["marketingMetaAdsCampaignsCreate", "marketing.metaAds.campaigns.create"],
  ["marketingMetaAdsCampaignsList", "marketing.metaAds.campaigns.list"],
  ["marketingMetaAdsConnectionStatusGet", "marketing.metaAds.connection.status.get"],
  ["marketingMetaAdsConversionsBackfillRunsCreate", "marketing.metaAds.conversions.backfillRuns.create"],
  ["marketingMetaAdsConversionsBackfillStatusGet", "marketing.metaAds.conversions.backfillStatus.get"],
  ["marketingMetaAdsConversionSettingsGet", "marketing.metaAds.conversionSettings.get"],
  ["marketingMetaAdsConversionSettingsUpdate", "marketing.metaAds.conversionSettings.update"],
  ["marketingMetaAdsConversionTrackingStatusGet", "marketing.metaAds.conversionTracking.status.get"],
  ["marketingMetaAdsCreativesCreate", "marketing.metaAds.creatives.create"],
  ["marketingMetaAdsCreativeSignalsList", "marketing.metaAds.creativeSignals.list"],
  ["marketingMetaAdsPagesList", "marketing.metaAds.pages.list"],
  ["marketingMetaAdsPerformanceGet", "marketing.metaAds.performance.get"],
  ["marketingMetaAdsPixelsList", "marketing.metaAds.pixels.list"],
  ["marketingMetaAdsResourceStatusUpdate", "marketing.metaAds.resourceStatus.update"],
  ["marketingOpenaiAdsAdGroupsCreate", "marketing.openaiAds.adGroups.create"],
  ["marketingOpenaiAdsAdGroupsGet", "marketing.openaiAds.adGroups.get"],
  ["marketingOpenaiAdsAdGroupsList", "marketing.openaiAds.adGroups.list"],
  ["marketingOpenaiAdsAdGroupsUpdate", "marketing.openaiAds.adGroups.update"],
  ["marketingOpenaiAdsAdsCreate", "marketing.openaiAds.ads.create"],
  ["marketingOpenaiAdsAdsGet", "marketing.openaiAds.ads.get"],
  ["marketingOpenaiAdsAdsList", "marketing.openaiAds.ads.list"],
  ["marketingOpenaiAdsAdsPreviewGet", "marketing.openaiAds.ads.preview.get"],
  ["marketingOpenaiAdsAdsUpdate", "marketing.openaiAds.ads.update"],
  ["marketingOpenaiAdsCampaignsCreate", "marketing.openaiAds.campaigns.create"],
  ["marketingOpenaiAdsCampaignsGet", "marketing.openaiAds.campaigns.get"],
  ["marketingOpenaiAdsCampaignsList", "marketing.openaiAds.campaigns.list"],
  ["marketingOpenaiAdsCampaignsUpdate", "marketing.openaiAds.campaigns.update"],
  ["marketingOpenaiAdsConnectionGet", "marketing.openaiAds.connection.get"],
  ["marketingOpenaiAdsConversionsRetriesCreate", "marketing.openaiAds.conversions.retries.create"],
  ["marketingOpenaiAdsConversionsTestEventsCreate", "marketing.openaiAds.conversions.testEvents.create"],
  ["marketingOpenaiAdsImagesCreate", "marketing.openaiAds.images.create"],
  ["marketingOpenaiAdsInsightsList", "marketing.openaiAds.insights.list"],
  ["marketingOpenaiAdsPerformanceGet", "marketing.openaiAds.performance.get"],
  ["marketingOpenaiAdsResourceStatusUpdate", "marketing.openaiAds.resourceStatus.update"],
  ["marketingPerformanceHistoryGet", "marketing.performance.history.get"],
  ["marketingTargetsCreate", "marketing.targets.create"],
  ["marketingTargetsDelete", "marketing.targets.delete"],
  ["marketingTargetsGet", "marketing.targets.get"],
  ["marketingTargetsList", "marketing.targets.list"],
  ["marketingTargetsUpdate", "marketing.targets.update"],
  ["marketingTiktokAdsAccountsList", "marketing.tiktokAds.accounts.list"],
  ["marketingTiktokAdsAdGroupBidUpdate", "marketing.tiktokAds.adGroupBid.update"],
  ["marketingTiktokAdsAdGroupBudgetUpdate", "marketing.tiktokAds.adGroupBudget.update"],
  ["marketingTiktokAdsAdGroupsCreate", "marketing.tiktokAds.adGroups.create"],
  ["marketingTiktokAdsAdGroupsGet", "marketing.tiktokAds.adGroups.get"],
  ["marketingTiktokAdsAdGroupsList", "marketing.tiktokAds.adGroups.list"],
  ["marketingTiktokAdsAdGroupsUpdate", "marketing.tiktokAds.adGroups.update"],
  ["marketingTiktokAdsAdsCreate", "marketing.tiktokAds.ads.create"],
  ["marketingTiktokAdsAdsGet", "marketing.tiktokAds.ads.get"],
  ["marketingTiktokAdsAdsList", "marketing.tiktokAds.ads.list"],
  ["marketingTiktokAdsAdsUpdate", "marketing.tiktokAds.ads.update"],
  ["marketingTiktokAdsAssetsCreate", "marketing.tiktokAds.assets.create"],
  ["marketingTiktokAdsAudiencesList", "marketing.tiktokAds.audiences.list"],
  ["marketingTiktokAdsCampaignBudgetUpdate", "marketing.tiktokAds.campaignBudget.update"],
  ["marketingTiktokAdsCampaignsCreate", "marketing.tiktokAds.campaigns.create"],
  ["marketingTiktokAdsCampaignsGet", "marketing.tiktokAds.campaigns.get"],
  ["marketingTiktokAdsCampaignsList", "marketing.tiktokAds.campaigns.list"],
  ["marketingTiktokAdsCampaignsUpdate", "marketing.tiktokAds.campaigns.update"],
  ["marketingTiktokAdsConnectionStatusGet", "marketing.tiktokAds.connection.status.get"],
  ["marketingTiktokAdsConversionsBackfillRunsCreate", "marketing.tiktokAds.conversions.backfillRuns.create"],
  ["marketingTiktokAdsConversionsBackfillStatusGet", "marketing.tiktokAds.conversions.backfillStatus.get"],
  ["marketingTiktokAdsConversionsTestEventsCreate", "marketing.tiktokAds.conversions.testEvents.create"],
  ["marketingTiktokAdsCreativeSignalsList", "marketing.tiktokAds.creativeSignals.list"],
  ["marketingTiktokAdsIdentitiesList", "marketing.tiktokAds.identities.list"],
  ["marketingTiktokAdsLeadFormsList", "marketing.tiktokAds.leadForms.list"],
  ["marketingTiktokAdsLeadImportsCreate", "marketing.tiktokAds.leadImports.create"],
  ["marketingTiktokAdsLookalikesCreate", "marketing.tiktokAds.lookalikes.create"],
  ["marketingTiktokAdsMusicList", "marketing.tiktokAds.music.list"],
  ["marketingTiktokAdsPerformanceGet", "marketing.tiktokAds.performance.get"],
  ["marketingTiktokAdsPixelsList", "marketing.tiktokAds.pixels.list"],
  ["marketingTiktokAdsResourceDelete", "marketing.tiktokAds.resource.delete"],
  ["marketingTiktokAdsResourceStatusUpdate", "marketing.tiktokAds.resourceStatus.update"],
  ["marketingTiktokAdsSegmentAudiencesCreate", "marketing.tiktokAds.segmentAudiences.create"],
  ["marketingTiktokAdsSparkPostAuthorizationsCreate", "marketing.tiktokAds.sparkPostAuthorizations.create"],
  ["marketingTiktokAdsSparkPostsList", "marketing.tiktokAds.sparkPosts.list"],
  ["marketingTiktokAdsTargetingInterestsList", "marketing.tiktokAds.targeting.interests.list"],
  ["marketingTiktokAdsTargetingLanguagesList", "marketing.tiktokAds.targeting.languages.list"],
  ["marketingTiktokAdsTargetingLocationsList", "marketing.tiktokAds.targeting.locations.list"],
];

export function createMarketingModuleClient(invoker: OperationInvoker): MarketingModuleClient {
  return {
    adsClickTaggingApplicationsCreate(input, options) {
      return invoker.invokeOperation("marketing.ads.clickTaggingApplications.create", input, options) as Promise<MarketingContractMap["marketing.ads.clickTaggingApplications.create"]['output']>;
    },
    adsClickTaggingProposalGet(input = {}, options) {
      return invoker.invokeOperation("marketing.ads.clickTaggingProposal.get", input, options) as Promise<MarketingContractMap["marketing.ads.clickTaggingProposal.get"]['output']>;
    },
    adsCreativeGet(input, options) {
      return invoker.invokeOperation("marketing.ads.creative.get", input, options) as Promise<MarketingContractMap["marketing.ads.creative.get"]['output']>;
    },
    adsFinalUrlApplicationsCreate(input, options) {
      return invoker.invokeOperation("marketing.ads.finalUrlApplications.create", input, options) as Promise<MarketingContractMap["marketing.ads.finalUrlApplications.create"]['output']>;
    },
    adsFinalUrlProposalGet(input, options) {
      return invoker.invokeOperation("marketing.ads.finalUrlProposal.get", input, options) as Promise<MarketingContractMap["marketing.ads.finalUrlProposal.get"]['output']>;
    },
    adsRecommendationApplicationsCreate(input, options) {
      return invoker.invokeOperation("marketing.ads.recommendationApplications.create", input, options) as Promise<MarketingContractMap["marketing.ads.recommendationApplications.create"]['output']>;
    },
    adsRecommendationCoverageGet(input, options) {
      return invoker.invokeOperation("marketing.ads.recommendationCoverage.get", input, options) as Promise<MarketingContractMap["marketing.ads.recommendationCoverage.get"]['output']>;
    },
    adsRecommendationsList(input, options) {
      return invoker.invokeOperation("marketing.ads.recommendations.list", input, options) as Promise<MarketingContractMap["marketing.ads.recommendations.list"]['output']>;
    },
    attributionAdOutcomesList(input, options) {
      return invoker.invokeOperation("marketing.attribution.adOutcomes.list", input, options) as Promise<MarketingContractMap["marketing.attribution.adOutcomes.list"]['output']>;
    },
    attributionAdsCrmReconciliationGet(input, options) {
      return invoker.invokeOperation("marketing.attribution.adsCrmReconciliation.get", input, options) as Promise<MarketingContractMap["marketing.attribution.adsCrmReconciliation.get"]['output']>;
    },
    businessContextGet(input = {}, options) {
      return invoker.invokeOperation("marketing.businessContext.get", input, options) as Promise<MarketingContractMap["marketing.businessContext.get"]['output']>;
    },
    businessContextUpdate(input = {}, options) {
      return invoker.invokeOperation("marketing.businessContext.update", input, options) as Promise<MarketingContractMap["marketing.businessContext.update"]['output']>;
    },
    businessContextWebsiteDraftCreate(input = {}, options) {
      return invoker.invokeOperation("marketing.businessContext.websiteDraft.create", input, options) as Promise<MarketingContractMap["marketing.businessContext.websiteDraft.create"]['output']>;
    },
    experimentsCreate(input, options) {
      return invoker.invokeOperation("marketing.experiments.create", input, options) as Promise<MarketingContractMap["marketing.experiments.create"]['output']>;
    },
    experimentsGet(input, options) {
      return invoker.invokeOperation("marketing.experiments.get", input, options) as Promise<MarketingContractMap["marketing.experiments.get"]['output']>;
    },
    experimentsList(input = {}, options) {
      return invoker.invokeOperation("marketing.experiments.list", input, options) as Promise<MarketingContractMap["marketing.experiments.list"]['output']>;
    },
    experimentsUpdate(input, options) {
      return invoker.invokeOperation("marketing.experiments.update", input, options) as Promise<MarketingContractMap["marketing.experiments.update"]['output']>;
    },
    googleAdsAccountsList(input = {}, options) {
      return invoker.invokeOperation("marketing.googleAds.accounts.list", input, options) as Promise<MarketingContractMap["marketing.googleAds.accounts.list"]['output']>;
    },
    googleAdsAdGroupsCreate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.adGroups.create", input, options) as Promise<MarketingContractMap["marketing.googleAds.adGroups.create"]['output']>;
    },
    googleAdsAdGroupsList(input, options) {
      return invoker.invokeOperation("marketing.googleAds.adGroups.list", input, options) as Promise<MarketingContractMap["marketing.googleAds.adGroups.list"]['output']>;
    },
    googleAdsAdsGet(input, options) {
      return invoker.invokeOperation("marketing.googleAds.ads.get", input, options) as Promise<MarketingContractMap["marketing.googleAds.ads.get"]['output']>;
    },
    googleAdsAdsList(input, options) {
      return invoker.invokeOperation("marketing.googleAds.ads.list", input, options) as Promise<MarketingContractMap["marketing.googleAds.ads.list"]['output']>;
    },
    googleAdsBidAdjustmentsUpdate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.bidAdjustments.update", input, options) as Promise<MarketingContractMap["marketing.googleAds.bidAdjustments.update"]['output']>;
    },
    googleAdsCampaignBiddingTargetUpdate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.campaignBiddingTarget.update", input, options) as Promise<MarketingContractMap["marketing.googleAds.campaignBiddingTarget.update"]['output']>;
    },
    googleAdsCampaignBudgetUpdate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.campaignBudget.update", input, options) as Promise<MarketingContractMap["marketing.googleAds.campaignBudget.update"]['output']>;
    },
    googleAdsCampaignsCreate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.campaigns.create", input, options) as Promise<MarketingContractMap["marketing.googleAds.campaigns.create"]['output']>;
    },
    googleAdsCampaignsList(input, options) {
      return invoker.invokeOperation("marketing.googleAds.campaigns.list", input, options) as Promise<MarketingContractMap["marketing.googleAds.campaigns.list"]['output']>;
    },
    googleAdsConnectionStatusGet(input = {}, options) {
      return invoker.invokeOperation("marketing.googleAds.connection.status.get", input, options) as Promise<MarketingContractMap["marketing.googleAds.connection.status.get"]['output']>;
    },
    googleAdsDiagnosisGet(input, options) {
      return invoker.invokeOperation("marketing.googleAds.diagnosis.get", input, options) as Promise<MarketingContractMap["marketing.googleAds.diagnosis.get"]['output']>;
    },
    googleAdsKeywordsCreate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.keywords.create", input, options) as Promise<MarketingContractMap["marketing.googleAds.keywords.create"]['output']>;
    },
    googleAdsKeywordsList(input, options) {
      return invoker.invokeOperation("marketing.googleAds.keywords.list", input, options) as Promise<MarketingContractMap["marketing.googleAds.keywords.list"]['output']>;
    },
    googleAdsNegativeKeywordsCreate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.negativeKeywords.create", input, options) as Promise<MarketingContractMap["marketing.googleAds.negativeKeywords.create"]['output']>;
    },
    googleAdsNegativeKeywordsDelete(input, options) {
      return invoker.invokeOperation("marketing.googleAds.negativeKeywords.delete", input, options) as Promise<MarketingContractMap["marketing.googleAds.negativeKeywords.delete"]['output']>;
    },
    googleAdsPerformanceGet(input, options) {
      return invoker.invokeOperation("marketing.googleAds.performance.get", input, options) as Promise<MarketingContractMap["marketing.googleAds.performance.get"]['output']>;
    },
    googleAdsResourceStatusUpdate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.resourceStatus.update", input, options) as Promise<MarketingContractMap["marketing.googleAds.resourceStatus.update"]['output']>;
    },
    googleAdsResponsiveSearchAdsCreate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.responsiveSearchAds.create", input, options) as Promise<MarketingContractMap["marketing.googleAds.responsiveSearchAds.create"]['output']>;
    },
    googleAdsResponsiveSearchAdsUpdate(input, options) {
      return invoker.invokeOperation("marketing.googleAds.responsiveSearchAds.update", input, options) as Promise<MarketingContractMap["marketing.googleAds.responsiveSearchAds.update"]['output']>;
    },
    googleAdsSearchTermsList(input, options) {
      return invoker.invokeOperation("marketing.googleAds.searchTerms.list", input, options) as Promise<MarketingContractMap["marketing.googleAds.searchTerms.list"]['output']>;
    },
    metaAdsAccountsList(input = {}, options) {
      return invoker.invokeOperation("marketing.metaAds.accounts.list", input, options) as Promise<MarketingContractMap["marketing.metaAds.accounts.list"]['output']>;
    },
    metaAdsAdsCreate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.ads.create", input, options) as Promise<MarketingContractMap["marketing.metaAds.ads.create"]['output']>;
    },
    metaAdsAdsGet(input, options) {
      return invoker.invokeOperation("marketing.metaAds.ads.get", input, options) as Promise<MarketingContractMap["marketing.metaAds.ads.get"]['output']>;
    },
    metaAdsAdsList(input, options) {
      return invoker.invokeOperation("marketing.metaAds.ads.list", input, options) as Promise<MarketingContractMap["marketing.metaAds.ads.list"]['output']>;
    },
    metaAdsAdsUpdate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.ads.update", input, options) as Promise<MarketingContractMap["marketing.metaAds.ads.update"]['output']>;
    },
    metaAdsAdSetBidUpdate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.adSetBid.update", input, options) as Promise<MarketingContractMap["marketing.metaAds.adSetBid.update"]['output']>;
    },
    metaAdsAdSetBudgetUpdate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.adSetBudget.update", input, options) as Promise<MarketingContractMap["marketing.metaAds.adSetBudget.update"]['output']>;
    },
    metaAdsAdSetsCreate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.adSets.create", input, options) as Promise<MarketingContractMap["marketing.metaAds.adSets.create"]['output']>;
    },
    metaAdsAdSetsList(input, options) {
      return invoker.invokeOperation("marketing.metaAds.adSets.list", input, options) as Promise<MarketingContractMap["marketing.metaAds.adSets.list"]['output']>;
    },
    metaAdsAdSetsUpdate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.adSets.update", input, options) as Promise<MarketingContractMap["marketing.metaAds.adSets.update"]['output']>;
    },
    metaAdsAssetsCreate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.assets.create", input, options) as Promise<MarketingContractMap["marketing.metaAds.assets.create"]['output']>;
    },
    metaAdsCampaignsCreate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.campaigns.create", input, options) as Promise<MarketingContractMap["marketing.metaAds.campaigns.create"]['output']>;
    },
    metaAdsCampaignsList(input, options) {
      return invoker.invokeOperation("marketing.metaAds.campaigns.list", input, options) as Promise<MarketingContractMap["marketing.metaAds.campaigns.list"]['output']>;
    },
    metaAdsConnectionStatusGet(input = {}, options) {
      return invoker.invokeOperation("marketing.metaAds.connection.status.get", input, options) as Promise<MarketingContractMap["marketing.metaAds.connection.status.get"]['output']>;
    },
    metaAdsConversionsBackfillRunsCreate(input = {}, options) {
      return invoker.invokeOperation("marketing.metaAds.conversions.backfillRuns.create", input, options) as Promise<MarketingContractMap["marketing.metaAds.conversions.backfillRuns.create"]['output']>;
    },
    metaAdsConversionsBackfillStatusGet(input = {}, options) {
      return invoker.invokeOperation("marketing.metaAds.conversions.backfillStatus.get", input, options) as Promise<MarketingContractMap["marketing.metaAds.conversions.backfillStatus.get"]['output']>;
    },
    metaAdsConversionSettingsGet(input = {}, options) {
      return invoker.invokeOperation("marketing.metaAds.conversionSettings.get", input, options) as Promise<MarketingContractMap["marketing.metaAds.conversionSettings.get"]['output']>;
    },
    metaAdsConversionSettingsUpdate(input = {}, options) {
      return invoker.invokeOperation("marketing.metaAds.conversionSettings.update", input, options) as Promise<MarketingContractMap["marketing.metaAds.conversionSettings.update"]['output']>;
    },
    metaAdsConversionTrackingStatusGet(input = {}, options) {
      return invoker.invokeOperation("marketing.metaAds.conversionTracking.status.get", input, options) as Promise<MarketingContractMap["marketing.metaAds.conversionTracking.status.get"]['output']>;
    },
    metaAdsCreativesCreate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.creatives.create", input, options) as Promise<MarketingContractMap["marketing.metaAds.creatives.create"]['output']>;
    },
    metaAdsCreativeSignalsList(input, options) {
      return invoker.invokeOperation("marketing.metaAds.creativeSignals.list", input, options) as Promise<MarketingContractMap["marketing.metaAds.creativeSignals.list"]['output']>;
    },
    metaAdsPagesList(input = {}, options) {
      return invoker.invokeOperation("marketing.metaAds.pages.list", input, options) as Promise<MarketingContractMap["marketing.metaAds.pages.list"]['output']>;
    },
    metaAdsPerformanceGet(input, options) {
      return invoker.invokeOperation("marketing.metaAds.performance.get", input, options) as Promise<MarketingContractMap["marketing.metaAds.performance.get"]['output']>;
    },
    metaAdsPixelsList(input = {}, options) {
      return invoker.invokeOperation("marketing.metaAds.pixels.list", input, options) as Promise<MarketingContractMap["marketing.metaAds.pixels.list"]['output']>;
    },
    metaAdsResourceStatusUpdate(input, options) {
      return invoker.invokeOperation("marketing.metaAds.resourceStatus.update", input, options) as Promise<MarketingContractMap["marketing.metaAds.resourceStatus.update"]['output']>;
    },
    openaiAdsAdGroupsCreate(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.adGroups.create", input, options) as Promise<MarketingContractMap["marketing.openaiAds.adGroups.create"]['output']>;
    },
    openaiAdsAdGroupsGet(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.adGroups.get", input, options) as Promise<MarketingContractMap["marketing.openaiAds.adGroups.get"]['output']>;
    },
    openaiAdsAdGroupsList(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.adGroups.list", input, options) as Promise<MarketingContractMap["marketing.openaiAds.adGroups.list"]['output']>;
    },
    openaiAdsAdGroupsUpdate(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.adGroups.update", input, options) as Promise<MarketingContractMap["marketing.openaiAds.adGroups.update"]['output']>;
    },
    openaiAdsAdsCreate(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.ads.create", input, options) as Promise<MarketingContractMap["marketing.openaiAds.ads.create"]['output']>;
    },
    openaiAdsAdsGet(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.ads.get", input, options) as Promise<MarketingContractMap["marketing.openaiAds.ads.get"]['output']>;
    },
    openaiAdsAdsList(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.ads.list", input, options) as Promise<MarketingContractMap["marketing.openaiAds.ads.list"]['output']>;
    },
    openaiAdsAdsPreviewGet(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.ads.preview.get", input, options) as Promise<MarketingContractMap["marketing.openaiAds.ads.preview.get"]['output']>;
    },
    openaiAdsAdsUpdate(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.ads.update", input, options) as Promise<MarketingContractMap["marketing.openaiAds.ads.update"]['output']>;
    },
    openaiAdsCampaignsCreate(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.campaigns.create", input, options) as Promise<MarketingContractMap["marketing.openaiAds.campaigns.create"]['output']>;
    },
    openaiAdsCampaignsGet(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.campaigns.get", input, options) as Promise<MarketingContractMap["marketing.openaiAds.campaigns.get"]['output']>;
    },
    openaiAdsCampaignsList(input = {}, options) {
      return invoker.invokeOperation("marketing.openaiAds.campaigns.list", input, options) as Promise<MarketingContractMap["marketing.openaiAds.campaigns.list"]['output']>;
    },
    openaiAdsCampaignsUpdate(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.campaigns.update", input, options) as Promise<MarketingContractMap["marketing.openaiAds.campaigns.update"]['output']>;
    },
    openaiAdsConnectionGet(input = {}, options) {
      return invoker.invokeOperation("marketing.openaiAds.connection.get", input, options) as Promise<MarketingContractMap["marketing.openaiAds.connection.get"]['output']>;
    },
    openaiAdsConversionsRetriesCreate(input = {}, options) {
      return invoker.invokeOperation("marketing.openaiAds.conversions.retries.create", input, options) as Promise<MarketingContractMap["marketing.openaiAds.conversions.retries.create"]['output']>;
    },
    openaiAdsConversionsTestEventsCreate(input = {}, options) {
      return invoker.invokeOperation("marketing.openaiAds.conversions.testEvents.create", input, options) as Promise<MarketingContractMap["marketing.openaiAds.conversions.testEvents.create"]['output']>;
    },
    openaiAdsImagesCreate(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.images.create", input, options) as Promise<MarketingContractMap["marketing.openaiAds.images.create"]['output']>;
    },
    openaiAdsInsightsList(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.insights.list", input, options) as Promise<MarketingContractMap["marketing.openaiAds.insights.list"]['output']>;
    },
    openaiAdsPerformanceGet(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.performance.get", input, options) as Promise<MarketingContractMap["marketing.openaiAds.performance.get"]['output']>;
    },
    openaiAdsResourceStatusUpdate(input, options) {
      return invoker.invokeOperation("marketing.openaiAds.resourceStatus.update", input, options) as Promise<MarketingContractMap["marketing.openaiAds.resourceStatus.update"]['output']>;
    },
    performanceHistoryGet(input = {}, options) {
      return invoker.invokeOperation("marketing.performance.history.get", input, options) as Promise<MarketingContractMap["marketing.performance.history.get"]['output']>;
    },
    targetsCreate(input, options) {
      return invoker.invokeOperation("marketing.targets.create", input, options) as Promise<MarketingContractMap["marketing.targets.create"]['output']>;
    },
    targetsDelete(input, options) {
      return invoker.invokeOperation("marketing.targets.delete", input, options) as Promise<MarketingContractMap["marketing.targets.delete"]['output']>;
    },
    targetsGet(input, options) {
      return invoker.invokeOperation("marketing.targets.get", input, options) as Promise<MarketingContractMap["marketing.targets.get"]['output']>;
    },
    targetsList(input = {}, options) {
      return invoker.invokeOperation("marketing.targets.list", input, options) as Promise<MarketingContractMap["marketing.targets.list"]['output']>;
    },
    targetsUpdate(input, options) {
      return invoker.invokeOperation("marketing.targets.update", input, options) as Promise<MarketingContractMap["marketing.targets.update"]['output']>;
    },
    tiktokAdsAccountsList(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.accounts.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.accounts.list"]['output']>;
    },
    tiktokAdsAdGroupBidUpdate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.adGroupBid.update", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.adGroupBid.update"]['output']>;
    },
    tiktokAdsAdGroupBudgetUpdate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.adGroupBudget.update", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.adGroupBudget.update"]['output']>;
    },
    tiktokAdsAdGroupsCreate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.adGroups.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.adGroups.create"]['output']>;
    },
    tiktokAdsAdGroupsGet(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.adGroups.get", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.adGroups.get"]['output']>;
    },
    tiktokAdsAdGroupsList(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.adGroups.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.adGroups.list"]['output']>;
    },
    tiktokAdsAdGroupsUpdate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.adGroups.update", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.adGroups.update"]['output']>;
    },
    tiktokAdsAdsCreate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.ads.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.ads.create"]['output']>;
    },
    tiktokAdsAdsGet(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.ads.get", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.ads.get"]['output']>;
    },
    tiktokAdsAdsList(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.ads.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.ads.list"]['output']>;
    },
    tiktokAdsAdsUpdate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.ads.update", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.ads.update"]['output']>;
    },
    tiktokAdsAssetsCreate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.assets.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.assets.create"]['output']>;
    },
    tiktokAdsAudiencesList(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.audiences.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.audiences.list"]['output']>;
    },
    tiktokAdsCampaignBudgetUpdate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.campaignBudget.update", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.campaignBudget.update"]['output']>;
    },
    tiktokAdsCampaignsCreate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.campaigns.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.campaigns.create"]['output']>;
    },
    tiktokAdsCampaignsGet(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.campaigns.get", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.campaigns.get"]['output']>;
    },
    tiktokAdsCampaignsList(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.campaigns.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.campaigns.list"]['output']>;
    },
    tiktokAdsCampaignsUpdate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.campaigns.update", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.campaigns.update"]['output']>;
    },
    tiktokAdsConnectionStatusGet(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.connection.status.get", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.connection.status.get"]['output']>;
    },
    tiktokAdsConversionsBackfillRunsCreate(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.conversions.backfillRuns.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.conversions.backfillRuns.create"]['output']>;
    },
    tiktokAdsConversionsBackfillStatusGet(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.conversions.backfillStatus.get", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.conversions.backfillStatus.get"]['output']>;
    },
    tiktokAdsConversionsTestEventsCreate(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.conversions.testEvents.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.conversions.testEvents.create"]['output']>;
    },
    tiktokAdsCreativeSignalsList(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.creativeSignals.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.creativeSignals.list"]['output']>;
    },
    tiktokAdsIdentitiesList(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.identities.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.identities.list"]['output']>;
    },
    tiktokAdsLeadFormsList(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.leadForms.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.leadForms.list"]['output']>;
    },
    tiktokAdsLeadImportsCreate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.leadImports.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.leadImports.create"]['output']>;
    },
    tiktokAdsLookalikesCreate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.lookalikes.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.lookalikes.create"]['output']>;
    },
    tiktokAdsMusicList(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.music.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.music.list"]['output']>;
    },
    tiktokAdsPerformanceGet(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.performance.get", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.performance.get"]['output']>;
    },
    tiktokAdsPixelsList(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.pixels.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.pixels.list"]['output']>;
    },
    tiktokAdsResourceDelete(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.resource.delete", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.resource.delete"]['output']>;
    },
    tiktokAdsResourceStatusUpdate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.resourceStatus.update", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.resourceStatus.update"]['output']>;
    },
    tiktokAdsSegmentAudiencesCreate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.segmentAudiences.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.segmentAudiences.create"]['output']>;
    },
    tiktokAdsSparkPostAuthorizationsCreate(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.sparkPostAuthorizations.create", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.sparkPostAuthorizations.create"]['output']>;
    },
    tiktokAdsSparkPostsList(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.sparkPosts.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.sparkPosts.list"]['output']>;
    },
    tiktokAdsTargetingInterestsList(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.targeting.interests.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.targeting.interests.list"]['output']>;
    },
    tiktokAdsTargetingLanguagesList(input = {}, options) {
      return invoker.invokeOperation("marketing.tiktokAds.targeting.languages.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.targeting.languages.list"]['output']>;
    },
    tiktokAdsTargetingLocationsList(input, options) {
      return invoker.invokeOperation("marketing.tiktokAds.targeting.locations.list", input, options) as Promise<MarketingContractMap["marketing.tiktokAds.targeting.locations.list"]['output']>;
    },
  };
}
