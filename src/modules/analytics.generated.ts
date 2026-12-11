// Generated from the public operation registry and committed contract snapshots by
// scripts/generate-public-api-client.ts. Do not hand-edit this file.

import type { ApiUserId, ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import { declaredErrors } from '../error-templates.generated.js';
import type { ApiOperationError, AnalyticsAcquisitionBreakdownGetOutputMetrics, AnalyticsAcquisitionBreakdownGetOutputWindow, AnalyticsAcquisitionSummaryGetOutputCurrent, AnalyticsDashboardsGetOutputInsight, AnalyticsDashboardsGetOutputQuery, AnalyticsDashboardsGetOutputQuery2, AnalyticsDashboardsGetOutputQuery3, AnalyticsDashboardsGetOutputQuery4, AnalyticsDeploymentsListOutputWebVitals, AnalyticsEventsTrendsGetOutputSeries, AnalyticsExperimentsAllocationUpdateOutputConfig, AnalyticsExperimentsAllocationUpdateOutputProposal, AnalyticsExperimentsCreateInputConfig, AnalyticsExperimentsCreateInputTargeting, AnalyticsExperimentsListOutputItems, AnalyticsExperimentsWinnersPublishOutput, AnalyticsGoalsCreateOutput, AnalyticsInsightsAlertsCreateOutput, AnalyticsInsightsRunOutputResult, AnalyticsInsightsRunOutputResult2, AnalyticsInsightsSubscriptionsCreateOutput, AnalyticsPropertiesCreateOutput, AnalyticsReportResultsGetOutputDefinition, AnalyticsReportsCreateInputDefinition, AnalyticsReportsScheduleGetOutputSchedule, AnalyticsSegmentsCreateInputFilters, AnalyticsSegmentsCreateOutputFilters, AnalyticsVideosSummaryGetOutputCurrent, AnalyticsWebVitalsAlertsCreateOutput } from '../shared-types.generated.js';

export type AnalyticsContractMap = {
  "analytics.acquisition.breakdown.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; groupBy?: ("channel") | ("location") | ("webinar") | ("landing_page") | undefined; channel?: string | undefined; campaign?: string | undefined; state?: string | undefined; city?: string | undefined; webinar?: string | undefined; };
    output: { id: "breakdown"; currency: string; window: AnalyticsAcquisitionBreakdownGetOutputWindow; groupBy: ("channel") | ("location") | ("webinar") | ("landing_page"); rows: Array<{ key: string; label: (string) | (null); metrics: AnalyticsAcquisitionBreakdownGetOutputMetrics; website: ({ currency: string; visitors: number; sessions: number; landingConversionRate: (number) | (null); costPerVisitorCents: (number) | (null); }) | (null); kind: ("paid_channel") | ("channel") | ("state") | ("webinar") | ("landing_page"); subRows: Array<{ key: string; label: (string) | (null); metrics: AnalyticsAcquisitionBreakdownGetOutputMetrics; website: ({ currency: string; visitors: number; sessions: number; landingConversionRate: (number) | (null); costPerVisitorCents: (number) | (null); }) | (null); kind: ("campaign") | ("city"); }>; }>; totals: AnalyticsAcquisitionBreakdownGetOutputMetrics; funnel: { steps: Array<{ stage: ("lead") | ("appointment_scheduled") | ("appointment_attended") | ("contract_sent") | ("contract_signed") | ("paid"); count: number; conversionFromPreviousPercent: (number) | (null); overallConversionPercent: (number) | (null); dropOffCount: number; }>; weakestStage: (("lead") | ("appointment_scheduled") | ("appointment_attended") | ("contract_sent") | ("contract_signed") | ("paid")) | (null); }; previousTotals: AnalyticsAcquisitionBreakdownGetOutputMetrics; spendAttributed: boolean; websiteTotals: ({ currency: string; visitors: number; sessions: number; landingConversionRate: (number) | (null); costPerVisitorCents: (number) | (null); }) | (null); anomalies: Array<{ metric: ("cost_per_lead") | ("no_show_rate"); scope: { kind: ("channel") | ("campaign"); channel: string; campaign: (string) | (null); label: (string) | (null); }; current: number; previous: number; changePercent: number; thresholdPercent: number; direction: ("increase") | ("decrease"); }>; excludedAdSpend: Array<{ provider: ("google_ads") | ("meta_ads") | ("tiktok_ads") | ("openai_ads"); currency: (string) | (null); spendCents: number; }>; adDataUnavailable: boolean; capabilities: { canListClients: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.acquisition.summary.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; };
    output: { id: "summary"; currency: string; window: AnalyticsAcquisitionBreakdownGetOutputWindow; kpis: { current: AnalyticsAcquisitionSummaryGetOutputCurrent; previous: AnalyticsAcquisitionSummaryGetOutputCurrent; }; trend: Array<{ entryDate: string; currency: string; collectedRevenueCents: number; trackedRevenueCents: number; signedRevenueCents: number; adSpendCents: number; leads: number; customers: number; roas: (number) | (null); costPerLeadCents: (number) | (null); costPerCustomerCents: (number) | (null); }>; connections: { google: boolean; meta: boolean; tiktok: boolean; openai: boolean; }; excludedAdSpend: Array<{ provider: ("google_ads") | ("meta_ads") | ("tiktok_ads") | ("openai_ads"); currency: (string) | (null); spendCents: number; }>; adDataUnavailable: boolean; capabilities: { canListClients: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.benchmarks.get": {
    input: { niche?: string | undefined; stages?: Array<("landing_conversion") | ("booking_rate") | ("show_rate") | ("close_rate") | ("payment_rate")> | undefined; };
    output: ({ id: "benchmarks"; available: true; niche: string; period: string; cells: Array<{ kind: ("stage") | ("experiment"); stage: (("landing_conversion") | ("booking_rate") | ("show_rate") | ("close_rate") | ("payment_rate")) | (null); surface: (("website") | ("form") | ("meeting") | ("checkout") | ("contract") | ("chatbot")) | (null); changeType: (string) | (null); metric: ("stage_rate") | ("experiment_win_rate"); medianPercent: number; p25Percent: number; p75Percent: number; nAccounts: number; }>; }) | ({ id: "benchmarks"; available: false; reason: ("pooling_disabled") | ("niche_unknown") | ("no_published_cells"); });
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.capabilities.get": {
    input: { propertyId?: string | undefined; };
    output: { id: "capabilities"; canManage: boolean; experimentsIncluded: boolean; canRunExperiments: boolean; replay: ({ siteEnabled: boolean; platformEnabled: boolean; reason: (("site_disabled") | ("platform_disabled")) | (null); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND")>;
  };
  "analytics.cohorts.clients.list": {
    input: { startAt: string; endAt: string; source?: string | undefined; createdByUserId?: string | undefined; channel?: string | undefined; campaign?: string | undefined; state?: string | undefined; city?: string | undefined; webinar?: string | undefined; granularity?: ("week") | ("month") | undefined; grouping?: ("creation_month") | ("source") | undefined; cohortKey: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; displayName: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.cohorts.get": {
    input: { startAt: string; endAt: string; source?: string | undefined; createdByUserId?: string | undefined; channel?: string | undefined; campaign?: string | undefined; state?: string | undefined; city?: string | undefined; webinar?: string | undefined; granularity?: ("week") | ("month") | undefined; grouping?: ("creation_month") | ("source") | undefined; };
    output: { id: string; granularity: ("week") | ("month"); grouping: ("creation_month") | ("source"); periods: Array<{ key: string; }>; cohorts: Array<{ key: string; size: number; cells: Array<{ periodKey: string; clientCount: number; paidClientCount: number; conversionPercent: number; revenueCents: number; currency: string; stageCounts: Record<"lead" | "contact_attempt" | "appointment_scheduled" | "appointment_attended" | "contract_sent" | "contract_viewed" | "contract_signed" | "paid", number>; }>; }>; capabilities: { canView: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.crawlers.list": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; limit?: number | undefined; cursor?: string | undefined; path?: string | undefined; };
    output: { items: Array<{ path: string; fetches: number; lastFetchAt: string; families: Array<{ family: string; fetches: number; verifiedFetches: number; lastFetchAt: string; lastStatusCode: number; }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "analytics.crm.influencedRevenue.get": {
    input: { startAt?: string | undefined; endAt?: string | undefined; lookbackDays?: number | undefined; };
    output: { id: string; currency: string; reps: Array<{ userId: ApiUserId; displayName: (string) | (null); influencedRevenueCents: number; currency: string; paymentsTouchedCount: number; touchCounts: { calls: number; messages: number; followUps: number; meetings: number; manual: number; }; }>; unattributed: { revenueCents: number; currency: string; paymentCount: number; }; totalRecognizedRevenueCents: number; lookbackDays: number; capabilities: { canView: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.crm.influencedRevenue.payments.list": {
    input: { startAt?: string | undefined; endAt?: string | undefined; lookbackDays?: number | undefined; userId: ApiUserId; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ paymentId: string; clientId: (ApiClientId) | (null); clientDisplayName: (string) | (null); occurredAt: string; grossCents: number; repShareCents: number; currency: string; touches: Array<{ type: ("call") | ("message") | ("follow_up") | ("meeting") | ("manual"); occurredAt: string; sourceId: string; manualLogged: boolean; }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.crm.userActivity.get": {
    input: { startAt?: string | undefined; endAt?: string | undefined; };
    output: { id: string; users: Array<{ userId: ApiUserId; firstName: (string) | (null); lastName: (string) | (null); email: (string) | (null); role: ("owner") | ("admin") | ("sales") | ("billing"); stats: { createdClients: number; notes: number; followUps: number; meetings: number; contracts: number; calls: number; files: number; }; }>; capabilities: { canView: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.dashboards.create": {
    input: { propertyId: string; name: string; description?: string | undefined; items?: Array<{ insightId: string; size?: ("small") | ("medium") | ("large") | undefined; }> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; name: string; description: string; items: Array<{ insightId: string; position: number; size: ("small") | ("medium") | ("large"); }>; createdAt: string; updatedAt: string; archivedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_DASHBOARD_DEFINITION_INVALID") | ("ANALYTICS_INSIGHT_NOT_FOUND") | ("ANALYTICS_INSIGHT_ARCHIVED")>;
  };
  "analytics.dashboards.delete": {
    input: { dashboardId: string; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; name: string; description: string; items: Array<{ insightId: string; position: number; size: ("small") | ("medium") | ("large"); }>; createdAt: string; updatedAt: string; archivedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_DASHBOARD_NOT_FOUND")>;
  };
  "analytics.dashboards.get": {
    input: { dashboardId: string; };
    output: { id: string; propertyId: string; name: string; description: string; createdAt: string; updatedAt: string; archivedAt: (string) | (null); capabilities: { canManage: boolean; }; items: Array<{ position: number; size: ("small") | ("medium") | ("large"); insight: AnalyticsDashboardsGetOutputInsight; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_DASHBOARD_NOT_FOUND")>;
  };
  "analytics.dashboards.list": {
    input: { propertyId: string; includeArchived?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; propertyId: string; name: string; description: string; items: Array<{ insightId: string; position: number; size: ("small") | ("medium") | ("large"); }>; createdAt: string; updatedAt: string; archivedAt: (string) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "analytics.dashboards.update": {
    input: { dashboardId: string; name?: string | undefined; description?: string | undefined; items?: Array<{ insightId: string; size?: ("small") | ("medium") | ("large") | undefined; }> | undefined; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; name: string; description: string; items: Array<{ insightId: string; position: number; size: ("small") | ("medium") | ("large"); }>; createdAt: string; updatedAt: string; archivedAt: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_DASHBOARD_NOT_FOUND") | ("ANALYTICS_DASHBOARD_ARCHIVED") | ("ANALYTICS_DASHBOARD_DEFINITION_INVALID") | ("ANALYTICS_INSIGHT_NOT_FOUND") | ("ANALYTICS_INSIGHT_ARCHIVED")>;
  };
  "analytics.data.delete": {
    input: { scope: ({ kind: "visitor"; visitorId: string; propertyId?: string | undefined; }) | ({ kind: "contact"; contactId: string; propertyId?: string | undefined; }) | ({ kind: "site"; propertyId: string; }) | ({ kind: "account"; }); } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.data.export": {
    input: { propertyId?: string | undefined; contactId?: string | undefined; startAt?: string | undefined; endAt?: string | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { events: Array<{ propertyId: string; occurredAt: string; name: string; path: string; route: string; referrerHost: string; visitorId: string; visitVisitorId: string; sessionId: string; experimentKey: string; variant: string; contactId: (string) | (null); valueCents: (number) | (null); currency: string; eventId: string; deploymentId: string; utmSource: string; utmMedium: string; utmCampaign: string; utmTerm: string; utmContent: string; clickId: string; clickIdKind: string; deviceClass: string; country: string; browser: string; os: string; properties: Record<string, string>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("INVALID_CURSOR") | ("ANALYTICS_EXPORT_CURSOR_INVALID") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.deployments.list": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; goalId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; commitSha: string; commitMessage: (string) | (null); branch: string; deployedAt: string; before: { startAt: string; endAt: string; visitors: number; converters: (number) | (null); conversionRate: (number) | (null); webVitals: AnalyticsDeploymentsListOutputWebVitals; }; after: ({ startAt: string; endAt: string; visitors: number; converters: (number) | (null); conversionRate: (number) | (null); webVitals: AnalyticsDeploymentsListOutputWebVitals; }) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "analytics.events.definitions.list": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ name: string; events: number; firstSeenAt: string; lastSeenAt: string; properties: Array<{ key: string; events: number; examples: Array<string>; }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "analytics.events.list": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; name?: string | undefined; filters?: Array<{ field: string; operator: ("equals") | ("not_equals") | ("contains"); value: string; }> | undefined; cursor?: string | undefined; limit?: number | undefined; };
    output: { items: Array<{ occurredAt: string; eventId: string; name: string; path: string; referrerHost: string; visitorId: string; sessionId: string; utmSource: string; utmMedium: string; utmCampaign: string; deviceClass: string; browser: string; os: string; country: string; properties: Record<string, string>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "analytics.events.trends.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; interval?: ("hour") | ("day") | ("week") | ("month") | undefined; series: Array<{ event: string; math?: ("total") | ("unique_visitors") | ("sum_value_cents") | undefined; filters?: Array<{ property: string; operator: ("eq") | ("neq") | ("contains"); value: string; }> | undefined; }>; breakdown?: string | undefined; segmentId?: string | undefined; propertyId: string; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; };
    output: { id: string; site: { id: string; domain: string; }; window: { timeZone: string; preset: (string) | (null); startDate: string; endDate: string; startAt: string; endAt: string; }; interval: ("hour") | ("day") | ("week") | ("month"); series: Array<AnalyticsEventsTrendsGetOutputSeries>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("ANALYTICS_EVENT_INTERVAL_INVALID") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.experiments.allocation.update": {
    input: { experimentId: string; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; surface: ("website") | ("form") | ("meeting") | ("checkout") | ("contract") | ("chatbot"); surfaceTargetId: (string) | (null); key: string; hypothesis: string; variants: Array<{ key: string; weight: number; content: (Record<string, string>) | (null); config: (AnalyticsExperimentsAllocationUpdateOutputConfig) | (null); deploymentId: (string) | (null); productBindings: Array<{ group: string; productId: string; }>; }>; goalId: string; measureRevenue: boolean; trafficPercent: number; minSamplePerVariant: number; status: ("draft") | ("running") | ("stopped") | ("completed"); startedAt: (string) | (null); stoppedAt: (string) | (null); completedAt: (string) | (null); winnerVariant: (string) | (null); siteId: (string) | (null); variantChangeId: (string) | (null); cleanupChangeId: (string) | (null); allocationMode: ("fixed") | ("optimize"); lastAllocatedAt: (string) | (null); guardrails: Array<{ goalId: string; maxRelativeDrop: number; }>; stopReason: ({ code: "guardrail_breach"; goalId: string; variant: string; probabilityWorse: number; maxRelativeDrop: number; }) | (null); productStopReason: ({ code: "product_unavailable"; productId: string; group: string; unavailability: ("deleted") | ("not_active") | ("no_checkout_link"); detectedAt: string; variant: string; }) | (null); targeting: ({ utmSource: (Array<string>) | (null); utmMedium: (Array<string>) | (null); utmCampaign: (Array<string>) | (null); utmContent: (Array<string>) | (null); clickIdKinds: (Array<("gclid") | ("gbraid") | ("wbraid") | ("fbclid") | ("ttclid") | ("oppref")>) | (null); paidOnly: (boolean) | (null); }) | (null); proposal: (AnalyticsExperimentsAllocationUpdateOutputProposal) | (null); createdBy: (string) | (null); createdAt: string; updatedAt: string; cleanupProposal: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); personalizationGoLive: ({ operation: "analytics.experiments.winners.publish"; args: { experimentId: string; winnerVariant: string; rolloutPercent: number; }; requiredFields: Array<string>; }) | (null); capabilities: { canManage: boolean; }; outcome: ("rebalanced") | ("not_due") | ("stopped") | ("unchanged"); nextAllocationAt: (string) | (null); next: { operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UPGRADE_REQUIRED") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("ANALYTICS_GOAL_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE") | ("ANALYTICS_EXPERIMENT_PUBLISH_FAILED")>;
  };
  "analytics.experiments.complete": {
    input: { experimentId: string; winnerVariant: (string) | (null); cleanupChangeId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; surface: ("website") | ("form") | ("meeting") | ("checkout") | ("contract") | ("chatbot"); surfaceTargetId: (string) | (null); key: string; hypothesis: string; variants: Array<{ key: string; weight: number; content: (Record<string, string>) | (null); config: (AnalyticsExperimentsAllocationUpdateOutputConfig) | (null); deploymentId: (string) | (null); productBindings: Array<{ group: string; productId: string; }>; }>; goalId: string; measureRevenue: boolean; trafficPercent: number; minSamplePerVariant: number; status: ("draft") | ("running") | ("stopped") | ("completed"); startedAt: (string) | (null); stoppedAt: (string) | (null); completedAt: (string) | (null); winnerVariant: (string) | (null); siteId: (string) | (null); variantChangeId: (string) | (null); cleanupChangeId: (string) | (null); allocationMode: ("fixed") | ("optimize"); lastAllocatedAt: (string) | (null); guardrails: Array<{ goalId: string; maxRelativeDrop: number; }>; stopReason: ({ code: "guardrail_breach"; goalId: string; variant: string; probabilityWorse: number; maxRelativeDrop: number; }) | (null); productStopReason: ({ code: "product_unavailable"; productId: string; group: string; unavailability: ("deleted") | ("not_active") | ("no_checkout_link"); detectedAt: string; variant: string; }) | (null); targeting: ({ utmSource: (Array<string>) | (null); utmMedium: (Array<string>) | (null); utmCampaign: (Array<string>) | (null); utmContent: (Array<string>) | (null); clickIdKinds: (Array<("gclid") | ("gbraid") | ("wbraid") | ("fbclid") | ("ttclid") | ("oppref")>) | (null); paidOnly: (boolean) | (null); }) | (null); proposal: (AnalyticsExperimentsAllocationUpdateOutputProposal) | (null); createdBy: (string) | (null); createdAt: string; updatedAt: string; cleanupProposal: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); personalizationGoLive: ({ operation: "analytics.experiments.winners.publish"; args: { experimentId: string; winnerVariant: string; rolloutPercent: number; }; requiredFields: Array<string>; }) | (null); capabilities: { canManage: boolean; }; next: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); mergeFollowUp: ({ operation: "sites.deployments.merge"; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); adsFollowUp: ({ operation: "marketing.ads.finalUrlProposal.get"; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); personalizationFollowUp: ({ operation: "analytics.experiments.winners.publish"; args: { experimentId: string; winnerVariant: string; rolloutPercent: number; }; requiredFields: Array<string>; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_STATUS_CONFLICT") | ("ANALYTICS_EXPERIMENT_PUBLISH_FAILED") | ("ANALYTICS_EXPERIMENT_DEFINITION_INVALID")>;
  };
  "analytics.experiments.create": {
    input: { propertyId: string; surface?: ("website") | ("form") | ("meeting") | ("checkout") | ("contract") | ("chatbot") | undefined; surfaceTargetId?: (string) | (null) | undefined; key: string; hypothesis: string; variants: Array<{ key: string; weight: number; content?: Record<string, string> | undefined; config?: AnalyticsExperimentsCreateInputConfig | undefined; deploymentId?: string | undefined; productBindings?: Array<{ group: string; productId: string; }> | undefined; }>; goalId?: string | undefined; measureRevenue?: boolean | undefined; allocationMode?: ("fixed") | ("optimize") | undefined; guardrails?: Array<{ goalId: string; maxRelativeDrop: number; }> | undefined; trafficPercent?: number | undefined; minSamplePerVariant?: number | undefined; minimumDetectableLift?: number | undefined; maxRunDays?: number | undefined; acknowledgeUnderpowered?: boolean | undefined; targeting?: (AnalyticsExperimentsCreateInputTargeting) | (null) | undefined; siteId?: string | undefined; variantChangeId?: string | undefined; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; surface: ("website") | ("form") | ("meeting") | ("checkout") | ("contract") | ("chatbot"); surfaceTargetId: (string) | (null); key: string; hypothesis: string; variants: Array<{ key: string; weight: number; content: (Record<string, string>) | (null); config: (AnalyticsExperimentsAllocationUpdateOutputConfig) | (null); deploymentId: (string) | (null); productBindings: Array<{ group: string; productId: string; }>; }>; goalId: string; measureRevenue: boolean; trafficPercent: number; minSamplePerVariant: number; status: ("draft") | ("running") | ("stopped") | ("completed"); startedAt: (string) | (null); stoppedAt: (string) | (null); completedAt: (string) | (null); winnerVariant: (string) | (null); siteId: (string) | (null); variantChangeId: (string) | (null); cleanupChangeId: (string) | (null); allocationMode: ("fixed") | ("optimize"); lastAllocatedAt: (string) | (null); guardrails: Array<{ goalId: string; maxRelativeDrop: number; }>; stopReason: ({ code: "guardrail_breach"; goalId: string; variant: string; probabilityWorse: number; maxRelativeDrop: number; }) | (null); productStopReason: ({ code: "product_unavailable"; productId: string; group: string; unavailability: ("deleted") | ("not_active") | ("no_checkout_link"); detectedAt: string; variant: string; }) | (null); targeting: ({ utmSource: (Array<string>) | (null); utmMedium: (Array<string>) | (null); utmCampaign: (Array<string>) | (null); utmContent: (Array<string>) | (null); clickIdKinds: (Array<("gclid") | ("gbraid") | ("wbraid") | ("fbclid") | ("ttclid") | ("oppref")>) | (null); paidOnly: (boolean) | (null); }) | (null); proposal: (AnalyticsExperimentsAllocationUpdateOutputProposal) | (null); createdBy: (string) | (null); createdAt: string; updatedAt: string; cleanupProposal: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); personalizationGoLive: ({ operation: "analytics.experiments.winners.publish"; args: { experimentId: string; winnerVariant: string; rolloutPercent: number; }; requiredFields: Array<string>; }) | (null); capabilities: { canManage: boolean; }; planning: ({ lookbackDays: number; baselineConversionRate: (number) | (null); dailyVisitors: number; dailyExperimentVisitors: number; requiredVisitorsPerVariant: (number) | (null); targetVisitorsPerVariant: number; expectedRunDays: (number) | (null); underpowered: boolean; reason: ("ok") | ("run_too_long") | ("no_traffic") | ("no_baseline"); }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UPGRADE_REQUIRED") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_GOAL_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_KEY_TAKEN") | ("ANALYTICS_EXPERIMENT_DEFINITION_INVALID") | ("ANALYTICS_EXPERIMENT_UNDERPOWERED") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.experiments.get": {
    input: { experimentId: string; };
    output: { id: string; propertyId: string; surface: ("website") | ("form") | ("meeting") | ("checkout") | ("contract") | ("chatbot"); surfaceTargetId: (string) | (null); key: string; hypothesis: string; variants: Array<{ key: string; weight: number; content: (Record<string, string>) | (null); config: (AnalyticsExperimentsAllocationUpdateOutputConfig) | (null); deploymentId: (string) | (null); productBindings: Array<{ group: string; productId: string; }>; }>; goalId: string; measureRevenue: boolean; trafficPercent: number; minSamplePerVariant: number; status: ("draft") | ("running") | ("stopped") | ("completed"); startedAt: (string) | (null); stoppedAt: (string) | (null); completedAt: (string) | (null); winnerVariant: (string) | (null); siteId: (string) | (null); variantChangeId: (string) | (null); cleanupChangeId: (string) | (null); allocationMode: ("fixed") | ("optimize"); lastAllocatedAt: (string) | (null); guardrails: Array<{ goalId: string; maxRelativeDrop: number; }>; stopReason: ({ code: "guardrail_breach"; goalId: string; variant: string; probabilityWorse: number; maxRelativeDrop: number; }) | (null); productStopReason: ({ code: "product_unavailable"; productId: string; group: string; unavailability: ("deleted") | ("not_active") | ("no_checkout_link"); detectedAt: string; variant: string; }) | (null); targeting: ({ utmSource: (Array<string>) | (null); utmMedium: (Array<string>) | (null); utmCampaign: (Array<string>) | (null); utmContent: (Array<string>) | (null); clickIdKinds: (Array<("gclid") | ("gbraid") | ("wbraid") | ("fbclid") | ("ttclid") | ("oppref")>) | (null); paidOnly: (boolean) | (null); }) | (null); proposal: (AnalyticsExperimentsAllocationUpdateOutputProposal) | (null); createdBy: (string) | (null); createdAt: string; updatedAt: string; cleanupProposal: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); personalizationGoLive: ({ operation: "analytics.experiments.winners.publish"; args: { experimentId: string; winnerVariant: string; rolloutPercent: number; }; requiredFields: Array<string>; }) | (null); capabilities: { canManage: boolean; }; next: ({ operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); mergeFollowUp: ({ operation: "sites.deployments.merge"; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); adsFollowUp: ({ operation: "marketing.ads.finalUrlProposal.get"; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_EXPERIMENT_NOT_FOUND")>;
  };
  "analytics.experiments.ledger.list": {
    input: { status?: ("draft") | ("running") | ("finished") | undefined; stage?: ("ads") | ("landing") | ("form") | ("booking") | ("checkout") | ("contract") | ("chatbot") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ kind: ("site_experiment") | ("ad_experiment"); id: string; propertyId: (string) | (null); title: string; stage: ("ads") | ("landing") | ("form") | ("booking") | ("checkout") | ("contract") | ("chatbot"); hypothesis: string; status: ("draft") | ("running") | ("finished"); createdAt: string; startedAt: (string) | (null); finishedAt: (string) | (null); expectedUpside: ({ metric: string; value: number; }) | (null); outcome: { result: ("won") | ("lost") | ("no_effect") | ("pending"); winner: (string) | (null); summary: string; }; detail: { operation: ("analytics.experiments.get") | ("marketing.experiments.get"); args: { experimentId: string; }; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.experiments.list": {
    input: { propertyId?: string | undefined; status?: ("draft") | ("running") | ("stopped") | ("completed") | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<AnalyticsExperimentsListOutputItems>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "analytics.experiments.results.get": {
    input: { experimentId: string; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; segmentId?: string | undefined; };
    output: { id: string; experiment: AnalyticsExperimentsListOutputItems; window: { startAt: string; endAt: string; }; goal: { id: string; key: string; eventName: string; }; primaryMetric: ("conversion_rate") | ("revenue_per_visitor"); variants: Array<{ variant: string; control: boolean; weight: number; visitors: number; conversions: number; conversionRate: number; currency: (string) | (null); revenueCents: number; revenuePerVisitorMicroCents: number; winsorizedRevenuePerVisitorMicroCents: number; probabilityToBeatControl: (number) | (null); expectedLoss: (number) | (null); relativeExpectedLoss: (number) | (null); relativeLift: (number) | (null); conversion: { probabilityToBeatControl: (number) | (null); expectedLoss: (number) | (null); }; revenue: ({ probabilityToBeatControl: (number) | (null); expectedLossMicroCents: (number) | (null); currency: (string) | (null); }) | (null); }>; revenueCurrency: { currency: (string) | (null); excluded: { events: number; currencies: Array<string>; }; }; sampleRatio: { pValue: (number) | (null); mismatch: boolean; expectedShares: Record<string, number>; }; progress: { minSamplePerVariant: number; smallestVariantVisitors: number; ratio: number; reached: boolean; }; recommendation: ("keep_running") | ("ship_variant") | ("stop_no_effect"); winnerVariant: (string) | (null); reasons: Array<({ code: string; }) & (Record<string, (string) | (number)>)>; thresholds: Record<string, number>; bySource: Array<{ utmSource: string; utmCampaign: string; variants: Array<{ variant: string; visitors: number; conversions: number; conversionRate: number; }>; }>; guardrails: Array<{ goal: { id: string; key: string; eventName: string; }; maxRelativeDrop: number; breached: boolean; variants: Array<{ variant: string; control: boolean; visitors: number; conversions: number; conversionRate: number; relativeChange: (number) | (null); probabilityWorse: (number) | (null); breach: boolean; }>; }>; method: { conversion: string; revenue: string; revenueCapCents: (number) | (null); currency: (string) | (null); draws: number; seed: number; prior: ({ alpha: number; beta: number; medianPercent: number; effectiveSampleSize: number; source: "pooled_benchmark"; }) | (null); }; allocation: { mode: ("fixed") | ("optimize"); weights: Array<{ variant: string; weight: number; }>; lastAllocatedAt: (string) | (null); nextAllocationAt: (string) | (null); explanation: { code: ("fixed_split") | ("thompson_optimize"); target: (("conversion_rate") | ("revenue_per_visitor")) | (null); text: string; minShare: (number) | (null); }; }; next: { operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("ANALYTICS_EXPERIMENT_NOT_STARTED") | ("ANALYTICS_GOAL_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.experiments.start": {
    input: { experimentId: string; } & { confirm?: true | undefined; };
    output: AnalyticsExperimentsListOutputItems;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UPGRADE_REQUIRED") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_STATUS_CONFLICT") | ("ANALYTICS_EXPERIMENT_PUBLISH_FAILED") | ("ANALYTICS_EXPERIMENT_DEFINITION_INVALID")>;
  };
  "analytics.experiments.stop": {
    input: { experimentId: string; } & { confirm?: true | undefined; };
    output: AnalyticsExperimentsListOutputItems;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_STATUS_CONFLICT") | ("ANALYTICS_EXPERIMENT_PUBLISH_FAILED")>;
  };
  "analytics.experiments.update": {
    input: { experimentId: string; hypothesis?: string | undefined; minSamplePerVariant?: number | undefined; variants?: Array<{ key: string; weight: number; content?: Record<string, string> | undefined; config?: AnalyticsExperimentsCreateInputConfig | undefined; deploymentId?: string | undefined; productBindings?: Array<{ group: string; productId: string; }> | undefined; }> | undefined; trafficPercent?: number | undefined; allocationMode?: ("fixed") | ("optimize") | undefined; guardrails?: Array<{ goalId: string; maxRelativeDrop: number; }> | undefined; targeting?: (AnalyticsExperimentsCreateInputTargeting) | (null) | undefined; siteId?: (string) | (null) | undefined; variantChangeId?: (string) | (null) | undefined; cleanupChangeId?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsExperimentsListOutputItems;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UPGRADE_REQUIRED") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_STATUS_CONFLICT") | ("VALIDATION_ERROR") | ("ANALYTICS_EXPERIMENT_DEFINITION_INVALID") | ("ANALYTICS_GOAL_NOT_FOUND")>;
  };
  "analytics.experiments.variants.approve": {
    input: { experimentId: string; proposalId: string; variantKeys?: Array<string> | undefined; weights?: Record<string, number> | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsExperimentsListOutputItems;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UPGRADE_REQUIRED") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_PROPOSAL_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_PROPOSAL_NOT_PENDING") | ("ANALYTICS_EXPERIMENT_STATUS_CONFLICT") | ("ANALYTICS_EXPERIMENT_DEFINITION_INVALID")>;
  };
  "analytics.experiments.variants.propose": {
    input: { experimentId: string; count?: number | undefined; instructions?: string | undefined; campaignId?: string | undefined; adReference?: { provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); adId: string; adGroupId?: string | undefined; } | undefined; };
    output: { experimentId: string; proposal: AnalyticsExperimentsAllocationUpdateOutputProposal; dropped: Array<{ key: string; description: string; }>; sources: { businessContext: boolean; funnel: boolean; adCopy: boolean; adCreative: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UPGRADE_REQUIRED") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_STATUS_CONFLICT") | ("ANALYTICS_EXPERIMENT_PROPOSAL_UNSUPPORTED") | ("ANALYTICS_EXPERIMENT_PROPOSAL_EMPTY") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE")>;
  };
  "analytics.experiments.variants.reject": {
    input: { experimentId: string; proposalId: string; };
    output: AnalyticsExperimentsListOutputItems;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UPGRADE_REQUIRED") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_PROPOSAL_NOT_FOUND") | ("ANALYTICS_EXPERIMENT_PROPOSAL_NOT_PENDING") | ("ANALYTICS_EXPERIMENT_STATUS_CONFLICT")>;
  };
  "analytics.experiments.winners.publish": {
    input: { experimentId: string; winnerVariant: string; rolloutPercent?: number | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsExperimentsWinnersPublishOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_EXPERIMENT_NOT_FOUND") | ("ANALYTICS_PERSONALIZATION_NOT_ELIGIBLE") | ("ANALYTICS_FLAG_KEY_TAKEN") | ("ANALYTICS_FLAG_DEFINITION_INVALID") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_FLAG_PUBLISH_FAILED")>;
  };
  "analytics.flags.create": {
    input: { propertyId: string; key: string; description?: string | undefined; rolloutPercent?: number | undefined; rules?: Array<({ property: string; operator: ("eq") | ("neq") | ("contains"); value: string; }) | ({ property: string; operator: "in"; value: Array<string>; })> | undefined; contactIds?: Array<string> | undefined; payload?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined; content?: (Record<string, string>) | (null) | undefined; productBindings?: Array<{ group: string; productId: string; }> | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsExperimentsWinnersPublishOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_FLAG_KEY_TAKEN") | ("ANALYTICS_FLAG_DEFINITION_INVALID") | ("ANALYTICS_FLAG_PUBLISH_FAILED")>;
  };
  "analytics.flags.delete": {
    input: { flagId: string; } & { confirm?: true | undefined; };
    output: AnalyticsExperimentsWinnersPublishOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_FLAG_NOT_FOUND") | ("ANALYTICS_FLAG_PUBLISH_FAILED")>;
  };
  "analytics.flags.get": {
    input: { flagId: string; };
    output: { id: string; propertyId: string; key: string; description: string; status: ("active") | ("archived"); rolloutPercent: number; rules: Array<({ property: string; operator: ("eq") | ("neq") | ("contains"); value: string; }) | ({ property: string; operator: "in"; value: Array<string>; })>; contactIds: Array<string>; payload: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null); content: (Record<string, string>) | (null); productBindings: Array<{ group: string; productId: string; }>; archiveReason: ({ code: "product_unavailable"; productId: string; group: string; unavailability: ("deleted") | ("not_active") | ("no_checkout_link"); detectedAt: string; }) | (null); createdBy: (string) | (null); createdAt: string; updatedAt: string; archivedAt: (string) | (null); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_FLAG_NOT_FOUND")>;
  };
  "analytics.flags.list": {
    input: { propertyId: string; includeArchived?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<AnalyticsExperimentsWinnersPublishOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "analytics.flags.propose": {
    input: { propertyId: string; adReference: { provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); adId: string; adGroupId?: string | undefined; }; goalId?: string | undefined; productId?: string | undefined; group?: string | undefined; instructions?: string | undefined; };
    output: { propertyId: string; adReference: { provider: ("google_ads") | ("meta_ads") | ("tiktok_ads"); adId: string; adGroupId: (string) | (null); }; group: string; productBinding: { group: string; productId: string; }; product: { id: string; name: string; }; alternativeProducts: Array<{ id: string; name: string; }>; content: (Record<string, string>) | (null); rationale: (string) | (null); targeting: { utmSource: (Array<string>) | (null); utmMedium: (Array<string>) | (null); utmCampaign: (Array<string>) | (null); utmContent: (Array<string>) | (null); clickIdKinds: (Array<("gclid") | ("gbraid") | ("wbraid") | ("fbclid") | ("ttclid") | ("oppref")>) | (null); paidOnly: (boolean) | (null); }; flagRules: Array<({ property: string; operator: ("eq") | ("neq") | ("contains"); value: string; }) | ({ property: string; operator: "in"; value: Array<string>; })>; dropped: Array<{ slot: (string) | (null); description: string; }>; sources: { businessContext: boolean; adCreative: boolean; products: boolean; copy: boolean; }; next: { operation: "analytics.experiments.create"; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; requiredFields: Array<string>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("UPGRADE_REQUIRED") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_PERSONALIZATION_NOT_ELIGIBLE") | ("AI_QUOTA_EXCEEDED") | ("AI_UNAVAILABLE")>;
  };
  "analytics.flags.results.get": {
    input: { flagId: string; goalId: string; startAt?: string | undefined; endAt?: string | undefined; };
    output: { id: string; flag: { id: string; key: string; rolloutPercent: number; recordsDecisions: boolean; }; goal: { id: string; key: string; eventName: string; }; window: { startAt: string; endAt: string; }; personalized: { visitors: number; conversions: number; conversionRate: number; currency: (string) | (null); revenueCents: number; revenuePerVisitorMicroCents: number; winsorizedRevenuePerVisitorMicroCents: number; }; holdout: { visitors: number; conversions: number; conversionRate: number; currency: (string) | (null); revenueCents: number; revenuePerVisitorMicroCents: number; winsorizedRevenuePerVisitorMicroCents: number; }; comparison: ({ conversion: { probabilityToBeatHoldout: number; expectedLoss: number; relativeLift: (number) | (null); }; revenue: { probabilityToBeatHoldout: number; expectedLossMicroCents: number; currency: (string) | (null); relativeLift: (number) | (null); }; }) | (null); sampleRatio: { pValue: (number) | (null); mismatch: boolean; expectedShares: { personalized: number; holdout: number; }; }; revenueCurrency: { currency: (string) | (null); excluded: { events: number; currencies: Array<string>; }; }; method: { conversion: string; revenue: string; revenueCapCents: (number) | (null); currency: (string) | (null); draws: number; seed: number; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_FLAG_NOT_FOUND") | ("ANALYTICS_GOAL_NOT_FOUND") | ("VALIDATION_ERROR") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.flags.retirement.get": {
    input: { flagId: string; goalId: string; measureRevenue?: boolean | undefined; };
    output: { id: string; flag: { id: string; key: string; rolloutPercent: number; recordsDecisions: boolean; }; retire: boolean; reason: ("insufficient_data") | ("sample_ratio_mismatch") | ("holdout_wins") | ("still_winning") | ("inconclusive"); metric: ("conversion_rate") | ("revenue_per_visitor"); probabilityToBeatHoldout: (number) | (null); evidence: { window: { startAt: string; endAt: string; }; personalized: { visitors: number; conversions: number; conversionRate: number; currency: (string) | (null); winsorizedRevenuePerVisitorMicroCents: number; }; holdout: { visitors: number; conversions: number; conversionRate: number; currency: (string) | (null); winsorizedRevenuePerVisitorMicroCents: number; }; sampleRatioMismatch: boolean; }; next: ({ operation: "analytics.flags.delete"; args: { flagId: string; }; requiredFields: Array<string>; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_FLAG_NOT_FOUND") | ("ANALYTICS_GOAL_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.flags.update": {
    input: { flagId: string; description?: string | undefined; rolloutPercent?: number | undefined; rules?: Array<({ property: string; operator: ("eq") | ("neq") | ("contains"); value: string; }) | ({ property: string; operator: "in"; value: Array<string>; })> | undefined; contactIds?: Array<string> | undefined; payload?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined; content?: (Record<string, string>) | (null) | undefined; productBindings?: Array<{ group: string; productId: string; }> | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsExperimentsWinnersPublishOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_FLAG_NOT_FOUND") | ("ANALYTICS_FLAG_ARCHIVED") | ("ANALYTICS_FLAG_DEFINITION_INVALID") | ("ANALYTICS_FLAG_PUBLISH_FAILED")>;
  };
  "analytics.funnel.bottleneck.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; channel?: string | undefined; campaign?: string | undefined; };
    output: { id: "funnel_bottleneck"; currency: string; window: AnalyticsAcquisitionBreakdownGetOutputWindow; baseline: { startDate: string; endDate: string; days: number; }; minSample: number; improvementPercent: number; stages: Array<{ stage: ("ad_ctr") | ("landing_conversion") | ("booking_rate") | ("show_rate") | ("close_rate") | ("payment_rate"); label: string; denominatorSource: (("impressions") | ("visitors") | ("clicks") | ("leads") | ("booked") | ("attended") | ("signed")) | (null); numerator: (number) | (null); sampleSize: (number) | (null); ratePercent: (number) | (null); baselineSampleSize: (number) | (null); baselineRatePercent: (number) | (null); targetRatePercent: (number) | (null); benchmark: ({ medianPercent: number; p25Percent: number; p75Percent: number; nAccounts: number; }) | (null); upsideCents: (number) | (null); currency: string; skipped: (("no_source_data") | ("insufficient_sample") | ("downstream_unknown") | ("no_revenue")) | (null); }>; bottleneck: ({ stage: ("ad_ctr") | ("landing_conversion") | ("booking_rate") | ("show_rate") | ("close_rate") | ("payment_rate"); upsideCents: number; currency: string; ratePercent: number; baselineRatePercent: (number) | (null); targetRatePercent: number; reason: string; }) | (null); revenuePerPaidCents: (number) | (null); revenuePerPaidBasis: (("current") | ("baseline")) | (null); unavailable: (("no_revenue") | ("no_stage_data") | ("no_upside")) | (null); next: { operation: string; args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>; why: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.funnel.clients.list": {
    input: { startAt: string; endAt: string; source?: string | undefined; createdByUserId?: string | undefined; channel?: string | undefined; campaign?: string | undefined; state?: string | undefined; city?: string | undefined; webinar?: string | undefined; stage: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("paid"); limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; displayName: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.funnel.get": {
    input: { startAt: string; endAt: string; source?: string | undefined; createdByUserId?: string | undefined; channel?: string | undefined; campaign?: string | undefined; state?: string | undefined; city?: string | undefined; webinar?: string | undefined; compareToPreviousPeriod?: boolean | undefined; };
    output: { id: string; cohortSize: number; stages: Array<{ id: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("paid"); count: number; conversionFromPreviousPercent: (number) | (null); overallConversionPercent: number; dropOffCount: number; }>; summary: ({ cohortSize: number; paidConversionPercent: number; showUpRatePercent: (number) | (null); revenueCents: number; currency: string; averageDaysToPaid: (number) | (null); }) | (null); comparison: ({ startAt: string; endAt: string; summary: { cohortSize: number; paidConversionPercent: number; showUpRatePercent: (number) | (null); revenueCents: number; currency: string; averageDaysToPaid: (number) | (null); }; deltas: { cohortSize: { absolute: (number) | (null); percent: (number) | (null); }; paidConversionPercent: { absolute: (number) | (null); percent: (number) | (null); }; showUpRatePercent: { absolute: (number) | (null); percent: (number) | (null); }; revenueCents: { absolute: (number) | (null); percent: (number) | (null); }; currency: string; averageDaysToPaid: { absolute: (number) | (null); percent: (number) | (null); }; }; }) | (null); capabilities: { canView: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.goals.create": {
    input: { propertyId: string; key: string; name: string; definition: { eventName: string; pathMatch?: ({ kind: ("exact") | ("prefix"); value: string; }) | (null) | undefined; route?: (string) | (null) | undefined; }; } & { confirm?: true | undefined; };
    output: AnalyticsGoalsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_GOAL_KEY_TAKEN") | ("ANALYTICS_GOAL_DEFINITION_INVALID")>;
  };
  "analytics.goals.delete": {
    input: { goalId: string; } & { confirm?: true | undefined; };
    output: AnalyticsGoalsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_GOAL_NOT_FOUND")>;
  };
  "analytics.goals.list": {
    input: { propertyId: string; includeArchived?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<AnalyticsGoalsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "analytics.growthLoop.get": {
    input: Record<string, never>;
    output: { id: "growth_loop"; canManage: boolean; settings: ({ propertyId: string; enabled: boolean; weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); lastRunWeek: (string) | (null); lastRunAt: (string) | (null); updatedAt: string; }) | (null); pendingApprovals: Array<{ experimentId: string; key: string; surface: string; hypothesis: string; variantCount: number; createdAt: (string) | (null); }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.growthLoop.update": {
    input: { propertyId: string; enabled: boolean; weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); } & { confirm?: true | undefined; };
    output: { id: "growth_loop"; canManage: true; settings: { propertyId: string; enabled: boolean; weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); lastRunWeek: (string) | (null); lastRunAt: (string) | (null); updatedAt: string; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND")>;
  };
  "analytics.heatmaps.get": {
    input: { propertyId: string; path: string; deviceClass?: ("desktop") | ("mobile") | ("tablet") | undefined; preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; startAt?: string | undefined; endAt?: string | undefined; };
    output: { id: string; path: string; startAt: string; endAt: string; autocaptureSampleRate: number; pageViews: number; clicks: number; clicksWithoutPosition: number; cellPercent: 5; cells: Array<{ xPct: number; yPct: number; clicks: number; }>; elements: Array<{ tag: string; text: string; clicks: number; }>; scrollDepth: Array<{ percent: (25) | (50) | (75) | (100); pageViews: number; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.heatmaps.snapshot.get": {
    input: { propertyId: string; path: string; viewport?: ("desktop") | ("mobile") | ("tablet") | undefined; forceRefresh?: boolean | undefined; };
    output: { id: string; path: string; viewport: ("desktop") | ("mobile"); deviceClass: (("desktop") | ("mobile") | ("tablet")) | (null); imageUrl: string; expiresAt: string; width: number; height: number; capturedAt: string; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_HEATMAP_SNAPSHOT_NOT_CONFIGURED") | ("ANALYTICS_HEATMAP_SNAPSHOT_UNAVAILABLE") | ("ANALYTICS_HEATMAP_SNAPSHOT_REJECTED")>;
  };
  "analytics.insights.alerts.create": {
    input: { insightId: string; metric: ("trends_latest") | ("trends_total") | ("funnel_conversion") | ("funnel_completions"); seriesIndex?: number | undefined; comparator: ("above") | ("below"); threshold: number; } & { confirm?: true | undefined; };
    output: AnalyticsInsightsAlertsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_INSIGHT_NOT_FOUND") | ("ANALYTICS_INSIGHT_ARCHIVED") | ("ANALYTICS_ALERT_DEFINITION_INVALID") | ("ANALYTICS_NOTIFICATION_LIMIT")>;
  };
  "analytics.insights.alerts.delete": {
    input: { alertId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_ALERT_NOT_FOUND")>;
  };
  "analytics.insights.alerts.list": {
    input: { propertyId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<AnalyticsInsightsAlertsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.insights.alerts.update": {
    input: { alertId: string; metric?: ("trends_latest") | ("trends_total") | ("funnel_conversion") | ("funnel_completions") | undefined; seriesIndex?: number | undefined; comparator?: ("above") | ("below") | undefined; threshold?: number | undefined; paused?: boolean | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsInsightsAlertsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_ALERT_NOT_FOUND") | ("ANALYTICS_ALERT_DEFINITION_INVALID")>;
  };
  "analytics.insights.create": {
    input: ({ propertyId: string; name: string; description?: string | undefined; kind: "funnel"; query: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; steps: Array<({ kind: "event"; name: string; path?: { match: ("exact") | ("prefix"); value: string; } | undefined; route?: string | undefined; }) | ({ kind: "goal"; goalId: string; })>; windowHours?: number | undefined; breakdown?: ("utm_source") | ("utm_campaign") | ("device_class") | ("browser") | ("country") | ("variant") | undefined; experimentKey?: string | undefined; segmentId?: string | undefined; }; }) | ({ propertyId: string; name: string; description?: string | undefined; kind: "trends"; query: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; interval?: ("hour") | ("day") | ("week") | ("month") | undefined; series: Array<{ event: string; math?: ("total") | ("unique_visitors") | ("sum_value_cents") | undefined; filters?: Array<{ property: string; operator: ("eq") | ("neq") | ("contains"); value: string; }> | undefined; }>; breakdown?: string | undefined; segmentId?: string | undefined; }; }) | ({ propertyId: string; name: string; description?: string | undefined; kind: "paths"; query: ({ preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; channel?: ("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct") | undefined; segmentId?: string | undefined; pageKey?: ("path") | ("route") | undefined; direction: "next"; startPath: string; }) | ({ preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; channel?: ("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct") | undefined; segmentId?: string | undefined; pageKey?: ("path") | ("route") | undefined; direction: "previous"; goalId: string; }); }) & { confirm?: true | undefined; };
    output: AnalyticsDashboardsGetOutputInsight;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_INSIGHT_DEFINITION_INVALID")>;
  };
  "analytics.insights.delete": {
    input: { insightId: string; } & { confirm?: true | undefined; };
    output: AnalyticsDashboardsGetOutputInsight;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_INSIGHT_NOT_FOUND")>;
  };
  "analytics.insights.get": {
    input: { insightId: string; };
    output: { id: string; propertyId: string; name: string; description: string; query: (AnalyticsDashboardsGetOutputQuery) | (AnalyticsDashboardsGetOutputQuery2) | ((AnalyticsDashboardsGetOutputQuery3) | (AnalyticsDashboardsGetOutputQuery4)); createdAt: string; updatedAt: string; archivedAt: (string) | (null); kind: ("funnel") | ("trends") | ("paths"); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_INSIGHT_NOT_FOUND")>;
  };
  "analytics.insights.list": {
    input: { propertyId: string; kind?: ("funnel") | ("trends") | ("paths") | undefined; includeArchived?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<AnalyticsDashboardsGetOutputInsight>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "analytics.insights.run": {
    input: { insightId: string; };
    output: ({ kind: "funnel"; insight: { id: string; name: string; }; result: AnalyticsInsightsRunOutputResult2; }) | ({ kind: "trends"; insight: { id: string; name: string; }; result: { id: string; site: { id: string; domain: string; }; window: { timeZone: string; preset: (string) | (null); startDate: string; endDate: string; startAt: string; endAt: string; }; interval: ("hour") | ("day") | ("week") | ("month"); series: Array<AnalyticsEventsTrendsGetOutputSeries>; }; }) | ({ kind: "paths"; insight: { id: string; name: string; }; result: AnalyticsInsightsRunOutputResult; });
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_INSIGHT_NOT_FOUND") | ("ANALYTICS_INSIGHT_ARCHIVED") | ("ANALYTICS_INSIGHT_DEFINITION_INVALID") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_GOAL_NOT_FOUND") | ("ANALYTICS_FUNNEL_DEFINITION_INVALID") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE") | ("ANALYTICS_EVENT_INTERVAL_INVALID")>;
  };
  "analytics.insights.subscriptions.create": {
    input: { target: ({ kind: "insight"; insightId: string; }) | ({ kind: "dashboard"; dashboardId: string; }); cadence: ({ kind: "daily"; }) | ({ kind: "weekly"; weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); }) | ({ kind: "monthly"; dayOfMonth: number; }); timeOfDay: string; } & { confirm?: true | undefined; };
    output: AnalyticsInsightsSubscriptionsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_INSIGHT_NOT_FOUND") | ("ANALYTICS_INSIGHT_ARCHIVED") | ("ANALYTICS_DASHBOARD_NOT_FOUND") | ("ANALYTICS_DASHBOARD_ARCHIVED") | ("ANALYTICS_NOTIFICATION_LIMIT")>;
  };
  "analytics.insights.subscriptions.delete": {
    input: { subscriptionId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_SUBSCRIPTION_NOT_FOUND")>;
  };
  "analytics.insights.subscriptions.list": {
    input: { propertyId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<AnalyticsInsightsSubscriptionsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.insights.subscriptions.update": {
    input: { subscriptionId: string; cadence?: ({ kind: "daily"; }) | ({ kind: "weekly"; weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); }) | ({ kind: "monthly"; dayOfMonth: number; }) | undefined; timeOfDay?: string | undefined; paused?: boolean | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsInsightsSubscriptionsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_SUBSCRIPTION_NOT_FOUND")>;
  };
  "analytics.insights.update": {
    input: { insightId: string; name?: string | undefined; description?: string | undefined; query?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsDashboardsGetOutputInsight;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_INSIGHT_NOT_FOUND") | ("ANALYTICS_INSIGHT_ARCHIVED") | ("ANALYTICS_INSIGHT_DEFINITION_INVALID")>;
  };
  "analytics.metricResults.get": {
    input: { metric: ("recognized_revenue") | ("successful_payment_count") | ("new_client_count") | ("signed_contract_count") | ("completed_meeting_count") | ("booked_meeting_count") | ("won_deal_count") | ("won_deal_value") | ("won_deal_revenue"); dimension?: ("none") | ("product") | ("payment_provider") | ("lead_source") | ("client_status") | ("meeting_location") | ("utm_source") | ("utm_medium") | ("utm_campaign") | ("channel") | ("campaign") | undefined; startAt: string; endAt: string; comparison?: ("none") | ("previous_period") | undefined; currency?: string | undefined; limit?: number | undefined; };
    output: { id: "metric_results"; metric: ("recognized_revenue") | ("successful_payment_count") | ("new_client_count") | ("signed_contract_count") | ("completed_meeting_count") | ("booked_meeting_count") | ("won_deal_count") | ("won_deal_value") | ("won_deal_revenue"); dimension: ("none") | ("product") | ("payment_provider") | ("lead_source") | ("client_status") | ("meeting_location") | ("utm_source") | ("utm_medium") | ("utm_campaign") | ("channel") | ("campaign"); currency: (string) | (null); window: { current: { startAt: string; endAt: string; }; comparison: ({ startAt: string; endAt: string; }) | (null); }; definition: { id: ("recognized_revenue") | ("successful_payment_count") | ("new_client_count") | ("signed_contract_count") | ("completed_meeting_count") | ("booked_meeting_count") | ("won_deal_count") | ("won_deal_value") | ("won_deal_revenue"); version: "1"; label: string; unit: ("currency_major") | ("count"); description: string; formula: string; sourceFields: Array<string>; dateField: string; citation: string; }; rows: Array<{ key: string; label: string; value: number; comparisonValue: number; absoluteChange: number; percentChange: (number) | (null); }>; drivers: Array<{ key: string; label: string; absoluteChange: number; percentChange: (number) | (null); }>; truncated: boolean; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.notFound.list": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; channel?: ("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct") | undefined; segmentId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ path: string; hits: number; visitors: number; searchHits: number; searchShare: number; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.paths.get": {
    input: ({ preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; channel?: ("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct") | undefined; segmentId?: string | undefined; pageKey?: ("path") | ("route") | undefined; propertyId: string; direction: "next"; startPath: string; }) | ({ preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; channel?: ("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct") | undefined; segmentId?: string | undefined; pageKey?: ("path") | ("route") | undefined; propertyId: string; direction: "previous"; goalId: string; });
    output: AnalyticsInsightsRunOutputResult;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_GOAL_NOT_FOUND") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.properties.create": {
    input: { domain: string; displayName?: string | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsPropertiesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_DOMAIN_INVALID") | ("ANALYTICS_PROPERTY_DOMAIN_TAKEN")>;
  };
  "analytics.properties.delete": {
    input: { propertyId: string; } & { confirm?: true | undefined; };
    output: AnalyticsPropertiesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_PROPERTY_IN_USE")>;
  };
  "analytics.properties.get": {
    input: { propertyId: string; };
    output: { id: string; site: AnalyticsPropertiesCreateOutput; liveness: ({ lastEventAt: (string) | (null); eventsLast24h: number; integrations: Array<{ source: string; version: string; events: number; lastEventAt: string; }>; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.properties.keys.rotate": {
    input: { propertyId: string; } & { confirm?: true | undefined; };
    output: { id: string; domain: string; displayName: string; siteKey: string; status: ("active") | ("archived"); trackerScriptUrl: (string) | (null); replayEnabled: boolean; replaySampleRate: number; replayMaskTextSelector: (string) | (null); replayBlockSelector: (string) | (null); autocaptureSampleRate: number; softNavigationVitalsEnabled: boolean; excludedIpRanges: Array<string>; excludedPaths: Array<string>; keyRotatedAt: (string) | (null); createdBy: (string) | (null); createdAt: string; updatedAt: string; archivedAt: (string) | (null); capabilities: { canManage: boolean; }; routingWarning: ({ code: "ANALYTICS_PROPERTY_KEY_ROUTING_NOT_UPDATED"; message: string; siteId: (string) | (null); recovery: { operation: string; args: Record<string, string>; }; }) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_PROPERTY_ARCHIVED")>;
  };
  "analytics.properties.list": {
    input: { includeArchived?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<AnalyticsPropertiesCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.properties.update": {
    input: { propertyId: string; replayEnabled?: boolean | undefined; replaySampleRate?: number | undefined; replayMaskTextSelector?: (string) | (null) | undefined; replayBlockSelector?: (string) | (null) | undefined; autocaptureSampleRate?: number | undefined; softNavigationVitalsEnabled?: boolean | undefined; excludedIpRanges?: Array<string> | undefined; excludedPaths?: Array<string> | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsPropertiesCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_PROPERTY_ARCHIVED")>;
  };
  "analytics.realtime.get": {
    input: { propertyId: string; minutes?: number | undefined; limit?: number | undefined; };
    output: { id: string; site: { id: string; domain: string; }; window: { minutes: number; startAt: string; endAt: string; }; visitors: number; pageviews: number; topPages: Array<{ path: string; visitors: number; }>; topSources: Array<{ kind: ("utm") | ("referrer") | ("direct"); source: string; visitors: number; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.recordings.delete": {
    input: { recordingId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_RECORDING_NOT_FOUND") | ("ANALYTICS_REPLAY_UNAVAILABLE")>;
  };
  "analytics.recordings.get": {
    input: { recordingId: string; };
    output: { id: string; recording: { id: string; propertyId: string; visitorId: string; sessionId: string; startedAt: string; endedAt: string; pageCount: number; durationMs: number; sizeBytes: number; chunkCount: number; entryPath: string; expiresAt: string; deviceClass: (("desktop") | ("mobile") | ("tablet")) | (null); }; chunks: Array<{ seq: number; url: string; expiresAt: string; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_RECORDING_NOT_FOUND") | ("ANALYTICS_REPLAY_UNAVAILABLE")>;
  };
  "analytics.recordings.goals.list": {
    input: { recordingId: string; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ goalId: string; goalKey: string; goalName: string; eventName: string; path: string; occurredAt: string; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_RECORDING_NOT_FOUND") | ("ANALYTICS_REPLAY_UNAVAILABLE") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "analytics.recordings.list": {
    input: { propertyId: string; startAt?: string | undefined; endAt?: string | undefined; entryPath?: string | undefined; deviceClass?: ("desktop") | ("mobile") | ("tablet") | undefined; visitorId?: string | undefined; sessionId?: string | undefined; minDurationMs?: number | undefined; maxDurationMs?: number | undefined; minPageCount?: number | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; propertyId: string; visitorId: string; sessionId: string; startedAt: string; endedAt: string; pageCount: number; durationMs: number; sizeBytes: number; chunkCount: number; entryPath: string; expiresAt: string; deviceClass: (("desktop") | ("mobile") | ("tablet")) | (null); }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_REPLAY_UNAVAILABLE") | ("INVALID_CURSOR")>;
  };
  "analytics.reportCsvExports.get": {
    input: { startAt: string; endAt: string; reportId: string; };
    output: { id: string; filename: string; contentType: "text/csv;charset=utf-8"; content: string; rowCount: number; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.reportResults.get": {
    input: { startAt: string; endAt: string; reportId: string; };
    output: { id: string; report: { id: string; createdByUserId: string; name: string; description: (string) | (null); visibility: ("personal") | ("shared"); definition: AnalyticsReportResultsGetOutputDefinition; createdAt: string; updatedAt: string; capabilities: { canEdit: boolean; canDelete: boolean; }; }; result: { unit: ("count") | ("currency_major") | ("mixed"); definition: AnalyticsReportResultsGetOutputDefinition; rows: Array<{ key: string; value: number; previousValue: (number) | (null); unit: (("count") | ("currency_major") | ("ratio")) | (null); }>; truncated: boolean; anomalies: Array<{ metric: ("cost_per_lead") | ("no_show_rate"); scope: { kind: ("channel") | ("campaign"); channel: string; campaign: (string) | (null); label: (string) | (null); }; current: number; previous: number; changePercent: number; thresholdPercent: number; direction: ("increase") | ("decrease"); }>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.reports.create": {
    input: { name: string; description?: string | undefined; visibility?: ("personal") | ("shared") | undefined; definition: AnalyticsReportsCreateInputDefinition; } & { confirm?: true | undefined; };
    output: { id: string; createdByUserId: string; name: string; description: (string) | (null); visibility: ("personal") | ("shared"); definition: AnalyticsReportResultsGetOutputDefinition; createdAt: string; updatedAt: string; capabilities: { canEdit: boolean; canDelete: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.reports.delete": {
    input: { reportId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.reports.get": {
    input: { reportId: string; };
    output: { id: string; createdByUserId: string; name: string; description: (string) | (null); visibility: ("personal") | ("shared"); definition: AnalyticsReportResultsGetOutputDefinition; createdAt: string; updatedAt: string; capabilities: { canEdit: boolean; canDelete: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.reports.list": {
    input: { limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; createdByUserId: string; name: string; description: (string) | (null); visibility: ("personal") | ("shared"); definition: AnalyticsReportResultsGetOutputDefinition; createdAt: string; updatedAt: string; capabilities: { canEdit: boolean; canDelete: boolean; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.reports.schedule.delete": {
    input: { reportId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.reports.schedule.get": {
    input: { reportId: string; };
    output: { id: string; schedule: (AnalyticsReportsScheduleGetOutputSchedule) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.reports.schedule.pause": {
    input: { reportId: string; } & { confirm?: true | undefined; };
    output: AnalyticsReportsScheduleGetOutputSchedule;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.reports.schedule.resume": {
    input: { reportId: string; } & { confirm?: true | undefined; };
    output: AnalyticsReportsScheduleGetOutputSchedule;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.reports.schedule.update": {
    input: { reportId: string; cadence: ({ kind: "daily"; }) | ({ kind: "weekly"; weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday"); }) | ({ kind: "monthly"; dayOfMonth: number; }); timeOfDay: string; recipientUserIds: Array<string>; paused?: boolean | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsReportsScheduleGetOutputSchedule;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_REPORT_RECIPIENT_NOT_MEMBER") | ("ANALYTICS_REPORT_RECIPIENT_CANNOT_VIEW")>;
  };
  "analytics.reports.update": {
    input: { reportId: string; name?: string | undefined; description?: string | undefined; visibility?: ("personal") | ("shared") | undefined; definition?: AnalyticsReportsCreateInputDefinition | undefined; } & { confirm?: true | undefined; };
    output: { id: string; createdByUserId: string; name: string; description: (string) | (null); visibility: ("personal") | ("shared"); definition: AnalyticsReportResultsGetOutputDefinition; createdAt: string; updatedAt: string; capabilities: { canEdit: boolean; canDelete: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
  };
  "analytics.retention.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; channel?: ("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct") | undefined; segmentId?: string | undefined; weeks?: number | undefined; };
    output: { id: string; site: { id: string; domain: string; }; window: { timeZone: string; preset: (string) | (null); startDate: string; endDate: string; startAt: string; endAt: string; }; weeks: number; visitorCounting: { kind: ("single_day") | ("daily_visitors_summed"); consentedShare: (number) | (null); }; consentedVisitors: number; cohorts: Array<{ weekStartDate: string; newVisitors: number; returning: Array<{ weeksAfter: number; visitors: (number) | (null); share: (number) | (null); }>; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE") | ("NOT_FOUND") | ("VALIDATION_ERROR")>;
  };
  "analytics.searchConsole.landingPages.list": {
    input: { propertyId: string; preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; orderBy?: ("clicks desc") | ("impressions desc") | undefined; queriesPerPage?: number | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ clicks: number; impressions: number; ctr: number; position: number; page: string; queries: Array<{ clicks: number; impressions: number; ctr: number; position: number; query: string; }>; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_SEARCH_CONSOLE_PROPERTY_NOT_LINKED") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED") | ("INVALID_CURSOR")>;
  };
  "analytics.searchConsole.summary.get": {
    input: { propertyId: string; preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; };
    output: { property: string; startDate: string; endDate: string; totals: { clicks: number; impressions: number; ctr: number; position: number; }; id: "summary"; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_SEARCH_CONSOLE_PROPERTY_NOT_LINKED") | ("SEARCH_CONSOLE_CONNECTION_REQUIRED") | ("SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED")>;
  };
  "analytics.segments.create": {
    input: { propertyId: string; name: string; filters: AnalyticsSegmentsCreateInputFilters; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; name: string; filters: AnalyticsSegmentsCreateOutputFilters; status: ("active") | ("archived"); createdBy: (string) | (null); createdAt: string; updatedAt: string; archivedAt: (string) | (null); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_SEGMENT_DEFINITION_INVALID")>;
  };
  "analytics.segments.delete": {
    input: { segmentId: string; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; name: string; filters: AnalyticsSegmentsCreateOutputFilters; status: ("active") | ("archived"); createdBy: (string) | (null); createdAt: string; updatedAt: string; archivedAt: (string) | (null); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_SEGMENT_NOT_FOUND")>;
  };
  "analytics.segments.list": {
    input: { propertyId: string; includeArchived?: boolean | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<{ id: string; propertyId: string; name: string; filters: AnalyticsSegmentsCreateOutputFilters; status: ("active") | ("archived"); createdBy: (string) | (null); createdAt: string; updatedAt: string; archivedAt: (string) | (null); capabilities: { canManage: boolean; }; }>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("INVALID_CURSOR")>;
  };
  "analytics.segments.update": {
    input: { segmentId: string; name?: string | undefined; filters?: AnalyticsSegmentsCreateInputFilters | undefined; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; name: string; filters: AnalyticsSegmentsCreateOutputFilters; status: ("active") | ("archived"); createdBy: (string) | (null); createdAt: string; updatedAt: string; archivedAt: (string) | (null); capabilities: { canManage: boolean; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_SEGMENT_NOT_FOUND") | ("ANALYTICS_SEGMENT_ARCHIVED") | ("ANALYTICS_SEGMENT_DEFINITION_INVALID")>;
  };
  "analytics.serverEvents.create": {
    input: { propertyId: string; eventId: string; name: string; valueCents?: (number) | (null) | undefined; currency?: (string) | (null) | undefined; occurredAt?: (string) | (null) | undefined; contactId?: (string) | (null) | undefined; } & { confirm?: true | undefined; };
    output: { id: string; propertyId: string; eventId: string; name: string; occurredAt: string; delivery: ("delivered") | ("queued"); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_SERVER_EVENT_INVALID") | ("ANALYTICS_EVENT_NAME_RESERVED") | ("ANALYTICS_CONTACT_NOT_FOUND") | ("ANALYTICS_EVENT_ID_CONFLICT") | ("ANALYTICS_EVENT_NOT_STORED") | ("ANALYTICS_SERVER_EVENT_REJECTED") | ("ANALYTICS_SERVER_EVENTS_NOT_CONFIGURED")>;
  };
  "analytics.traffic.conversionSteps.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; steps: Array<({ kind: "event"; name: string; path?: { match: ("exact") | ("prefix"); value: string; } | undefined; route?: string | undefined; }) | ({ kind: "goal"; goalId: string; })>; windowHours?: number | undefined; breakdown?: ("utm_source") | ("utm_campaign") | ("device_class") | ("browser") | ("country") | ("variant") | undefined; experimentKey?: string | undefined; segmentId?: string | undefined; propertyId: string; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; };
    output: AnalyticsInsightsRunOutputResult2;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_GOAL_NOT_FOUND") | ("ANALYTICS_FUNNEL_DEFINITION_INVALID") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.traffic.overview.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; path?: string | undefined; route?: string | undefined; referrerHost?: string | undefined; utmSource?: string | undefined; utmCampaign?: string | undefined; country?: string | undefined; deviceClass?: string | undefined; browser?: string | undefined; os?: string | undefined; channel?: ("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct") | undefined; segmentId?: string | undefined; goalId?: string | undefined; limit?: number | undefined; };
    output: { id: string; site: { id: string; domain: string; }; window: { timeZone: string; preset: (string) | (null); startDate: string; endDate: string; startAt: string; endAt: string; }; totals: { visitors: number; pageviews: number; sessions: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }; visitorCounting: { kind: ("single_day") | ("daily_visitors_summed"); consentedShare: (number) | (null); }; visitorMix: { consentedVisitors: number; newVisitors: number; returningVisitors: number; }; goal: ({ id: string; name: string; revenueCurrency: (string) | (null); excludedRevenue: { events: number; currencies: Array<string>; }; }) | (null); days: Array<{ calendarDate: string; visitors: number; pageviews: number; sessions: number; }>; topPages: Array<{ path: string; pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; topRoutes: Array<{ route: string; pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; topReferrerHosts: Array<{ referrerHost: string; pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; topUtmSources: Array<{ utmSource: string; pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; topUtmCampaigns: Array<{ utmCampaign: string; pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; channels: Array<{ channel: ("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct"); pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; engagement: { bounceRate: (number) | (null); avgSessionDurationSeconds: (number) | (null); }; entryPages: Array<{ path: string; sessions: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; exitPages: Array<{ path: string; sessions: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; entryRoutes: Array<{ route: string; sessions: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; exitRoutes: Array<{ route: string; sessions: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; countries: Array<{ country: string; pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; devices: Array<{ deviceClass: string; pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; browsers: Array<{ browser: string; pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; operatingSystems: Array<{ os: string; pageviews: number; visitors: number; conversions: (number) | (null); conversionRate: (number) | (null); revenueCents: (number) | (null); currency: (string) | (null); }>; previous: { startDate: string; endDate: string; totals: { visitors: number; pageviews: number; sessions: number; }; engagement: { bounceRate: (number) | (null); avgSessionDurationSeconds: (number) | (null); }; }; changes: { visitors: (number) | (null); pageviews: (number) | (null); sessions: (number) | (null); bounceRate: (number) | (null); avgSessionDurationSeconds: (number) | (null); }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("NOT_FOUND") | ("VALIDATION_ERROR") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.usage.get": {
    input: { fromMonth: string; toMonth: string; propertyId?: string | undefined; };
    output: { id: "usage"; fromMonth: string; toMonth: string; rows: Array<{ propertyId: string; domain: (string) | (null); month: string; events: number; storageBytes: number; }>; totals: { events: number; storageBytes: number; }; months: Array<{ month: string; events: number; storageBytes: number; }>; dailyCap: { calendarDate: string; cap: number; sites: Array<{ propertyId: string; events: number; billedEvents: number; state: ("normal") | ("near_cap") | ("capped"); }>; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_USAGE_RANGE_INVALID") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.videos.byPage.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; videoId?: string | undefined; limit?: number | undefined; includeExperimentVariants?: boolean | undefined; };
    output: { id: string; site: { id: string; domain: string; }; videoId: (string) | (null); window: { timeZone: string; preset: (string) | (null); startDate: string; endDate: string; startAt: string; endAt: string; }; dailyTrend: Array<{ date: string; impressions: number; plays: number; watchSeconds: number; avgEngagementPercent: number; conversions: number; }>; pages: Array<{ path: string; impressions: number; plays: number; playRate: (number) | (null); watchSeconds: number; avgEngagementPercent: number; conversions: number; experimentVariants: Array<{ experimentKey: string; variant: string; impressions: number; plays: number; playRate: (number) | (null); watchSeconds: number; avgEngagementPercent: number; conversions: number; }>; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.videos.retention.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; videoId: string; };
    output: { id: string; site: { id: string; domain: string; }; videoId: string; window: { timeZone: string; preset: (string) | (null); startDate: string; endDate: string; startAt: string; endAt: string; }; totalViews: number; buckets: Array<{ bucketIndex: number; startPercent: number; endPercent: number; viewers: number; retentionPercent: number; }>; milestones: { p25: { viewers: number; rate: (number) | (null); }; p50: { viewers: number; rate: (number) | (null); }; p75: { viewers: number; rate: (number) | (null); }; p100: { viewers: number; rate: (number) | (null); }; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.videos.summary.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; videoId?: string | undefined; };
    output: { id: string; site: { id: string; domain: string; }; videoId: (string) | (null); window: AnalyticsAcquisitionBreakdownGetOutputWindow; current: AnalyticsVideosSummaryGetOutputCurrent; previous: AnalyticsVideosSummaryGetOutputCurrent; deltas: { embedLoads: { current: (number) | (null); previous: (number) | (null); absoluteDelta: (number) | (null); relativeDelta: (number) | (null); }; uniqueInViewportImpressions: { current: (number) | (null); previous: (number) | (null); absoluteDelta: (number) | (null); relativeDelta: (number) | (null); }; plays: { current: (number) | (null); previous: (number) | (null); absoluteDelta: (number) | (null); relativeDelta: (number) | (null); }; playRate: { current: (number) | (null); previous: (number) | (null); absoluteDelta: (number) | (null); relativeDelta: (number) | (null); }; totalWatchSeconds: { current: (number) | (null); previous: (number) | (null); absoluteDelta: (number) | (null); relativeDelta: (number) | (null); }; avgEngagementPercent: { current: (number) | (null); previous: (number) | (null); absoluteDelta: (number) | (null); relativeDelta: (number) | (null); }; ctaClicks: { current: (number) | (null); previous: (number) | (null); absoluteDelta: (number) | (null); relativeDelta: (number) | (null); }; totalAttributedConversions: { current: (number) | (null); previous: (number) | (null); absoluteDelta: (number) | (null); relativeDelta: (number) | (null); }; }; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
  "analytics.webVitals.alerts.create": {
    input: { propertyId: string; metric: ("lcp") | ("inp") | ("cls") | ("fcp") | ("ttfb"); threshold: number; path?: string | undefined; deviceClass?: ("desktop") | ("mobile") | ("tablet") | undefined; windowDays?: number | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsWebVitalsAlertsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_NOTIFICATION_LIMIT")>;
  };
  "analytics.webVitals.alerts.delete": {
    input: { alertId: string; } & { confirm?: true | undefined; };
    output: Record<string, never>;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_WEB_VITALS_ALERT_NOT_FOUND")>;
  };
  "analytics.webVitals.alerts.list": {
    input: { propertyId?: string | undefined; limit?: number | undefined; cursor?: string | undefined; };
    output: { items: Array<AnalyticsWebVitalsAlertsCreateOutput>; nextCursor: (string) | (null); };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
  };
  "analytics.webVitals.alerts.update": {
    input: { alertId: string; metric?: ("lcp") | ("inp") | ("cls") | ("fcp") | ("ttfb") | undefined; threshold?: number | undefined; path?: (string) | (null) | undefined; deviceClass?: (("desktop") | ("mobile") | ("tablet")) | (null) | undefined; windowDays?: number | undefined; paused?: boolean | undefined; } & { confirm?: true | undefined; };
    output: AnalyticsWebVitalsAlertsCreateOutput;
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_WEB_VITALS_ALERT_NOT_FOUND")>;
  };
  "analytics.webVitals.get": {
    input: { preset?: ("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date") | undefined; startDate?: string | undefined; endDate?: string | undefined; propertyId: string; navigationType?: ("hard") | ("soft") | undefined; pageKey?: ("path") | ("route") | undefined; country?: string | undefined; browser?: string | undefined; os?: string | undefined; deploymentId?: string | undefined; };
    output: { id: string; site: { id: string; domain: string; }; autocaptureSampleRate: number; navigationType: ("hard") | ("soft"); pageKey: ("path") | ("route"); window: { timeZone: string; preset: (string) | (null); startDate: string; endDate: string; startAt: string; endAt: string; }; thresholds: { lcp: { good: number; poor: number; }; fcp: { good: number; poor: number; }; ttfb: { good: number; poor: number; }; inp: { good: number; poor: number; }; cls: { good: number; poor: number; }; }; overall: { pageLoads: number; lcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; fcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; ttfb: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; inp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; cls: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; }; pages: Array<{ path: string; pageLoads: number; lcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; fcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; ttfb: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; inp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; cls: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; }>; devices: Array<{ deviceClass: string; pageLoads: number; lcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; fcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; ttfb: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; inp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; cls: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; }>; countries: Array<{ country: string; pageLoads: number; lcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; fcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; ttfb: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; inp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; cls: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; }>; browsers: Array<{ browser: string; pageLoads: number; lcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; fcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; ttfb: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; inp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; cls: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; }>; operatingSystems: Array<{ os: string; pageLoads: number; lcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; fcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; ttfb: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; inp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; cls: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; }>; deployments: Array<{ deploymentId: string; pageLoads: number; lcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; fcp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; ttfb: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; inp: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; cls: { samples: number; p50: (number) | (null); p75: (number) | (null); p95: (number) | (null); shares: { good: (number) | (null); needsImprovement: (number) | (null); poor: (number) | (null); }; rating: (("good") | ("needs_improvement") | ("poor")) | (null); }; }>; };
    error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("ANALYTICS_PROPERTY_NOT_FOUND") | ("ANALYTICS_EVENT_STORE_NOT_CONFIGURED") | ("ANALYTICS_EVENT_STORE_UNAVAILABLE")>;
  };
};

export type AnalyticsOperationId = keyof AnalyticsContractMap;

export const analyticsOperationIds = [
  "analytics.acquisition.breakdown.get",
  "analytics.acquisition.summary.get",
  "analytics.benchmarks.get",
  "analytics.capabilities.get",
  "analytics.cohorts.clients.list",
  "analytics.cohorts.get",
  "analytics.crawlers.list",
  "analytics.crm.influencedRevenue.get",
  "analytics.crm.influencedRevenue.payments.list",
  "analytics.crm.userActivity.get",
  "analytics.dashboards.create",
  "analytics.dashboards.delete",
  "analytics.dashboards.get",
  "analytics.dashboards.list",
  "analytics.dashboards.update",
  "analytics.data.delete",
  "analytics.data.export",
  "analytics.deployments.list",
  "analytics.events.definitions.list",
  "analytics.events.list",
  "analytics.events.trends.get",
  "analytics.experiments.allocation.update",
  "analytics.experiments.complete",
  "analytics.experiments.create",
  "analytics.experiments.get",
  "analytics.experiments.ledger.list",
  "analytics.experiments.list",
  "analytics.experiments.results.get",
  "analytics.experiments.start",
  "analytics.experiments.stop",
  "analytics.experiments.update",
  "analytics.experiments.variants.approve",
  "analytics.experiments.variants.propose",
  "analytics.experiments.variants.reject",
  "analytics.experiments.winners.publish",
  "analytics.flags.create",
  "analytics.flags.delete",
  "analytics.flags.get",
  "analytics.flags.list",
  "analytics.flags.propose",
  "analytics.flags.results.get",
  "analytics.flags.retirement.get",
  "analytics.flags.update",
  "analytics.funnel.bottleneck.get",
  "analytics.funnel.clients.list",
  "analytics.funnel.get",
  "analytics.goals.create",
  "analytics.goals.delete",
  "analytics.goals.list",
  "analytics.growthLoop.get",
  "analytics.growthLoop.update",
  "analytics.heatmaps.get",
  "analytics.heatmaps.snapshot.get",
  "analytics.insights.alerts.create",
  "analytics.insights.alerts.delete",
  "analytics.insights.alerts.list",
  "analytics.insights.alerts.update",
  "analytics.insights.create",
  "analytics.insights.delete",
  "analytics.insights.get",
  "analytics.insights.list",
  "analytics.insights.run",
  "analytics.insights.subscriptions.create",
  "analytics.insights.subscriptions.delete",
  "analytics.insights.subscriptions.list",
  "analytics.insights.subscriptions.update",
  "analytics.insights.update",
  "analytics.metricResults.get",
  "analytics.notFound.list",
  "analytics.paths.get",
  "analytics.properties.create",
  "analytics.properties.delete",
  "analytics.properties.get",
  "analytics.properties.keys.rotate",
  "analytics.properties.list",
  "analytics.properties.update",
  "analytics.realtime.get",
  "analytics.recordings.delete",
  "analytics.recordings.get",
  "analytics.recordings.goals.list",
  "analytics.recordings.list",
  "analytics.reportCsvExports.get",
  "analytics.reportResults.get",
  "analytics.reports.create",
  "analytics.reports.delete",
  "analytics.reports.get",
  "analytics.reports.list",
  "analytics.reports.schedule.delete",
  "analytics.reports.schedule.get",
  "analytics.reports.schedule.pause",
  "analytics.reports.schedule.resume",
  "analytics.reports.schedule.update",
  "analytics.reports.update",
  "analytics.retention.get",
  "analytics.searchConsole.landingPages.list",
  "analytics.searchConsole.summary.get",
  "analytics.segments.create",
  "analytics.segments.delete",
  "analytics.segments.list",
  "analytics.segments.update",
  "analytics.serverEvents.create",
  "analytics.traffic.conversionSteps.get",
  "analytics.traffic.overview.get",
  "analytics.usage.get",
  "analytics.videos.byPage.get",
  "analytics.videos.retention.get",
  "analytics.videos.summary.get",
  "analytics.webVitals.alerts.create",
  "analytics.webVitals.alerts.delete",
  "analytics.webVitals.alerts.list",
  "analytics.webVitals.alerts.update",
  "analytics.webVitals.get",
] as const satisfies readonly AnalyticsOperationId[];

export const analyticsOperationMetadata: Readonly<Record<AnalyticsOperationId, PublicApiOperationMetadata>> = {
  "analytics.acquisition.breakdown.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsAcquisitionBreakdownGet",
    contractUri: "moreflow://operations/analytics.acquisition.breakdown.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.acquisition.breakdown.get/output-schema",
    get errors() {
      return declaredErrors("analytics.acquisition.breakdown.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.acquisition.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsAcquisitionSummaryGet",
    contractUri: "moreflow://operations/analytics.acquisition.summary.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.acquisition.summary.get/output-schema",
    get errors() {
      return declaredErrors("analytics.acquisition.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.benchmarks.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsBenchmarksGet",
    contractUri: "moreflow://operations/analytics.benchmarks.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.benchmarks.get/output-schema",
    get errors() {
      return declaredErrors("analytics.benchmarks.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.capabilities.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsCapabilitiesGet",
    contractUri: "moreflow://operations/analytics.capabilities.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.capabilities.get/output-schema",
    get errors() {
      return declaredErrors("analytics.capabilities.get", [22,25,16,0,2,3,4,7,8,9,10,11,36]);
    }
  },
  "analytics.cohorts.clients.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsCohortsClientsList",
    contractUri: "moreflow://operations/analytics.cohorts.clients.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.cohorts.clients.list/output-schema",
    get errors() {
      return declaredErrors("analytics.cohorts.clients.list", [22,25,16,0,2,3,4,7,8,9,10,11,37]);
    }
  },
  "analytics.cohorts.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsCohortsGet",
    contractUri: "moreflow://operations/analytics.cohorts.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.cohorts.get/output-schema",
    get errors() {
      return declaredErrors("analytics.cohorts.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.crawlers.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsCrawlersList",
    contractUri: "moreflow://operations/analytics.crawlers.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.crawlers.list/output-schema",
    get errors() {
      return declaredErrors("analytics.crawlers.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,38,39,40]);
    }
  },
  "analytics.crm.influencedRevenue.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsCrmInfluencedRevenueGet",
    contractUri: "moreflow://operations/analytics.crm.influencedRevenue.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.crm.influencedRevenue.get/output-schema",
    get errors() {
      return declaredErrors("analytics.crm.influencedRevenue.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.crm.influencedRevenue.payments.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsCrmInfluencedRevenuePaymentsList",
    contractUri: "moreflow://operations/analytics.crm.influencedRevenue.payments.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.crm.influencedRevenue.payments.list/output-schema",
    get errors() {
      return declaredErrors("analytics.crm.influencedRevenue.payments.list", [22,25,16,0,2,3,4,7,8,9,10,11,41]);
    }
  },
  "analytics.crm.userActivity.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsCrmUserActivityGet",
    contractUri: "moreflow://operations/analytics.crm.userActivity.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.crm.userActivity.get/output-schema",
    get errors() {
      return declaredErrors("analytics.crm.userActivity.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.dashboards.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsDashboardsCreate",
    contractUri: "moreflow://operations/analytics.dashboards.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.dashboards.create/output-schema",
    get errors() {
      return declaredErrors("analytics.dashboards.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36,42,43,44]);
    }
  },
  "analytics.dashboards.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsDashboardsDelete",
    contractUri: "moreflow://operations/analytics.dashboards.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.dashboards.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.dashboards.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,45]);
    }
  },
  "analytics.dashboards.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsDashboardsGet",
    contractUri: "moreflow://operations/analytics.dashboards.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.dashboards.get/output-schema",
    get errors() {
      return declaredErrors("analytics.dashboards.get", [22,25,16,0,2,3,4,7,8,9,10,11,45]);
    }
  },
  "analytics.dashboards.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsDashboardsList",
    contractUri: "moreflow://operations/analytics.dashboards.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.dashboards.list/output-schema",
    get errors() {
      return declaredErrors("analytics.dashboards.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,40]);
    }
  },
  "analytics.dashboards.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsDashboardsUpdate",
    contractUri: "moreflow://operations/analytics.dashboards.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.dashboards.update/output-schema",
    get errors() {
      return declaredErrors("analytics.dashboards.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,45,46,47,48,44]);
    }
  },
  "analytics.data.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsDataDelete",
    contractUri: "moreflow://operations/analytics.data.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.data.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.data.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,49,38,39]);
    }
  },
  "analytics.data.export": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsDataExport",
    contractUri: "moreflow://operations/analytics.data.export/contract",
    outputSchemaUri: "moreflow://operations/analytics.data.export/output-schema",
    get errors() {
      return declaredErrors("analytics.data.export", [22,25,16,0,2,3,4,7,8,9,10,11,36,17,50,38,39]);
    }
  },
  "analytics.deployments.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsDeploymentsList",
    contractUri: "moreflow://operations/analytics.deployments.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.deployments.list/output-schema",
    get errors() {
      return declaredErrors("analytics.deployments.list", [22,25,16,2,3,4,7,8,9,10,11,36,51,52,53,40]);
    }
  },
  "analytics.events.definitions.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsEventsDefinitionsList",
    contractUri: "moreflow://operations/analytics.events.definitions.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.events.definitions.list/output-schema",
    get errors() {
      return declaredErrors("analytics.events.definitions.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,38,39,40]);
    }
  },
  "analytics.events.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsEventsList",
    contractUri: "moreflow://operations/analytics.events.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.events.list/output-schema",
    get errors() {
      return declaredErrors("analytics.events.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,38,39,40]);
    }
  },
  "analytics.events.trends.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsEventsTrendsGet",
    contractUri: "moreflow://operations/analytics.events.trends.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.events.trends.get/output-schema",
    get errors() {
      return declaredErrors("analytics.events.trends.get", [22,25,2,3,4,7,8,9,10,11,36,54,55,56,38,39]);
    }
  },
  "analytics.experiments.allocation.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsAllocationUpdate",
    contractUri: "moreflow://operations/analytics.experiments.allocation.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.allocation.update/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.allocation.update", [22,25,16,0,1,2,3,4,5,6,8,9,10,11,57,58,59,60,61,62]);
    }
  },
  "analytics.experiments.complete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsComplete",
    contractUri: "moreflow://operations/analytics.experiments.complete/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.complete/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.complete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,58,63,64,65]);
    }
  },
  "analytics.experiments.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsCreate",
    contractUri: "moreflow://operations/analytics.experiments.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.create/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.create", [22,25,16,0,1,2,3,4,5,6,8,9,10,11,57,36,66,67,68,69,70,71]);
    }
  },
  "analytics.experiments.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsExperimentsGet",
    contractUri: "moreflow://operations/analytics.experiments.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.get/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.get", [22,25,16,0,2,3,4,7,8,9,10,11,58]);
    }
  },
  "analytics.experiments.ledger.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsExperimentsLedgerList",
    contractUri: "moreflow://operations/analytics.experiments.ledger.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.ledger.list/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.ledger.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "analytics.experiments.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsExperimentsList",
    contractUri: "moreflow://operations/analytics.experiments.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.list/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,17]);
    }
  },
  "analytics.experiments.results.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsExperimentsResultsGet",
    contractUri: "moreflow://operations/analytics.experiments.results.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.results.get/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.results.get", [22,25,2,3,4,7,8,9,10,11,58,54,55,72,73,74,61]);
    }
  },
  "analytics.experiments.start": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsStart",
    contractUri: "moreflow://operations/analytics.experiments.start/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.start/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.start", [22,25,16,0,1,2,3,4,5,6,8,9,10,11,57,58,75,64,76]);
    }
  },
  "analytics.experiments.stop": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsStop",
    contractUri: "moreflow://operations/analytics.experiments.stop/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.stop/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.stop", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,58,63,64]);
    }
  },
  "analytics.experiments.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsUpdate",
    contractUri: "moreflow://operations/analytics.experiments.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.update/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.update", [22,25,0,1,2,3,4,5,6,8,9,10,11,57,58,77,78,76,79]);
    }
  },
  "analytics.experiments.variants.approve": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsVariantsApprove",
    contractUri: "moreflow://operations/analytics.experiments.variants.approve/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.variants.approve/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.variants.approve", [22,25,16,0,1,2,3,4,5,6,8,9,10,11,57,58,80,81,82,83]);
    }
  },
  "analytics.experiments.variants.propose": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsVariantsPropose",
    contractUri: "moreflow://operations/analytics.experiments.variants.propose/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.variants.propose/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.variants.propose", [22,25,16,0,2,3,4,5,6,8,9,10,11,57,58,84,85,86,87,88]);
    }
  },
  "analytics.experiments.variants.reject": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsVariantsReject",
    contractUri: "moreflow://operations/analytics.experiments.variants.reject/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.variants.reject/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.variants.reject", [22,25,16,0,2,3,4,5,6,8,9,10,11,57,58,80,81,89]);
    }
  },
  "analytics.experiments.winners.publish": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsExperimentsWinnersPublish",
    contractUri: "moreflow://operations/analytics.experiments.winners.publish/contract",
    outputSchemaUri: "moreflow://operations/analytics.experiments.winners.publish/output-schema",
    get errors() {
      return declaredErrors("analytics.experiments.winners.publish", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,58,90,91,92,93,94]);
    }
  },
  "analytics.flags.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsFlagsCreate",
    contractUri: "moreflow://operations/analytics.flags.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.flags.create/output-schema",
    get errors() {
      return declaredErrors("analytics.flags.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36,95,96,94]);
    }
  },
  "analytics.flags.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsFlagsDelete",
    contractUri: "moreflow://operations/analytics.flags.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.flags.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.flags.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,97,98]);
    }
  },
  "analytics.flags.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsFlagsGet",
    contractUri: "moreflow://operations/analytics.flags.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.flags.get/output-schema",
    get errors() {
      return declaredErrors("analytics.flags.get", [22,25,16,0,2,3,4,7,8,9,10,11,97]);
    }
  },
  "analytics.flags.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsFlagsList",
    contractUri: "moreflow://operations/analytics.flags.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.flags.list/output-schema",
    get errors() {
      return declaredErrors("analytics.flags.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,40]);
    }
  },
  "analytics.flags.propose": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsFlagsPropose",
    contractUri: "moreflow://operations/analytics.flags.propose/contract",
    outputSchemaUri: "moreflow://operations/analytics.flags.propose/output-schema",
    get errors() {
      return declaredErrors("analytics.flags.propose", [22,25,16,0,2,3,4,5,6,8,9,10,11,57,36,99,87,100]);
    }
  },
  "analytics.flags.results.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsFlagsResultsGet",
    contractUri: "moreflow://operations/analytics.flags.results.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.flags.results.get/output-schema",
    get errors() {
      return declaredErrors("analytics.flags.results.get", [22,25,0,2,3,4,7,8,9,10,11,101,102,103,104,105]);
    }
  },
  "analytics.flags.retirement.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsFlagsRetirementGet",
    contractUri: "moreflow://operations/analytics.flags.retirement.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.flags.retirement.get/output-schema",
    get errors() {
      return declaredErrors("analytics.flags.retirement.get", [22,25,16,0,2,3,4,7,8,9,10,11,101,102,104,105]);
    }
  },
  "analytics.flags.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsFlagsUpdate",
    contractUri: "moreflow://operations/analytics.flags.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.flags.update/output-schema",
    get errors() {
      return declaredErrors("analytics.flags.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,97,106,107,108]);
    }
  },
  "analytics.funnel.bottleneck.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsFunnelBottleneckGet",
    contractUri: "moreflow://operations/analytics.funnel.bottleneck.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.funnel.bottleneck.get/output-schema",
    get errors() {
      return declaredErrors("analytics.funnel.bottleneck.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.funnel.clients.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsFunnelClientsList",
    contractUri: "moreflow://operations/analytics.funnel.clients.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.funnel.clients.list/output-schema",
    get errors() {
      return declaredErrors("analytics.funnel.clients.list", [22,25,16,0,2,3,4,7,8,9,10,11,109]);
    }
  },
  "analytics.funnel.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsFunnelGet",
    contractUri: "moreflow://operations/analytics.funnel.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.funnel.get/output-schema",
    get errors() {
      return declaredErrors("analytics.funnel.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.goals.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsGoalsCreate",
    contractUri: "moreflow://operations/analytics.goals.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.goals.create/output-schema",
    get errors() {
      return declaredErrors("analytics.goals.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36,110,111]);
    }
  },
  "analytics.goals.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsGoalsDelete",
    contractUri: "moreflow://operations/analytics.goals.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.goals.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.goals.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,112]);
    }
  },
  "analytics.goals.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsGoalsList",
    contractUri: "moreflow://operations/analytics.goals.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.goals.list/output-schema",
    get errors() {
      return declaredErrors("analytics.goals.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,40]);
    }
  },
  "analytics.growthLoop.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsGrowthLoopGet",
    contractUri: "moreflow://operations/analytics.growthLoop.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.growthLoop.get/output-schema",
    get errors() {
      return declaredErrors("analytics.growthLoop.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.growthLoop.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsGrowthLoopUpdate",
    contractUri: "moreflow://operations/analytics.growthLoop.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.growthLoop.update/output-schema",
    get errors() {
      return declaredErrors("analytics.growthLoop.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36]);
    }
  },
  "analytics.heatmaps.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsHeatmapsGet",
    contractUri: "moreflow://operations/analytics.heatmaps.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.heatmaps.get/output-schema",
    get errors() {
      return declaredErrors("analytics.heatmaps.get", [22,25,16,0,2,3,4,7,8,9,10,11,36,52,113]);
    }
  },
  "analytics.heatmaps.snapshot.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsHeatmapsSnapshotGet",
    contractUri: "moreflow://operations/analytics.heatmaps.snapshot.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.heatmaps.snapshot.get/output-schema",
    get errors() {
      return declaredErrors("analytics.heatmaps.snapshot.get", [22,25,16,0,2,3,4,7,8,9,10,11,36,114,115,116]);
    }
  },
  "analytics.insights.alerts.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsInsightsAlertsCreate",
    contractUri: "moreflow://operations/analytics.insights.alerts.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.alerts.create/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.alerts.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,117,118,119,120]);
    }
  },
  "analytics.insights.alerts.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsInsightsAlertsDelete",
    contractUri: "moreflow://operations/analytics.insights.alerts.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.alerts.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.alerts.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,121]);
    }
  },
  "analytics.insights.alerts.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsInsightsAlertsList",
    contractUri: "moreflow://operations/analytics.insights.alerts.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.alerts.list/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.alerts.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "analytics.insights.alerts.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsInsightsAlertsUpdate",
    contractUri: "moreflow://operations/analytics.insights.alerts.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.alerts.update/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.alerts.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,121,119]);
    }
  },
  "analytics.insights.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsInsightsCreate",
    contractUri: "moreflow://operations/analytics.insights.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.create/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36,122]);
    }
  },
  "analytics.insights.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsInsightsDelete",
    contractUri: "moreflow://operations/analytics.insights.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,123]);
    }
  },
  "analytics.insights.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsInsightsGet",
    contractUri: "moreflow://operations/analytics.insights.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.get/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.get", [22,25,16,0,2,3,4,7,8,9,10,11,123]);
    }
  },
  "analytics.insights.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsInsightsList",
    contractUri: "moreflow://operations/analytics.insights.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.list/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,40]);
    }
  },
  "analytics.insights.run": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsInsightsRun",
    contractUri: "moreflow://operations/analytics.insights.run/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.run/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.run", [22,25,2,3,4,7,8,9,10,11,123,124,125,36,126,127,54,55,38,39,128]);
    }
  },
  "analytics.insights.subscriptions.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsInsightsSubscriptionsCreate",
    contractUri: "moreflow://operations/analytics.insights.subscriptions.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.subscriptions.create/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.subscriptions.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,117,118,129,130,131]);
    }
  },
  "analytics.insights.subscriptions.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsInsightsSubscriptionsDelete",
    contractUri: "moreflow://operations/analytics.insights.subscriptions.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.subscriptions.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.subscriptions.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,132]);
    }
  },
  "analytics.insights.subscriptions.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsInsightsSubscriptionsList",
    contractUri: "moreflow://operations/analytics.insights.subscriptions.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.subscriptions.list/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.subscriptions.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "analytics.insights.subscriptions.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsInsightsSubscriptionsUpdate",
    contractUri: "moreflow://operations/analytics.insights.subscriptions.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.subscriptions.update/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.subscriptions.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,132]);
    }
  },
  "analytics.insights.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsInsightsUpdate",
    contractUri: "moreflow://operations/analytics.insights.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.insights.update/output-schema",
    get errors() {
      return declaredErrors("analytics.insights.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,123,124,133]);
    }
  },
  "analytics.metricResults.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsMetricResultsGet",
    contractUri: "moreflow://operations/analytics.metricResults.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.metricResults.get/output-schema",
    get errors() {
      return declaredErrors("analytics.metricResults.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.notFound.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsNotFoundList",
    contractUri: "moreflow://operations/analytics.notFound.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.notFound.list/output-schema",
    get errors() {
      return declaredErrors("analytics.notFound.list", [22,25,2,3,4,7,8,9,10,11,36,38,39,54,134,40]);
    }
  },
  "analytics.paths.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsPathsGet",
    contractUri: "moreflow://operations/analytics.paths.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.paths.get/output-schema",
    get errors() {
      return declaredErrors("analytics.paths.get", [22,25,2,3,4,7,8,9,10,11,36,135,54,55,38,39]);
    }
  },
  "analytics.properties.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsPropertiesCreate",
    contractUri: "moreflow://operations/analytics.properties.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.properties.create/output-schema",
    get errors() {
      return declaredErrors("analytics.properties.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,136,137]);
    }
  },
  "analytics.properties.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsPropertiesDelete",
    contractUri: "moreflow://operations/analytics.properties.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.properties.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.properties.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36,138]);
    }
  },
  "analytics.properties.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsPropertiesGet",
    contractUri: "moreflow://operations/analytics.properties.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.properties.get/output-schema",
    get errors() {
      return declaredErrors("analytics.properties.get", [22,25,16,0,2,3,4,7,8,9,10,11,36,53]);
    }
  },
  "analytics.properties.keys.rotate": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsPropertiesKeysRotate",
    contractUri: "moreflow://operations/analytics.properties.keys.rotate/contract",
    outputSchemaUri: "moreflow://operations/analytics.properties.keys.rotate/output-schema",
    get errors() {
      return declaredErrors("analytics.properties.keys.rotate", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36,139]);
    }
  },
  "analytics.properties.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsPropertiesList",
    contractUri: "moreflow://operations/analytics.properties.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.properties.list/output-schema",
    get errors() {
      return declaredErrors("analytics.properties.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "analytics.properties.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsPropertiesUpdate",
    contractUri: "moreflow://operations/analytics.properties.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.properties.update/output-schema",
    get errors() {
      return declaredErrors("analytics.properties.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36,140]);
    }
  },
  "analytics.realtime.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsRealtimeGet",
    contractUri: "moreflow://operations/analytics.realtime.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.realtime.get/output-schema",
    get errors() {
      return declaredErrors("analytics.realtime.get", [22,25,16,0,2,3,4,7,8,9,10,11,36,52,53]);
    }
  },
  "analytics.recordings.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsRecordingsDelete",
    contractUri: "moreflow://operations/analytics.recordings.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.recordings.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.recordings.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,141,142]);
    }
  },
  "analytics.recordings.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsRecordingsGet",
    contractUri: "moreflow://operations/analytics.recordings.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.recordings.get/output-schema",
    get errors() {
      return declaredErrors("analytics.recordings.get", [22,25,16,0,2,3,4,7,8,9,10,11,141,143]);
    }
  },
  "analytics.recordings.goals.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 3,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsRecordingsGoalsList",
    contractUri: "moreflow://operations/analytics.recordings.goals.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.recordings.goals.list/output-schema",
    get errors() {
      return declaredErrors("analytics.recordings.goals.list", [22,25,16,0,2,3,4,7,8,9,10,11,141,144,38,145,146]);
    }
  },
  "analytics.recordings.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsRecordingsList",
    contractUri: "moreflow://operations/analytics.recordings.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.recordings.list/output-schema",
    get errors() {
      return declaredErrors("analytics.recordings.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,143,40]);
    }
  },
  "analytics.reportCsvExports.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsReportCsvExportsGet",
    contractUri: "moreflow://operations/analytics.reportCsvExports.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.reportCsvExports.get/output-schema",
    get errors() {
      return declaredErrors("analytics.reportCsvExports.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.reportResults.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsReportResultsGet",
    contractUri: "moreflow://operations/analytics.reportResults.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.reportResults.get/output-schema",
    get errors() {
      return declaredErrors("analytics.reportResults.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.reports.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsReportsCreate",
    contractUri: "moreflow://operations/analytics.reports.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.create/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "analytics.reports.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsReportsDelete",
    contractUri: "moreflow://operations/analytics.reports.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "analytics.reports.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsReportsGet",
    contractUri: "moreflow://operations/analytics.reports.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.get/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.reports.list": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsReportsList",
    contractUri: "moreflow://operations/analytics.reports.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.list/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "analytics.reports.schedule.delete": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsReportsScheduleDelete",
    contractUri: "moreflow://operations/analytics.reports.schedule.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.schedule.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.schedule.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "analytics.reports.schedule.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsReportsScheduleGet",
    contractUri: "moreflow://operations/analytics.reports.schedule.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.schedule.get/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.schedule.get", [22,25,16,0,2,3,4,7,8,9,10,11]);
    }
  },
  "analytics.reports.schedule.pause": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsReportsSchedulePause",
    contractUri: "moreflow://operations/analytics.reports.schedule.pause/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.schedule.pause/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.schedule.pause", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "analytics.reports.schedule.resume": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsReportsScheduleResume",
    contractUri: "moreflow://operations/analytics.reports.schedule.resume/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.schedule.resume/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.schedule.resume", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "analytics.reports.schedule.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsReportsScheduleUpdate",
    contractUri: "moreflow://operations/analytics.reports.schedule.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.schedule.update/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.schedule.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,147,148]);
    }
  },
  "analytics.reports.update": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsReportsUpdate",
    contractUri: "moreflow://operations/analytics.reports.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.reports.update/output-schema",
    get errors() {
      return declaredErrors("analytics.reports.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11]);
    }
  },
  "analytics.retention.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsRetentionGet",
    contractUri: "moreflow://operations/analytics.retention.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.retention.get/output-schema",
    get errors() {
      return declaredErrors("analytics.retention.get", [22,25,2,3,4,7,8,9,10,11,36,38,53,54,134]);
    }
  },
  "analytics.searchConsole.landingPages.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsSearchConsoleLandingPagesList",
    contractUri: "moreflow://operations/analytics.searchConsole.landingPages.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.searchConsole.landingPages.list/output-schema",
    get errors() {
      return declaredErrors("analytics.searchConsole.landingPages.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,149,150,151,40]);
    }
  },
  "analytics.searchConsole.summary.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsSearchConsoleSummaryGet",
    contractUri: "moreflow://operations/analytics.searchConsole.summary.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.searchConsole.summary.get/output-schema",
    get errors() {
      return declaredErrors("analytics.searchConsole.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11,36,149,150,151]);
    }
  },
  "analytics.segments.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsSegmentsCreate",
    contractUri: "moreflow://operations/analytics.segments.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.segments.create/output-schema",
    get errors() {
      return declaredErrors("analytics.segments.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36,152]);
    }
  },
  "analytics.segments.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsSegmentsDelete",
    contractUri: "moreflow://operations/analytics.segments.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.segments.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.segments.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,153]);
    }
  },
  "analytics.segments.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsSegmentsList",
    contractUri: "moreflow://operations/analytics.segments.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.segments.list/output-schema",
    get errors() {
      return declaredErrors("analytics.segments.list", [22,25,16,0,2,3,4,7,8,9,10,11,36,40]);
    }
  },
  "analytics.segments.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsSegmentsUpdate",
    contractUri: "moreflow://operations/analytics.segments.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.segments.update/output-schema",
    get errors() {
      return declaredErrors("analytics.segments.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,153,154,155]);
    }
  },
  "analytics.serverEvents.create": {
    kind: "mutation",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsServerEventsCreate",
    contractUri: "moreflow://operations/analytics.serverEvents.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.serverEvents.create/output-schema",
    get errors() {
      return declaredErrors("analytics.serverEvents.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,156,157,158,159,160,161,162,163]);
    }
  },
  "analytics.traffic.conversionSteps.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsTrafficConversionStepsGet",
    contractUri: "moreflow://operations/analytics.traffic.conversionSteps.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.traffic.conversionSteps.get/output-schema",
    get errors() {
      return declaredErrors("analytics.traffic.conversionSteps.get", [22,25,2,3,4,7,8,9,10,11,36,126,164,54,55,38,39]);
    }
  },
  "analytics.traffic.overview.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsTrafficOverviewGet",
    contractUri: "moreflow://operations/analytics.traffic.overview.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.traffic.overview.get/output-schema",
    get errors() {
      return declaredErrors("analytics.traffic.overview.get", [22,25,2,3,4,7,8,9,10,11,36,165,134,38,39]);
    }
  },
  "analytics.usage.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsUsageGet",
    contractUri: "moreflow://operations/analytics.usage.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.usage.get/output-schema",
    get errors() {
      return declaredErrors("analytics.usage.get", [22,25,16,0,2,3,4,7,8,9,10,11,166,36,38,39]);
    }
  },
  "analytics.videos.byPage.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsVideosByPageGet",
    contractUri: "moreflow://operations/analytics.videos.byPage.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.videos.byPage.get/output-schema",
    get errors() {
      return declaredErrors("analytics.videos.byPage.get", [22,25,16,0,2,3,4,7,8,9,10,11,36,38,39]);
    }
  },
  "analytics.videos.retention.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsVideosRetentionGet",
    contractUri: "moreflow://operations/analytics.videos.retention.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.videos.retention.get/output-schema",
    get errors() {
      return declaredErrors("analytics.videos.retention.get", [22,25,16,0,2,3,4,7,8,9,10,11,36,38,39]);
    }
  },
  "analytics.videos.summary.get": {
    kind: "query",
    stability: "beta",
    contractVersion: 2,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsVideosSummaryGet",
    contractUri: "moreflow://operations/analytics.videos.summary.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.videos.summary.get/output-schema",
    get errors() {
      return declaredErrors("analytics.videos.summary.get", [22,25,16,0,2,3,4,7,8,9,10,11,36,38,39]);
    }
  },
  "analytics.webVitals.alerts.create": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsWebVitalsAlertsCreate",
    contractUri: "moreflow://operations/analytics.webVitals.alerts.create/contract",
    outputSchemaUri: "moreflow://operations/analytics.webVitals.alerts.create/output-schema",
    get errors() {
      return declaredErrors("analytics.webVitals.alerts.create", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,36,167]);
    }
  },
  "analytics.webVitals.alerts.delete": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsWebVitalsAlertsDelete",
    contractUri: "moreflow://operations/analytics.webVitals.alerts.delete/contract",
    outputSchemaUri: "moreflow://operations/analytics.webVitals.alerts.delete/output-schema",
    get errors() {
      return declaredErrors("analytics.webVitals.alerts.delete", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,168]);
    }
  },
  "analytics.webVitals.alerts.list": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: true,
    method: "analyticsWebVitalsAlertsList",
    contractUri: "moreflow://operations/analytics.webVitals.alerts.list/contract",
    outputSchemaUri: "moreflow://operations/analytics.webVitals.alerts.list/output-schema",
    get errors() {
      return declaredErrors("analytics.webVitals.alerts.list", [22,25,16,0,2,3,4,7,8,9,10,11,17]);
    }
  },
  "analytics.webVitals.alerts.update": {
    kind: "mutation",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: true,
    cursor: false,
    method: "analyticsWebVitalsAlertsUpdate",
    contractUri: "moreflow://operations/analytics.webVitals.alerts.update/contract",
    outputSchemaUri: "moreflow://operations/analytics.webVitals.alerts.update/output-schema",
    get errors() {
      return declaredErrors("analytics.webVitals.alerts.update", [22,25,16,0,1,2,3,4,5,6,7,8,9,10,11,168]);
    }
  },
  "analytics.webVitals.get": {
    kind: "query",
    stability: "stable",
    contractVersion: 1,
    idempotencyRequired: false,
    cursor: false,
    method: "analyticsWebVitalsGet",
    contractUri: "moreflow://operations/analytics.webVitals.get/contract",
    outputSchemaUri: "moreflow://operations/analytics.webVitals.get/output-schema",
    get errors() {
      return declaredErrors("analytics.webVitals.get", [22,25,16,0,2,3,4,7,8,9,10,11,36,52,53]);
    }
  },
};

/** `client.analytics` and `createAnalyticsClient()`: methods named without the `analytics` prefix. */
export interface AnalyticsModuleClient {
  /**
   * Get analytics acquisition breakdown.
   *
   * Groups the canonical funnel cohort by channel (google, meta, tiktok, openai for ChatGPT Ads,
   * other lead sources, none) with campaign sub-rows, by address state with city sub-rows, or by
   * webinar, and groups website sessions by landing page (groupBy landing_page: visitors and
   * sessions only, since leads carry no landing page). Each channel and campaign row also carries
   * its website stage (visitors, sessions, landingConversionRate = leads ÷ visitors,
   * costPerVisitorCents = spend ÷ visitors), joined on the same channel and campaign keys; visitors
   * come from the website event store and are null when it is not configured: the meeting type of
   * each client's first webinar registration through public booking, counted up to the query end
   * (cancelled registrations count; clients without one share 'none'; no spend on webinar rows).
   * Uses the canonical funnel view in moreflow: the cohort is every client created in the window
   * (account time zone), a stage counts when the client reached that status by the window end, and
   * revenue is the cohort’s succeeded payments by the window end, gross minus refunds. Ad spend
   * comes from the persisted Google, Meta and TikTok history (scheduled sync, never a live provider
   * call) in the reporting currency. Campaign spend is matched by provider campaign ID
   * (utm_campaignid, else a utm_campaign that equals the ID); spend no campaign explains sits on the
   * channel's 'none' campaign row, so campaigns sum to their channel and channel spend sums to
   * totals.adSpendCents. Row keys are valid channel/campaign/state/city/webinar filters here and in
   * the client drill-down in the moreflow app (using window.current.dateFrom/dateTo). Anomalies flag
   * a change of at least ±30 % against the previous period in cost per lead per paid channel and
   * no-show rate per campaign, where the row had at least 10 leads or 100.00 spend in either period.
   *
   * Operation `analytics.acquisition.breakdown.get` (query, beta, contract v2).
   *
   * @example Channels and campaigns of the last 30 days
   * ```ts
   * await moreflow.analytics.acquisitionBreakdownGet({
   *   preset: "last_30_days",
   *   groupBy: "channel"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  acquisitionBreakdownGet(
    input?: AnalyticsContractMap["analytics.acquisition.breakdown.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.acquisition.breakdown.get"]['output']>;

  /**
   * Get analytics acquisition summary.
   *
   * Resolves the range (preset or startDate/endDate) in the account time zone and returns the KPIs
   * of the current and the previous equal-length period. Uses the canonical funnel view in moreflow:
   * the cohort is every client created in the window (account time zone), a stage counts when the
   * client reached that status by the window end, and revenue is the cohort’s succeeded payments by
   * the window end, gross minus refunds. Ad spend comes from the persisted Google, Meta and TikTok
   * history (scheduled sync, never a live provider call) in the reporting currency. ROAS is
   * attributed (paid-channel cohort revenue ÷ spend) when any lead of the window came from Google,
   * Meta, TikTok or ChatGPT Ads, else blended (collected revenue ÷ spend), as roasBasis states.
   *
   * Operation `analytics.acquisition.summary.get` (query, beta, contract v2).
   *
   * @example This month versus the previous period
   * ```ts
   * await moreflow.analytics.acquisitionSummaryGet({
   *   preset: "this_month"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  acquisitionSummaryGet(
    input?: AnalyticsContractMap["analytics.acquisition.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.acquisition.summary.get"]['output']>;

  /**
   * Get analytics benchmark.
   *
   * Returns the latest published month of pooled cells: stage rates (landing conversion, booking,
   * show, close, payment) and experiment win rates by surface and change type. A cell is published
   * only with at least 10 distinct accounts and no account above 25 % of its volume; counts are
   * rounded to 5 and rates to whole percent. Returns available false with a reason when pooling is
   * off for the platform or the account, the account has no niche, or nothing is published.
   *
   * Operation `analytics.benchmarks.get` (query, stable, contract v1).
   *
   * @example Stage benchmarks of my niche
   * ```ts
   * await moreflow.analytics.benchmarksGet({
   *   stages: [
   *     "landing_conversion",
   *     "close_rate"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  benchmarksGet(
    input?: AnalyticsContractMap["analytics.benchmarks.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.benchmarks.get"]['output']>;

  /**
   * Get analytics capabilities.
   *
   * Returns canManage (sites, flags, insights, dashboards, recordings), experimentsIncluded and
   * canRunExperiments, and with propertyId the session replay state (replay.reason names what keeps
   * new recordings off).
   *
   * Operation `analytics.capabilities.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Capabilities
   * ```ts
   * await moreflow.analytics.capabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  capabilitiesGet(
    input?: AnalyticsContractMap["analytics.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.capabilities.get"]['output']>;

  /**
   * List analytics cohorts clients.
   *
   * Returns a cursor-paginated page of client ids and display names in one cohort, identified by
   * cohortKey: a YYYY-MM month for creation_month grouping or the lead source (or unknown) for
   * source grouping, as returned by analytics.cohorts.get with the same window and filters. Only
   * owners and admins get rows; others get an empty page.
   *
   * Operation `analytics.cohorts.clients.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("analytics.cohorts.clients.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.cohorts.clients.list`.
   *
   * @example Clients created in March 2026
   * ```ts
   * await moreflow.analytics.cohortsClientsList({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   cohortKey: "2026-03"
   * });
   * ```
   *
   * @example Clients from the website form cohort
   * ```ts
   * await moreflow.analytics.cohortsClientsList({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   grouping: "source",
   *   cohortKey: "form",
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.cohortsClientsList({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   source: "source_value",
   *   createdByUserId: "11111111-2222-4333-8444-000000000001",
   *   channel: "channel_value",
   *   campaign: "campaign_value",
   *   state: "state_value",
   *   city: "city_value",
   *   webinar: "webinar_value",
   *   granularity: "week",
   *   grouping: "creation_month",
   *   cohortKey: "cohortKey_value",
   *   limit: 1,
   *   cursor: "cursor_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  cohortsClientsList(
    input: AnalyticsContractMap["analytics.cohorts.clients.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.cohorts.clients.list"]['output']>;

  /**
   * Get analytics cohort.
   *
   * Groups the clients created in the window (at most 370 days) by creation month or lead source and
   * returns, per weekly or monthly period, client and paid-client counts, conversion percent,
   * revenue in cents, and stage counts. Accepts the same filters as analytics.funnel.get. Only
   * owners and admins see figures; others get empty cohorts with canView false. Call
   * analytics.cohorts.clients.list with a returned cohort key to see its clients.
   *
   * Operation `analytics.cohorts.get` (query, beta, contract v2).
   *
   * @example Monthly cohorts by creation month
   * ```ts
   * await moreflow.analytics.cohortsGet({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example Weekly cohorts grouped by lead source
   * ```ts
   * await moreflow.analytics.cohortsGet({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   granularity: "week",
   *   grouping: "source"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.cohortsGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   source: "source_value",
   *   createdByUserId: "11111111-2222-4333-8444-000000000003",
   *   channel: "channel_value",
   *   campaign: "campaign_value",
   *   state: "state_value",
   *   city: "city_value",
   *   webinar: "webinar_value",
   *   granularity: "week",
   *   grouping: "creation_month"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  cohortsGet(
    input: AnalyticsContractMap["analytics.cohorts.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.cohorts.get"]['output']>;

  /**
   * List crawler fetches of pages.
   *
   * Counts the HTML page fetches the routing worker recorded for crawlers (Googlebot, Bingbot,
   * GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot and the other families of the SEO
   * audit list) per stored path and family, in the range, in the account time zone. Crawler fetches
   * are not visitors and never appear in the traffic reports. A family is claimed by its user agent
   * unless Cloudflare verified it (verifiedFetches). Read-only.
   *
   * Operation `analytics.crawlers.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.crawlers.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.crawlers.list`.
   *
   * @example Crawler fetches, last 30 days
   * ```ts
   * await moreflow.analytics.crawlersList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  crawlersList(
    input: AnalyticsContractMap["analytics.crawlers.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.crawlers.list"]['output']>;

  /**
   * Get analytics crm influenced revenue.
   *
   * Splits each paid payment in the optional startAt to endAt range across the members whose calls,
   * messages, follow-ups, meetings, or manual touches on that client happened within lookbackDays (1
   * to 365, default 90) before the payment, weighted by touch count. Returns per-rep revenue cents
   * and touch counts plus unattributed revenue. Only owners and admins see figures; others get zeros
   * with canView false. Call analytics.crm.influencedRevenue.payments.list for one rep’s payments.
   *
   * Operation `analytics.crm.influencedRevenue.get` (query, beta, contract v2).
   *
   * @example Influenced revenue in Q2 2026
   * ```ts
   * await moreflow.analytics.crmInfluencedRevenueGet({
   *   startAt: "2026-04-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example Influenced revenue with a 30-day lookback
   * ```ts
   * await moreflow.analytics.crmInfluencedRevenueGet({
   *   startAt: "2026-06-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   lookbackDays: 30
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.crmInfluencedRevenueGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   lookbackDays: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  crmInfluencedRevenueGet(
    input?: AnalyticsContractMap["analytics.crm.influencedRevenue.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.crm.influencedRevenue.get"]['output']>;

  /**
   * List analytics crm influenced revenue payments.
   *
   * Returns one page of the paid payments behind CRM influenced revenue in the optional startAt to
   * endAt window, each with the share credited to a rep and the verified calls, messages, follow-ups
   * and meetings that earned it within lookbackDays. Optionally narrow to one user; pass nextCursor
   * back as cursor for the next page. Use analytics.crm.influencedRevenue.get for the per-rep
   * totals.
   *
   * Operation `analytics.crm.influencedRevenue.payments.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("analytics.crm.influencedRevenue.payments.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.crm.influencedRevenue.payments.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.crmInfluencedRevenuePaymentsList({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   lookbackDays: 1,
   *   userId: "11111111-2222-4333-8444-000000000007",
   *   limit: 1,
   *   cursor: "cursor_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  crmInfluencedRevenuePaymentsList(
    input: AnalyticsContractMap["analytics.crm.influencedRevenue.payments.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.crm.influencedRevenue.payments.list"]['output']>;

  /**
   * Get analytics crm user activity.
   *
   * Returns one row per account member with their role and counts of created clients, notes,
   * follow-ups, meetings, contracts, calls, and files in the optional startAt to endAt range. Only
   * owners and admins see rows; other members get an empty list with canView false. Use
   * analytics.crm.influencedRevenue.get for the revenue those members influenced.
   *
   * Operation `analytics.crm.userActivity.get` (query, beta, contract v2).
   *
   * @example Team activity in May 2026
   * ```ts
   * await moreflow.analytics.crmUserActivityGet({
   *   startAt: "2026-05-01T00:00:00.000Z",
   *   endAt: "2026-05-31T23:59:59.999Z"
   * });
   * ```
   *
   * @example Team activity for all time
   * ```ts
   * await moreflow.analytics.crmUserActivityGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.crmUserActivityGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  crmUserActivityGet(
    input?: AnalyticsContractMap["analytics.crm.userActivity.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.crm.userActivity.get"]['output']>;

  /**
   * Create a dashboard.
   *
   * Owners and administrators create a dashboard with items in display order. Each item names an
   * active insight of the same site, once. Items can be replaced later with
   * analytics.dashboards.update.
   *
   * Operation `analytics.dashboards.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_DASHBOARD_DEFINITION_INVALID`: The name, description or items break a limit (at most
   *   24 items, each insight once; the field names the violation). Recovery:
   *   `analytics.dashboards.create`.
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: An item names an insight that is not an insight of this site.
   *   Recovery: `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: An item names an archived insight. Recovery:
   *   `analytics.insights.list`.
   *
   * @example Weekly dashboard
   * ```ts
   * await moreflow.analytics.dashboardsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   name: "Wochenbericht",
   *   items: [
   *     {
   *       insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *       size: "large"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dashboardsCreate(
    input: AnalyticsContractMap["analytics.dashboards.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.create"]['output']>;

  /**
   * Archive a dashboard.
   *
   * Owners and administrators archive a dashboard. Archiving an archived dashboard returns it
   * unchanged.
   *
   * Operation `analytics.dashboards.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_DASHBOARD_NOT_FOUND`: dashboardId does not name a dashboard of this account.
   *   Recovery: `analytics.dashboards.list`.
   *
   * @example Archive a dashboard
   * ```ts
   * await moreflow.analytics.dashboardsDelete({
   *   dashboardId: "2e4f6a8b-1c3d-4e5f-8a9b-0c1d2e3f4a5b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dashboardsDelete(
    input: AnalyticsContractMap["analytics.dashboards.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.delete"]['output']>;

  /**
   * Get a dashboard.
   *
   * Returns the dashboard and, for each item in order, its position, size and insight. Results are
   * not included: call analytics.insights.run for each insight you need.
   *
   * Operation `analytics.dashboards.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_DASHBOARD_NOT_FOUND`: dashboardId does not name a dashboard of this account.
   *   Recovery: `analytics.dashboards.list`.
   *
   * @example Read a dashboard
   * ```ts
   * await moreflow.analytics.dashboardsGet({
   *   dashboardId: "2e4f6a8b-1c3d-4e5f-8a9b-0c1d2e3f4a5b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dashboardsGet(
    input: AnalyticsContractMap["analytics.dashboards.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.get"]['output']>;

  /**
   * List dashboards.
   *
   * Returns the active dashboards of the site, oldest first, with their items; archived ones with
   * includeArchived.
   *
   * Operation `analytics.dashboards.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.dashboards.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.dashboards.list`.
   *
   * @example Dashboards of a site
   * ```ts
   * await moreflow.analytics.dashboardsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dashboardsList(
    input: AnalyticsContractMap["analytics.dashboards.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.list"]['output']>;

  /**
   * Change a dashboard.
   *
   * Owners and administrators change the given fields; omitted fields stay. Items are the whole new
   * list in display order, so reorder by passing the list in the new order.
   *
   * Operation `analytics.dashboards.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_DASHBOARD_NOT_FOUND`: dashboardId does not name a dashboard of this account.
   *   Recovery: `analytics.dashboards.list`.
   * - `ANALYTICS_DASHBOARD_ARCHIVED`: The dashboard is archived; archived dashboards cannot change.
   *   Recovery: `analytics.dashboards.create`.
   * - `ANALYTICS_DASHBOARD_DEFINITION_INVALID`: The name, description or items break a limit (the
   *   field names the violation). Recovery: `analytics.dashboards.update`.
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: An item names an insight that is not an insight of the
   *   dashboard’s site. Recovery: `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: An item names an archived insight. Recovery:
   *   `analytics.insights.list`.
   *
   * @example Add an insight at the end
   * ```ts
   * await moreflow.analytics.dashboardsUpdate({
   *   dashboardId: "2e4f6a8b-1c3d-4e5f-8a9b-0c1d2e3f4a5b",
   *   items: [
   *     {
   *       insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *       size: "small"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dashboardsUpdate(
    input: AnalyticsContractMap["analytics.dashboards.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.update"]['output']>;

  /**
   * Delete analytics events.
   *
   * Removes stored events from the event store and cannot be undone. A contact scope removes the
   * events with that contact id and those of the visitor ids identified as the contact, but not the
   * CRM contact itself. Deleting a visitor or contact that has no events succeeds with nothing
   * removed. Owners and administrators only.
   *
   * Operation `analytics.data.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: The propertyId of the scope does not name a site of this
   *   account. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Erase one contact
   * ```ts
   * await moreflow.analytics.dataDelete({
   *   scope: {
   *     kind: "contact",
   *     contactId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   *   }
   * });
   * ```
   *
   * @example Erase one visitor id on one site
   * ```ts
   * await moreflow.analytics.dataDelete({
   *   scope: {
   *     kind: "visitor",
   *     visitorId: "v_3f9a",
   *     propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dataDelete(
    input: AnalyticsContractMap["analytics.data.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.data.delete"]['output']>;

  /**
   * Export analytics events.
   *
   * Returns every stored column of the raw events, unformatted, in ascending time order, at most
   * 1000 per page. A contact export includes the events of the visitor ids identified as the
   * contact. Pass nextCursor back as cursor until it is null. Owners and administrators only; the
   * result contains personal data.
   *
   * Operation `analytics.data.export` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.data.export`.
   * - `ANALYTICS_EXPORT_CURSOR_INVALID`: Never returned any more; an unusable cursor returns
   *   INVALID_CURSOR. Recovery: `analytics.data.export`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Everything of one contact
   * ```ts
   * await moreflow.analytics.dataExport({
   *   contactId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @example One site, first page
   * ```ts
   * await moreflow.analytics.dataExport({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   limit: 500
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  dataExport(
    input?: AnalyticsContractMap["analytics.data.export"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.data.export"]['output']>;

  /**
   * List deployments with their impact.
   *
   * Lists the production deployments (sites.deployments.list, kind production) of the hosted website
   * linked to the analytics site that went live in the range, by when they last went live. For each,
   * "before" covers up to 7 days before it went live (never earlier than the previous deployment)
   * and "after" up to 7 days from then (never past the next deployment or now). Each side has
   * distinct visitors, with goalId the converters and conversion rate (goal baseline rule: browser
   * goal events by visitor, server goal events by contact), and the LCP, INP and CLS percentiles. A
   * deployment rolled back to later counts at its latest go-live. Unformatted numbers.
   *
   * Operation `analytics.deployments.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.deployments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no analytics event store configured.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.deployments.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.deployments.list`.
   *
   * @example Last 30 days
   * ```ts
   * await moreflow.analytics.deploymentsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @example With a goal
   * ```ts
   * await moreflow.analytics.deploymentsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_quarter",
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  deploymentsList(
    input: AnalyticsContractMap["analytics.deployments.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.deployments.list"]['output']>;

  /**
   * List event and property definitions.
   *
   * Resolves the range like analytics.traffic.overview.get and reads the events of the site in it.
   * Built-in properties (path, referrer_host, utm_source, utm_medium, utm_campaign, device_class,
   * browser, os, country) are always available and are not listed. Custom keys come from the events’
   * properties map; examples are shortened to 80 characters. Call this before
   * analytics.events.trends.get or analytics.events.list.
   *
   * Operation `analytics.events.definitions.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.events.definitions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.events.definitions.list`.
   *
   * @example Event names of the last 30 days
   * ```ts
   * await moreflow.analytics.eventsDefinitionsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @example Event names in October
   * ```ts
   * await moreflow.analytics.eventsDefinitionsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  eventsDefinitionsList(
    input: AnalyticsContractMap["analytics.events.definitions.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.events.definitions.list"]['output']>;

  /**
   * List events.
   *
   * Returns the stored events of the window, newest first, at most 100 per page; pass nextCursor
   * back as cursor until it is null. Name and filters narrow the list with the same rules as the
   * trends. Browser events carry a visitor and session id; server events carry an event id and no
   * visitor id. Contact ids are never returned: use analytics.data.export (owners and
   * administrators) for a contact’s events.
   *
   * Operation `analytics.events.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.events.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.events.list`.
   *
   * @example Latest 100 events of the site
   * ```ts
   * await moreflow.analytics.eventsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @example Form submissions from Google Ads in October
   * ```ts
   * await moreflow.analytics.eventsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   name: "form_submitted",
   *   filters: [
   *     {
   *       field: "utm_source",
   *       operator: "equals",
   *       value: "google"
   *     }
   *   ],
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  eventsList(
    input: AnalyticsContractMap["analytics.events.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.events.list"]['output']>;

  /**
   * Get event trends.
   *
   * Each series counts the events of one name that match its filters, per bucket of the window in
   * the account time zone. Filters and breakdowns take built-in properties or custom property keys
   * (lower snake_case); operators are eq, neq and contains. The breakdown ranks the values by the
   * series math and returns the top 10 and an other row (value null). Every bucket of the window is
   * returned, zero where nothing counted. Call analytics.events.definitions.list first to learn the
   * names and keys.
   *
   * Operation `analytics.events.trends.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_INTERVAL_INVALID`: interval hour is used with a range of more than 7 days.
   *   Recovery: `analytics.events.trends.get`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Form submissions per day, last 30 days
   * ```ts
   * await moreflow.analytics.eventsTrendsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   series: [
   *     {
   *       event: "form_submitted"
   *     }
   *   ]
   * });
   * ```
   *
   * @example Pageviews by device, weekly, October
   * ```ts
   * await moreflow.analytics.eventsTrendsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   interval: "week",
   *   series: [
   *     {
   *       event: "pageview",
   *       math: "unique_visitors"
   *     }
   *   ],
   *   breakdown: "device_class"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  eventsTrendsGet(
    input: AnalyticsContractMap["analytics.events.trends.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.events.trends.get"]['output']>;

  /**
   * Run the allocation pass.
   *
   * Owners and administrators run the allocation pass of a running experiment. The same pass runs on
   * a schedule for every running experiment with optimize mode or guardrails. It never completes an
   * experiment or ships a winner.
   *
   * Operation `analytics.experiments.allocation.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: The experiment’s goal or a guardrail goal no longer exists.
   *   Recovery: `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no event store to read the counts
   *   from. Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.experiments.allocation.update`.
   * - `ANALYTICS_EXPERIMENT_PUBLISH_FAILED`: The routing config could not be written after a stop or a
   *   new allocation; retry the call the error names. Recovery: `analytics.experiments.get`.
   *
   * @example Run now
   * ```ts
   * await moreflow.analytics.experimentsAllocationUpdate({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsAllocationUpdate(
    input: AnalyticsContractMap["analytics.experiments.allocation.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.allocation.update"]['output']>;

  /**
   * Complete an experiment.
   *
   * Owners and administrators complete a running or stopped experiment with the shipped variant. A
   * running experiment is stopped first. The result carries next: for a deployment variant winner,
   * sites.deployments.publish of that deployment and mergeFollowUp (the pull request merge follow-up
   * to complete in the moreflow web app); otherwise the repositories.changes.propose call that
   * removes the losing variants behind useVariant; link its id with analytics.experiments.update
   * cleanupChangeId. A website winner also carries adsFollowUp, listing the ads to point at it when
   * the winner lives on another page. A content experiment winner with traffic targeting carries
   * personalizationFollowUp: analytics.experiments.winners.publish, which needs the customer’s
   * approval.
   *
   * Operation `analytics.experiments.complete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment’s status does not allow this step.
   *   Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PUBLISH_FAILED`: The routing config of the hosted site could not be
   *   written; retry, or change trafficPercent/siteId when it is not retryable. Recovery:
   *   `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: winnerVariant is not a variant of the experiment.
   *   Recovery: `analytics.experiments.get`.
   *
   * @example Ship variant b
   * ```ts
   * await moreflow.analytics.experimentsComplete({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   winnerVariant: "b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsComplete(
    input: AnalyticsContractMap["analytics.experiments.complete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.complete"]['output']>;

  /**
   * Create an experiment.
   *
   * Owners and administrators define a draft experiment. Before it is stored, the sample size is
   * checked against the site’s last 28 days: with the goal’s baseline conversion rate and
   * minimumDetectableLift, a run longer than maxRunDays fails with ANALYTICS_EXPERIMENT_UNDERPOWERED
   * (expected run time and suggestions in details) unless acknowledgeUnderpowered is true. Start it
   * with analytics.experiments.start.
   *
   * Operation `analytics.experiments.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: goalId or a guardrail goal does not name an active goal of the site,
   *   or goalId is omitted and the site has no active call_booked or payment_succeeded goal (recovery:
   *   analytics.goals.create). Recovery: `analytics.goals.list`.
   * - `ANALYTICS_EXPERIMENT_KEY_TAKEN`: An experiment of the site already has this key. Recovery:
   *   `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: The variants lack control, repeat a key or have no
   *   weight, a variant deploymentId cannot serve the experiment: reason is DEPLOYMENT_NOT_FOUND (not
   *   of the hosted site), DEPLOYMENT_IS_PREVIEW (build the commit as production with promote false),
   *   DEPLOYMENT_FROM_FORK, DEPLOYMENT_IS_LIVE, DEPLOYMENT_NOT_READY or DEPLOYMENT_SCRIPT_DELETED, or
   *   a content slot is not declared by the hosted site or its value does not fit the slot kind:
   *   reason is SLOT_NOT_DECLARED (pick an id from sites.slots.list), SLOT_MANIFEST_MISSING (the live
   *   deployment has no moreflow.slots.json), SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s
   *   hosts and is no booking/checkout link of the account; context.allowedHosts lists the hosts) or
   *   SLOT_IMAGE_NOT_FOUND (an image slot names no active image media asset of the account; pick one
   *   from media.assets.list), SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one
   *   source per slot) or PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a
   *   checkout link of this account; pick one from products.list). Recovery:
   *   `analytics.experiments.create`.
   * - `ANALYTICS_EXPERIMENT_UNDERPOWERED`: Recent traffic and the goal’s baseline rate make the run
   *   longer than maxRunDays; details carry the expected run time and suggestions. Recovery:
   *   `analytics.experiments.create`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: No event store to check the sample size, and
   *   acknowledgeUnderpowered is false. Recovery: `analytics.experiments.create`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.experiments.create`.
   *
   * @example Hero offer test
   * ```ts
   * await moreflow.analytics.experimentsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   key: "hero_offer",
   *   hypothesis: "Showing the fixed price in the hero raises booked calls.",
   *   variants: [
   *     {
   *       key: "control",
   *       weight: 50
   *     },
   *     {
   *       key: "price",
   *       weight: 50
   *     }
   *   ],
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   minimumDetectableLift: 0.3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsCreate(
    input: AnalyticsContractMap["analytics.experiments.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.create"]['output']>;

  /**
   * Get an experiment.
   *
   * Returns the experiment definition, status, timestamps, winner and linked repository changes. A
   * completed experiment also carries its follow-up calls (next, mergeFollowUp, adsFollowUp), the
   * same ones analytics.experiments.complete returned, so they stay available after a reload.
   *
   * Operation `analytics.experiments.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   *
   * @example One experiment
   * ```ts
   * await moreflow.analytics.experimentsGet({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsGet(
    input: AnalyticsContractMap["analytics.experiments.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.get"]['output']>;

  /**
   * List the growth backlog.
   *
   * Returns the experiments of the account from both sources in one shape: website, form and other
   * site experiments (analytics.experiments.*) and marketing budget experiments
   * (marketing.experiments.*). Each row names its funnel stage, ledger status, hypothesis, expected
   * upside and outcome, and the source operation that returns its full record in detail. Ordering:
   * running, then drafts, then finished. Only the 200 most recently changed ad experiments are
   * considered.
   *
   * Operation `analytics.experiments.ledger.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.experiments.ledger.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.experiments.ledger.list`.
   *
   * @example Running work in the landing stage
   * ```ts
   * await moreflow.analytics.experimentsLedgerList({
   *   status: "running",
   *   stage: "landing",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsLedgerList(
    input?: AnalyticsContractMap["analytics.experiments.ledger.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.ledger.list"]['output']>;

  /**
   * List experiments.
   *
   * Returns the experiments of the account, optionally of one site or one status. Read results with
   * analytics.experiments.results.get.
   *
   * Operation `analytics.experiments.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.experiments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.experiments.list`.
   *
   * @example Running experiments of a site
   * ```ts
   * await moreflow.analytics.experimentsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   status: "running"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsList(
    input?: AnalyticsContractMap["analytics.experiments.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.list"]['output']>;

  /**
   * Get experiment results.
   *
   * Counts visitors by their first exposure in the window (start to stop, or now) and conversions as
   * goal events after it (server events through the consented contact link). Conversion goals use a
   * beta-binomial model (Monte Carlo, seeded, so repeated calls agree); measureRevenue uses a normal
   * approximation of revenue per visitor. ship_variant needs P(beat control) ≥ 0.95, expected loss <
   * 0.1 % of control and the minimum sample; stop_no_effect needs twice the minimum sample and no
   * variant above 0.8 (or a negligible loss). A sample ratio mismatch (p < 0.001) keeps the
   * recommendation at keep_running. Optimize experiments skip the sample ratio check (reason
   * allocation_adaptive, because their weights move) and report the allocation: current weights,
   * last and next allocation. Guardrails: per guardrail goal and variant, the rate, the relative
   * change against control and probabilityWorse, judged as the allocation pass judges them (a breach
   * stops the experiment). next names the operation to call.
   *
   * Operation `analytics.experiments.results.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_NOT_STARTED`: The experiment is a draft. Recovery:
   *   `analytics.experiments.start`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: The experiment’s goal no longer exists. Recovery:
   *   `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no event store. Recovery:
   *   `analytics.experiments.get`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.experiments.results.get`.
   *
   * @example Results
   * ```ts
   * await moreflow.analytics.experimentsResultsGet({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsResultsGet(
    input: AnalyticsContractMap["analytics.experiments.results.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.results.get"]['output']>;

  /**
   * Start an experiment.
   *
   * Moves a draft to running and publishes the site’s running experiments: to the routing config of
   * a hosted site (the routing worker assigns there), and to the tracker config served by the ingest
   * for sites hosted elsewhere. Starting a running experiment republishes it and returns it
   * unchanged. When publishing fails, the experiment stays a draft.
   *
   * Operation `analytics.experiments.start` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment’s status does not allow this step, or a
   *   variant deploymentId cannot serve the experiment: reason is DEPLOYMENT_NOT_FOUND (not of the
   *   hosted site), DEPLOYMENT_IS_PREVIEW (build the commit as production with promote false),
   *   DEPLOYMENT_FROM_FORK, DEPLOYMENT_IS_LIVE, DEPLOYMENT_NOT_READY or DEPLOYMENT_SCRIPT_DELETED, or
   *   reason DEPLOYMENT_VARIANTS_TAKEN (another running experiment of the site has deployment
   *   variants). Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PUBLISH_FAILED`: The routing config of the hosted site could not be
   *   written; retry, or change trafficPercent/siteId when it is not retryable. Recovery:
   *   `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: The experiment definition is invalid: a variant, its
   *   deployment or a guardrail does not fit the experiment; details.fieldViolations names the field.
   *   Recovery: `analytics.experiments.get`.
   *
   * @example Start
   * ```ts
   * await moreflow.analytics.experimentsStart({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsStart(
    input: AnalyticsContractMap["analytics.experiments.start"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.start"]['output']>;

  /**
   * Stop an experiment.
   *
   * Moves a running experiment to stopped (results count up to stoppedAt) and republishes the site’s
   * remaining running experiments. Stopping a stopped experiment republishes and returns it, which
   * repairs a failed publish. Record the outcome with analytics.experiments.complete.
   *
   * Operation `analytics.experiments.stop` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment’s status does not allow this step.
   *   Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PUBLISH_FAILED`: The routing config of the hosted site could not be
   *   written; retry, or change trafficPercent/siteId when it is not retryable. Recovery:
   *   `analytics.experiments.get`.
   *
   * @example Stop
   * ```ts
   * await moreflow.analytics.experimentsStop({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsStop(
    input: AnalyticsContractMap["analytics.experiments.stop"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.stop"]['output']>;

  /**
   * Update an experiment.
   *
   * Owners and administrators change the hypothesis or minimum sample at any time, variants (with
   * content), targeting, trafficPercent and siteId only while the experiment is a draft, and link
   * variantChangeId or cleanupChangeId (repositories.changes.propose) to record the pull requests.
   *
   * Operation `analytics.experiments.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: variants, targeting, trafficPercent or siteId changed
   *   after the experiment started. Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: The experiment definition is invalid: a variant, its
   *   deployment or a guardrail does not fit the experiment; details.fieldViolations names the field.
   *   Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: A guardrail goal is not an active goal of this site. Recovery:
   *   `analytics.goals.list`.
   *
   * @example Link the cleanup pull request
   * ```ts
   * await moreflow.analytics.experimentsUpdate({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   cleanupChangeId: "9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsUpdate(
    input: AnalyticsContractMap["analytics.experiments.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.update"]['output']>;

  /**
   * Approve AI variants.
   *
   * Owners and administrators approve a pending proposal from
   * analytics.experiments.variants.propose. The approved variants replace the draft’s non-control
   * variants (control stays), each with its weight; the proposal is marked approved and the
   * experiment can start. Fails with ANALYTICS_EXPERIMENT_PROPOSAL_NOT_PENDING when it was decided
   * before.
   *
   * Operation `analytics.experiments.variants.approve` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_NOT_FOUND`: The experiment has no proposal with this id (a newer
   *   proposal replaced it). Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_NOT_PENDING`: The proposal was already approved or rejected.
   *   Recovery: `analytics.experiments.variants.propose`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment is not a draft; its variants can no
   *   longer change. Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: The selected variants or weights break the experiment
   *   rules (control weight, weight limits, the surface’s keys or page targets), or a content slot is
   *   not declared by the hosted site or its value does not fit the slot kind: reason is
   *   SLOT_NOT_DECLARED (pick an id from sites.slots.list), SLOT_MANIFEST_MISSING (the live deployment
   *   has no moreflow.slots.json), SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s hosts and
   *   is no booking/checkout link of the account; context.allowedHosts lists the hosts) or
   *   SLOT_IMAGE_NOT_FOUND (an image slot names no active image media asset of the account; pick one
   *   from media.assets.list), SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one
   *   source per slot) or PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a
   *   checkout link of this account; pick one from products.list). Recovery:
   *   `analytics.experiments.variants.approve`.
   *
   * @example Approve the first variant only
   * ```ts
   * await moreflow.analytics.experimentsVariantsApprove({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   proposalId: "0b7e6d5c-4a3b-4c2d-8e1f-9a8b7c6d5e4f",
   *   variantKeys: [
   *     "price"
   *   ],
   *   weights: {
   *     price: 50
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsVariantsApprove(
    input: AnalyticsContractMap["analytics.experiments.variants.approve"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.variants.approve"]['output']>;

  /**
   * Propose variants with AI.
   *
   * Owners and administrators ask for up to 3 variants of a draft experiment. The model writes from
   * the business context, the copy the page shows today (the control’s content slots for a website;
   * a form’s and a booking page’s copy; other surfaces have no readable copy yet, so their previews
   * show the new text only), the last 30 days of the funnel bottleneck and, with campaignId, the
   * campaign’s ad headlines (message match). Each variant is checked against the experiment rules;
   * refused ones are listed in dropped. The result is a pending proposal with a preview per variant.
   * Approve it with analytics.experiments.variants.approve (a pending proposal blocks
   * analytics.experiments.start), or reject it.
   *
   * Operation `analytics.experiments.variants.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment is not a draft: proposals are drafted
   *   before the experiment starts. Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_UNSUPPORTED`: A website experiment whose site declares no text
   *   slot and whose control has no content: its variants change code, so there is no copy to propose.
   *   Recovery: `analytics.experiments.update`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_EMPTY`: The model answered, but none of its variants passed the
   *   experiment rules; details list them (dropped). Recovery:
   *   `analytics.experiments.variants.propose`.
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left. Recovery: `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The model call failed or returned nothing usable; try again later. Recovery:
   *   `analytics.experiments.variants.propose`.
   *
   * @example Two variants that match the campaign’s ads
   * ```ts
   * await moreflow.analytics.experimentsVariantsPropose({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   count: 2,
   *   campaignId: "20481937562",
   *   instructions: "Lead with the fixed price."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsVariantsPropose(
    input: AnalyticsContractMap["analytics.experiments.variants.propose"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.variants.propose"]['output']>;

  /**
   * Reject AI variants.
   *
   * Owners and administrators reject a pending proposal. The variants of the draft do not change,
   * the proposal is marked rejected, and the experiment can start. Propose again for new variants.
   *
   * Operation `analytics.experiments.variants.reject` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_NOT_FOUND`: The experiment has no proposal with this id (a newer
   *   proposal replaced it). Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_NOT_PENDING`: The proposal was already approved or rejected.
   *   Recovery: `analytics.experiments.variants.propose`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment is not a draft. Recovery:
   *   `analytics.experiments.get`.
   *
   * @example Reject
   * ```ts
   * await moreflow.analytics.experimentsVariantsReject({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   proposalId: "0b7e6d5c-4a3b-4c2d-8e1f-9a8b7c6d5e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsVariantsReject(
    input: AnalyticsContractMap["analytics.experiments.variants.reject"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.variants.reject"]['output']>;

  /**
   * Go live with a personalization.
   *
   * Owners and administrators turn the winner of a completed content experiment into a site flag:
   * key p_<experiment key>, the winner’s content and productBindings, one rule per targeting
   * criterion (utm_source, utm_medium, utm_campaign, utm_content, click_id_kind as in rules),
   * rolloutPercent 50–99 (default 90, so 10 % stay a holdout measured by
   * analytics.flags.results.get) and a description naming the experiment. The flag passes every
   * analytics.flags.create check (server-evaluable, declared slots, product availability, slot
   * conflicts). Agents always need the customer’s approval; the web app runs it only from the
   * approve action of the completed experiment. Retire it with analytics.flags.delete when
   * analytics.flags.retirement.get says so.
   *
   * Operation `analytics.experiments.winners.publish` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_PERSONALIZATION_NOT_ELIGIBLE`: reason NOT_COMPLETED (complete the experiment first),
   *   WINNER_MISMATCH (winnerVariant is not its shipped challenger winner), NOT_CONTENT_EXPERIMENT (a
   *   variant changes more than content slots and product bindings) or TARGETING_NOT_CONVERTIBLE (no
   *   targeting, or paidOnly without click id kinds or paid utm_medium values; field names the
   *   criterion). Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_FLAG_KEY_TAKEN`: An active flag of the site already has the personalization key
   *   (p_<experiment key>): this winner is already live. Recovery: `analytics.flags.list`.
   * - `ANALYTICS_FLAG_DEFINITION_INVALID`: The resulting flag breaks a flag rule: a content slot is
   *   not declared by the hosted site or its value does not fit the slot kind: reason is
   *   SLOT_NOT_DECLARED (pick an id from sites.slots.list), SLOT_MANIFEST_MISSING (the live deployment
   *   has no moreflow.slots.json), SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s hosts and
   *   is no booking/checkout link of the account; context.allowedHosts lists the hosts) or
   *   SLOT_IMAGE_NOT_FOUND (an image slot names no active image media asset of the account; pick one
   *   from media.assets.list), SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one
   *   source per slot) or PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a
   *   checkout link of this account; pick one from products.list), or another active flag writes a
   *   slot of the content for the same visitors (context.conflictingFlagId names it). Recovery:
   *   `analytics.flags.list`.
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: The experiment’s site no longer exists. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_FLAG_PUBLISH_FAILED`: The flag is stored but the site platform did not accept the new
   *   config. Retry with analytics.flags.update. Recovery: `analytics.flags.update`.
   *
   * @example Go live with a 10 % holdout
   * ```ts
   * await moreflow.analytics.experimentsWinnersPublish({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   winnerVariant: "ad_match",
   *   rolloutPercent: 90
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  experimentsWinnersPublish(
    input: AnalyticsContractMap["analytics.experiments.winners.publish"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.winners.publish"]['output']>;

  /**
   * Create a feature flag.
   *
   * Owners and administrators create a flag with a key the site code reads (isFeatureEnabled(key)).
   * It is on for rolloutPercent of the visitors whose properties match every rule, and always on for
   * identified contacts in contactIds. The payload is returned by getFeatureFlagPayload while the
   * flag is on. Slot content is rendered server-side while the flag is on and may only name slots
   * the hosted site declares (sites.slots.list): that makes the flag a personalization (landing-page
   * only: only the current request decides), proven by an experiment; a rolloutPercent below 100
   * keeps the rest as holdout. productBindings fill a slot group from one of the account’s products
   * at publish (name, description, price, localized call to action and checkout link; never written
   * copy), and the site is republished when the product changes; archiving or deactivating the
   * product archives the flag with archiveReason. Flags themselves do not measure a goal. Keys are
   * unique among active flags; archive a flag to reuse its key.
   *
   * Operation `analytics.flags.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_FLAG_KEY_TAKEN`: An active flag of the site already has this key. Recovery:
   *   `analytics.flags.list`.
   * - `ANALYTICS_FLAG_DEFINITION_INVALID`: The key, rollout, rules, contacts, payload or content break
   *   a limit, content is set on a flag the routing worker cannot decide, a content slot is not
   *   declared by the hosted site or its value does not fit the slot kind: reason is SLOT_NOT_DECLARED
   *   (pick an id from sites.slots.list), SLOT_MANIFEST_MISSING (the live deployment has no
   *   moreflow.slots.json), SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s hosts and is no
   *   booking/checkout link of the account; context.allowedHosts lists the hosts) or
   *   SLOT_IMAGE_NOT_FOUND (an image slot names no active image media asset of the account; pick one
   *   from media.assets.list), SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one
   *   source per slot) or PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a
   *   checkout link of this account; pick one from products.list), or another active flag writes a
   *   slot of the content for visitors this flag can match too (the field names the violation;
   *   context.conflictingFlagId names the other flag and recovery points at it). Recovery:
   *   `analytics.flags.create`.
   * - `ANALYTICS_FLAG_PUBLISH_FAILED`: The flag is stored but the site platform did not accept the new
   *   config. Retry with analytics.flags.update. Recovery: `analytics.flags.update`.
   *
   * @example Hero for paid Google traffic
   * ```ts
   * await moreflow.analytics.flagsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   key: "new_hero",
   *   description: "Neuer Hero fuer Google-Ads",
   *   rolloutPercent: 50,
   *   rules: [
   *     {
   *       property: "utm_source",
   *       operator: "eq",
   *       value: "google"
   *     }
   *   ],
   *   payload: {
   *     headline: "Mehr Kunden in 90 Tagen"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flagsCreate(
    input: AnalyticsContractMap["analytics.flags.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.create"]['output']>;

  /**
   * Archive a feature flag.
   *
   * Owners and administrators archive a flag. Archiving an archived flag returns it unchanged. Its
   * key can then be reused by a new flag.
   *
   * Operation `analytics.flags.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_FLAG_PUBLISH_FAILED`: The flag is archived but the site platform did not accept the
   *   new config. Call analytics.flags.delete again to republish. Recovery: `analytics.flags.delete`.
   *
   * @example Archive a flag
   * ```ts
   * await moreflow.analytics.flagsDelete({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flagsDelete(
    input: AnalyticsContractMap["analytics.flags.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.delete"]['output']>;

  /**
   * Get a feature flag.
   *
   * Returns the flag with its status, rollout, rules, contacts and payload.
   *
   * Operation `analytics.flags.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Read a flag
   * ```ts
   * await moreflow.analytics.flagsGet({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flagsGet(
    input: AnalyticsContractMap["analytics.flags.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.get"]['output']>;

  /**
   * List feature flags.
   *
   * Returns the active flags of the site (archived ones with includeArchived), oldest first, with
   * rollout, rules, contacts and payload.
   *
   * Operation `analytics.flags.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.flags.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.flags.list`.
   *
   * @example Flags of a site
   * ```ts
   * await moreflow.analytics.flagsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flagsList(
    input: AnalyticsContractMap["analytics.flags.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.list"]['output']>;

  /**
   * Propose an ad personalization.
   *
   * Owners and administrators (and Flow) get a personalization proposal for the visitors of one ad.
   * The product binding picks the account’s active product whose name and description best match the
   * ad’s words (or productId); names, prices and checkout links always come from the product. The
   * model writes copy only for the group’s declared text slots the binding does not fill, continuing
   * the ad’s headline, text and video hook; each slot is checked like experiment content. Targeting
   * is the ad’s utm_source and utm_content (= ad id), returned as experiment targeting and as the
   * equivalent flag rules. next is the analytics.experiments.create draft; start the test and go
   * live with analytics.experiments.winners.publish after the customer approves.
   *
   * Operation `analytics.flags.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_PERSONALIZATION_NOT_ELIGIBLE`: reason SLOT_MANIFEST_MISSING (moreflow hosts no site
   *   with declared slots for it), NO_PRODUCT_SLOT_GROUP (no group, or not the requested group, has
   *   product slots; see sites.slots.list), NO_PRODUCTS / PRODUCT_NOT_AVAILABLE (no active product
   *   with a checkout link, or productId is none; see products.list), AD_UNREADABLE (the ad creative
   *   could not be read for that ad reference) or a slot reason of the binding check. Recovery:
   *   `sites.slots.list`.
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left. Recovery: `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: AI copy is not available here, or the model call failed; try again later.
   *   Recovery: `analytics.flags.propose`.
   *
   * @example Personalize for a Meta ad
   * ```ts
   * await moreflow.analytics.flagsPropose({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   adReference: {
   *     provider: "meta_ads",
   *     adId: "120210000000000001"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flagsPropose(
    input: AnalyticsContractMap["analytics.flags.propose"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.propose"]['output']>;

  /**
   * Get personalization results.
   *
   * The routing worker records a flag decision for every counted page view of a consented visitor
   * (first-party mf_vid cookie) whose request matches a personalization flag’s rules: on inside
   * rolloutPercent, holdout outside it. Visitors the rules do not match, and visitors for whom a
   * running experiment owns a slot of the flag, are in neither group. A visitor belongs to the group
   * of their first decision in the window; a conversion is a goal event after it (server events
   * through the consented contact link), revenue counts goal values in one currency. Statistics as
   * analytics.experiments.results.get, with the holdout as control. Plain on/off flags without
   * content record no decisions.
   *
   * Operation `analytics.flags.results.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.flags.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: goalId does not name a goal of the flag’s site. Recovery:
   *   `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no event store. Recovery:
   *   `analytics.flags.get`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.flags.results.get`.
   *
   * @example Personalization against holdout
   * ```ts
   * await moreflow.analytics.flagsResultsGet({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   goalId: "3c2b1a09-8f7e-4d6c-9b5a-4e3d2c1b0a9f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flagsResultsGet(
    input: AnalyticsContractMap["analytics.flags.results.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.results.get"]['output']>;

  /**
   * Check a personalization for retirement.
   *
   * Reads analytics.flags.results.get over the flag’s whole life and applies the retirement rule:
   * retire when, with at least 200 visitors in both groups and no sample ratio mismatch,
   * P(personalized beats holdout) on the metric is below 0.2 (the holdout is better with 80 % or
   * more). next is then analytics.flags.delete; archiving stays a separate, reversible step. List
   * personalization flags with analytics.flags.list (flags with content or productBindings).
   *
   * Operation `analytics.flags.retirement.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.flags.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: goalId does not name a goal of the flag’s site. Recovery:
   *   `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no event store. Recovery:
   *   `analytics.flags.get`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.flags.retirement.get`.
   *
   * @example Check one personalization
   * ```ts
   * await moreflow.analytics.flagsRetirementGet({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   goalId: "3c2b1a09-8f7e-4d6c-9b5a-4e3d2c1b0a9f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flagsRetirementGet(
    input: AnalyticsContractMap["analytics.flags.retirement.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.retirement.get"]['output']>;

  /**
   * Change a feature flag.
   *
   * Owners and administrators change the given fields of an active flag; omitted fields stay. Pass
   * payload or content null to clear it, productBindings [] to unbind; content may only name slots
   * the hosted site declares (sites.slots.list) and no slot a product binding fills. Calling it with
   * no fields republishes the flag, which repairs a failed publish.
   *
   * Operation `analytics.flags.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_FLAG_ARCHIVED`: The flag is archived; archived flags cannot change. Recovery:
   *   `analytics.flags.create`.
   * - `ANALYTICS_FLAG_DEFINITION_INVALID`: A changed field breaks a limit, the flag has content and
   *   cannot be decided by the routing worker, a content slot is not declared by the hosted site or
   *   its value does not fit the slot kind: reason is SLOT_NOT_DECLARED (pick an id from
   *   sites.slots.list), SLOT_MANIFEST_MISSING (the live deployment has no moreflow.slots.json),
   *   SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s hosts and is no booking/checkout link
   *   of the account; context.allowedHosts lists the hosts) or SLOT_IMAGE_NOT_FOUND (an image slot
   *   names no active image media asset of the account; pick one from media.assets.list),
   *   SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one source per slot) or
   *   PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a checkout link of this
   *   account; pick one from products.list), or another active flag writes a slot of the content for
   *   visitors this flag can match too (the field names the violation; context.conflictingFlagId names
   *   the other flag and recovery points at it). Recovery: `analytics.flags.update`.
   * - `ANALYTICS_FLAG_PUBLISH_FAILED`: The change is stored but the site platform did not accept the
   *   new config. Call again with the same flagId to republish. Recovery: `analytics.flags.update`.
   *
   * @example Raise the rollout
   * ```ts
   * await moreflow.analytics.flagsUpdate({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   rolloutPercent: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  flagsUpdate(
    input: AnalyticsContractMap["analytics.flags.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.update"]['output']>;

  /**
   * Get analytics funnel bottleneck.
   *
   * Resolves the range in the account time zone. Stages: ad click rate (clicks ÷ impressions of
   * Google, Meta and TikTok history), landing conversion (leads ÷ website visitors, else ad clicks),
   * booking rate (booked ÷ leads), show rate (attended ÷ booked), close rate (signed ÷ attended) and
   * payment rate (paid ÷ signed). Rates use the canonical acquisition funnel cohort; the baseline is
   * the 90 days before the range. A stage needs at least 30 entries at its denominator. Upside is
   * the extra revenue per period if the stage reaches max(baseline, current) plus 10 %, the other
   * stages held, valued at revenue per paid client. Optional channel and campaign filters use the
   * acquisition row keys.
   *
   * Operation `analytics.funnel.bottleneck.get` (query, stable, contract v1).
   *
   * @example Biggest lever of the last 30 days
   * ```ts
   * await moreflow.analytics.funnelBottleneckGet({
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  funnelBottleneckGet(
    input?: AnalyticsContractMap["analytics.funnel.bottleneck.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.funnel.bottleneck.get"]['output']>;

  /**
   * List analytics funnel clients.
   *
   * Returns a cursor-paginated page of client ids and display names that reached the given stage,
   * using the same window and filters as analytics.funnel.get so the list matches its count. Only
   * owners and admins get rows; other members get an empty page. Open a client with clients.get.
   *
   * Operation `analytics.funnel.clients.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("analytics.funnel.clients.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.funnel.clients.list`.
   *
   * @example Clients who signed a contract
   * ```ts
   * await moreflow.analytics.funnelClientsList({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   stage: "contract_signed"
   * });
   * ```
   *
   * @example First 50 attended appointments
   * ```ts
   * await moreflow.analytics.funnelClientsList({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   stage: "appointment_attended",
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.funnelClientsList({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   source: "source_value",
   *   createdByUserId: "11111111-2222-4333-8444-000000000013",
   *   channel: "channel_value",
   *   campaign: "campaign_value",
   *   state: "state_value",
   *   city: "city_value",
   *   webinar: "webinar_value",
   *   stage: "lead",
   *   limit: 1,
   *   cursor: "cursor_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  funnelClientsList(
    input: AnalyticsContractMap["analytics.funnel.clients.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.funnel.clients.list"]['output']>;

  /**
   * Get analytics funnel.
   *
   * Takes the clients created between startAt and endAt (at most 370 days), optionally narrowed by
   * lead source, creator, or acquisition channel, campaign, location, or webinar, and returns the
   * cohort size plus each stage count, conversion, and drop-off from lead to paid. A client that
   * skips a stage counts as having passed it, and a backward move never removes a reached stage.
   * summary holds paid conversion, show-up rate, revenue and average days to paid; with
   * compareToPreviousPeriod, comparison holds the same figures for the equally long window before
   * startAt plus absolute and percent deltas. Only owners and admins see figures; other members get
   * empty stages with canView false. Call analytics.funnel.clients.list to see the clients behind
   * one stage.
   *
   * Operation `analytics.funnel.get` (query, beta, contract v2).
   *
   * @example Funnel for the first half of 2026
   * ```ts
   * await moreflow.analytics.funnelGet({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example Funnel for Google leads in one quarter
   * ```ts
   * await moreflow.analytics.funnelGet({
   *   startAt: "2026-04-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   channel: "google"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.funnelGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   source: "source_value",
   *   createdByUserId: "11111111-2222-4333-8444-000000000015",
   *   channel: "channel_value",
   *   campaign: "campaign_value",
   *   state: "state_value",
   *   city: "city_value",
   *   webinar: "webinar_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  funnelGet(
    input: AnalyticsContractMap["analytics.funnel.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.funnel.get"]['output']>;

  /**
   * Define an analytics goal.
   *
   * Owners and administrators define a goal as an event name, optionally narrowed by pathMatch
   * (exact path or prefix). Reports and experiments count conversions by this definition, so agents
   * and people use the same rule. Archive a goal with analytics.goals.delete; its key can then be
   * reused.
   *
   * Operation `analytics.goals.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_KEY_TAKEN`: An active goal of the site already has this key. Recovery:
   *   `analytics.goals.list`.
   * - `ANALYTICS_GOAL_DEFINITION_INVALID`: key or eventName is not lower snake_case, the path is not
   *   an absolute path without query or fragment, or the route is not a route template such as
   *   /blog/[slug]. Recovery: `analytics.goals.create`.
   *
   * @example Contact form submitted
   * ```ts
   * await moreflow.analytics.goalsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   key: "lead",
   *   name: "Kontaktformular gesendet",
   *   definition: {
   *     eventName: "form_submitted",
   *     pathMatch: {
   *       kind: "prefix",
   *       value: "/kontakt"
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  goalsCreate(
    input: AnalyticsContractMap["analytics.goals.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.goals.create"]['output']>;

  /**
   * Archive an analytics goal.
   *
   * Owners and administrators archive a goal. Archiving an archived goal returns it unchanged. Its
   * events stay in the event store.
   *
   * Operation `analytics.goals.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_GOAL_NOT_FOUND`: goalId does not name a goal of this account. Recovery:
   *   `analytics.goals.list`.
   *
   * @example Archive a goal
   * ```ts
   * await moreflow.analytics.goalsDelete({
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  goalsDelete(
    input: AnalyticsContractMap["analytics.goals.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.goals.delete"]['output']>;

  /**
   * List analytics goals.
   *
   * Returns the active goals of the site (archived ones with includeArchived), oldest first, each
   * with its event name and optional path match.
   *
   * Operation `analytics.goals.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.goals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.goals.list`.
   *
   * @example Goals of a site
   * ```ts
   * await moreflow.analytics.goalsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  goalsList(
    input: AnalyticsContractMap["analytics.goals.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.goals.list"]['output']>;

  /**
   * Get the growth loop.
   *
   * Returns the account’s growth loop (null until a coach enables it) and the pending AI variant
   * proposals of its site. Nothing starts or ships without an approval.
   *
   * Operation `analytics.growthLoop.get` (query, stable, contract v1).
   *
   * @example The weekly growth loop settings and the experiment proposals waiting for approval.
   * ```ts
   * await moreflow.analytics.growthLoopGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  growthLoopGet(
    input?: AnalyticsContractMap["analytics.growthLoop.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.growthLoop.get"]['output']>;

  /**
   * Update the growth loop.
   *
   * Owners and administrators switch the weekly growth loop on or off. Enabling it on the weekday of
   * this week, after that day, waits for the next week, so the first run is never immediate.
   *
   * Operation `analytics.growthLoop.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Weekly on Monday
   * ```ts
   * await moreflow.analytics.growthLoopUpdate({
   *   propertyId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   enabled: true,
   *   weekday: "monday"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  growthLoopUpdate(
    input: AnalyticsContractMap["analytics.growthLoop.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.growthLoop.update"]['output']>;

  /**
   * Get a page heatmap.
   *
   * Counts the autocapture clicks of the page path with their viewport position (x_pct, y_pct,
   * rounded to 1 %) in 5 % cells, and the scroll depth each page view reached. deviceClass (desktop,
   * mobile or tablet) counts only that device class, so each viewport gets its own heatmap. The
   * range is a calendar range (preset, or startDate and endDate, in the account time zone) or an
   * instant range (startAt and endAt); the default is the last 30 days. Clicks recorded before the
   * tracker sent positions count only in clicksWithoutPosition. Draw the cells over
   * analytics.heatmaps.snapshot.get (a screenshot of the page), or a neutral outline where that is
   * not configured.
   *
   * Operation `analytics.heatmaps.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no analytics event store configured.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.heatmaps.get`.
   *
   * @example Heatmap of the services page
   * ```ts
   * await moreflow.analytics.heatmapsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   path: "/leistungen"
   * });
   * ```
   *
   * @example Mobile heatmap of the last quarter
   * ```ts
   * await moreflow.analytics.heatmapsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   path: "/leistungen",
   *   deviceClass: "mobile",
   *   preset: "last_quarter"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  heatmapsGet(
    input: AnalyticsContractMap["analytics.heatmaps.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.heatmaps.get"]['output']>;

  /**
   * Get a heatmap page snapshot.
   *
   * Screenshots the whole page of https://<site domain><path> at a viewport width (desktop 1440×900,
   * mobile 390×844, tablet 820×1180), cut at 6000 px, and caches it per site, path and viewport for
   * 7 days, until the site's next production go-live. Returns a short-lived signed image URL with
   * the image size. The click cells of analytics.heatmaps.get are percentages of the visitor's
   * document: place a cell at xPct % of the width and yPct % of the height. A page taller than the
   * cap has no snapshot. forceRefresh recaptures. The screenshot shows the public page only.
   *
   * Operation `analytics.heatmaps.snapshot.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_HEATMAP_SNAPSHOT_NOT_CONFIGURED`: This deployment has no screenshot capturer or
   *   snapshot storage; draw the cells over a neutral outline. Recovery: `analytics.heatmaps.get`.
   * - `ANALYTICS_HEATMAP_SNAPSHOT_UNAVAILABLE`: The browser could not start a capture; retry shortly.
   *   Recovery: `analytics.heatmaps.snapshot.get`.
   * - `ANALYTICS_HEATMAP_SNAPSHOT_REJECTED`: The page could not be captured: path is not a concrete
   *   page path of the site (a scheme, a leading //, backslashes, @, control characters, another host,
   *   or a dynamic route placeholder such as [id]; refused before any capture), or the page is not
   *   reachable over HTTPS, answers an error status, is taller than the snapshot height cap, or is
   *   blocked by the browser policy. Recovery: `analytics.heatmaps.get`.
   *
   * @example Desktop snapshot of the services page
   * ```ts
   * await moreflow.analytics.heatmapsSnapshotGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   path: "/leistungen",
   *   viewport: "desktop"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  heatmapsSnapshotGet(
    input: AnalyticsContractMap["analytics.heatmaps.snapshot.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.heatmaps.snapshot.get"]['output']>;

  /**
   * Set an insight alert.
   *
   * Any active member sets an alert for themself. The insight is evaluated hourly; the email goes
   * out when the condition starts to hold and again only after it stopped holding in between.
   *
   * Operation `analytics.insights.alerts.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: The insight does not exist in this account. Recovery:
   *   `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: The insight is archived. Recovery: `analytics.insights.list`.
   * - `ANALYTICS_ALERT_DEFINITION_INVALID`: The metric does not fit the insight kind, or the series
   *   does not exist (the field names the violation). Recovery: `analytics.insights.get`.
   * - `ANALYTICS_NOTIFICATION_LIMIT`: You already have 50 alerts in this account. Recovery:
   *   `analytics.insights.alerts.delete`.
   *
   * @example Fewer than 3 leads a day
   * ```ts
   * await moreflow.analytics.insightsAlertsCreate({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   metric: "trends_latest",
   *   seriesIndex: 0,
   *   comparator: "below",
   *   threshold: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsAlertsCreate(
    input: AnalyticsContractMap["analytics.insights.alerts.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.alerts.create"]['output']>;

  /**
   * Delete an insight alert.
   *
   * Deletes the alert. A replay with the same idempotency key returns the first result.
   *
   * Operation `analytics.insights.alerts.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_ALERT_NOT_FOUND`: alertId does not name one of your alerts in this account. Recovery:
   *   `analytics.insights.alerts.list`.
   *
   * @example Delete
   * ```ts
   * await moreflow.analytics.insightsAlertsDelete({
   *   alertId: "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsAlertsDelete(
    input: AnalyticsContractMap["analytics.insights.alerts.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.alerts.delete"]['output']>;

  /**
   * List insight alerts.
   *
   * Returns only the caller’s alerts, oldest first; propertyId narrows to one site.
   *
   * Operation `analytics.insights.alerts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.insights.alerts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.insights.alerts.list`.
   *
   * @example All of my alerts
   * ```ts
   * await moreflow.analytics.insightsAlertsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsAlertsList(
    input?: AnalyticsContractMap["analytics.insights.alerts.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.alerts.list"]['output']>;

  /**
   * Update an insight alert.
   *
   * Fields left out stay. A changed condition re-arms the alert and evaluates it at the next run.
   *
   * Operation `analytics.insights.alerts.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_ALERT_NOT_FOUND`: alertId does not name one of your alerts in this account. Recovery:
   *   `analytics.insights.alerts.list`.
   * - `ANALYTICS_ALERT_DEFINITION_INVALID`: The metric does not fit the insight kind, or the series
   *   does not exist (the field names the violation). Recovery: `analytics.insights.get`.
   *
   * @example Raise the threshold
   * ```ts
   * await moreflow.analytics.insightsAlertsUpdate({
   *   alertId: "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a",
   *   threshold: 5
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsAlertsUpdate(
    input: AnalyticsContractMap["analytics.insights.alerts.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.alerts.update"]['output']>;

  /**
   * Save an insight.
   *
   * Owners and administrators save the exact input of analytics.traffic.conversionSteps.get (kind
   * funnel), analytics.events.trends.get (kind trends) or analytics.paths.get (kind paths), without
   * propertyId, under a name. Relative presets such as last_30_days are kept and resolve when the
   * insight runs. Run it with analytics.insights.run.
   *
   * Operation `analytics.insights.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_INSIGHT_DEFINITION_INVALID`: The name, description or query breaks a limit or the
   *   query shape of the kind (the field names the violation). Recovery: `analytics.insights.update`.
   *
   * @example Contact form to booked call, last 30 days
   * ```ts
   * await moreflow.analytics.insightsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   name: "Kontakt zu Termin",
   *   kind: "funnel",
   *   query: {
   *     preset: "last_30_days",
   *     steps: [
   *       {
   *         kind: "event",
   *         name: "pageview",
   *         path: {
   *           match: "prefix",
   *           value: "/kontakt"
   *         }
   *       },
   *       {
   *         kind: "event",
   *         name: "form_submitted"
   *       }
   *     ],
   *     windowHours: 168
   *   }
   * });
   * ```
   *
   * @example Pages after the pricing page, last 30 days
   * ```ts
   * await moreflow.analytics.insightsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   name: "Seiten nach Preisseite",
   *   kind: "paths",
   *   query: {
   *     direction: "next",
   *     startPath: "/pricing",
   *     preset: "last_30_days"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsCreate(
    input: AnalyticsContractMap["analytics.insights.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.create"]['output']>;

  /**
   * Archive a saved insight.
   *
   * Owners and administrators archive an insight. Archiving an archived insight returns it
   * unchanged.
   *
   * Operation `analytics.insights.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: insightId does not name an insight of this account. Recovery:
   *   `analytics.insights.list`.
   *
   * @example Archive an insight
   * ```ts
   * await moreflow.analytics.insightsDelete({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsDelete(
    input: AnalyticsContractMap["analytics.insights.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.delete"]['output']>;

  /**
   * Get a saved insight.
   *
   * Returns the insight with its kind, its saved query and its timestamps.
   *
   * Operation `analytics.insights.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: insightId does not name an insight of this account. Recovery:
   *   `analytics.insights.list`.
   *
   * @example Read an insight
   * ```ts
   * await moreflow.analytics.insightsGet({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsGet(
    input: AnalyticsContractMap["analytics.insights.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.get"]['output']>;

  /**
   * List saved insights.
   *
   * Returns the active insights of the site, oldest first, optionally of one kind, archived ones
   * with includeArchived.
   *
   * Operation `analytics.insights.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.insights.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.insights.list`.
   *
   * @example Saved insights of a site
   * ```ts
   * await moreflow.analytics.insightsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsList(
    input: AnalyticsContractMap["analytics.insights.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.list"]['output']>;

  /**
   * Run a saved insight.
   *
   * Runs the saved query through the same computation as analytics.traffic.conversionSteps.get,
   * analytics.events.trends.get or analytics.paths.get, so the result has the same fields. Relative
   * presets resolve at run time. Agents read a dashboard with analytics.dashboards.get and run each
   * of its insights with this operation.
   *
   * Operation `analytics.insights.run` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: insightId does not name an insight of this account. Recovery:
   *   `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: The insight is archived; archived insights cannot change or run.
   *   Recovery: `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_DEFINITION_INVALID`: The saved query no longer parses (the field names the
   *   violation); update the insight. Recovery: `analytics.insights.update`.
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: A goal step names a goal that is not an active goal of the site.
   *   Recovery: `analytics.goals.list`.
   * - `ANALYTICS_FUNNEL_DEFINITION_INVALID`: A step path is not an absolute path without query or
   *   fragment, or breakdown variant has no experimentKey. Recovery:
   *   `analytics.traffic.conversionSteps.get`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_INTERVAL_INVALID`: interval hour is used with a range of more than 7 days.
   *   Recovery: `analytics.events.trends.get`.
   *
   * @example Run an insight
   * ```ts
   * await moreflow.analytics.insightsRun({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsRun(
    input: AnalyticsContractMap["analytics.insights.run"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.run"]['output']>;

  /**
   * Subscribe to an insight or dashboard.
   *
   * Any active member subscribes themself. The email shows the insight results for the range each
   * saved query names, computed at send time; each period is sent once. Pause, change or delete it
   * with analytics.insights.subscriptions.update and analytics.insights.subscriptions.delete.
   *
   * Operation `analytics.insights.subscriptions.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: The insight does not exist in this account. Recovery:
   *   `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: The insight is archived. Recovery: `analytics.insights.list`.
   * - `ANALYTICS_DASHBOARD_NOT_FOUND`: The dashboard does not exist in this account. Recovery:
   *   `analytics.dashboards.list`.
   * - `ANALYTICS_DASHBOARD_ARCHIVED`: The dashboard is archived. Recovery:
   *   `analytics.dashboards.list`.
   * - `ANALYTICS_NOTIFICATION_LIMIT`: You already have 50 subscriptions in this account. Recovery:
   *   `analytics.insights.subscriptions.delete`.
   *
   * @example Every Monday at 08:00
   * ```ts
   * await moreflow.analytics.insightsSubscriptionsCreate({
   *   target: {
   *     kind: "insight",
   *     insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   *   },
   *   cadence: {
   *     kind: "weekly",
   *     weekday: "monday"
   *   },
   *   timeOfDay: "08:00"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsSubscriptionsCreate(
    input: AnalyticsContractMap["analytics.insights.subscriptions.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.subscriptions.create"]['output']>;

  /**
   * Delete an insight subscription.
   *
   * Deletes the subscription. A replay with the same idempotency key returns the first result.
   *
   * Operation `analytics.insights.subscriptions.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_SUBSCRIPTION_NOT_FOUND`: subscriptionId does not name one of your subscriptions in
   *   this account. Recovery: `analytics.insights.subscriptions.list`.
   *
   * @example Unsubscribe
   * ```ts
   * await moreflow.analytics.insightsSubscriptionsDelete({
   *   subscriptionId: "3c2b1a0d-9e8f-4a7b-8c6d-5e4f3a2b1c0d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsSubscriptionsDelete(
    input: AnalyticsContractMap["analytics.insights.subscriptions.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.subscriptions.delete"]['output']>;

  /**
   * List insight subscriptions.
   *
   * Returns only the caller’s subscriptions, oldest first; propertyId narrows to one site.
   *
   * Operation `analytics.insights.subscriptions.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.insights.subscriptions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.insights.subscriptions.list`.
   *
   * @example All of my subscriptions
   * ```ts
   * await moreflow.analytics.insightsSubscriptionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsSubscriptionsList(
    input?: AnalyticsContractMap["analytics.insights.subscriptions.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.subscriptions.list"]['output']>;

  /**
   * Update an insight subscription.
   *
   * Fields left out stay. A changed schedule, or resuming, computes the next run from now, so a
   * pause never delivers a backlog.
   *
   * Operation `analytics.insights.subscriptions.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_SUBSCRIPTION_NOT_FOUND`: subscriptionId does not name one of your subscriptions in
   *   this account. Recovery: `analytics.insights.subscriptions.list`.
   *
   * @example Pause
   * ```ts
   * await moreflow.analytics.insightsSubscriptionsUpdate({
   *   subscriptionId: "3c2b1a0d-9e8f-4a7b-8c6d-5e4f3a2b1c0d",
   *   paused: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsSubscriptionsUpdate(
    input: AnalyticsContractMap["analytics.insights.subscriptions.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.subscriptions.update"]['output']>;

  /**
   * Change a saved insight.
   *
   * Owners and administrators change the given fields; omitted fields stay. A new query replaces the
   * whole saved query and must have the shape of the insight’s kind.
   *
   * Operation `analytics.insights.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: insightId does not name an insight of this account. Recovery:
   *   `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: The insight is archived; archived insights cannot change or run.
   *   Recovery: `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_DEFINITION_INVALID`: The name, description or query breaks a limit or the
   *   query shape of the kind (the field names the violation). Recovery: `analytics.insights.update`.
   *
   * @example Rename an insight
   * ```ts
   * await moreflow.analytics.insightsUpdate({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   name: "Kontakt zu Termin (neu)"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  insightsUpdate(
    input: AnalyticsContractMap["analytics.insights.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.update"]['output']>;

  /**
   * Get analytics metric results.
   *
   * Computes one of the governed metrics (recognized_revenue, successful_payment_count,
   * new_client_count, signed_contract_count, completed_meeting_count, booked_meeting_count,
   * won_deal_count, won_deal_value, won_deal_revenue) for the date range [startAt, endAt),
   * optionally broken down by a bounded dimension such as product, payment_provider, lead_source,
   * client_status, utm_source, utm_medium, utm_campaign (new_client_count, from the stored client
   * UTM parameters; won deal metrics, from the touch credited with producing the deal), channel or
   * campaign (won deal metrics: the credited touch’s acquisition channel and campaign id, else
   * campaign name; untracked deals are unknown), or meeting_location, and optionally compared with
   * the previous period of equal length. won_deal_value sums the won deals’ amounts;
   * won_deal_revenue sums the money collected to date on their linked contracts and offers. Returns
   * totals, per-dimension rows limited by limit, and the comparison deltas. Money metrics
   * (recognized_revenue, won_deal_value, won_deal_revenue) require currency (ISO 4217, for example
   * EUR); for per-campaign spend and ROAS use deals.sourceReport.get.
   *
   * Operation `analytics.metricResults.get` (query, beta, contract v2).
   *
   * @example Revenue by product versus the previous quarter
   * ```ts
   * await moreflow.analytics.metricResultsGet({
   *   metric: "recognized_revenue",
   *   dimension: "product",
   *   startAt: "2026-07-01T00:00:00.000Z",
   *   endAt: "2026-09-30T23:59:59.000Z",
   *   comparison: "previous_period",
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  metricResultsGet(
    input: AnalyticsContractMap["analytics.metricResults.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.metricResults.get"]['output']>;

  /**
   * List not-found paths.
   *
   * Counts the page views the routing worker answered with a 404 per stored path in the range, in
   * the account time zone. A resent view counts once. The search share is the organic_search channel
   * of the traffic overview. Paths with identifier segments are stored as [id]. Read-only.
   *
   * Operation `analytics.notFound.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.notFound.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.notFound.list`.
   *
   * @example Not-found paths, last 30 days
   * ```ts
   * await moreflow.analytics.notFoundList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  notFoundList(
    input: AnalyticsContractMap["analytics.notFound.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.notFound.list"]['output']>;

  /**
   * Get website paths.
   *
   * Resolves the range and filters like analytics.traffic.overview.get (a segmentId adds the saved
   * segment’s filters) and reads the sessions with the anchor. A session counts from its first
   * pageview of startPath (direction next) or its first event of the goal (direction previous).
   * Consecutive repeats of a page collapse into one step; a page that recurs later stays a separate
   * step. Steps are depth first, with position 1 the next or last page before the anchor; visitors
   * count distinct visitor ids per step. Server events have no session and are not part of any path,
   * so a server goal counts its visitors only through browser events.
   *
   * Operation `analytics.paths.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: direction previous names a goal that is not an active goal of the
   *   site. Recovery: `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Pages after the pricing page, last 30 days
   * ```ts
   * await moreflow.analytics.pathsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   direction: "next",
   *   startPath: "/pricing"
   * });
   * ```
   *
   * @example Pages before a booked call
   * ```ts
   * await moreflow.analytics.pathsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   direction: "previous",
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  pathsGet(
    input: AnalyticsContractMap["analytics.paths.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.paths.get"]['output']>;

  /**
   * Create an analytics site.
   *
   * Owners and administrators register a domain. The result carries siteKey, the public write key
   * the served tracker sends with each event; it is not a secret and can be rotated with
   * analytics.properties.keys.rotate. Events are accepted only from pages on the domain or its
   * subdomains. Fails with ANALYTICS_PROPERTY_DOMAIN_INVALID or ANALYTICS_PROPERTY_DOMAIN_TAKEN
   * (recovery analytics.properties.list).
   *
   * Operation `analytics.properties.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_DOMAIN_INVALID`: domain is not a public hostname with a top-level domain (an
   *   IP address, localhost or an empty value). Recovery: `analytics.properties.create`.
   * - `ANALYTICS_PROPERTY_DOMAIN_TAKEN`: An active site of the account already tracks this domain.
   *   Recovery: `analytics.properties.list`.
   *
   * @example Track mpu-west.nrw
   * ```ts
   * await moreflow.analytics.propertiesCreate({
   *   domain: "mpu-west.nrw",
   *   displayName: "MPU West"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  propertiesCreate(
    input: AnalyticsContractMap["analytics.properties.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.create"]['output']>;

  /**
   * Archive an analytics site.
   *
   * Owners and administrators archive a site: status archived and archivedAt are set, the ingest
   * rejects its key from then on (it caches keys for at most a minute) and analytics.properties.list
   * leaves it out unless includeArchived is set. Collected events stay readable; erase them with
   * analytics.data.delete. Archiving an archived site returns it unchanged. Refused with
   * ANALYTICS_PROPERTY_IN_USE while a hosted website still injects its tracker (recovery
   * sites.analytics.disable) or an experiment of the site runs (recovery
   * analytics.experiments.list). There is no unarchive: analytics.properties.create with the same
   * domain registers a new site with a new key.
   *
   * Operation `analytics.properties.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_PROPERTY_IN_USE`: A hosted website still adds the site’s tracker to its pages (turn
   *   it off with sites.analytics.disable) or an experiment of the site is still running (stop it
   *   first). Recovery: `analytics.experiments.list`.
   *
   * @example Archive a test site
   * ```ts
   * await moreflow.analytics.propertiesDelete({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  propertiesDelete(
    input: AnalyticsContractMap["analytics.properties.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.delete"]['output']>;

  /**
   * Get an analytics site.
   *
   * Returns the site and liveness: lastEventAt (null until the first event), eventsLast24h and
   * integrations (the tracker installs that sent events in the last 24 hours, with their source and
   * build version). A site whose lastEventAt stays null after installing the tracker has a wrong key
   * or a page outside the domain. An install whose version is older than the newest listed one is
   * outdated: tell the site owner to update it.
   *
   * Operation `analytics.properties.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.get`.
   *
   * @example Check the tracker
   * ```ts
   * await moreflow.analytics.propertiesGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  propertiesGet(
    input: AnalyticsContractMap["analytics.properties.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.get"]['output']>;

  /**
   * Rotate an analytics site key.
   *
   * Owners and administrators issue a new siteKey; events sent with the old key are rejected from
   * then on (the ingest caches keys for at most a minute). Hosted websites linked to the site get
   * the new key at once: the routing their router injects the tracker from is rewritten. When that
   * write fails the key is still rotated and routingWarning names the website and its repair call
   * (sites.analytics.enable). Update a tracker snippet on a website hosted elsewhere with the
   * returned key.
   *
   * Operation `analytics.properties.keys.rotate` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_PROPERTY_ARCHIVED`: The site is archived and accepts no events. Recovery:
   *   `analytics.properties.create`.
   *
   * @example Rotate the key
   * ```ts
   * await moreflow.analytics.propertiesKeysRotate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  propertiesKeysRotate(
    input: AnalyticsContractMap["analytics.properties.keys.rotate"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.keys.rotate"]['output']>;

  /**
   * List analytics sites.
   *
   * Returns every active site of the account (archived ones with includeArchived), oldest first. Use
   * analytics.properties.get for tracker liveness and analytics.traffic.overview.get for traffic.
   *
   * Operation `analytics.properties.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.properties.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.properties.list`.
   *
   * @example List sites
   * ```ts
   * await moreflow.analytics.propertiesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  propertiesList(
    input?: AnalyticsContractMap["analytics.properties.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.list"]['output']>;

  /**
   * Update an analytics site.
   *
   * Owners and administrators set replayEnabled, replaySampleRate (0 to 1, default 1),
   * replayMaskTextSelector and replayBlockSelector (extra CSS selectors, at most 500 characters;
   * they add to the built-in masking and never replace it, and null clears them; every input value
   * is always masked), autocaptureSampleRate, softNavigationVitalsEnabled, excludedIpRanges and
   * excludedPaths; omitted fields keep their value. softNavigationVitalsEnabled (default true) lets
   * the tracker send the INP and CLS of later single-page page views; the first page view of a load
   * always keeps its vitals. Recordings also need the platform flag
   * website_analytics.session_replay, and the tracker records only visitors who consented.
   * analytics.recordings.list says which of the two is missing. autocaptureSampleRate (0 < rate <=
   * 1, default 1) is applied by the tracker once per page load; only autocapture events are sampled,
   * and reads of them (analytics.webVitals.get, analytics.heatmaps.get) report the current rate.
   * Invalid entries fail with VALIDATION_ERROR naming each entry in fieldViolations. Excluded ranges
   * are stored in canonical CIDR form; events from them or on matching paths are dropped by the
   * ingest from then on (it caches site settings for at most a minute) and never reach reports.
   *
   * Operation `analytics.properties.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_PROPERTY_ARCHIVED`: The site is archived and cannot change. Recovery:
   *   `analytics.properties.create`.
   *
   * @example Enable replay
   * ```ts
   * await moreflow.analytics.propertiesUpdate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   replayEnabled: true
   * });
   * ```
   *
   * @example Send half of the autocapture events
   * ```ts
   * await moreflow.analytics.propertiesUpdate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   autocaptureSampleRate: 0.5
   * });
   * ```
   *
   * @example Exclude the office and admin pages
   * ```ts
   * await moreflow.analytics.propertiesUpdate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   excludedIpRanges: [
   *     "203.0.113.0/24"
   *   ],
   *   excludedPaths: [
   *     "/admin/*"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  propertiesUpdate(
    input: AnalyticsContractMap["analytics.properties.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.update"]['output']>;

  /**
   * Get real-time visitors.
   *
   * Counts distinct visitor ids with any event of the site in the window before now (server events
   * without a visitor do not count). Top pages count current visitors with a pageview of the path;
   * top sources count each current visitor once by the source of their earliest event in the window.
   * For trends over days use analytics.traffic.overview.get.
   *
   * Operation `analytics.realtime.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no analytics event store configured.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.realtime.get`.
   *
   * @example Last 5 minutes
   * ```ts
   * await moreflow.analytics.realtimeGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @example Last 30 minutes
   * ```ts
   * await moreflow.analytics.realtimeGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   minutes: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  realtimeGet(
    input: AnalyticsContractMap["analytics.realtime.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.realtime.get"]['output']>;

  /**
   * Delete a session recording.
   *
   * Owners and administrators remove a recording. The chunks are deleted first, then the index row,
   * so a failure can be retried.
   *
   * Operation `analytics.recordings.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_RECORDING_NOT_FOUND`: recordingId does not name a recording of this account.
   *   Recovery: `analytics.recordings.list`.
   * - `ANALYTICS_REPLAY_UNAVAILABLE`: Session replay storage is not configured on this deployment, so
   *   the chunks cannot be deleted. Recovery: `analytics.recordings.list`.
   *
   * @example Delete a recording
   * ```ts
   * await moreflow.analytics.recordingsDelete({
   *   recordingId: "6f1c2a4e-3b5d-4c7e-9a1f-8d2e3c4b5a69"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  recordingsDelete(
    input: AnalyticsContractMap["analytics.recordings.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.recordings.delete"]['output']>;

  /**
   * Get a session recording.
   *
   * Each chunk is a gzipped JSON of {path, pageCount, events} in sequence order. Playback
   * concatenates the events of all chunks; seq can have gaps when a chunk never arrived.
   *
   * Operation `analytics.recordings.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_RECORDING_NOT_FOUND`: recordingId does not name a recording of this account.
   *   Recovery: `analytics.recordings.list`.
   * - `ANALYTICS_REPLAY_UNAVAILABLE`: Replay storage is not configured on this deployment. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Get a recording
   * ```ts
   * await moreflow.analytics.recordingsGet({
   *   recordingId: "6f1c2a4e-3b5d-4c7e-9a1f-8d2e3c4b5a69"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  recordingsGet(
    input: AnalyticsContractMap["analytics.recordings.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.recordings.get"]['output']>;

  /**
   * List the goals of a session recording.
   *
   * Reads the events of the recording’s visitor and session from a few minutes before its first
   * chunk to a minute after its last one, and returns each event that satisfies an active goal of
   * the site (the same rule as the goal reports: event name, optional path match and route).
   * Archived goals do not count. Read-only.
   *
   * Operation `analytics.recordings.goals.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("analytics.recordings.goals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_RECORDING_NOT_FOUND`: recordingId does not name a recording of this account.
   *   Recovery: `analytics.recordings.list`.
   * - `ANALYTICS_REPLAY_UNAVAILABLE`: Session replay is not configured on this deployment. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.recordings.goals.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.recordings.goals.list`.
   *
   * @example Goals of a recording
   * ```ts
   * await moreflow.analytics.recordingsGoalsList({
   *   recordingId: "6f1c2a4e-3b5d-4c7e-9a1f-8d2e3c4b5a69"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  recordingsGoalsList(
    input: AnalyticsContractMap["analytics.recordings.goals.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.recordings.goals.list"]['output']>;

  /**
   * List session recordings.
   *
   * Newest first. Each recording names its entry path, duration, pages, device class and expiry.
   * Filters narrow it: entryPath, the period, deviceClass, visitorId, sessionId, minDurationMs and
   * maxDurationMs, minPageCount (all must hold). Replay is off unless the site enables it and the
   * platform flag is on; the site’s capabilities say which is missing. Fetch the chunks with
   * analytics.recordings.get.
   *
   * Operation `analytics.recordings.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.recordings.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_REPLAY_UNAVAILABLE`: Replay storage is not configured on this deployment. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.recordings.list`.
   *
   * @example Recordings of a site
   * ```ts
   * await moreflow.analytics.recordingsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  recordingsList(
    input: AnalyticsContractMap["analytics.recordings.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.recordings.list"]['output']>;

  /**
   * Get analytics report CSV export.
   *
   * Runs the saved report given by reportId for the window (at most 370 days) exactly like
   * analytics.reportResults.get and returns a UTF-8 CSV document with filename, content, and row
   * count instead of structured rows. Fails with NOT_FOUND, pointing to analytics.reports.list, when
   * the report is missing or not accessible.
   *
   * Operation `analytics.reportCsvExports.get` (query, beta, contract v2).
   *
   * @example Export a report for Q2 2026
   * ```ts
   * await moreflow.analytics.reportCsvExportsGet({
   *   reportId: "7c3e1b9a-4d2f-4a6b-9e85-2f1d6c8a3b47",
   *   startAt: "2026-04-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.reportCsvExportsGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   reportId: "11111111-2222-4333-8444-000000000017"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportCsvExportsGet(
    input: AnalyticsContractMap["analytics.reportCsvExports.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reportCsvExports.get"]['output']>;

  /**
   * Get analytics report results.
   *
   * Runs the saved report given by reportId between startAt and endAt (at most 370 days) and returns
   * the report plus its rows grouped by the report dimension, the unit, a truncated flag, and
   * anomalies for acquisition.kpis reports. Fails with NOT_FOUND, pointing to
   * analytics.reports.list, when the report is missing or not accessible. Use
   * analytics.reportCsvExports.get for the same rows as CSV.
   *
   * Operation `analytics.reportResults.get` (query, beta, contract v2).
   *
   * @example Run a report for the first half of 2026
   * ```ts
   * await moreflow.analytics.reportResultsGet({
   *   reportId: "7c3e1b9a-4d2f-4a6b-9e85-2f1d6c8a3b47",
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.reportResultsGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   reportId: "11111111-2222-4333-8444-000000000019"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportResultsGet(
    input: AnalyticsContractMap["analytics.reportResults.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reportResults.get"]['output']>;

  /**
   * Create analytics report.
   *
   * Saves one report definition with a name, one metric, one dimension that is compatible with that
   * metric, an optional currency for revenue reports, and a visibility of personal or shared. Only
   * owners and admins can create shared reports. It runs nothing; use analytics.reportResults.get
   * for the figures.
   *
   * Operation `analytics.reports.create` (mutation, beta, contract v2).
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
   * @example Save a report of new clients by source
   * ```ts
   * await moreflow.analytics.reportsCreate({
   *   name: "Neukunden nach Quelle",
   *   visibility: "personal",
   *   definition: {
   *     metric: "clients.count",
   *     dimension: "source"
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.reportsCreate({
   *   name: "Autumn coaching report",
   *   description: "description_value",
   *   visibility: "personal",
   *   definition: {
   *     metric: "clients.count",
   *     dimension: "none"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsCreate(
    input: AnalyticsContractMap["analytics.reports.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.create"]['output']>;

  /**
   * Delete analytics report.
   *
   * Hard-deletes one saved report identified by reportId. The report definition is gone and cannot
   * be restored; saving it again means calling analytics.reports.create. Only the report owner or an
   * account admin can delete it. Confirm with the user before calling.
   *
   * Operation `analytics.reports.delete` (mutation, beta, contract v2).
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
   * @example Delete a report that is no longer used
   * ```ts
   * await moreflow.analytics.reportsDelete({
   *   reportId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.reportsDelete({
   *   reportId: "11111111-2222-4333-8444-000000000025"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsDelete(
    input: AnalyticsContractMap["analytics.reports.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.delete"]['output']>;

  /**
   * Get analytics report.
   *
   * Returns the stored definition, visibility, and edit capabilities of one saved report by
   * reportId, or fails with NOT_FOUND when it does not exist or the caller may not see it (another
   * member’s personal report). It runs nothing; call analytics.reportResults.get for figures, or
   * analytics.reports.list to find a reportId.
   *
   * Operation `analytics.reports.get` (query, beta, contract v2).
   *
   * @example Read a saved report definition
   * ```ts
   * await moreflow.analytics.reportsGet({
   *   reportId: "7c3e1b9a-4d2f-4a6b-9e85-2f1d6c8a3b47"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.reportsGet({
   *   reportId: "11111111-2222-4333-8444-000000000026"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsGet(
    input: AnalyticsContractMap["analytics.reports.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.get"]['output']>;

  /**
   * List analytics reports.
   *
   * Returns saved report definitions the caller can access: their own reports and shared ones, or
   * all account reports for owners and admins, each with canEdit and canDelete capabilities. Run one
   * with analytics.reportResults.get or create one with analytics.reports.create.
   *
   * Operation `analytics.reports.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("analytics.reports.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.reports.list`.
   *
   * @example List my saved reports
   * ```ts
   * await moreflow.analytics.reportsList({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.reportsList({
   *   limit: 1,
   *   cursor: "cursor_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsList(
    input?: AnalyticsContractMap["analytics.reports.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.list"]['output']>;

  /**
   * Delete analytics reports schedule.
   *
   * Removes the delivery schedule of a saved report so no further report emails are sent; the report
   * itself stays. Recreate a schedule with analytics.reports.schedule.update.
   *
   * Operation `analytics.reports.schedule.delete` (mutation, beta, contract v2).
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
   * await moreflow.analytics.reportsScheduleDelete({
   *   reportId: "11111111-2222-4333-8444-000000000031"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsScheduleDelete(
    input: AnalyticsContractMap["analytics.reports.schedule.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.delete"]['output']>;

  /**
   * Get analytics reports schedule.
   *
   * Returns the email delivery schedule of one saved analytics report: cadence (daily, weekly or
   * monthly), send time in the account time zone, recipient team members, paused state and next run,
   * or null when the report has no schedule. Read-only; change it with
   * analytics.reports.schedule.update.
   *
   * Operation `analytics.reports.schedule.get` (query, beta, contract v2).
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.reportsScheduleGet({
   *   reportId: "11111111-2222-4333-8444-000000000032"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsScheduleGet(
    input: AnalyticsContractMap["analytics.reports.schedule.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.get"]['output']>;

  /**
   * Pause analytics reports schedule.
   *
   * Stops further report emails for one saved report while keeping its cadence, time and recipients.
   * Resume delivery with analytics.reports.schedule.resume.
   *
   * Operation `analytics.reports.schedule.pause` (mutation, beta, contract v2).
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
   * await moreflow.analytics.reportsSchedulePause({
   *   reportId: "11111111-2222-4333-8444-000000000037"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsSchedulePause(
    input: AnalyticsContractMap["analytics.reports.schedule.pause"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.pause"]['output']>;

  /**
   * Resume analytics reports schedule.
   *
   * Reactivates a paused report schedule; the next email goes out at the next scheduled run, not
   * immediately, to the stored recipients. Pause it again with analytics.reports.schedule.pause.
   *
   * Operation `analytics.reports.schedule.resume` (mutation, beta, contract v2).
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
   * await moreflow.analytics.reportsScheduleResume({
   *   reportId: "11111111-2222-4333-8444-000000000041"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsScheduleResume(
    input: AnalyticsContractMap["analytics.reports.schedule.resume"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.resume"]['output']>;

  /**
   * Update analytics reports schedule.
   *
   * Creates or replaces the recurring email delivery of a saved report: daily, weekly (with weekday)
   * or monthly (with day of month) at a HH:mm time in the account time zone, sent to the listed team
   * members. A new schedule starts active; omit paused to keep the current pause state of an
   * existing one.
   *
   * Operation `analytics.reports.schedule.update` (mutation, beta, contract v2).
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
   * - `ANALYTICS_REPORT_RECIPIENT_NOT_MEMBER`: One or more recipient user IDs are not active members
   *   of the account. Recovery: `users.memberships.list`.
   * - `ANALYTICS_REPORT_RECIPIENT_CANNOT_VIEW`: A recipient cannot view the report because it is
   *   personal to another user. Recovery: `analytics.reports.update`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.reportsScheduleUpdate({
   *   reportId: "11111111-2222-4333-8444-000000000045",
   *   cadence: {
   *     kind: "daily"
   *   },
   *   timeOfDay: "09:00",
   *   recipientUserIds: [
   *     "11111111-2222-4333-8444-000000000046"
   *   ],
   *   paused: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsScheduleUpdate(
    input: AnalyticsContractMap["analytics.reports.schedule.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.update"]['output']>;

  /**
   * Update analytics report.
   *
   * Updates one saved report the caller can edit, identified by reportId. Pass only the fields to
   * change; a definition replaces the whole previous definition. Only the report owner or an account
   * admin can edit, and only owners and admins can make a report shared.
   *
   * Operation `analytics.reports.update` (mutation, beta, contract v2).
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
   * @example Switch a saved report to monthly grouping
   * ```ts
   * await moreflow.analytics.reportsUpdate({
   *   reportId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   name: "Neukunden nach Monat",
   *   definition: {
   *     metric: "clients.count",
   *     dimension: "month"
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analytics.reportsUpdate({
   *   reportId: "11111111-2222-4333-8444-000000000050",
   *   name: "Autumn coaching report",
   *   description: "description_value",
   *   visibility: "personal",
   *   definition: {
   *     metric: "clients.count",
   *     dimension: "none"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  reportsUpdate(
    input: AnalyticsContractMap["analytics.reports.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.update"]['output']>;

  /**
   * Get website retention.
   *
   * Cohort = the consenting visitors (first-party visitor id) whose first event on the site is
   * inside the range, grouped by the ISO week of that first event in the account time zone. Each
   * cohort reports the visitors with an event in each of the following weeks (1 to weeks) as a count
   * and a share of the cohort. Weeks that are not complete inside the range are null. Visitors
   * without consent are not in the cohorts; visitorCounting.consentedShare is the share of the
   * range’s traffic they make up. Numbers are unformatted counts and shares (0.25 is 25%).
   *
   * Operation `analytics.retention.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.retention.get`.
   *
   * @example Retention of the last 30 days
   * ```ts
   * await moreflow.analytics.retentionGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @example Quarter by week
   * ```ts
   * await moreflow.analytics.retentionGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-07-01",
   *   endDate: "2026-09-30",
   *   weeks: 12
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  retentionGet(
    input: AnalyticsContractMap["analytics.retention.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.retention.get"]['output']>;

  /**
   * Search Console per landing page.
   *
   * Links the site to Search Console by domain: the selected property of the connection when it
   * covers the domain (sc-domain or URL prefix), otherwise the first verified property that does.
   * Returns the landing pages ranked by orderBy (most clicks by default), each with its top queries
   * (totals: analytics.searchConsole.summary.get). Without a connection the error names
   * sites.searchConsole.connection.status.get; without a covering property,
   * sites.searchConsole.list.
   *
   * Operation `analytics.searchConsole.landingPages.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.searchConsole.landingPages.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_SEARCH_CONSOLE_PROPERTY_NOT_LINKED`: No verified property of the connected Google
   *   account covers the site’s domain. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected. Recovery:
   *   `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored credential is missing or was rejected.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.searchConsole.landingPages.list`.
   *
   * @example Last 28 days
   * ```ts
   * await moreflow.analytics.searchConsoleLandingPagesList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  searchConsoleLandingPagesList(
    input: AnalyticsContractMap["analytics.searchConsole.landingPages.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.searchConsole.landingPages.list"]['output']>;

  /**
   * Search Console summary.
   *
   * Links the site to Search Console like analytics.searchConsole.landingPages.list and returns the
   * property read, the range and the totals over every landing page of the site. The pages
   * themselves: analytics.searchConsole.landingPages.list.
   *
   * Operation `analytics.searchConsole.summary.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_SEARCH_CONSOLE_PROPERTY_NOT_LINKED`: No verified property of the connected Google
   *   account covers the site’s domain. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected. Recovery:
   *   `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored credential is missing or was rejected.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   *
   * @example Last 28 days
   * ```ts
   * await moreflow.analytics.searchConsoleSummaryGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  searchConsoleSummaryGet(
    input: AnalyticsContractMap["analytics.searchConsole.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.searchConsole.summary.get"]['output']>;

  /**
   * Save an analytics segment.
   *
   * Stores the filters of a segment (path, referrerHost, utmSource, utmCampaign, country,
   * deviceClass, browser, os, channel; the same fields as analytics.traffic.overview.get) under a
   * name. Pass its id as segmentId to analytics.traffic.overview.get,
   * analytics.traffic.conversionSteps.get, analytics.events.trends.get and
   * analytics.experiments.results.get. Owners and administrators define segments; any member reads
   * them.
   *
   * Operation `analytics.segments.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_SEGMENT_DEFINITION_INVALID`: The name is empty or longer than 120 characters, or no
   *   filter is set. Recovery: `analytics.segments.create`.
   *
   * @example Paid mobile visitors from Germany
   * ```ts
   * await moreflow.analytics.segmentsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   name: "Bezahlt mobil DE",
   *   filters: {
   *     channel: "paid",
   *     deviceClass: "mobile",
   *     country: "DE"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  segmentsCreate(
    input: AnalyticsContractMap["analytics.segments.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.segments.create"]['output']>;

  /**
   * Archive an analytics segment.
   *
   * Owners and administrators archive a segment. Archiving an archived segment returns it unchanged.
   * Its events stay in the event store.
   *
   * Operation `analytics.segments.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_SEGMENT_NOT_FOUND`: segmentId does not name a segment of this account (or it is not a
   *   segment of the site named). Recovery: `analytics.segments.list`.
   *
   * @example Archive a segment
   * ```ts
   * await moreflow.analytics.segmentsDelete({
   *   segmentId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  segmentsDelete(
    input: AnalyticsContractMap["analytics.segments.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.segments.delete"]['output']>;

  /**
   * List analytics segments.
   *
   * Returns the active segments of the site (archived ones with includeArchived), oldest first, each
   * with its filters. Pass an id as segmentId to a filtered read.
   *
   * Operation `analytics.segments.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.segments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.segments.list`.
   *
   * @example Segments of a site
   * ```ts
   * await moreflow.analytics.segmentsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  segmentsList(
    input: AnalyticsContractMap["analytics.segments.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.segments.list"]['output']>;

  /**
   * Update an analytics segment.
   *
   * Owners and administrators change the name, or replace the whole filter set (the filters given
   * replace the stored ones). Archived segments cannot change.
   *
   * Operation `analytics.segments.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_SEGMENT_NOT_FOUND`: segmentId does not name a segment of this account (or it is not a
   *   segment of the site named). Recovery: `analytics.segments.list`.
   * - `ANALYTICS_SEGMENT_ARCHIVED`: The segment is archived and can no longer change. Recovery:
   *   `analytics.segments.list`.
   * - `ANALYTICS_SEGMENT_DEFINITION_INVALID`: The name is empty or longer than 120 characters, or no
   *   filter is set. Recovery: `analytics.segments.create`.
   *
   * @example Rename
   * ```ts
   * await moreflow.analytics.segmentsUpdate({
   *   segmentId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   name: "Bezahlt mobil"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  segmentsUpdate(
    input: AnalyticsContractMap["analytics.segments.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.segments.update"]['output']>;

  /**
   * Report a server event.
   *
   * Records one event of a tracked site from your backend, for example order_placed with a value.
   * The name follows the browser event rules and must not be reserved. eventId is your own id: a
   * resend with the same id stores nothing new. A goal on the name counts the event in traffic and
   * experiment reads; a contactId links it to that contact’s visits.
   *
   * Operation `analytics.serverEvents.create` (mutation, beta, contract v2).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name an active site of this account.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_SERVER_EVENT_INVALID`: eventId, name, valueCents, currency or occurredAt breaks its
   *   rule (fieldViolations name the field). Recovery: `analytics.serverEvents.create`.
   * - `ANALYTICS_EVENT_NAME_RESERVED`: name is a browser-reserved name (pageview, exposure,
   *   flag_decision, identify, autocapture_*) or a moreflow outcome. Recovery:
   *   `analytics.serverEvents.create`.
   * - `ANALYTICS_CONTACT_NOT_FOUND`: contactId is not a CRM contact of this account. Recovery:
   *   `clients.list`.
   * - `ANALYTICS_EVENT_ID_CONFLICT`: The same eventId was sent before with another name, value,
   *   currency or contact. Nothing was stored. Recovery: `analytics.serverEvents.create`.
   * - `ANALYTICS_EVENT_NOT_STORED`: The outbox did not store the event (retryable with the same
   *   input). Recovery: `analytics.serverEvents.create`.
   * - `ANALYTICS_SERVER_EVENT_REJECTED`: The analytics ingest refused the event as invalid, so a retry
   *   cannot help. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_SERVER_EVENTS_NOT_CONFIGURED`: This deployment has no analytics ingest for server
   *   events. Recovery: `analytics.properties.list`.
   *
   * @example Order placed in the shop
   * ```ts
   * await moreflow.analytics.serverEventsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   eventId: "order-10492",
   *   name: "order_placed",
   *   valueCents: 4990,
   *   currency: "EUR",
   *   contactId: "6f1e2d3c-4b5a-4968-8776-655443322110"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  serverEventsCreate(
    input: AnalyticsContractMap["analytics.serverEvents.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.serverEvents.create"]['output']>;

  /**
   * Get a website funnel.
   *
   * Resolves the range like analytics.traffic.overview.get and counts, per step, the visitors who
   * did the steps in order, each step within windowHours of the first. A visitor identified as a
   * contact (with consent) owns that contact’s server events. Goal steps use the goal’s event and
   * path. Rates are fractions from 0 to 1. Median seconds are null where the event store does not
   * compute them (ClickHouse v1). The breakdown ranks its top 20 values by step-1 visitors.
   *
   * Operation `analytics.traffic.conversionSteps.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: A goal step names a goal that is not an active goal of the site.
   *   Recovery: `analytics.goals.list`.
   * - `ANALYTICS_FUNNEL_DEFINITION_INVALID`: A step path is not an absolute path without query or
   *   fragment, or breakdown variant has no experimentKey. Recovery:
   *   `analytics.traffic.conversionSteps.get`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Contact form to booked call, last 30 days
   * ```ts
   * await moreflow.analytics.trafficConversionStepsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   steps: [
   *     {
   *       kind: "event",
   *       name: "pageview",
   *       path: {
   *         match: "prefix",
   *         value: "/kontakt"
   *       }
   *     },
   *     {
   *       kind: "goal",
   *       goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   *     }
   *   ],
   *   windowHours: 168
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  trafficConversionStepsGet(
    input: AnalyticsContractMap["analytics.traffic.conversionSteps.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.traffic.conversionSteps.get"]['output']>;

  /**
   * Get website traffic.
   *
   * Resolves the range (preset or startDate/endDate in the account time zone) and returns totals, a
   * per-day series and top lists from the raw events. Filters (path, referrerHost, utmSource,
   * utmCampaign, country, deviceClass, browser, os; 'none' selects events without the value;
   * channel, one of paid, organic_search, social, email, referral, direct) narrow every figure. The
   * channels list breaks the window down by traffic channel (visitors distinct per channel). With
   * goalId, each breakdown row and the totals carry conversions (the row's visitors who reached the
   * goal in the window, server goal events such as payment_succeeded through the contact the visitor
   * identified as), conversionRate and revenueCents (net of refunds, each goal event once, in the
   * dominant currency goal.revenueCurrency); goal events themselves are not filtered. Numbers are
   * unformatted counts. visitors counts distinct visitor ids; without consent these rotate daily, so
   * in a multi-day range (visitorCounting.kind daily_visitors_summed) a visitor without consent
   * counts once per day and the visitors figures are sums of daily visitors, not people.
   * visitorCounting.consentedShare says how much of that count is consenting visitors, each counted
   * once. visitorMix splits those consenting visitors into new (first event on the site inside the
   * window) and returning (an event on the site before the window started); visitors without consent
   * have no such split. For a retention read by first-visit week see analytics.retention.get.
   *
   * Operation `analytics.traffic.overview.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Last 30 days
   * ```ts
   * await moreflow.analytics.trafficOverviewGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @example Google Ads visitors in October
   * ```ts
   * await moreflow.analytics.trafficOverviewGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   utmSource: "google"
   * });
   * ```
   *
   * @example Bookings per source on mobile
   * ```ts
   * await moreflow.analytics.trafficOverviewGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   deviceClass: "mobile",
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  trafficOverviewGet(
    input: AnalyticsContractMap["analytics.traffic.overview.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.traffic.overview.get"]['output']>;

  /**
   * Get website analytics usage.
   *
   * Counts the stored events of the account per site and UTC month and attributes ClickHouse bytes
   * on disk to them (the month partition size times their share of its rows). This is the input for
   * cost attribution. Rows cover only months with events.
   *
   * Operation `analytics.usage.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_USAGE_RANGE_INVALID`: toMonth is before fromMonth or more than 24 months after it.
   *   Recovery: `analytics.usage.get`.
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Usage this year
   * ```ts
   * await moreflow.analytics.usageGet({
   *   fromMonth: "2026-01",
   *   toMonth: "2026-12"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  usageGet(
    input: AnalyticsContractMap["analytics.usage.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.usage.get"]['output']>;

  /**
   * Get video performance by page.
   *
   * Returns the daily time series (impressions, plays, watchSeconds, avgEngagementPercent,
   * conversions) and top embed paths ordered by plays, with optional experiment_key/variant
   * breakdown.
   *
   * Operation `analytics.videos.byPage.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Video by page for last 30 days
   * ```ts
   * await moreflow.analytics.videosByPageGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   videoId: "pub_7a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosByPageGet(
    input: AnalyticsContractMap["analytics.videos.byPage.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.videos.byPage.get"]['output']>;

  /**
   * Get video retention curve.
   *
   * Returns 20 five-percent retention buckets deduplicated per view_id across 15-second heartbeats,
   * plus unique viewers and rates at 25%, 50%, 75%, and 100% milestones.
   *
   * Operation `analytics.videos.retention.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Video retention for last 30 days
   * ```ts
   * await moreflow.analytics.videosRetentionGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   videoId: "pub_7a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosRetentionGet(
    input: AnalyticsContractMap["analytics.videos.retention.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.videos.retention.get"]['output']>;

  /**
   * Get video engagement summary.
   *
   * Queries ClickHouse video rollups and raw conversion events for the current and equal-length
   * prior period, returning unformatted numeric KPIs, deltas, and watcher vs non-watcher conversion
   * lift.
   *
   * Operation `analytics.videos.summary.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Video summary for last 30 days
   * ```ts
   * await moreflow.analytics.videosSummaryGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   videoId: "pub_7a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  videosSummaryGet(
    input: AnalyticsContractMap["analytics.videos.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.videos.summary.get"]['output']>;

  /**
   * Set a Web Vitals alert.
   *
   * Any active member sets an alert for themself. It is evaluated hourly over the last windowDays;
   * the email goes out when the p75 starts to exceed the threshold and again only after it dropped
   * back.
   *
   * Operation `analytics.webVitals.alerts.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_NOTIFICATION_LIMIT`: You already have 50 Web Vitals alerts in this account. Recovery:
   *   `analytics.webVitals.alerts.delete`.
   *
   * @example Slow mobile pricing page
   * ```ts
   * await moreflow.analytics.webVitalsAlertsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   metric: "lcp",
   *   threshold: 2500,
   *   path: "/pricing",
   *   deviceClass: "mobile"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webVitalsAlertsCreate(
    input: AnalyticsContractMap["analytics.webVitals.alerts.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.alerts.create"]['output']>;

  /**
   * Delete a Web Vitals alert.
   *
   * Deletes the alert. A replay with the same idempotency key returns the first result.
   *
   * Operation `analytics.webVitals.alerts.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_WEB_VITALS_ALERT_NOT_FOUND`: alertId does not name one of your Web Vitals alerts in
   *   this account. Recovery: `analytics.webVitals.alerts.list`.
   *
   * @example Delete
   * ```ts
   * await moreflow.analytics.webVitalsAlertsDelete({
   *   alertId: "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webVitalsAlertsDelete(
    input: AnalyticsContractMap["analytics.webVitals.alerts.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.alerts.delete"]['output']>;

  /**
   * List Web Vitals alerts.
   *
   * Returns only the caller’s alerts, oldest first; propertyId narrows to one site.
   *
   * Operation `analytics.webVitals.alerts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.webVitals.alerts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.webVitals.alerts.list`.
   *
   * @example All of my Web Vitals alerts
   * ```ts
   * await moreflow.analytics.webVitalsAlertsList({});
   * ```
   *
   * @example My Web Vitals alerts of a site
   * ```ts
   * await moreflow.analytics.webVitalsAlertsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webVitalsAlertsList(
    input?: AnalyticsContractMap["analytics.webVitals.alerts.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.alerts.list"]['output']>;

  /**
   * Update a Web Vitals alert.
   *
   * Fields left out stay; path or deviceClass null widens the alert to every page or device. A
   * changed condition re-arms the alert and evaluates it at the next run.
   *
   * Operation `analytics.webVitals.alerts.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_WEB_VITALS_ALERT_NOT_FOUND`: alertId does not name one of your Web Vitals alerts in
   *   this account. Recovery: `analytics.webVitals.alerts.list`.
   *
   * @example Raise the threshold
   * ```ts
   * await moreflow.analytics.webVitalsAlertsUpdate({
   *   alertId: "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a",
   *   threshold: 3000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webVitalsAlertsUpdate(
    input: AnalyticsContractMap["analytics.webVitals.alerts.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.alerts.update"]['output']>;

  /**
   * Get web vitals.
   *
   * Reads the autocapture_web_vitals events the tracker sends (on by default, off with
   * data-autocapture="false"): navigationType hard (default) is the first page view of each page
   * load with every vital; soft is the later single-page navigations of a load, with INP and CLS
   * only. The two are never mixed, and the output says which one it counts. Pages group by route
   * template by default (pageKey route: /blog/[slug] collects every post, an event without a route
   * groups by its path); pageKey path keeps raw paths. Devices, countries, browsers, operating
   * systems and hosted deployments are breakdowns of the same page loads; country, browser, os and
   * deploymentId narrow them as filters. Each metric has its own sample count because browsers
   * measure only some vitals, and shares give the part of the samples in each band (good,
   * needsImprovement, poor). Percentiles interpolate between samples; LCP and INP are milliseconds,
   * CLS is a unitless score. Google rates a page by p75: LCP up to 2500 ms, INP up to 200 ms and CLS
   * up to 0.1 are good.
   *
   * Operation `analytics.webVitals.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no analytics event store configured.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.webVitals.get`.
   *
   * @example Last 30 days
   * ```ts
   * await moreflow.analytics.webVitalsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @example Last 30 days by raw path
   * ```ts
   * await moreflow.analytics.webVitalsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   pageKey: "path"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  webVitalsGet(
    input: AnalyticsContractMap["analytics.webVitals.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.get"]['output']>;
}

/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface AnalyticsFlatMethods {
  /**
   * Get analytics acquisition breakdown.
   *
   * Groups the canonical funnel cohort by channel (google, meta, tiktok, openai for ChatGPT Ads,
   * other lead sources, none) with campaign sub-rows, by address state with city sub-rows, or by
   * webinar, and groups website sessions by landing page (groupBy landing_page: visitors and
   * sessions only, since leads carry no landing page). Each channel and campaign row also carries
   * its website stage (visitors, sessions, landingConversionRate = leads ÷ visitors,
   * costPerVisitorCents = spend ÷ visitors), joined on the same channel and campaign keys; visitors
   * come from the website event store and are null when it is not configured: the meeting type of
   * each client's first webinar registration through public booking, counted up to the query end
   * (cancelled registrations count; clients without one share 'none'; no spend on webinar rows).
   * Uses the canonical funnel view in moreflow: the cohort is every client created in the window
   * (account time zone), a stage counts when the client reached that status by the window end, and
   * revenue is the cohort’s succeeded payments by the window end, gross minus refunds. Ad spend
   * comes from the persisted Google, Meta and TikTok history (scheduled sync, never a live provider
   * call) in the reporting currency. Campaign spend is matched by provider campaign ID
   * (utm_campaignid, else a utm_campaign that equals the ID); spend no campaign explains sits on the
   * channel's 'none' campaign row, so campaigns sum to their channel and channel spend sums to
   * totals.adSpendCents. Row keys are valid channel/campaign/state/city/webinar filters here and in
   * the client drill-down in the moreflow app (using window.current.dateFrom/dateTo). Anomalies flag
   * a change of at least ±30 % against the previous period in cost per lead per paid channel and
   * no-show rate per campaign, where the row had at least 10 leads or 100.00 spend in either period.
   *
   * Operation `analytics.acquisition.breakdown.get` (query, beta, contract v2).
   *
   * @example Channels and campaigns of the last 30 days
   * ```ts
   * await moreflow.analyticsAcquisitionBreakdownGet({
   *   preset: "last_30_days",
   *   groupBy: "channel"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsAcquisitionBreakdownGet(
    input?: AnalyticsContractMap["analytics.acquisition.breakdown.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.acquisition.breakdown.get"]['output']>;

  /**
   * Get analytics acquisition summary.
   *
   * Resolves the range (preset or startDate/endDate) in the account time zone and returns the KPIs
   * of the current and the previous equal-length period. Uses the canonical funnel view in moreflow:
   * the cohort is every client created in the window (account time zone), a stage counts when the
   * client reached that status by the window end, and revenue is the cohort’s succeeded payments by
   * the window end, gross minus refunds. Ad spend comes from the persisted Google, Meta and TikTok
   * history (scheduled sync, never a live provider call) in the reporting currency. ROAS is
   * attributed (paid-channel cohort revenue ÷ spend) when any lead of the window came from Google,
   * Meta, TikTok or ChatGPT Ads, else blended (collected revenue ÷ spend), as roasBasis states.
   *
   * Operation `analytics.acquisition.summary.get` (query, beta, contract v2).
   *
   * @example This month versus the previous period
   * ```ts
   * await moreflow.analyticsAcquisitionSummaryGet({
   *   preset: "this_month"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsAcquisitionSummaryGet(
    input?: AnalyticsContractMap["analytics.acquisition.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.acquisition.summary.get"]['output']>;

  /**
   * Get analytics benchmark.
   *
   * Returns the latest published month of pooled cells: stage rates (landing conversion, booking,
   * show, close, payment) and experiment win rates by surface and change type. A cell is published
   * only with at least 10 distinct accounts and no account above 25 % of its volume; counts are
   * rounded to 5 and rates to whole percent. Returns available false with a reason when pooling is
   * off for the platform or the account, the account has no niche, or nothing is published.
   *
   * Operation `analytics.benchmarks.get` (query, stable, contract v1).
   *
   * @example Stage benchmarks of my niche
   * ```ts
   * await moreflow.analyticsBenchmarksGet({
   *   stages: [
   *     "landing_conversion",
   *     "close_rate"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsBenchmarksGet(
    input?: AnalyticsContractMap["analytics.benchmarks.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.benchmarks.get"]['output']>;

  /**
   * Get analytics capabilities.
   *
   * Returns canManage (sites, flags, insights, dashboards, recordings), experimentsIncluded and
   * canRunExperiments, and with propertyId the session replay state (replay.reason names what keeps
   * new recordings off).
   *
   * Operation `analytics.capabilities.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Capabilities
   * ```ts
   * await moreflow.analyticsCapabilitiesGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsCapabilitiesGet(
    input?: AnalyticsContractMap["analytics.capabilities.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.capabilities.get"]['output']>;

  /**
   * List analytics cohorts clients.
   *
   * Returns a cursor-paginated page of client ids and display names in one cohort, identified by
   * cohortKey: a YYYY-MM month for creation_month grouping or the lead source (or unknown) for
   * source grouping, as returned by analytics.cohorts.get with the same window and filters. Only
   * owners and admins get rows; others get an empty page.
   *
   * Operation `analytics.cohorts.clients.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("analytics.cohorts.clients.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.cohorts.clients.list`.
   *
   * @example Clients created in March 2026
   * ```ts
   * await moreflow.analyticsCohortsClientsList({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   cohortKey: "2026-03"
   * });
   * ```
   *
   * @example Clients from the website form cohort
   * ```ts
   * await moreflow.analyticsCohortsClientsList({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   grouping: "source",
   *   cohortKey: "form",
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsCohortsClientsList({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   source: "source_value",
   *   createdByUserId: "11111111-2222-4333-8444-000000000001",
   *   channel: "channel_value",
   *   campaign: "campaign_value",
   *   state: "state_value",
   *   city: "city_value",
   *   webinar: "webinar_value",
   *   granularity: "week",
   *   grouping: "creation_month",
   *   cohortKey: "cohortKey_value",
   *   limit: 1,
   *   cursor: "cursor_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsCohortsClientsList(
    input: AnalyticsContractMap["analytics.cohorts.clients.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.cohorts.clients.list"]['output']>;

  /**
   * Get analytics cohort.
   *
   * Groups the clients created in the window (at most 370 days) by creation month or lead source and
   * returns, per weekly or monthly period, client and paid-client counts, conversion percent,
   * revenue in cents, and stage counts. Accepts the same filters as analytics.funnel.get. Only
   * owners and admins see figures; others get empty cohorts with canView false. Call
   * analytics.cohorts.clients.list with a returned cohort key to see its clients.
   *
   * Operation `analytics.cohorts.get` (query, beta, contract v2).
   *
   * @example Monthly cohorts by creation month
   * ```ts
   * await moreflow.analyticsCohortsGet({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example Weekly cohorts grouped by lead source
   * ```ts
   * await moreflow.analyticsCohortsGet({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   granularity: "week",
   *   grouping: "source"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsCohortsGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   source: "source_value",
   *   createdByUserId: "11111111-2222-4333-8444-000000000003",
   *   channel: "channel_value",
   *   campaign: "campaign_value",
   *   state: "state_value",
   *   city: "city_value",
   *   webinar: "webinar_value",
   *   granularity: "week",
   *   grouping: "creation_month"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsCohortsGet(
    input: AnalyticsContractMap["analytics.cohorts.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.cohorts.get"]['output']>;

  /**
   * List crawler fetches of pages.
   *
   * Counts the HTML page fetches the routing worker recorded for crawlers (Googlebot, Bingbot,
   * GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot and the other families of the SEO
   * audit list) per stored path and family, in the range, in the account time zone. Crawler fetches
   * are not visitors and never appear in the traffic reports. A family is claimed by its user agent
   * unless Cloudflare verified it (verifiedFetches). Read-only.
   *
   * Operation `analytics.crawlers.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.crawlers.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.crawlers.list`.
   *
   * @example Crawler fetches, last 30 days
   * ```ts
   * await moreflow.analyticsCrawlersList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsCrawlersList(
    input: AnalyticsContractMap["analytics.crawlers.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.crawlers.list"]['output']>;

  /**
   * Get analytics crm influenced revenue.
   *
   * Splits each paid payment in the optional startAt to endAt range across the members whose calls,
   * messages, follow-ups, meetings, or manual touches on that client happened within lookbackDays (1
   * to 365, default 90) before the payment, weighted by touch count. Returns per-rep revenue cents
   * and touch counts plus unattributed revenue. Only owners and admins see figures; others get zeros
   * with canView false. Call analytics.crm.influencedRevenue.payments.list for one rep’s payments.
   *
   * Operation `analytics.crm.influencedRevenue.get` (query, beta, contract v2).
   *
   * @example Influenced revenue in Q2 2026
   * ```ts
   * await moreflow.analyticsCrmInfluencedRevenueGet({
   *   startAt: "2026-04-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example Influenced revenue with a 30-day lookback
   * ```ts
   * await moreflow.analyticsCrmInfluencedRevenueGet({
   *   startAt: "2026-06-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   lookbackDays: 30
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsCrmInfluencedRevenueGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   lookbackDays: 1
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsCrmInfluencedRevenueGet(
    input?: AnalyticsContractMap["analytics.crm.influencedRevenue.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.crm.influencedRevenue.get"]['output']>;

  /**
   * List analytics crm influenced revenue payments.
   *
   * Returns one page of the paid payments behind CRM influenced revenue in the optional startAt to
   * endAt window, each with the share credited to a rep and the verified calls, messages, follow-ups
   * and meetings that earned it within lookbackDays. Optionally narrow to one user; pass nextCursor
   * back as cursor for the next page. Use analytics.crm.influencedRevenue.get for the per-rep
   * totals.
   *
   * Operation `analytics.crm.influencedRevenue.payments.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("analytics.crm.influencedRevenue.payments.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.crm.influencedRevenue.payments.list`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsCrmInfluencedRevenuePaymentsList({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   lookbackDays: 1,
   *   userId: "11111111-2222-4333-8444-000000000007",
   *   limit: 1,
   *   cursor: "cursor_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsCrmInfluencedRevenuePaymentsList(
    input: AnalyticsContractMap["analytics.crm.influencedRevenue.payments.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.crm.influencedRevenue.payments.list"]['output']>;

  /**
   * Get analytics crm user activity.
   *
   * Returns one row per account member with their role and counts of created clients, notes,
   * follow-ups, meetings, contracts, calls, and files in the optional startAt to endAt range. Only
   * owners and admins see rows; other members get an empty list with canView false. Use
   * analytics.crm.influencedRevenue.get for the revenue those members influenced.
   *
   * Operation `analytics.crm.userActivity.get` (query, beta, contract v2).
   *
   * @example Team activity in May 2026
   * ```ts
   * await moreflow.analyticsCrmUserActivityGet({
   *   startAt: "2026-05-01T00:00:00.000Z",
   *   endAt: "2026-05-31T23:59:59.999Z"
   * });
   * ```
   *
   * @example Team activity for all time
   * ```ts
   * await moreflow.analyticsCrmUserActivityGet({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsCrmUserActivityGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsCrmUserActivityGet(
    input?: AnalyticsContractMap["analytics.crm.userActivity.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.crm.userActivity.get"]['output']>;

  /**
   * Create a dashboard.
   *
   * Owners and administrators create a dashboard with items in display order. Each item names an
   * active insight of the same site, once. Items can be replaced later with
   * analytics.dashboards.update.
   *
   * Operation `analytics.dashboards.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_DASHBOARD_DEFINITION_INVALID`: The name, description or items break a limit (at most
   *   24 items, each insight once; the field names the violation). Recovery:
   *   `analytics.dashboards.create`.
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: An item names an insight that is not an insight of this site.
   *   Recovery: `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: An item names an archived insight. Recovery:
   *   `analytics.insights.list`.
   *
   * @example Weekly dashboard
   * ```ts
   * await moreflow.analyticsDashboardsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   name: "Wochenbericht",
   *   items: [
   *     {
   *       insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *       size: "large"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsDashboardsCreate(
    input: AnalyticsContractMap["analytics.dashboards.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.create"]['output']>;

  /**
   * Archive a dashboard.
   *
   * Owners and administrators archive a dashboard. Archiving an archived dashboard returns it
   * unchanged.
   *
   * Operation `analytics.dashboards.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_DASHBOARD_NOT_FOUND`: dashboardId does not name a dashboard of this account.
   *   Recovery: `analytics.dashboards.list`.
   *
   * @example Archive a dashboard
   * ```ts
   * await moreflow.analyticsDashboardsDelete({
   *   dashboardId: "2e4f6a8b-1c3d-4e5f-8a9b-0c1d2e3f4a5b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsDashboardsDelete(
    input: AnalyticsContractMap["analytics.dashboards.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.delete"]['output']>;

  /**
   * Get a dashboard.
   *
   * Returns the dashboard and, for each item in order, its position, size and insight. Results are
   * not included: call analytics.insights.run for each insight you need.
   *
   * Operation `analytics.dashboards.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_DASHBOARD_NOT_FOUND`: dashboardId does not name a dashboard of this account.
   *   Recovery: `analytics.dashboards.list`.
   *
   * @example Read a dashboard
   * ```ts
   * await moreflow.analyticsDashboardsGet({
   *   dashboardId: "2e4f6a8b-1c3d-4e5f-8a9b-0c1d2e3f4a5b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsDashboardsGet(
    input: AnalyticsContractMap["analytics.dashboards.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.get"]['output']>;

  /**
   * List dashboards.
   *
   * Returns the active dashboards of the site, oldest first, with their items; archived ones with
   * includeArchived.
   *
   * Operation `analytics.dashboards.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.dashboards.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.dashboards.list`.
   *
   * @example Dashboards of a site
   * ```ts
   * await moreflow.analyticsDashboardsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsDashboardsList(
    input: AnalyticsContractMap["analytics.dashboards.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.list"]['output']>;

  /**
   * Change a dashboard.
   *
   * Owners and administrators change the given fields; omitted fields stay. Items are the whole new
   * list in display order, so reorder by passing the list in the new order.
   *
   * Operation `analytics.dashboards.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_DASHBOARD_NOT_FOUND`: dashboardId does not name a dashboard of this account.
   *   Recovery: `analytics.dashboards.list`.
   * - `ANALYTICS_DASHBOARD_ARCHIVED`: The dashboard is archived; archived dashboards cannot change.
   *   Recovery: `analytics.dashboards.create`.
   * - `ANALYTICS_DASHBOARD_DEFINITION_INVALID`: The name, description or items break a limit (the
   *   field names the violation). Recovery: `analytics.dashboards.update`.
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: An item names an insight that is not an insight of the
   *   dashboard’s site. Recovery: `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: An item names an archived insight. Recovery:
   *   `analytics.insights.list`.
   *
   * @example Add an insight at the end
   * ```ts
   * await moreflow.analyticsDashboardsUpdate({
   *   dashboardId: "2e4f6a8b-1c3d-4e5f-8a9b-0c1d2e3f4a5b",
   *   items: [
   *     {
   *       insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *       size: "small"
   *     }
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsDashboardsUpdate(
    input: AnalyticsContractMap["analytics.dashboards.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.dashboards.update"]['output']>;

  /**
   * Delete analytics events.
   *
   * Removes stored events from the event store and cannot be undone. A contact scope removes the
   * events with that contact id and those of the visitor ids identified as the contact, but not the
   * CRM contact itself. Deleting a visitor or contact that has no events succeeds with nothing
   * removed. Owners and administrators only.
   *
   * Operation `analytics.data.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: The propertyId of the scope does not name a site of this
   *   account. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Erase one contact
   * ```ts
   * await moreflow.analyticsDataDelete({
   *   scope: {
   *     kind: "contact",
   *     contactId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   *   }
   * });
   * ```
   *
   * @example Erase one visitor id on one site
   * ```ts
   * await moreflow.analyticsDataDelete({
   *   scope: {
   *     kind: "visitor",
   *     visitorId: "v_3f9a",
   *     propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsDataDelete(
    input: AnalyticsContractMap["analytics.data.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.data.delete"]['output']>;

  /**
   * Export analytics events.
   *
   * Returns every stored column of the raw events, unformatted, in ascending time order, at most
   * 1000 per page. A contact export includes the events of the visitor ids identified as the
   * contact. Pass nextCursor back as cursor until it is null. Owners and administrators only; the
   * result contains personal data.
   *
   * Operation `analytics.data.export` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.data.export`.
   * - `ANALYTICS_EXPORT_CURSOR_INVALID`: Never returned any more; an unusable cursor returns
   *   INVALID_CURSOR. Recovery: `analytics.data.export`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Everything of one contact
   * ```ts
   * await moreflow.analyticsDataExport({
   *   contactId: "9a4d7e21-3c8b-4f5a-b6d2-1e0f8c7a9b34"
   * });
   * ```
   *
   * @example One site, first page
   * ```ts
   * await moreflow.analyticsDataExport({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   limit: 500
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsDataExport(
    input?: AnalyticsContractMap["analytics.data.export"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.data.export"]['output']>;

  /**
   * List deployments with their impact.
   *
   * Lists the production deployments (sites.deployments.list, kind production) of the hosted website
   * linked to the analytics site that went live in the range, by when they last went live. For each,
   * "before" covers up to 7 days before it went live (never earlier than the previous deployment)
   * and "after" up to 7 days from then (never past the next deployment or now). Each side has
   * distinct visitors, with goalId the converters and conversion rate (goal baseline rule: browser
   * goal events by visitor, server goal events by contact), and the LCP, INP and CLS percentiles. A
   * deployment rolled back to later counts at its latest go-live. Unformatted numbers.
   *
   * Operation `analytics.deployments.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.deployments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no analytics event store configured.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.deployments.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.deployments.list`.
   *
   * @example Last 30 days
   * ```ts
   * await moreflow.analyticsDeploymentsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @example With a goal
   * ```ts
   * await moreflow.analyticsDeploymentsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_quarter",
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsDeploymentsList(
    input: AnalyticsContractMap["analytics.deployments.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.deployments.list"]['output']>;

  /**
   * List event and property definitions.
   *
   * Resolves the range like analytics.traffic.overview.get and reads the events of the site in it.
   * Built-in properties (path, referrer_host, utm_source, utm_medium, utm_campaign, device_class,
   * browser, os, country) are always available and are not listed. Custom keys come from the events’
   * properties map; examples are shortened to 80 characters. Call this before
   * analytics.events.trends.get or analytics.events.list.
   *
   * Operation `analytics.events.definitions.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.events.definitions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.events.definitions.list`.
   *
   * @example Event names of the last 30 days
   * ```ts
   * await moreflow.analyticsEventsDefinitionsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @example Event names in October
   * ```ts
   * await moreflow.analyticsEventsDefinitionsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsEventsDefinitionsList(
    input: AnalyticsContractMap["analytics.events.definitions.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.events.definitions.list"]['output']>;

  /**
   * List events.
   *
   * Returns the stored events of the window, newest first, at most 100 per page; pass nextCursor
   * back as cursor until it is null. Name and filters narrow the list with the same rules as the
   * trends. Browser events carry a visitor and session id; server events carry an event id and no
   * visitor id. Contact ids are never returned: use analytics.data.export (owners and
   * administrators) for a contact’s events.
   *
   * Operation `analytics.events.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.events.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.events.list`.
   *
   * @example Latest 100 events of the site
   * ```ts
   * await moreflow.analyticsEventsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @example Form submissions from Google Ads in October
   * ```ts
   * await moreflow.analyticsEventsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   name: "form_submitted",
   *   filters: [
   *     {
   *       field: "utm_source",
   *       operator: "equals",
   *       value: "google"
   *     }
   *   ],
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsEventsList(
    input: AnalyticsContractMap["analytics.events.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.events.list"]['output']>;

  /**
   * Get event trends.
   *
   * Each series counts the events of one name that match its filters, per bucket of the window in
   * the account time zone. Filters and breakdowns take built-in properties or custom property keys
   * (lower snake_case); operators are eq, neq and contains. The breakdown ranks the values by the
   * series math and returns the top 10 and an other row (value null). Every bucket of the window is
   * returned, zero where nothing counted. Call analytics.events.definitions.list first to learn the
   * names and keys.
   *
   * Operation `analytics.events.trends.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_INTERVAL_INVALID`: interval hour is used with a range of more than 7 days.
   *   Recovery: `analytics.events.trends.get`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Form submissions per day, last 30 days
   * ```ts
   * await moreflow.analyticsEventsTrendsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   series: [
   *     {
   *       event: "form_submitted"
   *     }
   *   ]
   * });
   * ```
   *
   * @example Pageviews by device, weekly, October
   * ```ts
   * await moreflow.analyticsEventsTrendsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   interval: "week",
   *   series: [
   *     {
   *       event: "pageview",
   *       math: "unique_visitors"
   *     }
   *   ],
   *   breakdown: "device_class"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsEventsTrendsGet(
    input: AnalyticsContractMap["analytics.events.trends.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.events.trends.get"]['output']>;

  /**
   * Run the allocation pass.
   *
   * Owners and administrators run the allocation pass of a running experiment. The same pass runs on
   * a schedule for every running experiment with optimize mode or guardrails. It never completes an
   * experiment or ships a winner.
   *
   * Operation `analytics.experiments.allocation.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: The experiment’s goal or a guardrail goal no longer exists.
   *   Recovery: `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no event store to read the counts
   *   from. Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.experiments.allocation.update`.
   * - `ANALYTICS_EXPERIMENT_PUBLISH_FAILED`: The routing config could not be written after a stop or a
   *   new allocation; retry the call the error names. Recovery: `analytics.experiments.get`.
   *
   * @example Run now
   * ```ts
   * await moreflow.analyticsExperimentsAllocationUpdate({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsAllocationUpdate(
    input: AnalyticsContractMap["analytics.experiments.allocation.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.allocation.update"]['output']>;

  /**
   * Complete an experiment.
   *
   * Owners and administrators complete a running or stopped experiment with the shipped variant. A
   * running experiment is stopped first. The result carries next: for a deployment variant winner,
   * sites.deployments.publish of that deployment and mergeFollowUp (the pull request merge follow-up
   * to complete in the moreflow web app); otherwise the repositories.changes.propose call that
   * removes the losing variants behind useVariant; link its id with analytics.experiments.update
   * cleanupChangeId. A website winner also carries adsFollowUp, listing the ads to point at it when
   * the winner lives on another page. A content experiment winner with traffic targeting carries
   * personalizationFollowUp: analytics.experiments.winners.publish, which needs the customer’s
   * approval.
   *
   * Operation `analytics.experiments.complete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment’s status does not allow this step.
   *   Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PUBLISH_FAILED`: The routing config of the hosted site could not be
   *   written; retry, or change trafficPercent/siteId when it is not retryable. Recovery:
   *   `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: winnerVariant is not a variant of the experiment.
   *   Recovery: `analytics.experiments.get`.
   *
   * @example Ship variant b
   * ```ts
   * await moreflow.analyticsExperimentsComplete({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   winnerVariant: "b"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsComplete(
    input: AnalyticsContractMap["analytics.experiments.complete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.complete"]['output']>;

  /**
   * Create an experiment.
   *
   * Owners and administrators define a draft experiment. Before it is stored, the sample size is
   * checked against the site’s last 28 days: with the goal’s baseline conversion rate and
   * minimumDetectableLift, a run longer than maxRunDays fails with ANALYTICS_EXPERIMENT_UNDERPOWERED
   * (expected run time and suggestions in details) unless acknowledgeUnderpowered is true. Start it
   * with analytics.experiments.start.
   *
   * Operation `analytics.experiments.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: goalId or a guardrail goal does not name an active goal of the site,
   *   or goalId is omitted and the site has no active call_booked or payment_succeeded goal (recovery:
   *   analytics.goals.create). Recovery: `analytics.goals.list`.
   * - `ANALYTICS_EXPERIMENT_KEY_TAKEN`: An experiment of the site already has this key. Recovery:
   *   `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: The variants lack control, repeat a key or have no
   *   weight, a variant deploymentId cannot serve the experiment: reason is DEPLOYMENT_NOT_FOUND (not
   *   of the hosted site), DEPLOYMENT_IS_PREVIEW (build the commit as production with promote false),
   *   DEPLOYMENT_FROM_FORK, DEPLOYMENT_IS_LIVE, DEPLOYMENT_NOT_READY or DEPLOYMENT_SCRIPT_DELETED, or
   *   a content slot is not declared by the hosted site or its value does not fit the slot kind:
   *   reason is SLOT_NOT_DECLARED (pick an id from sites.slots.list), SLOT_MANIFEST_MISSING (the live
   *   deployment has no moreflow.slots.json), SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s
   *   hosts and is no booking/checkout link of the account; context.allowedHosts lists the hosts) or
   *   SLOT_IMAGE_NOT_FOUND (an image slot names no active image media asset of the account; pick one
   *   from media.assets.list), SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one
   *   source per slot) or PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a
   *   checkout link of this account; pick one from products.list). Recovery:
   *   `analytics.experiments.create`.
   * - `ANALYTICS_EXPERIMENT_UNDERPOWERED`: Recent traffic and the goal’s baseline rate make the run
   *   longer than maxRunDays; details carry the expected run time and suggestions. Recovery:
   *   `analytics.experiments.create`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: No event store to check the sample size, and
   *   acknowledgeUnderpowered is false. Recovery: `analytics.experiments.create`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.experiments.create`.
   *
   * @example Hero offer test
   * ```ts
   * await moreflow.analyticsExperimentsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   key: "hero_offer",
   *   hypothesis: "Showing the fixed price in the hero raises booked calls.",
   *   variants: [
   *     {
   *       key: "control",
   *       weight: 50
   *     },
   *     {
   *       key: "price",
   *       weight: 50
   *     }
   *   ],
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   minimumDetectableLift: 0.3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsCreate(
    input: AnalyticsContractMap["analytics.experiments.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.create"]['output']>;

  /**
   * Get an experiment.
   *
   * Returns the experiment definition, status, timestamps, winner and linked repository changes. A
   * completed experiment also carries its follow-up calls (next, mergeFollowUp, adsFollowUp), the
   * same ones analytics.experiments.complete returned, so they stay available after a reload.
   *
   * Operation `analytics.experiments.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   *
   * @example One experiment
   * ```ts
   * await moreflow.analyticsExperimentsGet({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsGet(
    input: AnalyticsContractMap["analytics.experiments.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.get"]['output']>;

  /**
   * List the growth backlog.
   *
   * Returns the experiments of the account from both sources in one shape: website, form and other
   * site experiments (analytics.experiments.*) and marketing budget experiments
   * (marketing.experiments.*). Each row names its funnel stage, ledger status, hypothesis, expected
   * upside and outcome, and the source operation that returns its full record in detail. Ordering:
   * running, then drafts, then finished. Only the 200 most recently changed ad experiments are
   * considered.
   *
   * Operation `analytics.experiments.ledger.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.experiments.ledger.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.experiments.ledger.list`.
   *
   * @example Running work in the landing stage
   * ```ts
   * await moreflow.analyticsExperimentsLedgerList({
   *   status: "running",
   *   stage: "landing",
   *   limit: 20
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsLedgerList(
    input?: AnalyticsContractMap["analytics.experiments.ledger.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.ledger.list"]['output']>;

  /**
   * List experiments.
   *
   * Returns the experiments of the account, optionally of one site or one status. Read results with
   * analytics.experiments.results.get.
   *
   * Operation `analytics.experiments.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.experiments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.experiments.list`.
   *
   * @example Running experiments of a site
   * ```ts
   * await moreflow.analyticsExperimentsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   status: "running"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsList(
    input?: AnalyticsContractMap["analytics.experiments.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.list"]['output']>;

  /**
   * Get experiment results.
   *
   * Counts visitors by their first exposure in the window (start to stop, or now) and conversions as
   * goal events after it (server events through the consented contact link). Conversion goals use a
   * beta-binomial model (Monte Carlo, seeded, so repeated calls agree); measureRevenue uses a normal
   * approximation of revenue per visitor. ship_variant needs P(beat control) ≥ 0.95, expected loss <
   * 0.1 % of control and the minimum sample; stop_no_effect needs twice the minimum sample and no
   * variant above 0.8 (or a negligible loss). A sample ratio mismatch (p < 0.001) keeps the
   * recommendation at keep_running. Optimize experiments skip the sample ratio check (reason
   * allocation_adaptive, because their weights move) and report the allocation: current weights,
   * last and next allocation. Guardrails: per guardrail goal and variant, the rate, the relative
   * change against control and probabilityWorse, judged as the allocation pass judges them (a breach
   * stops the experiment). next names the operation to call.
   *
   * Operation `analytics.experiments.results.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_NOT_STARTED`: The experiment is a draft. Recovery:
   *   `analytics.experiments.start`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: The experiment’s goal no longer exists. Recovery:
   *   `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no event store. Recovery:
   *   `analytics.experiments.get`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.experiments.results.get`.
   *
   * @example Results
   * ```ts
   * await moreflow.analyticsExperimentsResultsGet({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsResultsGet(
    input: AnalyticsContractMap["analytics.experiments.results.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.results.get"]['output']>;

  /**
   * Start an experiment.
   *
   * Moves a draft to running and publishes the site’s running experiments: to the routing config of
   * a hosted site (the routing worker assigns there), and to the tracker config served by the ingest
   * for sites hosted elsewhere. Starting a running experiment republishes it and returns it
   * unchanged. When publishing fails, the experiment stays a draft.
   *
   * Operation `analytics.experiments.start` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment’s status does not allow this step, or a
   *   variant deploymentId cannot serve the experiment: reason is DEPLOYMENT_NOT_FOUND (not of the
   *   hosted site), DEPLOYMENT_IS_PREVIEW (build the commit as production with promote false),
   *   DEPLOYMENT_FROM_FORK, DEPLOYMENT_IS_LIVE, DEPLOYMENT_NOT_READY or DEPLOYMENT_SCRIPT_DELETED, or
   *   reason DEPLOYMENT_VARIANTS_TAKEN (another running experiment of the site has deployment
   *   variants). Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PUBLISH_FAILED`: The routing config of the hosted site could not be
   *   written; retry, or change trafficPercent/siteId when it is not retryable. Recovery:
   *   `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: The experiment definition is invalid: a variant, its
   *   deployment or a guardrail does not fit the experiment; details.fieldViolations names the field.
   *   Recovery: `analytics.experiments.get`.
   *
   * @example Start
   * ```ts
   * await moreflow.analyticsExperimentsStart({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsStart(
    input: AnalyticsContractMap["analytics.experiments.start"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.start"]['output']>;

  /**
   * Stop an experiment.
   *
   * Moves a running experiment to stopped (results count up to stoppedAt) and republishes the site’s
   * remaining running experiments. Stopping a stopped experiment republishes and returns it, which
   * repairs a failed publish. Record the outcome with analytics.experiments.complete.
   *
   * Operation `analytics.experiments.stop` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment’s status does not allow this step.
   *   Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PUBLISH_FAILED`: The routing config of the hosted site could not be
   *   written; retry, or change trafficPercent/siteId when it is not retryable. Recovery:
   *   `analytics.experiments.get`.
   *
   * @example Stop
   * ```ts
   * await moreflow.analyticsExperimentsStop({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsStop(
    input: AnalyticsContractMap["analytics.experiments.stop"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.stop"]['output']>;

  /**
   * Update an experiment.
   *
   * Owners and administrators change the hypothesis or minimum sample at any time, variants (with
   * content), targeting, trafficPercent and siteId only while the experiment is a draft, and link
   * variantChangeId or cleanupChangeId (repositories.changes.propose) to record the pull requests.
   *
   * Operation `analytics.experiments.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: variants, targeting, trafficPercent or siteId changed
   *   after the experiment started. Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: The experiment definition is invalid: a variant, its
   *   deployment or a guardrail does not fit the experiment; details.fieldViolations names the field.
   *   Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: A guardrail goal is not an active goal of this site. Recovery:
   *   `analytics.goals.list`.
   *
   * @example Link the cleanup pull request
   * ```ts
   * await moreflow.analyticsExperimentsUpdate({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   cleanupChangeId: "9b8a7c6d-5e4f-4a3b-8c2d-1e0f9a8b7c6d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsUpdate(
    input: AnalyticsContractMap["analytics.experiments.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.update"]['output']>;

  /**
   * Approve AI variants.
   *
   * Owners and administrators approve a pending proposal from
   * analytics.experiments.variants.propose. The approved variants replace the draft’s non-control
   * variants (control stays), each with its weight; the proposal is marked approved and the
   * experiment can start. Fails with ANALYTICS_EXPERIMENT_PROPOSAL_NOT_PENDING when it was decided
   * before.
   *
   * Operation `analytics.experiments.variants.approve` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_NOT_FOUND`: The experiment has no proposal with this id (a newer
   *   proposal replaced it). Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_NOT_PENDING`: The proposal was already approved or rejected.
   *   Recovery: `analytics.experiments.variants.propose`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment is not a draft; its variants can no
   *   longer change. Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_DEFINITION_INVALID`: The selected variants or weights break the experiment
   *   rules (control weight, weight limits, the surface’s keys or page targets), or a content slot is
   *   not declared by the hosted site or its value does not fit the slot kind: reason is
   *   SLOT_NOT_DECLARED (pick an id from sites.slots.list), SLOT_MANIFEST_MISSING (the live deployment
   *   has no moreflow.slots.json), SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s hosts and
   *   is no booking/checkout link of the account; context.allowedHosts lists the hosts) or
   *   SLOT_IMAGE_NOT_FOUND (an image slot names no active image media asset of the account; pick one
   *   from media.assets.list), SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one
   *   source per slot) or PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a
   *   checkout link of this account; pick one from products.list). Recovery:
   *   `analytics.experiments.variants.approve`.
   *
   * @example Approve the first variant only
   * ```ts
   * await moreflow.analyticsExperimentsVariantsApprove({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   proposalId: "0b7e6d5c-4a3b-4c2d-8e1f-9a8b7c6d5e4f",
   *   variantKeys: [
   *     "price"
   *   ],
   *   weights: {
   *     price: 50
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsVariantsApprove(
    input: AnalyticsContractMap["analytics.experiments.variants.approve"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.variants.approve"]['output']>;

  /**
   * Propose variants with AI.
   *
   * Owners and administrators ask for up to 3 variants of a draft experiment. The model writes from
   * the business context, the copy the page shows today (the control’s content slots for a website;
   * a form’s and a booking page’s copy; other surfaces have no readable copy yet, so their previews
   * show the new text only), the last 30 days of the funnel bottleneck and, with campaignId, the
   * campaign’s ad headlines (message match). Each variant is checked against the experiment rules;
   * refused ones are listed in dropped. The result is a pending proposal with a preview per variant.
   * Approve it with analytics.experiments.variants.approve (a pending proposal blocks
   * analytics.experiments.start), or reject it.
   *
   * Operation `analytics.experiments.variants.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment is not a draft: proposals are drafted
   *   before the experiment starts. Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_UNSUPPORTED`: A website experiment whose site declares no text
   *   slot and whose control has no content: its variants change code, so there is no copy to propose.
   *   Recovery: `analytics.experiments.update`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_EMPTY`: The model answered, but none of its variants passed the
   *   experiment rules; details list them (dropped). Recovery:
   *   `analytics.experiments.variants.propose`.
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left. Recovery: `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: The model call failed or returned nothing usable; try again later. Recovery:
   *   `analytics.experiments.variants.propose`.
   *
   * @example Two variants that match the campaign’s ads
   * ```ts
   * await moreflow.analyticsExperimentsVariantsPropose({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   count: 2,
   *   campaignId: "20481937562",
   *   instructions: "Lead with the fixed price."
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsVariantsPropose(
    input: AnalyticsContractMap["analytics.experiments.variants.propose"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.variants.propose"]['output']>;

  /**
   * Reject AI variants.
   *
   * Owners and administrators reject a pending proposal. The variants of the draft do not change,
   * the proposal is marked rejected, and the experiment can start. Propose again for new variants.
   *
   * Operation `analytics.experiments.variants.reject` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_NOT_FOUND`: The experiment has no proposal with this id (a newer
   *   proposal replaced it). Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_EXPERIMENT_PROPOSAL_NOT_PENDING`: The proposal was already approved or rejected.
   *   Recovery: `analytics.experiments.variants.propose`.
   * - `ANALYTICS_EXPERIMENT_STATUS_CONFLICT`: The experiment is not a draft. Recovery:
   *   `analytics.experiments.get`.
   *
   * @example Reject
   * ```ts
   * await moreflow.analyticsExperimentsVariantsReject({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   proposalId: "0b7e6d5c-4a3b-4c2d-8e1f-9a8b7c6d5e4f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsVariantsReject(
    input: AnalyticsContractMap["analytics.experiments.variants.reject"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.variants.reject"]['output']>;

  /**
   * Go live with a personalization.
   *
   * Owners and administrators turn the winner of a completed content experiment into a site flag:
   * key p_<experiment key>, the winner’s content and productBindings, one rule per targeting
   * criterion (utm_source, utm_medium, utm_campaign, utm_content, click_id_kind as in rules),
   * rolloutPercent 50–99 (default 90, so 10 % stay a holdout measured by
   * analytics.flags.results.get) and a description naming the experiment. The flag passes every
   * analytics.flags.create check (server-evaluable, declared slots, product availability, slot
   * conflicts). Agents always need the customer’s approval; the web app runs it only from the
   * approve action of the completed experiment. Retire it with analytics.flags.delete when
   * analytics.flags.retirement.get says so.
   *
   * Operation `analytics.experiments.winners.publish` (mutation, stable, contract v1).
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
   * - `ANALYTICS_EXPERIMENT_NOT_FOUND`: experimentId does not name an experiment of this account.
   *   Recovery: `analytics.experiments.list`.
   * - `ANALYTICS_PERSONALIZATION_NOT_ELIGIBLE`: reason NOT_COMPLETED (complete the experiment first),
   *   WINNER_MISMATCH (winnerVariant is not its shipped challenger winner), NOT_CONTENT_EXPERIMENT (a
   *   variant changes more than content slots and product bindings) or TARGETING_NOT_CONVERTIBLE (no
   *   targeting, or paidOnly without click id kinds or paid utm_medium values; field names the
   *   criterion). Recovery: `analytics.experiments.get`.
   * - `ANALYTICS_FLAG_KEY_TAKEN`: An active flag of the site already has the personalization key
   *   (p_<experiment key>): this winner is already live. Recovery: `analytics.flags.list`.
   * - `ANALYTICS_FLAG_DEFINITION_INVALID`: The resulting flag breaks a flag rule: a content slot is
   *   not declared by the hosted site or its value does not fit the slot kind: reason is
   *   SLOT_NOT_DECLARED (pick an id from sites.slots.list), SLOT_MANIFEST_MISSING (the live deployment
   *   has no moreflow.slots.json), SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s hosts and
   *   is no booking/checkout link of the account; context.allowedHosts lists the hosts) or
   *   SLOT_IMAGE_NOT_FOUND (an image slot names no active image media asset of the account; pick one
   *   from media.assets.list), SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one
   *   source per slot) or PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a
   *   checkout link of this account; pick one from products.list), or another active flag writes a
   *   slot of the content for the same visitors (context.conflictingFlagId names it). Recovery:
   *   `analytics.flags.list`.
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: The experiment’s site no longer exists. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_FLAG_PUBLISH_FAILED`: The flag is stored but the site platform did not accept the new
   *   config. Retry with analytics.flags.update. Recovery: `analytics.flags.update`.
   *
   * @example Go live with a 10 % holdout
   * ```ts
   * await moreflow.analyticsExperimentsWinnersPublish({
   *   experimentId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   winnerVariant: "ad_match",
   *   rolloutPercent: 90
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsExperimentsWinnersPublish(
    input: AnalyticsContractMap["analytics.experiments.winners.publish"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.experiments.winners.publish"]['output']>;

  /**
   * Create a feature flag.
   *
   * Owners and administrators create a flag with a key the site code reads (isFeatureEnabled(key)).
   * It is on for rolloutPercent of the visitors whose properties match every rule, and always on for
   * identified contacts in contactIds. The payload is returned by getFeatureFlagPayload while the
   * flag is on. Slot content is rendered server-side while the flag is on and may only name slots
   * the hosted site declares (sites.slots.list): that makes the flag a personalization (landing-page
   * only: only the current request decides), proven by an experiment; a rolloutPercent below 100
   * keeps the rest as holdout. productBindings fill a slot group from one of the account’s products
   * at publish (name, description, price, localized call to action and checkout link; never written
   * copy), and the site is republished when the product changes; archiving or deactivating the
   * product archives the flag with archiveReason. Flags themselves do not measure a goal. Keys are
   * unique among active flags; archive a flag to reuse its key.
   *
   * Operation `analytics.flags.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_FLAG_KEY_TAKEN`: An active flag of the site already has this key. Recovery:
   *   `analytics.flags.list`.
   * - `ANALYTICS_FLAG_DEFINITION_INVALID`: The key, rollout, rules, contacts, payload or content break
   *   a limit, content is set on a flag the routing worker cannot decide, a content slot is not
   *   declared by the hosted site or its value does not fit the slot kind: reason is SLOT_NOT_DECLARED
   *   (pick an id from sites.slots.list), SLOT_MANIFEST_MISSING (the live deployment has no
   *   moreflow.slots.json), SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s hosts and is no
   *   booking/checkout link of the account; context.allowedHosts lists the hosts) or
   *   SLOT_IMAGE_NOT_FOUND (an image slot names no active image media asset of the account; pick one
   *   from media.assets.list), SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one
   *   source per slot) or PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a
   *   checkout link of this account; pick one from products.list), or another active flag writes a
   *   slot of the content for visitors this flag can match too (the field names the violation;
   *   context.conflictingFlagId names the other flag and recovery points at it). Recovery:
   *   `analytics.flags.create`.
   * - `ANALYTICS_FLAG_PUBLISH_FAILED`: The flag is stored but the site platform did not accept the new
   *   config. Retry with analytics.flags.update. Recovery: `analytics.flags.update`.
   *
   * @example Hero for paid Google traffic
   * ```ts
   * await moreflow.analyticsFlagsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   key: "new_hero",
   *   description: "Neuer Hero fuer Google-Ads",
   *   rolloutPercent: 50,
   *   rules: [
   *     {
   *       property: "utm_source",
   *       operator: "eq",
   *       value: "google"
   *     }
   *   ],
   *   payload: {
   *     headline: "Mehr Kunden in 90 Tagen"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFlagsCreate(
    input: AnalyticsContractMap["analytics.flags.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.create"]['output']>;

  /**
   * Archive a feature flag.
   *
   * Owners and administrators archive a flag. Archiving an archived flag returns it unchanged. Its
   * key can then be reused by a new flag.
   *
   * Operation `analytics.flags.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_FLAG_PUBLISH_FAILED`: The flag is archived but the site platform did not accept the
   *   new config. Call analytics.flags.delete again to republish. Recovery: `analytics.flags.delete`.
   *
   * @example Archive a flag
   * ```ts
   * await moreflow.analyticsFlagsDelete({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFlagsDelete(
    input: AnalyticsContractMap["analytics.flags.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.delete"]['output']>;

  /**
   * Get a feature flag.
   *
   * Returns the flag with its status, rollout, rules, contacts and payload.
   *
   * Operation `analytics.flags.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Read a flag
   * ```ts
   * await moreflow.analyticsFlagsGet({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFlagsGet(
    input: AnalyticsContractMap["analytics.flags.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.get"]['output']>;

  /**
   * List feature flags.
   *
   * Returns the active flags of the site (archived ones with includeArchived), oldest first, with
   * rollout, rules, contacts and payload.
   *
   * Operation `analytics.flags.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.flags.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.flags.list`.
   *
   * @example Flags of a site
   * ```ts
   * await moreflow.analyticsFlagsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFlagsList(
    input: AnalyticsContractMap["analytics.flags.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.list"]['output']>;

  /**
   * Propose an ad personalization.
   *
   * Owners and administrators (and Flow) get a personalization proposal for the visitors of one ad.
   * The product binding picks the account’s active product whose name and description best match the
   * ad’s words (or productId); names, prices and checkout links always come from the product. The
   * model writes copy only for the group’s declared text slots the binding does not fill, continuing
   * the ad’s headline, text and video hook; each slot is checked like experiment content. Targeting
   * is the ad’s utm_source and utm_content (= ad id), returned as experiment targeting and as the
   * equivalent flag rules. next is the analytics.experiments.create draft; start the test and go
   * live with analytics.experiments.winners.publish after the customer approves.
   *
   * Operation `analytics.flags.propose` (mutation, stable, contract v1).
   * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
   * set, and its retries reuse that key.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
   *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_PERSONALIZATION_NOT_ELIGIBLE`: reason SLOT_MANIFEST_MISSING (moreflow hosts no site
   *   with declared slots for it), NO_PRODUCT_SLOT_GROUP (no group, or not the requested group, has
   *   product slots; see sites.slots.list), NO_PRODUCTS / PRODUCT_NOT_AVAILABLE (no active product
   *   with a checkout link, or productId is none; see products.list), AD_UNREADABLE (the ad creative
   *   could not be read for that ad reference) or a slot reason of the binding check. Recovery:
   *   `sites.slots.list`.
   * - `AI_QUOTA_EXCEEDED`: The account has no AI credits left. Recovery: `billing.entitlements.get`.
   * - `AI_UNAVAILABLE`: AI copy is not available here, or the model call failed; try again later.
   *   Recovery: `analytics.flags.propose`.
   *
   * @example Personalize for a Meta ad
   * ```ts
   * await moreflow.analyticsFlagsPropose({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   adReference: {
   *     provider: "meta_ads",
   *     adId: "120210000000000001"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFlagsPropose(
    input: AnalyticsContractMap["analytics.flags.propose"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.propose"]['output']>;

  /**
   * Get personalization results.
   *
   * The routing worker records a flag decision for every counted page view of a consented visitor
   * (first-party mf_vid cookie) whose request matches a personalization flag’s rules: on inside
   * rolloutPercent, holdout outside it. Visitors the rules do not match, and visitors for whom a
   * running experiment owns a slot of the flag, are in neither group. A visitor belongs to the group
   * of their first decision in the window; a conversion is a goal event after it (server events
   * through the consented contact link), revenue counts goal values in one currency. Statistics as
   * analytics.experiments.results.get, with the holdout as control. Plain on/off flags without
   * content record no decisions.
   *
   * Operation `analytics.flags.results.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.flags.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: goalId does not name a goal of the flag’s site. Recovery:
   *   `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no event store. Recovery:
   *   `analytics.flags.get`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.flags.results.get`.
   *
   * @example Personalization against holdout
   * ```ts
   * await moreflow.analyticsFlagsResultsGet({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   goalId: "3c2b1a09-8f7e-4d6c-9b5a-4e3d2c1b0a9f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFlagsResultsGet(
    input: AnalyticsContractMap["analytics.flags.results.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.results.get"]['output']>;

  /**
   * Check a personalization for retirement.
   *
   * Reads analytics.flags.results.get over the flag’s whole life and applies the retirement rule:
   * retire when, with at least 200 visitors in both groups and no sample ratio mismatch,
   * P(personalized beats holdout) on the metric is below 0.2 (the holdout is better with 80 % or
   * more). next is then analytics.flags.delete; archiving stays a separate, reversible step. List
   * personalization flags with analytics.flags.list (flags with content or productBindings).
   *
   * Operation `analytics.flags.retirement.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.flags.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: goalId does not name a goal of the flag’s site. Recovery:
   *   `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no event store. Recovery:
   *   `analytics.flags.get`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer. Recovery:
   *   `analytics.flags.retirement.get`.
   *
   * @example Check one personalization
   * ```ts
   * await moreflow.analyticsFlagsRetirementGet({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   goalId: "3c2b1a09-8f7e-4d6c-9b5a-4e3d2c1b0a9f"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFlagsRetirementGet(
    input: AnalyticsContractMap["analytics.flags.retirement.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.retirement.get"]['output']>;

  /**
   * Change a feature flag.
   *
   * Owners and administrators change the given fields of an active flag; omitted fields stay. Pass
   * payload or content null to clear it, productBindings [] to unbind; content may only name slots
   * the hosted site declares (sites.slots.list) and no slot a product binding fills. Calling it with
   * no fields republishes the flag, which repairs a failed publish.
   *
   * Operation `analytics.flags.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_FLAG_NOT_FOUND`: flagId does not name a flag of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_FLAG_ARCHIVED`: The flag is archived; archived flags cannot change. Recovery:
   *   `analytics.flags.create`.
   * - `ANALYTICS_FLAG_DEFINITION_INVALID`: A changed field breaks a limit, the flag has content and
   *   cannot be decided by the routing worker, a content slot is not declared by the hosted site or
   *   its value does not fit the slot kind: reason is SLOT_NOT_DECLARED (pick an id from
   *   sites.slots.list), SLOT_MANIFEST_MISSING (the live deployment has no moreflow.slots.json),
   *   SLOT_LINK_NOT_ALLOWED (a link slot points off the site’s hosts and is no booking/checkout link
   *   of the account; context.allowedHosts lists the hosts) or SLOT_IMAGE_NOT_FOUND (an image slot
   *   names no active image media asset of the account; pick one from media.assets.list),
   *   SLOT_BOUND_TO_PRODUCT (content sets a slot a product binding fills; one source per slot) or
   *   PRODUCT_NOT_AVAILABLE (a bound product is not an active product with a checkout link of this
   *   account; pick one from products.list), or another active flag writes a slot of the content for
   *   visitors this flag can match too (the field names the violation; context.conflictingFlagId names
   *   the other flag and recovery points at it). Recovery: `analytics.flags.update`.
   * - `ANALYTICS_FLAG_PUBLISH_FAILED`: The change is stored but the site platform did not accept the
   *   new config. Call again with the same flagId to republish. Recovery: `analytics.flags.update`.
   *
   * @example Raise the rollout
   * ```ts
   * await moreflow.analyticsFlagsUpdate({
   *   flagId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   rolloutPercent: 100
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFlagsUpdate(
    input: AnalyticsContractMap["analytics.flags.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.flags.update"]['output']>;

  /**
   * Get analytics funnel bottleneck.
   *
   * Resolves the range in the account time zone. Stages: ad click rate (clicks ÷ impressions of
   * Google, Meta and TikTok history), landing conversion (leads ÷ website visitors, else ad clicks),
   * booking rate (booked ÷ leads), show rate (attended ÷ booked), close rate (signed ÷ attended) and
   * payment rate (paid ÷ signed). Rates use the canonical acquisition funnel cohort; the baseline is
   * the 90 days before the range. A stage needs at least 30 entries at its denominator. Upside is
   * the extra revenue per period if the stage reaches max(baseline, current) plus 10 %, the other
   * stages held, valued at revenue per paid client. Optional channel and campaign filters use the
   * acquisition row keys.
   *
   * Operation `analytics.funnel.bottleneck.get` (query, stable, contract v1).
   *
   * @example Biggest lever of the last 30 days
   * ```ts
   * await moreflow.analyticsFunnelBottleneckGet({
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFunnelBottleneckGet(
    input?: AnalyticsContractMap["analytics.funnel.bottleneck.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.funnel.bottleneck.get"]['output']>;

  /**
   * List analytics funnel clients.
   *
   * Returns a cursor-paginated page of client ids and display names that reached the given stage,
   * using the same window and filters as analytics.funnel.get so the list matches its count. Only
   * owners and admins get rows; other members get an empty page. Open a client with clients.get.
   *
   * Operation `analytics.funnel.clients.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("analytics.funnel.clients.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.funnel.clients.list`.
   *
   * @example Clients who signed a contract
   * ```ts
   * await moreflow.analyticsFunnelClientsList({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   stage: "contract_signed"
   * });
   * ```
   *
   * @example First 50 attended appointments
   * ```ts
   * await moreflow.analyticsFunnelClientsList({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   stage: "appointment_attended",
   *   limit: 50
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsFunnelClientsList({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   source: "source_value",
   *   createdByUserId: "11111111-2222-4333-8444-000000000013",
   *   channel: "channel_value",
   *   campaign: "campaign_value",
   *   state: "state_value",
   *   city: "city_value",
   *   webinar: "webinar_value",
   *   stage: "lead",
   *   limit: 1,
   *   cursor: "cursor_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFunnelClientsList(
    input: AnalyticsContractMap["analytics.funnel.clients.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.funnel.clients.list"]['output']>;

  /**
   * Get analytics funnel.
   *
   * Takes the clients created between startAt and endAt (at most 370 days), optionally narrowed by
   * lead source, creator, or acquisition channel, campaign, location, or webinar, and returns the
   * cohort size plus each stage count, conversion, and drop-off from lead to paid. A client that
   * skips a stage counts as having passed it, and a backward move never removes a reached stage.
   * summary holds paid conversion, show-up rate, revenue and average days to paid; with
   * compareToPreviousPeriod, comparison holds the same figures for the equally long window before
   * startAt plus absolute and percent deltas. Only owners and admins see figures; other members get
   * empty stages with canView false. Call analytics.funnel.clients.list to see the clients behind
   * one stage.
   *
   * Operation `analytics.funnel.get` (query, beta, contract v2).
   *
   * @example Funnel for the first half of 2026
   * ```ts
   * await moreflow.analyticsFunnelGet({
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example Funnel for Google leads in one quarter
   * ```ts
   * await moreflow.analyticsFunnelGet({
   *   startAt: "2026-04-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z",
   *   channel: "google"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsFunnelGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   source: "source_value",
   *   createdByUserId: "11111111-2222-4333-8444-000000000015",
   *   channel: "channel_value",
   *   campaign: "campaign_value",
   *   state: "state_value",
   *   city: "city_value",
   *   webinar: "webinar_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsFunnelGet(
    input: AnalyticsContractMap["analytics.funnel.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.funnel.get"]['output']>;

  /**
   * Define an analytics goal.
   *
   * Owners and administrators define a goal as an event name, optionally narrowed by pathMatch
   * (exact path or prefix). Reports and experiments count conversions by this definition, so agents
   * and people use the same rule. Archive a goal with analytics.goals.delete; its key can then be
   * reused.
   *
   * Operation `analytics.goals.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_KEY_TAKEN`: An active goal of the site already has this key. Recovery:
   *   `analytics.goals.list`.
   * - `ANALYTICS_GOAL_DEFINITION_INVALID`: key or eventName is not lower snake_case, the path is not
   *   an absolute path without query or fragment, or the route is not a route template such as
   *   /blog/[slug]. Recovery: `analytics.goals.create`.
   *
   * @example Contact form submitted
   * ```ts
   * await moreflow.analyticsGoalsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   key: "lead",
   *   name: "Kontaktformular gesendet",
   *   definition: {
   *     eventName: "form_submitted",
   *     pathMatch: {
   *       kind: "prefix",
   *       value: "/kontakt"
   *     }
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsGoalsCreate(
    input: AnalyticsContractMap["analytics.goals.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.goals.create"]['output']>;

  /**
   * Archive an analytics goal.
   *
   * Owners and administrators archive a goal. Archiving an archived goal returns it unchanged. Its
   * events stay in the event store.
   *
   * Operation `analytics.goals.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_GOAL_NOT_FOUND`: goalId does not name a goal of this account. Recovery:
   *   `analytics.goals.list`.
   *
   * @example Archive a goal
   * ```ts
   * await moreflow.analyticsGoalsDelete({
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsGoalsDelete(
    input: AnalyticsContractMap["analytics.goals.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.goals.delete"]['output']>;

  /**
   * List analytics goals.
   *
   * Returns the active goals of the site (archived ones with includeArchived), oldest first, each
   * with its event name and optional path match.
   *
   * Operation `analytics.goals.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.goals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.goals.list`.
   *
   * @example Goals of a site
   * ```ts
   * await moreflow.analyticsGoalsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsGoalsList(
    input: AnalyticsContractMap["analytics.goals.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.goals.list"]['output']>;

  /**
   * Get the growth loop.
   *
   * Returns the account’s growth loop (null until a coach enables it) and the pending AI variant
   * proposals of its site. Nothing starts or ships without an approval.
   *
   * Operation `analytics.growthLoop.get` (query, stable, contract v1).
   *
   * @example The weekly growth loop settings and the experiment proposals waiting for approval.
   * ```ts
   * await moreflow.analyticsGrowthLoopGet({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsGrowthLoopGet(
    input?: AnalyticsContractMap["analytics.growthLoop.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.growthLoop.get"]['output']>;

  /**
   * Update the growth loop.
   *
   * Owners and administrators switch the weekly growth loop on or off. Enabling it on the weekday of
   * this week, after that day, waits for the next week, so the first run is never immediate.
   *
   * Operation `analytics.growthLoop.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Weekly on Monday
   * ```ts
   * await moreflow.analyticsGrowthLoopUpdate({
   *   propertyId: "4c7d2e1f-8a9b-4c3d-9e2f-1a0b3c4d5e6f",
   *   enabled: true,
   *   weekday: "monday"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsGrowthLoopUpdate(
    input: AnalyticsContractMap["analytics.growthLoop.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.growthLoop.update"]['output']>;

  /**
   * Get a page heatmap.
   *
   * Counts the autocapture clicks of the page path with their viewport position (x_pct, y_pct,
   * rounded to 1 %) in 5 % cells, and the scroll depth each page view reached. deviceClass (desktop,
   * mobile or tablet) counts only that device class, so each viewport gets its own heatmap. The
   * range is a calendar range (preset, or startDate and endDate, in the account time zone) or an
   * instant range (startAt and endAt); the default is the last 30 days. Clicks recorded before the
   * tracker sent positions count only in clicksWithoutPosition. Draw the cells over
   * analytics.heatmaps.snapshot.get (a screenshot of the page), or a neutral outline where that is
   * not configured.
   *
   * Operation `analytics.heatmaps.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no analytics event store configured.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.heatmaps.get`.
   *
   * @example Heatmap of the services page
   * ```ts
   * await moreflow.analyticsHeatmapsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   path: "/leistungen"
   * });
   * ```
   *
   * @example Mobile heatmap of the last quarter
   * ```ts
   * await moreflow.analyticsHeatmapsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   path: "/leistungen",
   *   deviceClass: "mobile",
   *   preset: "last_quarter"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsHeatmapsGet(
    input: AnalyticsContractMap["analytics.heatmaps.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.heatmaps.get"]['output']>;

  /**
   * Get a heatmap page snapshot.
   *
   * Screenshots the whole page of https://<site domain><path> at a viewport width (desktop 1440×900,
   * mobile 390×844, tablet 820×1180), cut at 6000 px, and caches it per site, path and viewport for
   * 7 days, until the site's next production go-live. Returns a short-lived signed image URL with
   * the image size. The click cells of analytics.heatmaps.get are percentages of the visitor's
   * document: place a cell at xPct % of the width and yPct % of the height. A page taller than the
   * cap has no snapshot. forceRefresh recaptures. The screenshot shows the public page only.
   *
   * Operation `analytics.heatmaps.snapshot.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_HEATMAP_SNAPSHOT_NOT_CONFIGURED`: This deployment has no screenshot capturer or
   *   snapshot storage; draw the cells over a neutral outline. Recovery: `analytics.heatmaps.get`.
   * - `ANALYTICS_HEATMAP_SNAPSHOT_UNAVAILABLE`: The browser could not start a capture; retry shortly.
   *   Recovery: `analytics.heatmaps.snapshot.get`.
   * - `ANALYTICS_HEATMAP_SNAPSHOT_REJECTED`: The page could not be captured: path is not a concrete
   *   page path of the site (a scheme, a leading //, backslashes, @, control characters, another host,
   *   or a dynamic route placeholder such as [id]; refused before any capture), or the page is not
   *   reachable over HTTPS, answers an error status, is taller than the snapshot height cap, or is
   *   blocked by the browser policy. Recovery: `analytics.heatmaps.get`.
   *
   * @example Desktop snapshot of the services page
   * ```ts
   * await moreflow.analyticsHeatmapsSnapshotGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   path: "/leistungen",
   *   viewport: "desktop"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsHeatmapsSnapshotGet(
    input: AnalyticsContractMap["analytics.heatmaps.snapshot.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.heatmaps.snapshot.get"]['output']>;

  /**
   * Set an insight alert.
   *
   * Any active member sets an alert for themself. The insight is evaluated hourly; the email goes
   * out when the condition starts to hold and again only after it stopped holding in between.
   *
   * Operation `analytics.insights.alerts.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: The insight does not exist in this account. Recovery:
   *   `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: The insight is archived. Recovery: `analytics.insights.list`.
   * - `ANALYTICS_ALERT_DEFINITION_INVALID`: The metric does not fit the insight kind, or the series
   *   does not exist (the field names the violation). Recovery: `analytics.insights.get`.
   * - `ANALYTICS_NOTIFICATION_LIMIT`: You already have 50 alerts in this account. Recovery:
   *   `analytics.insights.alerts.delete`.
   *
   * @example Fewer than 3 leads a day
   * ```ts
   * await moreflow.analyticsInsightsAlertsCreate({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   metric: "trends_latest",
   *   seriesIndex: 0,
   *   comparator: "below",
   *   threshold: 3
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsAlertsCreate(
    input: AnalyticsContractMap["analytics.insights.alerts.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.alerts.create"]['output']>;

  /**
   * Delete an insight alert.
   *
   * Deletes the alert. A replay with the same idempotency key returns the first result.
   *
   * Operation `analytics.insights.alerts.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_ALERT_NOT_FOUND`: alertId does not name one of your alerts in this account. Recovery:
   *   `analytics.insights.alerts.list`.
   *
   * @example Delete
   * ```ts
   * await moreflow.analyticsInsightsAlertsDelete({
   *   alertId: "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsAlertsDelete(
    input: AnalyticsContractMap["analytics.insights.alerts.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.alerts.delete"]['output']>;

  /**
   * List insight alerts.
   *
   * Returns only the caller’s alerts, oldest first; propertyId narrows to one site.
   *
   * Operation `analytics.insights.alerts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.insights.alerts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.insights.alerts.list`.
   *
   * @example All of my alerts
   * ```ts
   * await moreflow.analyticsInsightsAlertsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsAlertsList(
    input?: AnalyticsContractMap["analytics.insights.alerts.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.alerts.list"]['output']>;

  /**
   * Update an insight alert.
   *
   * Fields left out stay. A changed condition re-arms the alert and evaluates it at the next run.
   *
   * Operation `analytics.insights.alerts.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_ALERT_NOT_FOUND`: alertId does not name one of your alerts in this account. Recovery:
   *   `analytics.insights.alerts.list`.
   * - `ANALYTICS_ALERT_DEFINITION_INVALID`: The metric does not fit the insight kind, or the series
   *   does not exist (the field names the violation). Recovery: `analytics.insights.get`.
   *
   * @example Raise the threshold
   * ```ts
   * await moreflow.analyticsInsightsAlertsUpdate({
   *   alertId: "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a",
   *   threshold: 5
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsAlertsUpdate(
    input: AnalyticsContractMap["analytics.insights.alerts.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.alerts.update"]['output']>;

  /**
   * Save an insight.
   *
   * Owners and administrators save the exact input of analytics.traffic.conversionSteps.get (kind
   * funnel), analytics.events.trends.get (kind trends) or analytics.paths.get (kind paths), without
   * propertyId, under a name. Relative presets such as last_30_days are kept and resolve when the
   * insight runs. Run it with analytics.insights.run.
   *
   * Operation `analytics.insights.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_INSIGHT_DEFINITION_INVALID`: The name, description or query breaks a limit or the
   *   query shape of the kind (the field names the violation). Recovery: `analytics.insights.update`.
   *
   * @example Contact form to booked call, last 30 days
   * ```ts
   * await moreflow.analyticsInsightsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   name: "Kontakt zu Termin",
   *   kind: "funnel",
   *   query: {
   *     preset: "last_30_days",
   *     steps: [
   *       {
   *         kind: "event",
   *         name: "pageview",
   *         path: {
   *           match: "prefix",
   *           value: "/kontakt"
   *         }
   *       },
   *       {
   *         kind: "event",
   *         name: "form_submitted"
   *       }
   *     ],
   *     windowHours: 168
   *   }
   * });
   * ```
   *
   * @example Pages after the pricing page, last 30 days
   * ```ts
   * await moreflow.analyticsInsightsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   name: "Seiten nach Preisseite",
   *   kind: "paths",
   *   query: {
   *     direction: "next",
   *     startPath: "/pricing",
   *     preset: "last_30_days"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsCreate(
    input: AnalyticsContractMap["analytics.insights.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.create"]['output']>;

  /**
   * Archive a saved insight.
   *
   * Owners and administrators archive an insight. Archiving an archived insight returns it
   * unchanged.
   *
   * Operation `analytics.insights.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: insightId does not name an insight of this account. Recovery:
   *   `analytics.insights.list`.
   *
   * @example Archive an insight
   * ```ts
   * await moreflow.analyticsInsightsDelete({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsDelete(
    input: AnalyticsContractMap["analytics.insights.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.delete"]['output']>;

  /**
   * Get a saved insight.
   *
   * Returns the insight with its kind, its saved query and its timestamps.
   *
   * Operation `analytics.insights.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: insightId does not name an insight of this account. Recovery:
   *   `analytics.insights.list`.
   *
   * @example Read an insight
   * ```ts
   * await moreflow.analyticsInsightsGet({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsGet(
    input: AnalyticsContractMap["analytics.insights.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.get"]['output']>;

  /**
   * List saved insights.
   *
   * Returns the active insights of the site, oldest first, optionally of one kind, archived ones
   * with includeArchived.
   *
   * Operation `analytics.insights.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.insights.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.insights.list`.
   *
   * @example Saved insights of a site
   * ```ts
   * await moreflow.analyticsInsightsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsList(
    input: AnalyticsContractMap["analytics.insights.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.list"]['output']>;

  /**
   * Run a saved insight.
   *
   * Runs the saved query through the same computation as analytics.traffic.conversionSteps.get,
   * analytics.events.trends.get or analytics.paths.get, so the result has the same fields. Relative
   * presets resolve at run time. Agents read a dashboard with analytics.dashboards.get and run each
   * of its insights with this operation.
   *
   * Operation `analytics.insights.run` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: insightId does not name an insight of this account. Recovery:
   *   `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: The insight is archived; archived insights cannot change or run.
   *   Recovery: `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_DEFINITION_INVALID`: The saved query no longer parses (the field names the
   *   violation); update the insight. Recovery: `analytics.insights.update`.
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: A goal step names a goal that is not an active goal of the site.
   *   Recovery: `analytics.goals.list`.
   * - `ANALYTICS_FUNNEL_DEFINITION_INVALID`: A step path is not an absolute path without query or
   *   fragment, or breakdown variant has no experimentKey. Recovery:
   *   `analytics.traffic.conversionSteps.get`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_INTERVAL_INVALID`: interval hour is used with a range of more than 7 days.
   *   Recovery: `analytics.events.trends.get`.
   *
   * @example Run an insight
   * ```ts
   * await moreflow.analyticsInsightsRun({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsRun(
    input: AnalyticsContractMap["analytics.insights.run"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.run"]['output']>;

  /**
   * Subscribe to an insight or dashboard.
   *
   * Any active member subscribes themself. The email shows the insight results for the range each
   * saved query names, computed at send time; each period is sent once. Pause, change or delete it
   * with analytics.insights.subscriptions.update and analytics.insights.subscriptions.delete.
   *
   * Operation `analytics.insights.subscriptions.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: The insight does not exist in this account. Recovery:
   *   `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: The insight is archived. Recovery: `analytics.insights.list`.
   * - `ANALYTICS_DASHBOARD_NOT_FOUND`: The dashboard does not exist in this account. Recovery:
   *   `analytics.dashboards.list`.
   * - `ANALYTICS_DASHBOARD_ARCHIVED`: The dashboard is archived. Recovery:
   *   `analytics.dashboards.list`.
   * - `ANALYTICS_NOTIFICATION_LIMIT`: You already have 50 subscriptions in this account. Recovery:
   *   `analytics.insights.subscriptions.delete`.
   *
   * @example Every Monday at 08:00
   * ```ts
   * await moreflow.analyticsInsightsSubscriptionsCreate({
   *   target: {
   *     kind: "insight",
   *     insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   *   },
   *   cadence: {
   *     kind: "weekly",
   *     weekday: "monday"
   *   },
   *   timeOfDay: "08:00"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsSubscriptionsCreate(
    input: AnalyticsContractMap["analytics.insights.subscriptions.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.subscriptions.create"]['output']>;

  /**
   * Delete an insight subscription.
   *
   * Deletes the subscription. A replay with the same idempotency key returns the first result.
   *
   * Operation `analytics.insights.subscriptions.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_SUBSCRIPTION_NOT_FOUND`: subscriptionId does not name one of your subscriptions in
   *   this account. Recovery: `analytics.insights.subscriptions.list`.
   *
   * @example Unsubscribe
   * ```ts
   * await moreflow.analyticsInsightsSubscriptionsDelete({
   *   subscriptionId: "3c2b1a0d-9e8f-4a7b-8c6d-5e4f3a2b1c0d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsSubscriptionsDelete(
    input: AnalyticsContractMap["analytics.insights.subscriptions.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.subscriptions.delete"]['output']>;

  /**
   * List insight subscriptions.
   *
   * Returns only the caller’s subscriptions, oldest first; propertyId narrows to one site.
   *
   * Operation `analytics.insights.subscriptions.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.insights.subscriptions.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.insights.subscriptions.list`.
   *
   * @example All of my subscriptions
   * ```ts
   * await moreflow.analyticsInsightsSubscriptionsList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsSubscriptionsList(
    input?: AnalyticsContractMap["analytics.insights.subscriptions.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.subscriptions.list"]['output']>;

  /**
   * Update an insight subscription.
   *
   * Fields left out stay. A changed schedule, or resuming, computes the next run from now, so a
   * pause never delivers a backlog.
   *
   * Operation `analytics.insights.subscriptions.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_SUBSCRIPTION_NOT_FOUND`: subscriptionId does not name one of your subscriptions in
   *   this account. Recovery: `analytics.insights.subscriptions.list`.
   *
   * @example Pause
   * ```ts
   * await moreflow.analyticsInsightsSubscriptionsUpdate({
   *   subscriptionId: "3c2b1a0d-9e8f-4a7b-8c6d-5e4f3a2b1c0d",
   *   paused: true
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsSubscriptionsUpdate(
    input: AnalyticsContractMap["analytics.insights.subscriptions.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.subscriptions.update"]['output']>;

  /**
   * Change a saved insight.
   *
   * Owners and administrators change the given fields; omitted fields stay. A new query replaces the
   * whole saved query and must have the shape of the insight’s kind.
   *
   * Operation `analytics.insights.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_INSIGHT_NOT_FOUND`: insightId does not name an insight of this account. Recovery:
   *   `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_ARCHIVED`: The insight is archived; archived insights cannot change or run.
   *   Recovery: `analytics.insights.list`.
   * - `ANALYTICS_INSIGHT_DEFINITION_INVALID`: The name, description or query breaks a limit or the
   *   query shape of the kind (the field names the violation). Recovery: `analytics.insights.update`.
   *
   * @example Rename an insight
   * ```ts
   * await moreflow.analyticsInsightsUpdate({
   *   insightId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   name: "Kontakt zu Termin (neu)"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsInsightsUpdate(
    input: AnalyticsContractMap["analytics.insights.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.insights.update"]['output']>;

  /**
   * Get analytics metric results.
   *
   * Computes one of the governed metrics (recognized_revenue, successful_payment_count,
   * new_client_count, signed_contract_count, completed_meeting_count, booked_meeting_count,
   * won_deal_count, won_deal_value, won_deal_revenue) for the date range [startAt, endAt),
   * optionally broken down by a bounded dimension such as product, payment_provider, lead_source,
   * client_status, utm_source, utm_medium, utm_campaign (new_client_count, from the stored client
   * UTM parameters; won deal metrics, from the touch credited with producing the deal), channel or
   * campaign (won deal metrics: the credited touch’s acquisition channel and campaign id, else
   * campaign name; untracked deals are unknown), or meeting_location, and optionally compared with
   * the previous period of equal length. won_deal_value sums the won deals’ amounts;
   * won_deal_revenue sums the money collected to date on their linked contracts and offers. Returns
   * totals, per-dimension rows limited by limit, and the comparison deltas. Money metrics
   * (recognized_revenue, won_deal_value, won_deal_revenue) require currency (ISO 4217, for example
   * EUR); for per-campaign spend and ROAS use deals.sourceReport.get.
   *
   * Operation `analytics.metricResults.get` (query, beta, contract v2).
   *
   * @example Revenue by product versus the previous quarter
   * ```ts
   * await moreflow.analyticsMetricResultsGet({
   *   metric: "recognized_revenue",
   *   dimension: "product",
   *   startAt: "2026-07-01T00:00:00.000Z",
   *   endAt: "2026-09-30T23:59:59.000Z",
   *   comparison: "previous_period",
   *   currency: "EUR"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsMetricResultsGet(
    input: AnalyticsContractMap["analytics.metricResults.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.metricResults.get"]['output']>;

  /**
   * List not-found paths.
   *
   * Counts the page views the routing worker answered with a 404 per stored path in the range, in
   * the account time zone. A resent view counts once. The search share is the organic_search channel
   * of the traffic overview. Paths with identifier segments are stored as [id]. Read-only.
   *
   * Operation `analytics.notFound.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.notFound.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.notFound.list`.
   *
   * @example Not-found paths, last 30 days
   * ```ts
   * await moreflow.analyticsNotFoundList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   limit: 50
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsNotFoundList(
    input: AnalyticsContractMap["analytics.notFound.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.notFound.list"]['output']>;

  /**
   * Get website paths.
   *
   * Resolves the range and filters like analytics.traffic.overview.get (a segmentId adds the saved
   * segment’s filters) and reads the sessions with the anchor. A session counts from its first
   * pageview of startPath (direction next) or its first event of the goal (direction previous).
   * Consecutive repeats of a page collapse into one step; a page that recurs later stays a separate
   * step. Steps are depth first, with position 1 the next or last page before the anchor; visitors
   * count distinct visitor ids per step. Server events have no session and are not part of any path,
   * so a server goal counts its visitors only through browser events.
   *
   * Operation `analytics.paths.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: direction previous names a goal that is not an active goal of the
   *   site. Recovery: `analytics.goals.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Pages after the pricing page, last 30 days
   * ```ts
   * await moreflow.analyticsPathsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   direction: "next",
   *   startPath: "/pricing"
   * });
   * ```
   *
   * @example Pages before a booked call
   * ```ts
   * await moreflow.analyticsPathsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   direction: "previous",
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsPathsGet(
    input: AnalyticsContractMap["analytics.paths.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.paths.get"]['output']>;

  /**
   * Create an analytics site.
   *
   * Owners and administrators register a domain. The result carries siteKey, the public write key
   * the served tracker sends with each event; it is not a secret and can be rotated with
   * analytics.properties.keys.rotate. Events are accepted only from pages on the domain or its
   * subdomains. Fails with ANALYTICS_PROPERTY_DOMAIN_INVALID or ANALYTICS_PROPERTY_DOMAIN_TAKEN
   * (recovery analytics.properties.list).
   *
   * Operation `analytics.properties.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_DOMAIN_INVALID`: domain is not a public hostname with a top-level domain (an
   *   IP address, localhost or an empty value). Recovery: `analytics.properties.create`.
   * - `ANALYTICS_PROPERTY_DOMAIN_TAKEN`: An active site of the account already tracks this domain.
   *   Recovery: `analytics.properties.list`.
   *
   * @example Track mpu-west.nrw
   * ```ts
   * await moreflow.analyticsPropertiesCreate({
   *   domain: "mpu-west.nrw",
   *   displayName: "MPU West"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsPropertiesCreate(
    input: AnalyticsContractMap["analytics.properties.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.create"]['output']>;

  /**
   * Archive an analytics site.
   *
   * Owners and administrators archive a site: status archived and archivedAt are set, the ingest
   * rejects its key from then on (it caches keys for at most a minute) and analytics.properties.list
   * leaves it out unless includeArchived is set. Collected events stay readable; erase them with
   * analytics.data.delete. Archiving an archived site returns it unchanged. Refused with
   * ANALYTICS_PROPERTY_IN_USE while a hosted website still injects its tracker (recovery
   * sites.analytics.disable) or an experiment of the site runs (recovery
   * analytics.experiments.list). There is no unarchive: analytics.properties.create with the same
   * domain registers a new site with a new key.
   *
   * Operation `analytics.properties.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_PROPERTY_IN_USE`: A hosted website still adds the site’s tracker to its pages (turn
   *   it off with sites.analytics.disable) or an experiment of the site is still running (stop it
   *   first). Recovery: `analytics.experiments.list`.
   *
   * @example Archive a test site
   * ```ts
   * await moreflow.analyticsPropertiesDelete({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsPropertiesDelete(
    input: AnalyticsContractMap["analytics.properties.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.delete"]['output']>;

  /**
   * Get an analytics site.
   *
   * Returns the site and liveness: lastEventAt (null until the first event), eventsLast24h and
   * integrations (the tracker installs that sent events in the last 24 hours, with their source and
   * build version). A site whose lastEventAt stays null after installing the tracker has a wrong key
   * or a page outside the domain. An install whose version is older than the newest listed one is
   * outdated: tell the site owner to update it.
   *
   * Operation `analytics.properties.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.get`.
   *
   * @example Check the tracker
   * ```ts
   * await moreflow.analyticsPropertiesGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsPropertiesGet(
    input: AnalyticsContractMap["analytics.properties.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.get"]['output']>;

  /**
   * Rotate an analytics site key.
   *
   * Owners and administrators issue a new siteKey; events sent with the old key are rejected from
   * then on (the ingest caches keys for at most a minute). Hosted websites linked to the site get
   * the new key at once: the routing their router injects the tracker from is rewritten. When that
   * write fails the key is still rotated and routingWarning names the website and its repair call
   * (sites.analytics.enable). Update a tracker snippet on a website hosted elsewhere with the
   * returned key.
   *
   * Operation `analytics.properties.keys.rotate` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_PROPERTY_ARCHIVED`: The site is archived and accepts no events. Recovery:
   *   `analytics.properties.create`.
   *
   * @example Rotate the key
   * ```ts
   * await moreflow.analyticsPropertiesKeysRotate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsPropertiesKeysRotate(
    input: AnalyticsContractMap["analytics.properties.keys.rotate"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.keys.rotate"]['output']>;

  /**
   * List analytics sites.
   *
   * Returns every active site of the account (archived ones with includeArchived), oldest first. Use
   * analytics.properties.get for tracker liveness and analytics.traffic.overview.get for traffic.
   *
   * Operation `analytics.properties.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.properties.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.properties.list`.
   *
   * @example List sites
   * ```ts
   * await moreflow.analyticsPropertiesList({});
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsPropertiesList(
    input?: AnalyticsContractMap["analytics.properties.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.list"]['output']>;

  /**
   * Update an analytics site.
   *
   * Owners and administrators set replayEnabled, replaySampleRate (0 to 1, default 1),
   * replayMaskTextSelector and replayBlockSelector (extra CSS selectors, at most 500 characters;
   * they add to the built-in masking and never replace it, and null clears them; every input value
   * is always masked), autocaptureSampleRate, softNavigationVitalsEnabled, excludedIpRanges and
   * excludedPaths; omitted fields keep their value. softNavigationVitalsEnabled (default true) lets
   * the tracker send the INP and CLS of later single-page page views; the first page view of a load
   * always keeps its vitals. Recordings also need the platform flag
   * website_analytics.session_replay, and the tracker records only visitors who consented.
   * analytics.recordings.list says which of the two is missing. autocaptureSampleRate (0 < rate <=
   * 1, default 1) is applied by the tracker once per page load; only autocapture events are sampled,
   * and reads of them (analytics.webVitals.get, analytics.heatmaps.get) report the current rate.
   * Invalid entries fail with VALIDATION_ERROR naming each entry in fieldViolations. Excluded ranges
   * are stored in canonical CIDR form; events from them or on matching paths are dropped by the
   * ingest from then on (it caches site settings for at most a minute) and never reach reports.
   *
   * Operation `analytics.properties.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_PROPERTY_ARCHIVED`: The site is archived and cannot change. Recovery:
   *   `analytics.properties.create`.
   *
   * @example Enable replay
   * ```ts
   * await moreflow.analyticsPropertiesUpdate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   replayEnabled: true
   * });
   * ```
   *
   * @example Send half of the autocapture events
   * ```ts
   * await moreflow.analyticsPropertiesUpdate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   autocaptureSampleRate: 0.5
   * });
   * ```
   *
   * @example Exclude the office and admin pages
   * ```ts
   * await moreflow.analyticsPropertiesUpdate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   excludedIpRanges: [
   *     "203.0.113.0/24"
   *   ],
   *   excludedPaths: [
   *     "/admin/*"
   *   ]
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsPropertiesUpdate(
    input: AnalyticsContractMap["analytics.properties.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.properties.update"]['output']>;

  /**
   * Get real-time visitors.
   *
   * Counts distinct visitor ids with any event of the site in the window before now (server events
   * without a visitor do not count). Top pages count current visitors with a pageview of the path;
   * top sources count each current visitor once by the source of their earliest event in the window.
   * For trends over days use analytics.traffic.overview.get.
   *
   * Operation `analytics.realtime.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no analytics event store configured.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.realtime.get`.
   *
   * @example Last 5 minutes
   * ```ts
   * await moreflow.analyticsRealtimeGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @example Last 30 minutes
   * ```ts
   * await moreflow.analyticsRealtimeGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   minutes: 30
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsRealtimeGet(
    input: AnalyticsContractMap["analytics.realtime.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.realtime.get"]['output']>;

  /**
   * Delete a session recording.
   *
   * Owners and administrators remove a recording. The chunks are deleted first, then the index row,
   * so a failure can be retried.
   *
   * Operation `analytics.recordings.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_RECORDING_NOT_FOUND`: recordingId does not name a recording of this account.
   *   Recovery: `analytics.recordings.list`.
   * - `ANALYTICS_REPLAY_UNAVAILABLE`: Session replay storage is not configured on this deployment, so
   *   the chunks cannot be deleted. Recovery: `analytics.recordings.list`.
   *
   * @example Delete a recording
   * ```ts
   * await moreflow.analyticsRecordingsDelete({
   *   recordingId: "6f1c2a4e-3b5d-4c7e-9a1f-8d2e3c4b5a69"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsRecordingsDelete(
    input: AnalyticsContractMap["analytics.recordings.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.recordings.delete"]['output']>;

  /**
   * Get a session recording.
   *
   * Each chunk is a gzipped JSON of {path, pageCount, events} in sequence order. Playback
   * concatenates the events of all chunks; seq can have gaps when a chunk never arrived.
   *
   * Operation `analytics.recordings.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_RECORDING_NOT_FOUND`: recordingId does not name a recording of this account.
   *   Recovery: `analytics.recordings.list`.
   * - `ANALYTICS_REPLAY_UNAVAILABLE`: Replay storage is not configured on this deployment. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Get a recording
   * ```ts
   * await moreflow.analyticsRecordingsGet({
   *   recordingId: "6f1c2a4e-3b5d-4c7e-9a1f-8d2e3c4b5a69"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsRecordingsGet(
    input: AnalyticsContractMap["analytics.recordings.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.recordings.get"]['output']>;

  /**
   * List the goals of a session recording.
   *
   * Reads the events of the recording’s visitor and session from a few minutes before its first
   * chunk to a minute after its last one, and returns each event that satisfies an active goal of
   * the site (the same rule as the goal reports: event name, optional path match and route).
   * Archived goals do not count. Read-only.
   *
   * Operation `analytics.recordings.goals.list` (query, beta, contract v3).
   * Cursor-paginated: `iterate("analytics.recordings.goals.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_RECORDING_NOT_FOUND`: recordingId does not name a recording of this account.
   *   Recovery: `analytics.recordings.list`.
   * - `ANALYTICS_REPLAY_UNAVAILABLE`: Session replay is not configured on this deployment. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.recordings.goals.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.recordings.goals.list`.
   *
   * @example Goals of a recording
   * ```ts
   * await moreflow.analyticsRecordingsGoalsList({
   *   recordingId: "6f1c2a4e-3b5d-4c7e-9a1f-8d2e3c4b5a69"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsRecordingsGoalsList(
    input: AnalyticsContractMap["analytics.recordings.goals.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.recordings.goals.list"]['output']>;

  /**
   * List session recordings.
   *
   * Newest first. Each recording names its entry path, duration, pages, device class and expiry.
   * Filters narrow it: entryPath, the period, deviceClass, visitorId, sessionId, minDurationMs and
   * maxDurationMs, minPageCount (all must hold). Replay is off unless the site enables it and the
   * platform flag is on; the site’s capabilities say which is missing. Fetch the chunks with
   * analytics.recordings.get.
   *
   * Operation `analytics.recordings.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.recordings.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_REPLAY_UNAVAILABLE`: Replay storage is not configured on this deployment. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.recordings.list`.
   *
   * @example Recordings of a site
   * ```ts
   * await moreflow.analyticsRecordingsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsRecordingsList(
    input: AnalyticsContractMap["analytics.recordings.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.recordings.list"]['output']>;

  /**
   * Get analytics report CSV export.
   *
   * Runs the saved report given by reportId for the window (at most 370 days) exactly like
   * analytics.reportResults.get and returns a UTF-8 CSV document with filename, content, and row
   * count instead of structured rows. Fails with NOT_FOUND, pointing to analytics.reports.list, when
   * the report is missing or not accessible.
   *
   * Operation `analytics.reportCsvExports.get` (query, beta, contract v2).
   *
   * @example Export a report for Q2 2026
   * ```ts
   * await moreflow.analyticsReportCsvExportsGet({
   *   reportId: "7c3e1b9a-4d2f-4a6b-9e85-2f1d6c8a3b47",
   *   startAt: "2026-04-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsReportCsvExportsGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   reportId: "11111111-2222-4333-8444-000000000017"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportCsvExportsGet(
    input: AnalyticsContractMap["analytics.reportCsvExports.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reportCsvExports.get"]['output']>;

  /**
   * Get analytics report results.
   *
   * Runs the saved report given by reportId between startAt and endAt (at most 370 days) and returns
   * the report plus its rows grouped by the report dimension, the unit, a truncated flag, and
   * anomalies for acquisition.kpis reports. Fails with NOT_FOUND, pointing to
   * analytics.reports.list, when the report is missing or not accessible. Use
   * analytics.reportCsvExports.get for the same rows as CSV.
   *
   * Operation `analytics.reportResults.get` (query, beta, contract v2).
   *
   * @example Run a report for the first half of 2026
   * ```ts
   * await moreflow.analyticsReportResultsGet({
   *   reportId: "7c3e1b9a-4d2f-4a6b-9e85-2f1d6c8a3b47",
   *   startAt: "2026-01-01T00:00:00.000Z",
   *   endAt: "2026-06-30T23:59:59.999Z"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsReportResultsGet({
   *   startAt: "2026-11-18T09:30:00.000Z",
   *   endAt: "2026-11-18T09:30:00.000Z",
   *   reportId: "11111111-2222-4333-8444-000000000019"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportResultsGet(
    input: AnalyticsContractMap["analytics.reportResults.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reportResults.get"]['output']>;

  /**
   * Create analytics report.
   *
   * Saves one report definition with a name, one metric, one dimension that is compatible with that
   * metric, an optional currency for revenue reports, and a visibility of personal or shared. Only
   * owners and admins can create shared reports. It runs nothing; use analytics.reportResults.get
   * for the figures.
   *
   * Operation `analytics.reports.create` (mutation, beta, contract v2).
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
   * @example Save a report of new clients by source
   * ```ts
   * await moreflow.analyticsReportsCreate({
   *   name: "Neukunden nach Quelle",
   *   visibility: "personal",
   *   definition: {
   *     metric: "clients.count",
   *     dimension: "source"
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsReportsCreate({
   *   name: "Autumn coaching report",
   *   description: "description_value",
   *   visibility: "personal",
   *   definition: {
   *     metric: "clients.count",
   *     dimension: "none"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsCreate(
    input: AnalyticsContractMap["analytics.reports.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.create"]['output']>;

  /**
   * Delete analytics report.
   *
   * Hard-deletes one saved report identified by reportId. The report definition is gone and cannot
   * be restored; saving it again means calling analytics.reports.create. Only the report owner or an
   * account admin can delete it. Confirm with the user before calling.
   *
   * Operation `analytics.reports.delete` (mutation, beta, contract v2).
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
   * @example Delete a report that is no longer used
   * ```ts
   * await moreflow.analyticsReportsDelete({
   *   reportId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsReportsDelete({
   *   reportId: "11111111-2222-4333-8444-000000000025"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsDelete(
    input: AnalyticsContractMap["analytics.reports.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.delete"]['output']>;

  /**
   * Get analytics report.
   *
   * Returns the stored definition, visibility, and edit capabilities of one saved report by
   * reportId, or fails with NOT_FOUND when it does not exist or the caller may not see it (another
   * member’s personal report). It runs nothing; call analytics.reportResults.get for figures, or
   * analytics.reports.list to find a reportId.
   *
   * Operation `analytics.reports.get` (query, beta, contract v2).
   *
   * @example Read a saved report definition
   * ```ts
   * await moreflow.analyticsReportsGet({
   *   reportId: "7c3e1b9a-4d2f-4a6b-9e85-2f1d6c8a3b47"
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsReportsGet({
   *   reportId: "11111111-2222-4333-8444-000000000026"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsGet(
    input: AnalyticsContractMap["analytics.reports.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.get"]['output']>;

  /**
   * List analytics reports.
   *
   * Returns saved report definitions the caller can access: their own reports and shared ones, or
   * all account reports for owners and admins, each with canEdit and canDelete capabilities. Run one
   * with analytics.reportResults.get or create one with analytics.reports.create.
   *
   * Operation `analytics.reports.list` (query, beta, contract v2).
   * Cursor-paginated: `iterate("analytics.reports.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.reports.list`.
   *
   * @example List my saved reports
   * ```ts
   * await moreflow.analyticsReportsList({});
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsReportsList({
   *   limit: 1,
   *   cursor: "cursor_value"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsList(
    input?: AnalyticsContractMap["analytics.reports.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.list"]['output']>;

  /**
   * Delete analytics reports schedule.
   *
   * Removes the delivery schedule of a saved report so no further report emails are sent; the report
   * itself stays. Recreate a schedule with analytics.reports.schedule.update.
   *
   * Operation `analytics.reports.schedule.delete` (mutation, beta, contract v2).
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
   * await moreflow.analyticsReportsScheduleDelete({
   *   reportId: "11111111-2222-4333-8444-000000000031"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsScheduleDelete(
    input: AnalyticsContractMap["analytics.reports.schedule.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.delete"]['output']>;

  /**
   * Get analytics reports schedule.
   *
   * Returns the email delivery schedule of one saved analytics report: cadence (daily, weekly or
   * monthly), send time in the account time zone, recipient team members, paused state and next run,
   * or null when the report has no schedule. Read-only; change it with
   * analytics.reports.schedule.update.
   *
   * Operation `analytics.reports.schedule.get` (query, beta, contract v2).
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsReportsScheduleGet({
   *   reportId: "11111111-2222-4333-8444-000000000032"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsScheduleGet(
    input: AnalyticsContractMap["analytics.reports.schedule.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.get"]['output']>;

  /**
   * Pause analytics reports schedule.
   *
   * Stops further report emails for one saved report while keeping its cadence, time and recipients.
   * Resume delivery with analytics.reports.schedule.resume.
   *
   * Operation `analytics.reports.schedule.pause` (mutation, beta, contract v2).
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
   * await moreflow.analyticsReportsSchedulePause({
   *   reportId: "11111111-2222-4333-8444-000000000037"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsSchedulePause(
    input: AnalyticsContractMap["analytics.reports.schedule.pause"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.pause"]['output']>;

  /**
   * Resume analytics reports schedule.
   *
   * Reactivates a paused report schedule; the next email goes out at the next scheduled run, not
   * immediately, to the stored recipients. Pause it again with analytics.reports.schedule.pause.
   *
   * Operation `analytics.reports.schedule.resume` (mutation, beta, contract v2).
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
   * await moreflow.analyticsReportsScheduleResume({
   *   reportId: "11111111-2222-4333-8444-000000000041"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsScheduleResume(
    input: AnalyticsContractMap["analytics.reports.schedule.resume"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.resume"]['output']>;

  /**
   * Update analytics reports schedule.
   *
   * Creates or replaces the recurring email delivery of a saved report: daily, weekly (with weekday)
   * or monthly (with day of month) at a HH:mm time in the account time zone, sent to the listed team
   * members. A new schedule starts active; omit paused to keep the current pause state of an
   * existing one.
   *
   * Operation `analytics.reports.schedule.update` (mutation, beta, contract v2).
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
   * - `ANALYTICS_REPORT_RECIPIENT_NOT_MEMBER`: One or more recipient user IDs are not active members
   *   of the account. Recovery: `users.memberships.list`.
   * - `ANALYTICS_REPORT_RECIPIENT_CANNOT_VIEW`: A recipient cannot view the report because it is
   *   personal to another user. Recovery: `analytics.reports.update`.
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsReportsScheduleUpdate({
   *   reportId: "11111111-2222-4333-8444-000000000045",
   *   cadence: {
   *     kind: "daily"
   *   },
   *   timeOfDay: "09:00",
   *   recipientUserIds: [
   *     "11111111-2222-4333-8444-000000000046"
   *   ],
   *   paused: false
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsScheduleUpdate(
    input: AnalyticsContractMap["analytics.reports.schedule.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.schedule.update"]['output']>;

  /**
   * Update analytics report.
   *
   * Updates one saved report the caller can edit, identified by reportId. Pass only the fields to
   * change; a definition replaces the whole previous definition. Only the report owner or an account
   * admin can edit, and only owners and admins can make a report shared.
   *
   * Operation `analytics.reports.update` (mutation, beta, contract v2).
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
   * @example Switch a saved report to monthly grouping
   * ```ts
   * await moreflow.analyticsReportsUpdate({
   *   reportId: "5d2f9a8c-1e4b-4c6a-8f3d-9b7e2a1c5d80",
   *   name: "Neukunden nach Monat",
   *   definition: {
   *     metric: "clients.count",
   *     dimension: "month"
   *   }
   * });
   * ```
   *
   * @example minimal request
   * ```ts
   * await moreflow.analyticsReportsUpdate({
   *   reportId: "11111111-2222-4333-8444-000000000050",
   *   name: "Autumn coaching report",
   *   description: "description_value",
   *   visibility: "personal",
   *   definition: {
   *     metric: "clients.count",
   *     dimension: "none"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsReportsUpdate(
    input: AnalyticsContractMap["analytics.reports.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.reports.update"]['output']>;

  /**
   * Get website retention.
   *
   * Cohort = the consenting visitors (first-party visitor id) whose first event on the site is
   * inside the range, grouped by the ISO week of that first event in the account time zone. Each
   * cohort reports the visitors with an event in each of the following weeks (1 to weeks) as a count
   * and a share of the cohort. Weeks that are not complete inside the range are null. Visitors
   * without consent are not in the cohorts; visitorCounting.consentedShare is the share of the
   * range’s traffic they make up. Numbers are unformatted counts and shares (0.25 is 25%).
   *
   * Operation `analytics.retention.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.retention.get`.
   *
   * @example Retention of the last 30 days
   * ```ts
   * await moreflow.analyticsRetentionGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @example Quarter by week
   * ```ts
   * await moreflow.analyticsRetentionGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-07-01",
   *   endDate: "2026-09-30",
   *   weeks: 12
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsRetentionGet(
    input: AnalyticsContractMap["analytics.retention.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.retention.get"]['output']>;

  /**
   * Search Console per landing page.
   *
   * Links the site to Search Console by domain: the selected property of the connection when it
   * covers the domain (sc-domain or URL prefix), otherwise the first verified property that does.
   * Returns the landing pages ranked by orderBy (most clicks by default), each with its top queries
   * (totals: analytics.searchConsole.summary.get). Without a connection the error names
   * sites.searchConsole.connection.status.get; without a covering property,
   * sites.searchConsole.list.
   *
   * Operation `analytics.searchConsole.landingPages.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.searchConsole.landingPages.list", input)` walks every
   * page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_SEARCH_CONSOLE_PROPERTY_NOT_LINKED`: No verified property of the connected Google
   *   account covers the site’s domain. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected. Recovery:
   *   `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored credential is missing or was rejected.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.searchConsole.landingPages.list`.
   *
   * @example Last 28 days
   * ```ts
   * await moreflow.analyticsSearchConsoleLandingPagesList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsSearchConsoleLandingPagesList(
    input: AnalyticsContractMap["analytics.searchConsole.landingPages.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.searchConsole.landingPages.list"]['output']>;

  /**
   * Search Console summary.
   *
   * Links the site to Search Console like analytics.searchConsole.landingPages.list and returns the
   * property read, the range and the totals over every landing page of the site. The pages
   * themselves: analytics.searchConsole.landingPages.list.
   *
   * Operation `analytics.searchConsole.summary.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_SEARCH_CONSOLE_PROPERTY_NOT_LINKED`: No verified property of the connected Google
   *   account covers the site’s domain. Recovery: `sites.searchConsole.list`.
   * - `SEARCH_CONSOLE_CONNECTION_REQUIRED`: Google Search Console is not connected. Recovery:
   *   `sites.searchConsole.connection.status.get`.
   * - `SEARCH_CONSOLE_REAUTHENTICATION_REQUIRED`: The stored credential is missing or was rejected.
   *   Recovery: `sites.searchConsole.connection.status.get`.
   *
   * @example Last 28 days
   * ```ts
   * await moreflow.analyticsSearchConsoleSummaryGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsSearchConsoleSummaryGet(
    input: AnalyticsContractMap["analytics.searchConsole.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.searchConsole.summary.get"]['output']>;

  /**
   * Save an analytics segment.
   *
   * Stores the filters of a segment (path, referrerHost, utmSource, utmCampaign, country,
   * deviceClass, browser, os, channel; the same fields as analytics.traffic.overview.get) under a
   * name. Pass its id as segmentId to analytics.traffic.overview.get,
   * analytics.traffic.conversionSteps.get, analytics.events.trends.get and
   * analytics.experiments.results.get. Owners and administrators define segments; any member reads
   * them.
   *
   * Operation `analytics.segments.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_SEGMENT_DEFINITION_INVALID`: The name is empty or longer than 120 characters, or no
   *   filter is set. Recovery: `analytics.segments.create`.
   *
   * @example Paid mobile visitors from Germany
   * ```ts
   * await moreflow.analyticsSegmentsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   name: "Bezahlt mobil DE",
   *   filters: {
   *     channel: "paid",
   *     deviceClass: "mobile",
   *     country: "DE"
   *   }
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsSegmentsCreate(
    input: AnalyticsContractMap["analytics.segments.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.segments.create"]['output']>;

  /**
   * Archive an analytics segment.
   *
   * Owners and administrators archive a segment. Archiving an archived segment returns it unchanged.
   * Its events stay in the event store.
   *
   * Operation `analytics.segments.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_SEGMENT_NOT_FOUND`: segmentId does not name a segment of this account (or it is not a
   *   segment of the site named). Recovery: `analytics.segments.list`.
   *
   * @example Archive a segment
   * ```ts
   * await moreflow.analyticsSegmentsDelete({
   *   segmentId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsSegmentsDelete(
    input: AnalyticsContractMap["analytics.segments.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.segments.delete"]['output']>;

  /**
   * List analytics segments.
   *
   * Returns the active segments of the site (archived ones with includeArchived), oldest first, each
   * with its filters. Pass an id as segmentId to a filtered read.
   *
   * Operation `analytics.segments.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.segments.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.segments.list`.
   *
   * @example Segments of a site
   * ```ts
   * await moreflow.analyticsSegmentsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsSegmentsList(
    input: AnalyticsContractMap["analytics.segments.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.segments.list"]['output']>;

  /**
   * Update an analytics segment.
   *
   * Owners and administrators change the name, or replace the whole filter set (the filters given
   * replace the stored ones). Archived segments cannot change.
   *
   * Operation `analytics.segments.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_SEGMENT_NOT_FOUND`: segmentId does not name a segment of this account (or it is not a
   *   segment of the site named). Recovery: `analytics.segments.list`.
   * - `ANALYTICS_SEGMENT_ARCHIVED`: The segment is archived and can no longer change. Recovery:
   *   `analytics.segments.list`.
   * - `ANALYTICS_SEGMENT_DEFINITION_INVALID`: The name is empty or longer than 120 characters, or no
   *   filter is set. Recovery: `analytics.segments.create`.
   *
   * @example Rename
   * ```ts
   * await moreflow.analyticsSegmentsUpdate({
   *   segmentId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d",
   *   name: "Bezahlt mobil"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsSegmentsUpdate(
    input: AnalyticsContractMap["analytics.segments.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.segments.update"]['output']>;

  /**
   * Report a server event.
   *
   * Records one event of a tracked site from your backend, for example order_placed with a value.
   * The name follows the browser event rules and must not be reserved. eventId is your own id: a
   * resend with the same id stores nothing new. A goal on the name counts the event in traffic and
   * experiment reads; a contactId links it to that contact’s visits.
   *
   * Operation `analytics.serverEvents.create` (mutation, beta, contract v2).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name an active site of this account.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_SERVER_EVENT_INVALID`: eventId, name, valueCents, currency or occurredAt breaks its
   *   rule (fieldViolations name the field). Recovery: `analytics.serverEvents.create`.
   * - `ANALYTICS_EVENT_NAME_RESERVED`: name is a browser-reserved name (pageview, exposure,
   *   flag_decision, identify, autocapture_*) or a moreflow outcome. Recovery:
   *   `analytics.serverEvents.create`.
   * - `ANALYTICS_CONTACT_NOT_FOUND`: contactId is not a CRM contact of this account. Recovery:
   *   `clients.list`.
   * - `ANALYTICS_EVENT_ID_CONFLICT`: The same eventId was sent before with another name, value,
   *   currency or contact. Nothing was stored. Recovery: `analytics.serverEvents.create`.
   * - `ANALYTICS_EVENT_NOT_STORED`: The outbox did not store the event (retryable with the same
   *   input). Recovery: `analytics.serverEvents.create`.
   * - `ANALYTICS_SERVER_EVENT_REJECTED`: The analytics ingest refused the event as invalid, so a retry
   *   cannot help. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_SERVER_EVENTS_NOT_CONFIGURED`: This deployment has no analytics ingest for server
   *   events. Recovery: `analytics.properties.list`.
   *
   * @example Order placed in the shop
   * ```ts
   * await moreflow.analyticsServerEventsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   eventId: "order-10492",
   *   name: "order_placed",
   *   valueCents: 4990,
   *   currency: "EUR",
   *   contactId: "6f1e2d3c-4b5a-4968-8776-655443322110"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsServerEventsCreate(
    input: AnalyticsContractMap["analytics.serverEvents.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.serverEvents.create"]['output']>;

  /**
   * Get a website funnel.
   *
   * Resolves the range like analytics.traffic.overview.get and counts, per step, the visitors who
   * did the steps in order, each step within windowHours of the first. A visitor identified as a
   * contact (with consent) owns that contact’s server events. Goal steps use the goal’s event and
   * path. Rates are fractions from 0 to 1. Median seconds are null where the event store does not
   * compute them (ClickHouse v1). The breakdown ranks its top 20 values by step-1 visitors.
   *
   * Operation `analytics.traffic.conversionSteps.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_GOAL_NOT_FOUND`: A goal step names a goal that is not an active goal of the site.
   *   Recovery: `analytics.goals.list`.
   * - `ANALYTICS_FUNNEL_DEFINITION_INVALID`: A step path is not an absolute path without query or
   *   fragment, or breakdown variant has no experimentKey. Recovery:
   *   `analytics.traffic.conversionSteps.get`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Contact form to booked call, last 30 days
   * ```ts
   * await moreflow.analyticsTrafficConversionStepsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   steps: [
   *     {
   *       kind: "event",
   *       name: "pageview",
   *       path: {
   *         match: "prefix",
   *         value: "/kontakt"
   *       }
   *     },
   *     {
   *       kind: "goal",
   *       goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   *     }
   *   ],
   *   windowHours: 168
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsTrafficConversionStepsGet(
    input: AnalyticsContractMap["analytics.traffic.conversionSteps.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.traffic.conversionSteps.get"]['output']>;

  /**
   * Get website traffic.
   *
   * Resolves the range (preset or startDate/endDate in the account time zone) and returns totals, a
   * per-day series and top lists from the raw events. Filters (path, referrerHost, utmSource,
   * utmCampaign, country, deviceClass, browser, os; 'none' selects events without the value;
   * channel, one of paid, organic_search, social, email, referral, direct) narrow every figure. The
   * channels list breaks the window down by traffic channel (visitors distinct per channel). With
   * goalId, each breakdown row and the totals carry conversions (the row's visitors who reached the
   * goal in the window, server goal events such as payment_succeeded through the contact the visitor
   * identified as), conversionRate and revenueCents (net of refunds, each goal event once, in the
   * dominant currency goal.revenueCurrency); goal events themselves are not filtered. Numbers are
   * unformatted counts. visitors counts distinct visitor ids; without consent these rotate daily, so
   * in a multi-day range (visitorCounting.kind daily_visitors_summed) a visitor without consent
   * counts once per day and the visitors figures are sums of daily visitors, not people.
   * visitorCounting.consentedShare says how much of that count is consenting visitors, each counted
   * once. visitorMix splits those consenting visitors into new (first event on the site inside the
   * window) and returning (an event on the site before the window started); visitors without consent
   * have no such split. For a retention read by first-visit week see analytics.retention.get.
   *
   * Operation `analytics.traffic.overview.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Last 30 days
   * ```ts
   * await moreflow.analyticsTrafficOverviewGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @example Google Ads visitors in October
   * ```ts
   * await moreflow.analyticsTrafficOverviewGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   startDate: "2026-10-01",
   *   endDate: "2026-10-31",
   *   utmSource: "google"
   * });
   * ```
   *
   * @example Bookings per source on mobile
   * ```ts
   * await moreflow.analyticsTrafficOverviewGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   deviceClass: "mobile",
   *   goalId: "7a1b2c3d-4e5f-4a6b-8c7d-9e0f1a2b3c4d"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsTrafficOverviewGet(
    input: AnalyticsContractMap["analytics.traffic.overview.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.traffic.overview.get"]['output']>;

  /**
   * Get website analytics usage.
   *
   * Counts the stored events of the account per site and UTC month and attributes ClickHouse bytes
   * on disk to them (the month partition size times their share of its rows). This is the input for
   * cost attribution. Rows cover only months with events.
   *
   * Operation `analytics.usage.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_USAGE_RANGE_INVALID`: toMonth is before fromMonth or more than 24 months after it.
   *   Recovery: `analytics.usage.get`.
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Usage this year
   * ```ts
   * await moreflow.analyticsUsageGet({
   *   fromMonth: "2026-01",
   *   toMonth: "2026-12"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsUsageGet(
    input: AnalyticsContractMap["analytics.usage.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.usage.get"]['output']>;

  /**
   * Get video performance by page.
   *
   * Returns the daily time series (impressions, plays, watchSeconds, avgEngagementPercent,
   * conversions) and top embed paths ordered by plays, with optional experiment_key/variant
   * breakdown.
   *
   * Operation `analytics.videos.byPage.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Video by page for last 30 days
   * ```ts
   * await moreflow.analyticsVideosByPageGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   videoId: "pub_7a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsVideosByPageGet(
    input: AnalyticsContractMap["analytics.videos.byPage.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.videos.byPage.get"]['output']>;

  /**
   * Get video retention curve.
   *
   * Returns 20 five-percent retention buckets deduplicated per view_id across 15-second heartbeats,
   * plus unique viewers and rates at 25%, 50%, 75%, and 100% milestones.
   *
   * Operation `analytics.videos.retention.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Video retention for last 30 days
   * ```ts
   * await moreflow.analyticsVideosRetentionGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   videoId: "pub_7a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsVideosRetentionGet(
    input: AnalyticsContractMap["analytics.videos.retention.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.videos.retention.get"]['output']>;

  /**
   * Get video engagement summary.
   *
   * Queries ClickHouse video rollups and raw conversion events for the current and equal-length
   * prior period, returning unformatted numeric KPIs, deltas, and watcher vs non-watcher conversion
   * lift.
   *
   * Operation `analytics.videos.summary.get` (query, beta, contract v2).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no ClickHouse event store
   *   configured. Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.properties.list`.
   *
   * @example Video summary for last 30 days
   * ```ts
   * await moreflow.analyticsVideosSummaryGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   videoId: "pub_7a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsVideosSummaryGet(
    input: AnalyticsContractMap["analytics.videos.summary.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.videos.summary.get"]['output']>;

  /**
   * Set a Web Vitals alert.
   *
   * Any active member sets an alert for themself. It is evaluated hourly over the last windowDays;
   * the email goes out when the p75 starts to exceed the threshold and again only after it dropped
   * back.
   *
   * Operation `analytics.webVitals.alerts.create` (mutation, stable, contract v1).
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
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_NOTIFICATION_LIMIT`: You already have 50 Web Vitals alerts in this account. Recovery:
   *   `analytics.webVitals.alerts.delete`.
   *
   * @example Slow mobile pricing page
   * ```ts
   * await moreflow.analyticsWebVitalsAlertsCreate({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   metric: "lcp",
   *   threshold: 2500,
   *   path: "/pricing",
   *   deviceClass: "mobile"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsWebVitalsAlertsCreate(
    input: AnalyticsContractMap["analytics.webVitals.alerts.create"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.alerts.create"]['output']>;

  /**
   * Delete a Web Vitals alert.
   *
   * Deletes the alert. A replay with the same idempotency key returns the first result.
   *
   * Operation `analytics.webVitals.alerts.delete` (mutation, stable, contract v1).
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
   * - `ANALYTICS_WEB_VITALS_ALERT_NOT_FOUND`: alertId does not name one of your Web Vitals alerts in
   *   this account. Recovery: `analytics.webVitals.alerts.list`.
   *
   * @example Delete
   * ```ts
   * await moreflow.analyticsWebVitalsAlertsDelete({
   *   alertId: "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsWebVitalsAlertsDelete(
    input: AnalyticsContractMap["analytics.webVitals.alerts.delete"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.alerts.delete"]['output']>;

  /**
   * List Web Vitals alerts.
   *
   * Returns only the caller’s alerts, oldest first; propertyId narrows to one site.
   *
   * Operation `analytics.webVitals.alerts.list` (query, stable, contract v1).
   * Cursor-paginated: `iterate("analytics.webVitals.alerts.list", input)` walks every page.
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
   *   Recovery: `analytics.webVitals.alerts.list`.
   *
   * @example All of my Web Vitals alerts
   * ```ts
   * await moreflow.analyticsWebVitalsAlertsList({});
   * ```
   *
   * @example My Web Vitals alerts of a site
   * ```ts
   * await moreflow.analyticsWebVitalsAlertsList({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsWebVitalsAlertsList(
    input?: AnalyticsContractMap["analytics.webVitals.alerts.list"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.alerts.list"]['output']>;

  /**
   * Update a Web Vitals alert.
   *
   * Fields left out stay; path or deviceClass null widens the alert to every page or device. A
   * changed condition re-arms the alert and evaluates it at the next run.
   *
   * Operation `analytics.webVitals.alerts.update` (mutation, stable, contract v1).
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
   * - `ANALYTICS_WEB_VITALS_ALERT_NOT_FOUND`: alertId does not name one of your Web Vitals alerts in
   *   this account. Recovery: `analytics.webVitals.alerts.list`.
   *
   * @example Raise the threshold
   * ```ts
   * await moreflow.analyticsWebVitalsAlertsUpdate({
   *   alertId: "5d4c3b2a-1f0e-4d9c-8b7a-6f5e4d3c2b1a",
   *   threshold: 3000
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsWebVitalsAlertsUpdate(
    input: AnalyticsContractMap["analytics.webVitals.alerts.update"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.alerts.update"]['output']>;

  /**
   * Get web vitals.
   *
   * Reads the autocapture_web_vitals events the tracker sends (on by default, off with
   * data-autocapture="false"): navigationType hard (default) is the first page view of each page
   * load with every vital; soft is the later single-page navigations of a load, with INP and CLS
   * only. The two are never mixed, and the output says which one it counts. Pages group by route
   * template by default (pageKey route: /blog/[slug] collects every post, an event without a route
   * groups by its path); pageKey path keeps raw paths. Devices, countries, browsers, operating
   * systems and hosted deployments are breakdowns of the same page loads; country, browser, os and
   * deploymentId narrow them as filters. Each metric has its own sample count because browsers
   * measure only some vitals, and shares give the part of the samples in each band (good,
   * needsImprovement, poor). Percentiles interpolate between samples; LCP and INP are milliseconds,
   * CLS is a unitless score. Google rates a page by p75: LCP up to 2500 ms, INP up to 200 ms and CLS
   * up to 0.1 are good.
   *
   * Operation `analytics.webVitals.get` (query, stable, contract v1).
   *
   * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
   * - `ANALYTICS_PROPERTY_NOT_FOUND`: propertyId does not name a site of this account. Recovery:
   *   `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_NOT_CONFIGURED`: This deployment has no analytics event store configured.
   *   Recovery: `analytics.properties.list`.
   * - `ANALYTICS_EVENT_STORE_UNAVAILABLE`: The event store did not answer; retry shortly. Recovery:
   *   `analytics.webVitals.get`.
   *
   * @example Last 30 days
   * ```ts
   * await moreflow.analyticsWebVitalsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days"
   * });
   * ```
   *
   * @example Last 30 days by raw path
   * ```ts
   * await moreflow.analyticsWebVitalsGet({
   *   propertyId: "0f6c1a52-3d7e-4b8a-9c2f-5e1d4a7b8c90",
   *   preset: "last_30_days",
   *   pageKey: "path"
   * });
   * ```
   *
   * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
   */
  analyticsWebVitalsGet(
    input: AnalyticsContractMap["analytics.webVitals.get"]['input'],
    options?: RequestOptions
  ): Promise<AnalyticsContractMap["analytics.webVitals.get"]['output']>;
}

export const analyticsMethodEntries: ReadonlyArray<readonly [method: string, operationId: AnalyticsOperationId]> = [
  ["analyticsAcquisitionBreakdownGet", "analytics.acquisition.breakdown.get"],
  ["analyticsAcquisitionSummaryGet", "analytics.acquisition.summary.get"],
  ["analyticsBenchmarksGet", "analytics.benchmarks.get"],
  ["analyticsCapabilitiesGet", "analytics.capabilities.get"],
  ["analyticsCohortsClientsList", "analytics.cohorts.clients.list"],
  ["analyticsCohortsGet", "analytics.cohorts.get"],
  ["analyticsCrawlersList", "analytics.crawlers.list"],
  ["analyticsCrmInfluencedRevenueGet", "analytics.crm.influencedRevenue.get"],
  ["analyticsCrmInfluencedRevenuePaymentsList", "analytics.crm.influencedRevenue.payments.list"],
  ["analyticsCrmUserActivityGet", "analytics.crm.userActivity.get"],
  ["analyticsDashboardsCreate", "analytics.dashboards.create"],
  ["analyticsDashboardsDelete", "analytics.dashboards.delete"],
  ["analyticsDashboardsGet", "analytics.dashboards.get"],
  ["analyticsDashboardsList", "analytics.dashboards.list"],
  ["analyticsDashboardsUpdate", "analytics.dashboards.update"],
  ["analyticsDataDelete", "analytics.data.delete"],
  ["analyticsDataExport", "analytics.data.export"],
  ["analyticsDeploymentsList", "analytics.deployments.list"],
  ["analyticsEventsDefinitionsList", "analytics.events.definitions.list"],
  ["analyticsEventsList", "analytics.events.list"],
  ["analyticsEventsTrendsGet", "analytics.events.trends.get"],
  ["analyticsExperimentsAllocationUpdate", "analytics.experiments.allocation.update"],
  ["analyticsExperimentsComplete", "analytics.experiments.complete"],
  ["analyticsExperimentsCreate", "analytics.experiments.create"],
  ["analyticsExperimentsGet", "analytics.experiments.get"],
  ["analyticsExperimentsLedgerList", "analytics.experiments.ledger.list"],
  ["analyticsExperimentsList", "analytics.experiments.list"],
  ["analyticsExperimentsResultsGet", "analytics.experiments.results.get"],
  ["analyticsExperimentsStart", "analytics.experiments.start"],
  ["analyticsExperimentsStop", "analytics.experiments.stop"],
  ["analyticsExperimentsUpdate", "analytics.experiments.update"],
  ["analyticsExperimentsVariantsApprove", "analytics.experiments.variants.approve"],
  ["analyticsExperimentsVariantsPropose", "analytics.experiments.variants.propose"],
  ["analyticsExperimentsVariantsReject", "analytics.experiments.variants.reject"],
  ["analyticsExperimentsWinnersPublish", "analytics.experiments.winners.publish"],
  ["analyticsFlagsCreate", "analytics.flags.create"],
  ["analyticsFlagsDelete", "analytics.flags.delete"],
  ["analyticsFlagsGet", "analytics.flags.get"],
  ["analyticsFlagsList", "analytics.flags.list"],
  ["analyticsFlagsPropose", "analytics.flags.propose"],
  ["analyticsFlagsResultsGet", "analytics.flags.results.get"],
  ["analyticsFlagsRetirementGet", "analytics.flags.retirement.get"],
  ["analyticsFlagsUpdate", "analytics.flags.update"],
  ["analyticsFunnelBottleneckGet", "analytics.funnel.bottleneck.get"],
  ["analyticsFunnelClientsList", "analytics.funnel.clients.list"],
  ["analyticsFunnelGet", "analytics.funnel.get"],
  ["analyticsGoalsCreate", "analytics.goals.create"],
  ["analyticsGoalsDelete", "analytics.goals.delete"],
  ["analyticsGoalsList", "analytics.goals.list"],
  ["analyticsGrowthLoopGet", "analytics.growthLoop.get"],
  ["analyticsGrowthLoopUpdate", "analytics.growthLoop.update"],
  ["analyticsHeatmapsGet", "analytics.heatmaps.get"],
  ["analyticsHeatmapsSnapshotGet", "analytics.heatmaps.snapshot.get"],
  ["analyticsInsightsAlertsCreate", "analytics.insights.alerts.create"],
  ["analyticsInsightsAlertsDelete", "analytics.insights.alerts.delete"],
  ["analyticsInsightsAlertsList", "analytics.insights.alerts.list"],
  ["analyticsInsightsAlertsUpdate", "analytics.insights.alerts.update"],
  ["analyticsInsightsCreate", "analytics.insights.create"],
  ["analyticsInsightsDelete", "analytics.insights.delete"],
  ["analyticsInsightsGet", "analytics.insights.get"],
  ["analyticsInsightsList", "analytics.insights.list"],
  ["analyticsInsightsRun", "analytics.insights.run"],
  ["analyticsInsightsSubscriptionsCreate", "analytics.insights.subscriptions.create"],
  ["analyticsInsightsSubscriptionsDelete", "analytics.insights.subscriptions.delete"],
  ["analyticsInsightsSubscriptionsList", "analytics.insights.subscriptions.list"],
  ["analyticsInsightsSubscriptionsUpdate", "analytics.insights.subscriptions.update"],
  ["analyticsInsightsUpdate", "analytics.insights.update"],
  ["analyticsMetricResultsGet", "analytics.metricResults.get"],
  ["analyticsNotFoundList", "analytics.notFound.list"],
  ["analyticsPathsGet", "analytics.paths.get"],
  ["analyticsPropertiesCreate", "analytics.properties.create"],
  ["analyticsPropertiesDelete", "analytics.properties.delete"],
  ["analyticsPropertiesGet", "analytics.properties.get"],
  ["analyticsPropertiesKeysRotate", "analytics.properties.keys.rotate"],
  ["analyticsPropertiesList", "analytics.properties.list"],
  ["analyticsPropertiesUpdate", "analytics.properties.update"],
  ["analyticsRealtimeGet", "analytics.realtime.get"],
  ["analyticsRecordingsDelete", "analytics.recordings.delete"],
  ["analyticsRecordingsGet", "analytics.recordings.get"],
  ["analyticsRecordingsGoalsList", "analytics.recordings.goals.list"],
  ["analyticsRecordingsList", "analytics.recordings.list"],
  ["analyticsReportCsvExportsGet", "analytics.reportCsvExports.get"],
  ["analyticsReportResultsGet", "analytics.reportResults.get"],
  ["analyticsReportsCreate", "analytics.reports.create"],
  ["analyticsReportsDelete", "analytics.reports.delete"],
  ["analyticsReportsGet", "analytics.reports.get"],
  ["analyticsReportsList", "analytics.reports.list"],
  ["analyticsReportsScheduleDelete", "analytics.reports.schedule.delete"],
  ["analyticsReportsScheduleGet", "analytics.reports.schedule.get"],
  ["analyticsReportsSchedulePause", "analytics.reports.schedule.pause"],
  ["analyticsReportsScheduleResume", "analytics.reports.schedule.resume"],
  ["analyticsReportsScheduleUpdate", "analytics.reports.schedule.update"],
  ["analyticsReportsUpdate", "analytics.reports.update"],
  ["analyticsRetentionGet", "analytics.retention.get"],
  ["analyticsSearchConsoleLandingPagesList", "analytics.searchConsole.landingPages.list"],
  ["analyticsSearchConsoleSummaryGet", "analytics.searchConsole.summary.get"],
  ["analyticsSegmentsCreate", "analytics.segments.create"],
  ["analyticsSegmentsDelete", "analytics.segments.delete"],
  ["analyticsSegmentsList", "analytics.segments.list"],
  ["analyticsSegmentsUpdate", "analytics.segments.update"],
  ["analyticsServerEventsCreate", "analytics.serverEvents.create"],
  ["analyticsTrafficConversionStepsGet", "analytics.traffic.conversionSteps.get"],
  ["analyticsTrafficOverviewGet", "analytics.traffic.overview.get"],
  ["analyticsUsageGet", "analytics.usage.get"],
  ["analyticsVideosByPageGet", "analytics.videos.byPage.get"],
  ["analyticsVideosRetentionGet", "analytics.videos.retention.get"],
  ["analyticsVideosSummaryGet", "analytics.videos.summary.get"],
  ["analyticsWebVitalsAlertsCreate", "analytics.webVitals.alerts.create"],
  ["analyticsWebVitalsAlertsDelete", "analytics.webVitals.alerts.delete"],
  ["analyticsWebVitalsAlertsList", "analytics.webVitals.alerts.list"],
  ["analyticsWebVitalsAlertsUpdate", "analytics.webVitals.alerts.update"],
  ["analyticsWebVitalsGet", "analytics.webVitals.get"],
];

export function createAnalyticsModuleClient(invoker: OperationInvoker): AnalyticsModuleClient {
  return {
    acquisitionBreakdownGet(input = {}, options) {
      return invoker.invokeOperation("analytics.acquisition.breakdown.get", input, options) as Promise<AnalyticsContractMap["analytics.acquisition.breakdown.get"]['output']>;
    },
    acquisitionSummaryGet(input = {}, options) {
      return invoker.invokeOperation("analytics.acquisition.summary.get", input, options) as Promise<AnalyticsContractMap["analytics.acquisition.summary.get"]['output']>;
    },
    benchmarksGet(input = {}, options) {
      return invoker.invokeOperation("analytics.benchmarks.get", input, options) as Promise<AnalyticsContractMap["analytics.benchmarks.get"]['output']>;
    },
    capabilitiesGet(input = {}, options) {
      return invoker.invokeOperation("analytics.capabilities.get", input, options) as Promise<AnalyticsContractMap["analytics.capabilities.get"]['output']>;
    },
    cohortsClientsList(input, options) {
      return invoker.invokeOperation("analytics.cohorts.clients.list", input, options) as Promise<AnalyticsContractMap["analytics.cohorts.clients.list"]['output']>;
    },
    cohortsGet(input, options) {
      return invoker.invokeOperation("analytics.cohorts.get", input, options) as Promise<AnalyticsContractMap["analytics.cohorts.get"]['output']>;
    },
    crawlersList(input, options) {
      return invoker.invokeOperation("analytics.crawlers.list", input, options) as Promise<AnalyticsContractMap["analytics.crawlers.list"]['output']>;
    },
    crmInfluencedRevenueGet(input = {}, options) {
      return invoker.invokeOperation("analytics.crm.influencedRevenue.get", input, options) as Promise<AnalyticsContractMap["analytics.crm.influencedRevenue.get"]['output']>;
    },
    crmInfluencedRevenuePaymentsList(input, options) {
      return invoker.invokeOperation("analytics.crm.influencedRevenue.payments.list", input, options) as Promise<AnalyticsContractMap["analytics.crm.influencedRevenue.payments.list"]['output']>;
    },
    crmUserActivityGet(input = {}, options) {
      return invoker.invokeOperation("analytics.crm.userActivity.get", input, options) as Promise<AnalyticsContractMap["analytics.crm.userActivity.get"]['output']>;
    },
    dashboardsCreate(input, options) {
      return invoker.invokeOperation("analytics.dashboards.create", input, options) as Promise<AnalyticsContractMap["analytics.dashboards.create"]['output']>;
    },
    dashboardsDelete(input, options) {
      return invoker.invokeOperation("analytics.dashboards.delete", input, options) as Promise<AnalyticsContractMap["analytics.dashboards.delete"]['output']>;
    },
    dashboardsGet(input, options) {
      return invoker.invokeOperation("analytics.dashboards.get", input, options) as Promise<AnalyticsContractMap["analytics.dashboards.get"]['output']>;
    },
    dashboardsList(input, options) {
      return invoker.invokeOperation("analytics.dashboards.list", input, options) as Promise<AnalyticsContractMap["analytics.dashboards.list"]['output']>;
    },
    dashboardsUpdate(input, options) {
      return invoker.invokeOperation("analytics.dashboards.update", input, options) as Promise<AnalyticsContractMap["analytics.dashboards.update"]['output']>;
    },
    dataDelete(input, options) {
      return invoker.invokeOperation("analytics.data.delete", input, options) as Promise<AnalyticsContractMap["analytics.data.delete"]['output']>;
    },
    dataExport(input = {}, options) {
      return invoker.invokeOperation("analytics.data.export", input, options) as Promise<AnalyticsContractMap["analytics.data.export"]['output']>;
    },
    deploymentsList(input, options) {
      return invoker.invokeOperation("analytics.deployments.list", input, options) as Promise<AnalyticsContractMap["analytics.deployments.list"]['output']>;
    },
    eventsDefinitionsList(input, options) {
      return invoker.invokeOperation("analytics.events.definitions.list", input, options) as Promise<AnalyticsContractMap["analytics.events.definitions.list"]['output']>;
    },
    eventsList(input, options) {
      return invoker.invokeOperation("analytics.events.list", input, options) as Promise<AnalyticsContractMap["analytics.events.list"]['output']>;
    },
    eventsTrendsGet(input, options) {
      return invoker.invokeOperation("analytics.events.trends.get", input, options) as Promise<AnalyticsContractMap["analytics.events.trends.get"]['output']>;
    },
    experimentsAllocationUpdate(input, options) {
      return invoker.invokeOperation("analytics.experiments.allocation.update", input, options) as Promise<AnalyticsContractMap["analytics.experiments.allocation.update"]['output']>;
    },
    experimentsComplete(input, options) {
      return invoker.invokeOperation("analytics.experiments.complete", input, options) as Promise<AnalyticsContractMap["analytics.experiments.complete"]['output']>;
    },
    experimentsCreate(input, options) {
      return invoker.invokeOperation("analytics.experiments.create", input, options) as Promise<AnalyticsContractMap["analytics.experiments.create"]['output']>;
    },
    experimentsGet(input, options) {
      return invoker.invokeOperation("analytics.experiments.get", input, options) as Promise<AnalyticsContractMap["analytics.experiments.get"]['output']>;
    },
    experimentsLedgerList(input = {}, options) {
      return invoker.invokeOperation("analytics.experiments.ledger.list", input, options) as Promise<AnalyticsContractMap["analytics.experiments.ledger.list"]['output']>;
    },
    experimentsList(input = {}, options) {
      return invoker.invokeOperation("analytics.experiments.list", input, options) as Promise<AnalyticsContractMap["analytics.experiments.list"]['output']>;
    },
    experimentsResultsGet(input, options) {
      return invoker.invokeOperation("analytics.experiments.results.get", input, options) as Promise<AnalyticsContractMap["analytics.experiments.results.get"]['output']>;
    },
    experimentsStart(input, options) {
      return invoker.invokeOperation("analytics.experiments.start", input, options) as Promise<AnalyticsContractMap["analytics.experiments.start"]['output']>;
    },
    experimentsStop(input, options) {
      return invoker.invokeOperation("analytics.experiments.stop", input, options) as Promise<AnalyticsContractMap["analytics.experiments.stop"]['output']>;
    },
    experimentsUpdate(input, options) {
      return invoker.invokeOperation("analytics.experiments.update", input, options) as Promise<AnalyticsContractMap["analytics.experiments.update"]['output']>;
    },
    experimentsVariantsApprove(input, options) {
      return invoker.invokeOperation("analytics.experiments.variants.approve", input, options) as Promise<AnalyticsContractMap["analytics.experiments.variants.approve"]['output']>;
    },
    experimentsVariantsPropose(input, options) {
      return invoker.invokeOperation("analytics.experiments.variants.propose", input, options) as Promise<AnalyticsContractMap["analytics.experiments.variants.propose"]['output']>;
    },
    experimentsVariantsReject(input, options) {
      return invoker.invokeOperation("analytics.experiments.variants.reject", input, options) as Promise<AnalyticsContractMap["analytics.experiments.variants.reject"]['output']>;
    },
    experimentsWinnersPublish(input, options) {
      return invoker.invokeOperation("analytics.experiments.winners.publish", input, options) as Promise<AnalyticsContractMap["analytics.experiments.winners.publish"]['output']>;
    },
    flagsCreate(input, options) {
      return invoker.invokeOperation("analytics.flags.create", input, options) as Promise<AnalyticsContractMap["analytics.flags.create"]['output']>;
    },
    flagsDelete(input, options) {
      return invoker.invokeOperation("analytics.flags.delete", input, options) as Promise<AnalyticsContractMap["analytics.flags.delete"]['output']>;
    },
    flagsGet(input, options) {
      return invoker.invokeOperation("analytics.flags.get", input, options) as Promise<AnalyticsContractMap["analytics.flags.get"]['output']>;
    },
    flagsList(input, options) {
      return invoker.invokeOperation("analytics.flags.list", input, options) as Promise<AnalyticsContractMap["analytics.flags.list"]['output']>;
    },
    flagsPropose(input, options) {
      return invoker.invokeOperation("analytics.flags.propose", input, options) as Promise<AnalyticsContractMap["analytics.flags.propose"]['output']>;
    },
    flagsResultsGet(input, options) {
      return invoker.invokeOperation("analytics.flags.results.get", input, options) as Promise<AnalyticsContractMap["analytics.flags.results.get"]['output']>;
    },
    flagsRetirementGet(input, options) {
      return invoker.invokeOperation("analytics.flags.retirement.get", input, options) as Promise<AnalyticsContractMap["analytics.flags.retirement.get"]['output']>;
    },
    flagsUpdate(input, options) {
      return invoker.invokeOperation("analytics.flags.update", input, options) as Promise<AnalyticsContractMap["analytics.flags.update"]['output']>;
    },
    funnelBottleneckGet(input = {}, options) {
      return invoker.invokeOperation("analytics.funnel.bottleneck.get", input, options) as Promise<AnalyticsContractMap["analytics.funnel.bottleneck.get"]['output']>;
    },
    funnelClientsList(input, options) {
      return invoker.invokeOperation("analytics.funnel.clients.list", input, options) as Promise<AnalyticsContractMap["analytics.funnel.clients.list"]['output']>;
    },
    funnelGet(input, options) {
      return invoker.invokeOperation("analytics.funnel.get", input, options) as Promise<AnalyticsContractMap["analytics.funnel.get"]['output']>;
    },
    goalsCreate(input, options) {
      return invoker.invokeOperation("analytics.goals.create", input, options) as Promise<AnalyticsContractMap["analytics.goals.create"]['output']>;
    },
    goalsDelete(input, options) {
      return invoker.invokeOperation("analytics.goals.delete", input, options) as Promise<AnalyticsContractMap["analytics.goals.delete"]['output']>;
    },
    goalsList(input, options) {
      return invoker.invokeOperation("analytics.goals.list", input, options) as Promise<AnalyticsContractMap["analytics.goals.list"]['output']>;
    },
    growthLoopGet(input = {}, options) {
      return invoker.invokeOperation("analytics.growthLoop.get", input, options) as Promise<AnalyticsContractMap["analytics.growthLoop.get"]['output']>;
    },
    growthLoopUpdate(input, options) {
      return invoker.invokeOperation("analytics.growthLoop.update", input, options) as Promise<AnalyticsContractMap["analytics.growthLoop.update"]['output']>;
    },
    heatmapsGet(input, options) {
      return invoker.invokeOperation("analytics.heatmaps.get", input, options) as Promise<AnalyticsContractMap["analytics.heatmaps.get"]['output']>;
    },
    heatmapsSnapshotGet(input, options) {
      return invoker.invokeOperation("analytics.heatmaps.snapshot.get", input, options) as Promise<AnalyticsContractMap["analytics.heatmaps.snapshot.get"]['output']>;
    },
    insightsAlertsCreate(input, options) {
      return invoker.invokeOperation("analytics.insights.alerts.create", input, options) as Promise<AnalyticsContractMap["analytics.insights.alerts.create"]['output']>;
    },
    insightsAlertsDelete(input, options) {
      return invoker.invokeOperation("analytics.insights.alerts.delete", input, options) as Promise<AnalyticsContractMap["analytics.insights.alerts.delete"]['output']>;
    },
    insightsAlertsList(input = {}, options) {
      return invoker.invokeOperation("analytics.insights.alerts.list", input, options) as Promise<AnalyticsContractMap["analytics.insights.alerts.list"]['output']>;
    },
    insightsAlertsUpdate(input, options) {
      return invoker.invokeOperation("analytics.insights.alerts.update", input, options) as Promise<AnalyticsContractMap["analytics.insights.alerts.update"]['output']>;
    },
    insightsCreate(input, options) {
      return invoker.invokeOperation("analytics.insights.create", input, options) as Promise<AnalyticsContractMap["analytics.insights.create"]['output']>;
    },
    insightsDelete(input, options) {
      return invoker.invokeOperation("analytics.insights.delete", input, options) as Promise<AnalyticsContractMap["analytics.insights.delete"]['output']>;
    },
    insightsGet(input, options) {
      return invoker.invokeOperation("analytics.insights.get", input, options) as Promise<AnalyticsContractMap["analytics.insights.get"]['output']>;
    },
    insightsList(input, options) {
      return invoker.invokeOperation("analytics.insights.list", input, options) as Promise<AnalyticsContractMap["analytics.insights.list"]['output']>;
    },
    insightsRun(input, options) {
      return invoker.invokeOperation("analytics.insights.run", input, options) as Promise<AnalyticsContractMap["analytics.insights.run"]['output']>;
    },
    insightsSubscriptionsCreate(input, options) {
      return invoker.invokeOperation("analytics.insights.subscriptions.create", input, options) as Promise<AnalyticsContractMap["analytics.insights.subscriptions.create"]['output']>;
    },
    insightsSubscriptionsDelete(input, options) {
      return invoker.invokeOperation("analytics.insights.subscriptions.delete", input, options) as Promise<AnalyticsContractMap["analytics.insights.subscriptions.delete"]['output']>;
    },
    insightsSubscriptionsList(input = {}, options) {
      return invoker.invokeOperation("analytics.insights.subscriptions.list", input, options) as Promise<AnalyticsContractMap["analytics.insights.subscriptions.list"]['output']>;
    },
    insightsSubscriptionsUpdate(input, options) {
      return invoker.invokeOperation("analytics.insights.subscriptions.update", input, options) as Promise<AnalyticsContractMap["analytics.insights.subscriptions.update"]['output']>;
    },
    insightsUpdate(input, options) {
      return invoker.invokeOperation("analytics.insights.update", input, options) as Promise<AnalyticsContractMap["analytics.insights.update"]['output']>;
    },
    metricResultsGet(input, options) {
      return invoker.invokeOperation("analytics.metricResults.get", input, options) as Promise<AnalyticsContractMap["analytics.metricResults.get"]['output']>;
    },
    notFoundList(input, options) {
      return invoker.invokeOperation("analytics.notFound.list", input, options) as Promise<AnalyticsContractMap["analytics.notFound.list"]['output']>;
    },
    pathsGet(input, options) {
      return invoker.invokeOperation("analytics.paths.get", input, options) as Promise<AnalyticsContractMap["analytics.paths.get"]['output']>;
    },
    propertiesCreate(input, options) {
      return invoker.invokeOperation("analytics.properties.create", input, options) as Promise<AnalyticsContractMap["analytics.properties.create"]['output']>;
    },
    propertiesDelete(input, options) {
      return invoker.invokeOperation("analytics.properties.delete", input, options) as Promise<AnalyticsContractMap["analytics.properties.delete"]['output']>;
    },
    propertiesGet(input, options) {
      return invoker.invokeOperation("analytics.properties.get", input, options) as Promise<AnalyticsContractMap["analytics.properties.get"]['output']>;
    },
    propertiesKeysRotate(input, options) {
      return invoker.invokeOperation("analytics.properties.keys.rotate", input, options) as Promise<AnalyticsContractMap["analytics.properties.keys.rotate"]['output']>;
    },
    propertiesList(input = {}, options) {
      return invoker.invokeOperation("analytics.properties.list", input, options) as Promise<AnalyticsContractMap["analytics.properties.list"]['output']>;
    },
    propertiesUpdate(input, options) {
      return invoker.invokeOperation("analytics.properties.update", input, options) as Promise<AnalyticsContractMap["analytics.properties.update"]['output']>;
    },
    realtimeGet(input, options) {
      return invoker.invokeOperation("analytics.realtime.get", input, options) as Promise<AnalyticsContractMap["analytics.realtime.get"]['output']>;
    },
    recordingsDelete(input, options) {
      return invoker.invokeOperation("analytics.recordings.delete", input, options) as Promise<AnalyticsContractMap["analytics.recordings.delete"]['output']>;
    },
    recordingsGet(input, options) {
      return invoker.invokeOperation("analytics.recordings.get", input, options) as Promise<AnalyticsContractMap["analytics.recordings.get"]['output']>;
    },
    recordingsGoalsList(input, options) {
      return invoker.invokeOperation("analytics.recordings.goals.list", input, options) as Promise<AnalyticsContractMap["analytics.recordings.goals.list"]['output']>;
    },
    recordingsList(input, options) {
      return invoker.invokeOperation("analytics.recordings.list", input, options) as Promise<AnalyticsContractMap["analytics.recordings.list"]['output']>;
    },
    reportCsvExportsGet(input, options) {
      return invoker.invokeOperation("analytics.reportCsvExports.get", input, options) as Promise<AnalyticsContractMap["analytics.reportCsvExports.get"]['output']>;
    },
    reportResultsGet(input, options) {
      return invoker.invokeOperation("analytics.reportResults.get", input, options) as Promise<AnalyticsContractMap["analytics.reportResults.get"]['output']>;
    },
    reportsCreate(input, options) {
      return invoker.invokeOperation("analytics.reports.create", input, options) as Promise<AnalyticsContractMap["analytics.reports.create"]['output']>;
    },
    reportsDelete(input, options) {
      return invoker.invokeOperation("analytics.reports.delete", input, options) as Promise<AnalyticsContractMap["analytics.reports.delete"]['output']>;
    },
    reportsGet(input, options) {
      return invoker.invokeOperation("analytics.reports.get", input, options) as Promise<AnalyticsContractMap["analytics.reports.get"]['output']>;
    },
    reportsList(input = {}, options) {
      return invoker.invokeOperation("analytics.reports.list", input, options) as Promise<AnalyticsContractMap["analytics.reports.list"]['output']>;
    },
    reportsScheduleDelete(input, options) {
      return invoker.invokeOperation("analytics.reports.schedule.delete", input, options) as Promise<AnalyticsContractMap["analytics.reports.schedule.delete"]['output']>;
    },
    reportsScheduleGet(input, options) {
      return invoker.invokeOperation("analytics.reports.schedule.get", input, options) as Promise<AnalyticsContractMap["analytics.reports.schedule.get"]['output']>;
    },
    reportsSchedulePause(input, options) {
      return invoker.invokeOperation("analytics.reports.schedule.pause", input, options) as Promise<AnalyticsContractMap["analytics.reports.schedule.pause"]['output']>;
    },
    reportsScheduleResume(input, options) {
      return invoker.invokeOperation("analytics.reports.schedule.resume", input, options) as Promise<AnalyticsContractMap["analytics.reports.schedule.resume"]['output']>;
    },
    reportsScheduleUpdate(input, options) {
      return invoker.invokeOperation("analytics.reports.schedule.update", input, options) as Promise<AnalyticsContractMap["analytics.reports.schedule.update"]['output']>;
    },
    reportsUpdate(input, options) {
      return invoker.invokeOperation("analytics.reports.update", input, options) as Promise<AnalyticsContractMap["analytics.reports.update"]['output']>;
    },
    retentionGet(input, options) {
      return invoker.invokeOperation("analytics.retention.get", input, options) as Promise<AnalyticsContractMap["analytics.retention.get"]['output']>;
    },
    searchConsoleLandingPagesList(input, options) {
      return invoker.invokeOperation("analytics.searchConsole.landingPages.list", input, options) as Promise<AnalyticsContractMap["analytics.searchConsole.landingPages.list"]['output']>;
    },
    searchConsoleSummaryGet(input, options) {
      return invoker.invokeOperation("analytics.searchConsole.summary.get", input, options) as Promise<AnalyticsContractMap["analytics.searchConsole.summary.get"]['output']>;
    },
    segmentsCreate(input, options) {
      return invoker.invokeOperation("analytics.segments.create", input, options) as Promise<AnalyticsContractMap["analytics.segments.create"]['output']>;
    },
    segmentsDelete(input, options) {
      return invoker.invokeOperation("analytics.segments.delete", input, options) as Promise<AnalyticsContractMap["analytics.segments.delete"]['output']>;
    },
    segmentsList(input, options) {
      return invoker.invokeOperation("analytics.segments.list", input, options) as Promise<AnalyticsContractMap["analytics.segments.list"]['output']>;
    },
    segmentsUpdate(input, options) {
      return invoker.invokeOperation("analytics.segments.update", input, options) as Promise<AnalyticsContractMap["analytics.segments.update"]['output']>;
    },
    serverEventsCreate(input, options) {
      return invoker.invokeOperation("analytics.serverEvents.create", input, options) as Promise<AnalyticsContractMap["analytics.serverEvents.create"]['output']>;
    },
    trafficConversionStepsGet(input, options) {
      return invoker.invokeOperation("analytics.traffic.conversionSteps.get", input, options) as Promise<AnalyticsContractMap["analytics.traffic.conversionSteps.get"]['output']>;
    },
    trafficOverviewGet(input, options) {
      return invoker.invokeOperation("analytics.traffic.overview.get", input, options) as Promise<AnalyticsContractMap["analytics.traffic.overview.get"]['output']>;
    },
    usageGet(input, options) {
      return invoker.invokeOperation("analytics.usage.get", input, options) as Promise<AnalyticsContractMap["analytics.usage.get"]['output']>;
    },
    videosByPageGet(input, options) {
      return invoker.invokeOperation("analytics.videos.byPage.get", input, options) as Promise<AnalyticsContractMap["analytics.videos.byPage.get"]['output']>;
    },
    videosRetentionGet(input, options) {
      return invoker.invokeOperation("analytics.videos.retention.get", input, options) as Promise<AnalyticsContractMap["analytics.videos.retention.get"]['output']>;
    },
    videosSummaryGet(input, options) {
      return invoker.invokeOperation("analytics.videos.summary.get", input, options) as Promise<AnalyticsContractMap["analytics.videos.summary.get"]['output']>;
    },
    webVitalsAlertsCreate(input, options) {
      return invoker.invokeOperation("analytics.webVitals.alerts.create", input, options) as Promise<AnalyticsContractMap["analytics.webVitals.alerts.create"]['output']>;
    },
    webVitalsAlertsDelete(input, options) {
      return invoker.invokeOperation("analytics.webVitals.alerts.delete", input, options) as Promise<AnalyticsContractMap["analytics.webVitals.alerts.delete"]['output']>;
    },
    webVitalsAlertsList(input = {}, options) {
      return invoker.invokeOperation("analytics.webVitals.alerts.list", input, options) as Promise<AnalyticsContractMap["analytics.webVitals.alerts.list"]['output']>;
    },
    webVitalsAlertsUpdate(input, options) {
      return invoker.invokeOperation("analytics.webVitals.alerts.update", input, options) as Promise<AnalyticsContractMap["analytics.webVitals.alerts.update"]['output']>;
    },
    webVitalsGet(input, options) {
      return invoker.invokeOperation("analytics.webVitals.get", input, options) as Promise<AnalyticsContractMap["analytics.webVitals.get"]['output']>;
    },
  };
}
