import type { ApiAccountId, ApiClientId, ApiJsonValue, ApiUserId } from './client-core.js';
export type StandardApiErrorCode = "NOT_FOUND" | "RATE_LIMIT" | "IDEMPOTENCY_CONFLICT" | "IDEMPOTENCY_IN_PROGRESS" | "UPGRADE_REQUIRED" | "SUBSCRIPTION_INACTIVE" | "MOBILE_APP_UPDATE_REQUIRED" | "WORKSPACE_NOT_PROVISIONED" | "INTERNAL_ERROR" | "AUTH_ERROR" | "FORBIDDEN" | "VALIDATION_ERROR";
/** The public error envelope every operation returns; `Code` is the operation's declared error codes. */
export type ApiOperationError<Code extends string> = {
    category: ("INVALID_ARGUMENT") | ("UNAUTHENTICATED") | ("PERMISSION_DENIED") | ("NOT_FOUND") | ("ALREADY_EXISTS") | ("ABORTED") | ("FAILED_PRECONDITION") | ("RESOURCE_EXHAUSTED") | ("UNAVAILABLE") | ("INTERNAL");
    code: Code;
    message: string;
    reason?: string | undefined;
    retryable?: boolean | undefined;
    recovery: ({
        operation: string;
        args?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined;
        requiredFields?: Array<string> | undefined;
    }) | (null);
    nextAction?: {
        kind: ("authenticate") | ("reauthorize") | ("retry") | ("approve") | ("discover");
        instruction: string;
        resourceMetadataPath?: string | undefined;
        settingsPath?: string | undefined;
        documentationPath?: string | undefined;
        requiredScopes?: Array<string> | undefined;
        retryAfterSeconds?: number | undefined;
        idempotency?: ("same_key") | ("new_key") | ("add_header") | undefined;
    } | undefined;
    details: ({
        fieldViolations?: Array<{
            field: string;
            code: string;
            description: string;
            reason?: string | undefined;
            correction?: string | undefined;
            expected?: string | undefined;
            validFields?: Array<string> | undefined;
            allowedValues?: Array<(string) | (number) | (boolean) | (null)> | undefined;
            optionalSuggestion?: string | undefined;
            example?: string | undefined;
        }> | undefined;
    }) & (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>);
    requestId: string;
};
export type AccountApiTokensListOutputItems = {
    id: string;
    label: string;
    tokenPrefix: string;
    scopes: Array<string>;
    grantedScopes: Array<string>;
    allowedDomains: Array<string>;
    allowedFormIds: Array<string>;
    enabled: boolean;
    readOnly: boolean;
    rateLimited: boolean;
    createdBy: (string) | (null);
    origin: {
        kind: ("session") | ("api_token") | ("oauth_grant");
        credentialId: (string) | (null);
        credentialLabel: (string) | (null);
    };
    createdAt: string;
    expiresAt: (string) | (null);
    revokedAt: (string) | (null);
    lastUsedAt: (string) | (null);
    stale: boolean;
};
export type AccountCompanyGetOutputCompany = {
    id: string;
    firstName: (string) | (null);
    lastName: (string) | (null);
    companyName: (string) | (null);
    brandName: (string) | (null);
    address: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    companyMail: (string) | (null);
    bookkeepingMail: (string) | (null);
    phone: (string) | (null);
    website: (string) | (null);
    imprintUrl: (string) | (null);
    dataPrivacyUrl: (string) | (null);
    termsOfServiceUrl: (string) | (null);
    noInvoice: (boolean) | (null);
    thankYouPage: (boolean) | (null);
    thankYouPageUrl: (string) | (null);
    logoStorageId: (string) | (null);
    circleLogoStorageId: (string) | (null);
    darkLogoStorageId: (string) | (null);
    imageUrl: (string) | (null);
    legalForm: (string) | (null);
    commercialRegisterNumber: (string) | (null);
    districtCourt: (string) | (null);
    industry: (("it") | ("finance") | ("healthcare") | ("education") | ("manufacturing") | ("retail") | ("automotive") | ("energy") | ("construction") | ("media") | ("logistics") | ("agriculture") | ("tourism") | ("consulting") | ("coaching") | ("realestate") | ("other")) | (null);
    niche: (("business_coach") | ("life_coach") | ("health_fitness_coach") | ("career_coach") | ("relationship_coach") | ("other")) | (null);
    legalRepresentatives: Array<({
        name: (string) | (null);
        type: (string) | (null);
    }) & (Record<string, ApiJsonValue>)>;
    legalFormCategory: (("kapitalgesellschaft") | ("personengesellschaft") | ("einzelunternehmen") | ("sonstige")) | (null);
    workspaceIconBgColor: (string) | (null);
    primaryColor: (string) | (null);
    accentColor: (string) | (null);
    workspaceIconPath: (string) | (null);
    shortDescription: (string) | (null);
    socialLinks: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>;
    portalImageStorageId: (string) | (null);
    createdAt: string;
    updatedAt: string;
    taxId: (string) | (null);
    ustId: (string) | (null);
    bankName: (string) | (null);
    iban: (string) | (null);
    bic: (string) | (null);
};
export type AccountGetOutputAccount = {
    id: ApiAccountId;
    ownerUserId: (string) | (null);
    ownerEmail: string;
    pricingPlanId: string;
    subscriptionStatus: ("active") | ("inactive") | ("trialing") | ("past_due") | ("canceled") | ("incomplete") | ("incomplete_expired") | ("unpaid") | ("paused");
    pendingPricingPlanId: (string) | (null);
    pendingPricingPlanChangeDate: (string) | (null);
    onboardingCompleted: boolean;
    phoneVerified: boolean;
    timezone: string;
    language: ("de") | ("en");
    countryCode: (string) | (null);
    defaultCurrency: ("EUR") | ("USD");
    contractSignatureMode: ("consent") | ("typed") | ("drawn");
    deletionPlannedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type ActivitiesCreateOutput = {
    id: string;
    clientId: (ApiClientId) | (null);
    dealId: (string) | (null);
    userId: (string) | (null);
    type: ("call") | ("chatbot") | ("chatbot_conversation") | ("client") | ("client_field_update") | ("client_note") | ("client_note_created") | ("contract") | ("document") | ("email") | ("error") | ("file") | ("folder") | ("follow_up") | ("form") | ("form_entry") | ("form_submission") | ("integration") | ("invoice") | ("legacy") | ("meeting") | ("mention") | ("note") | ("other") | ("payment") | ("paywise_claim") | ("phone_call") | ("product_purchased") | ("reminder") | ("sms") | ("status") | ("system") | ("task") | ("warning") | ("whatsapp") | ("deal") | ("whatsapp_call");
    title: string;
    description: (string) | (null);
    trigger: ("unknown") | ("contracts.paymentWarningSends.create") | ("contract_sent") | ("contracts.paymentLinkSends.create") | ("contracts.public.requestSigningOtp") | ("contracts.public.sign") | ("downstream_conversions.retry") | ("invoice_created") | ("meetings.create") | ("offer_sent") | ("payments.reconcile") | ("communications.portalLinks.send") | ("activities.create") | ("settings.team.invite");
    event: ("unknown") | ("block") | ("bounced") | ("attended") | ("call_answered") | ("call_completed") | ("call_declined") | ("call_failed") | ("call_forwarded") | ("call_no_answer") | ("call_started") | ("cancelled") | ("client_status_changed") | ("clicked") | ("complete") | ("create") | ("delete") | ("delivered") | ("failed") | ("form_submission") | ("incoming_call") | ("invoice_overdue") | ("meeting_reminder") | ("missed_call") | ("opened") | ("outgoing_call") | ("paid") | ("payment_completed") | ("payment_failed") | ("payment_received") | ("payment_successful") | ("plan_completed") | ("plan_created") | ("plan_revised") | ("purchased") | ("received") | ("restore") | ("sent") | ("signed") | ("submit") | ("transfer") | ("update") | ("upload") | ("viewed") | ("deal_created") | ("deal_updated") | ("deal_stage_changed") | ("deal_won") | ("deal_lost") | ("deal_reopened") | ("deal_owner_changed") | ("deal_archived") | ("whatsapp_call_permission_requested") | ("whatsapp_call_permission_replied") | ("whatsapp_call_recording_available");
    emailId: (string) | (null);
    phoneCallId: (string) | (null);
    fileId: (string) | (null);
    followUpId: (string) | (null);
    clientNoteId: (string) | (null);
    contractId: (string) | (null);
    meetingId: (string) | (null);
    paymentId: (string) | (null);
    debtCollectionClaimId: (string) | (null);
    statusFrom: (("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked")) | (null);
    statusTo: (("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked")) | (null);
    formEntryId: (string) | (null);
    formId: (string) | (null);
    actorType: (string) | (null);
    chatbotId: (string) | (null);
    chatbotConversationId: (string) | (null);
    bodyPreview: (string) | (null);
    occurredAt: string;
    createdAt: string;
    manualTouchpoint: ({
        channel: ("whatsapp") | ("sms") | ("phone") | ("email") | ("in_person") | ("other");
    }) | (null);
    dealDetails: (ActivitiesCreateOutputDealDetails) | (null);
    integrationEvent: ({
        sourceKind: ("oauth_client") | ("api_token");
        sourceName: (string) | (null);
        eventType: (string) | (null);
        externalId: (string) | (null);
        url: (string) | (null);
        thumbnailUrl: (string) | (null);
    }) | (null);
};
export type ActivitiesCreateOutputDealDetails = {
    dealId: (string) | (null);
    dealTitle: (string) | (null);
    pipelineId: (string) | (null);
    stageId: (string) | (null);
    status: (string) | (null);
    previousStatus: (string) | (null);
    fromStageName: (string) | (null);
    toStageName: (string) | (null);
    lostReasonCode: (string) | (null);
    lostReasonText: (string) | (null);
    fromOwnerUserId: (string) | (null);
    toOwnerUserId: (string) | (null);
    changes: Array<string>;
};
export type ActivitiesEntriesListInput = {
    include?: Array<("description") | ("bodyPreview") | ("dealDetails") | ("manualTouchpoint") | ("emailId") | ("phoneCallId") | ("fileId") | ("followUpId") | ("clientNoteId") | ("contractId") | ("meetingId") | ("paymentId") | ("debtCollectionClaimId") | ("formEntryId") | ("formId") | ("chatbotId") | ("chatbotConversationId") | ("integrationEvent") | ("actorType") | ("userId") | ("statusFrom") | ("statusTo")> | undefined;
    clientId?: string | undefined;
    dealId?: string | undefined;
    types?: Array<("call") | ("chatbot") | ("chatbot_conversation") | ("client") | ("client_field_update") | ("client_note") | ("client_note_created") | ("contract") | ("document") | ("email") | ("error") | ("file") | ("folder") | ("follow_up") | ("form") | ("form_entry") | ("form_submission") | ("integration") | ("invoice") | ("legacy") | ("meeting") | ("mention") | ("note") | ("other") | ("payment") | ("paywise_claim") | ("phone_call") | ("product_purchased") | ("reminder") | ("sms") | ("status") | ("system") | ("task") | ("warning") | ("whatsapp") | ("deal") | ("whatsapp_call")> | undefined;
    cursor?: string | undefined;
    limit?: number | undefined;
};
export type AnalyticsAcquisitionBreakdownGetOutputMetrics = {
    currency: string;
    stageCounts: Record<"lead" | "contact_attempt" | "appointment_scheduled" | "appointment_attended" | "contract_sent" | "contract_viewed" | "contract_signed" | "paid", number>;
    leads: number;
    booked: number;
    attended: number;
    noShows: number;
    notQualified: number;
    contractsSent: number;
    signed: number;
    paid: number;
    customers: number;
    grossRevenueCents: number;
    netRevenueCents: number;
    revenuePerCustomerCents: (number) | (null);
    contractTransactions: number;
    productTransactions: number;
    adSpendCents: (number) | (null);
    costPerLeadCents: (number) | (null);
    costPerCustomerCents: (number) | (null);
    roas: (number) | (null);
    customerLtvCents: (number) | (null);
    ltvToCacRatio: (number) | (null);
    cacPaybackDays: (number) | (null);
    rates: {
        bookedRate: (number) | (null);
        attendanceRate: (number) | (null);
        noShowRate: (number) | (null);
        signedRate: (number) | (null);
        closeRate: (number) | (null);
        notQualifiedRate: (number) | (null);
    };
    medianDays: {
        leadToMeeting: (number) | (null);
        meetingToSigned: (number) | (null);
    };
};
export type AnalyticsAcquisitionBreakdownGetOutputWindow = {
    timeZone: string;
    preset: (("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date")) | (null);
    current: {
        startDate: string;
        endDate: string;
        startAt: string;
        endAt: string;
        days: number;
    };
    previous: {
        startDate: string;
        endDate: string;
        startAt: string;
        endAt: string;
        days: number;
    };
};
export type AnalyticsAcquisitionSummaryGetOutputCurrent = {
    currency: string;
    collectedRevenueCents: number;
    signedRevenueCents: number;
    adSpendCents: number;
    roas: (number) | (null);
    roasBasis: ("attributed") | ("blended");
    costPerLeadCents: (number) | (null);
    costPerCustomerCents: (number) | (null);
    leads: number;
    customers: number;
    untrackedLeads: number;
    trackingCoveragePercent: (number) | (null);
    customerLtvCents: (number) | (null);
    ltvToCacRatio: (number) | (null);
    cacPaybackDays: (number) | (null);
    website: ({
        currency: string;
        visitors: number;
        sessions: number;
        landingConversionRate: (number) | (null);
        costPerVisitorCents: (number) | (null);
    }) | (null);
};
export type AnalyticsDashboardsGetOutputInsight = {
    id: string;
    propertyId: string;
    name: string;
    description: string;
    query: (AnalyticsDashboardsGetOutputQuery) | (AnalyticsDashboardsGetOutputQuery2) | ((AnalyticsDashboardsGetOutputQuery3) | (AnalyticsDashboardsGetOutputQuery4));
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
    kind: ("funnel") | ("trends") | ("paths");
};
export type AnalyticsDashboardsGetOutputQuery = {
    preset: (("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date")) | (null);
    startDate: (string) | (null);
    endDate: (string) | (null);
    steps: Array<({
        kind: "event";
        name: string;
        path: ({
            match: ("exact") | ("prefix");
            value: string;
        }) | (null);
        route: (string) | (null);
    }) | ({
        kind: "goal";
        goalId: string;
    })>;
    windowHours: number;
    breakdown: (("utm_source") | ("utm_campaign") | ("device_class") | ("browser") | ("country") | ("variant")) | (null);
    experimentKey: (string) | (null);
    segmentId: (string) | (null);
};
export type AnalyticsDashboardsGetOutputQuery2 = {
    preset: (("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date")) | (null);
    startDate: (string) | (null);
    endDate: (string) | (null);
    interval: ("hour") | ("day") | ("week") | ("month");
    series: Array<{
        event: string;
        math: ("total") | ("unique_visitors") | ("sum_value_cents");
        filters: Array<{
            property: string;
            operator: ("eq") | ("neq") | ("contains");
            value: string;
        }>;
    }>;
    breakdown: (string) | (null);
    segmentId: (string) | (null);
};
export type AnalyticsDashboardsGetOutputQuery3 = {
    preset: (("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date")) | (null);
    startDate: (string) | (null);
    endDate: (string) | (null);
    path: (string) | (null);
    route: (string) | (null);
    referrerHost: (string) | (null);
    utmSource: (string) | (null);
    utmCampaign: (string) | (null);
    country: (string) | (null);
    deviceClass: (string) | (null);
    browser: (string) | (null);
    os: (string) | (null);
    channel: (("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct")) | (null);
    segmentId: (string) | (null);
    pageKey: ("path") | ("route");
    direction: "next";
    startPath: string;
};
export type AnalyticsDashboardsGetOutputQuery4 = {
    preset: (("this_month") | ("last_30_days") | ("last_quarter") | ("year_to_date")) | (null);
    startDate: (string) | (null);
    endDate: (string) | (null);
    path: (string) | (null);
    route: (string) | (null);
    referrerHost: (string) | (null);
    utmSource: (string) | (null);
    utmCampaign: (string) | (null);
    country: (string) | (null);
    deviceClass: (string) | (null);
    browser: (string) | (null);
    os: (string) | (null);
    channel: (("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct")) | (null);
    segmentId: (string) | (null);
    pageKey: ("path") | ("route");
    direction: "previous";
    goalId: string;
};
export type AnalyticsDeploymentsListOutputWebVitals = {
    pageLoads: number;
    lcp: {
        samples: number;
        p50: (number) | (null);
        p75: (number) | (null);
        p95: (number) | (null);
        shares: {
            good: (number) | (null);
            needsImprovement: (number) | (null);
            poor: (number) | (null);
        };
    };
    fcp: {
        samples: number;
        p50: (number) | (null);
        p75: (number) | (null);
        p95: (number) | (null);
        shares: {
            good: (number) | (null);
            needsImprovement: (number) | (null);
            poor: (number) | (null);
        };
    };
    ttfb: {
        samples: number;
        p50: (number) | (null);
        p75: (number) | (null);
        p95: (number) | (null);
        shares: {
            good: (number) | (null);
            needsImprovement: (number) | (null);
            poor: (number) | (null);
        };
    };
    inp: {
        samples: number;
        p50: (number) | (null);
        p75: (number) | (null);
        p95: (number) | (null);
        shares: {
            good: (number) | (null);
            needsImprovement: (number) | (null);
            poor: (number) | (null);
        };
    };
    cls: {
        samples: number;
        p50: (number) | (null);
        p75: (number) | (null);
        p95: (number) | (null);
        shares: {
            good: (number) | (null);
            needsImprovement: (number) | (null);
            poor: (number) | (null);
        };
    };
};
export type AnalyticsEventsTrendsGetOutputSeries = {
    index: number;
    event: string;
    math: ("total") | ("unique_visitors") | ("sum_value_cents");
    filters: Array<{
        property: string;
        operator: ("eq") | ("neq") | ("contains");
        value: string;
    }>;
    points: Array<{
        bucket: string;
        value: number;
    }>;
    currency: (string) | (null);
    totalsByCurrency: Array<{
        currency: (string) | (null);
        points: Array<{
            bucket: string;
            value: number;
        }>;
    }>;
    breakdown: ({
        by: string;
        rows: Array<{
            value: (string) | (null);
            points: Array<{
                bucket: string;
                value: number;
            }>;
        }>;
    }) | (null);
};
export type AnalyticsExperimentsAllocationUpdateOutputConfig = {
    title: (string) | (null);
    description: (string) | (null);
    submitLabel: (string) | (null);
    successMessage: (string) | (null);
    fieldLabels: (Record<string, string>) | (null);
    hiddenFields: Array<string>;
    stepOrder: Array<string>;
    questionLabels: (Record<string, string>) | (null);
    hiddenQuestions: Array<string>;
    headline: (string) | (null);
    priceNote: (string) | (null);
    highlightedPlanId: (string) | (null);
    hiddenPlanIds: Array<string>;
    ctaLabel: (string) | (null);
    introText: (string) | (null);
    summaryNote: (string) | (null);
    openingMessage: (string) | (null);
    quickReplies: Array<string>;
};
export type AnalyticsExperimentsAllocationUpdateOutputProposal = {
    id: string;
    status: ("pending") | ("approved") | ("rejected");
    rationale: string;
    variants: Array<{
        key: string;
        rationale: string;
        content: (Record<string, string>) | (null);
        config: (AnalyticsExperimentsAllocationUpdateOutputConfig) | (null);
        preview: Array<{
            field: string;
            from: (string) | (null);
            to: string;
        }>;
    }>;
    createdAt: string;
    decidedAt: (string) | (null);
    decidedBy: (string) | (null);
};
export type AnalyticsExperimentsCreateInputConfig = {
    title?: string | undefined;
    description?: string | undefined;
    submitLabel?: string | undefined;
    successMessage?: string | undefined;
    fieldLabels?: Record<string, string> | undefined;
    hiddenFields?: Array<string> | undefined;
    stepOrder?: Array<string> | undefined;
    questionLabels?: Record<string, string> | undefined;
    hiddenQuestions?: Array<string> | undefined;
    headline?: string | undefined;
    priceNote?: string | undefined;
    highlightedPlanId?: string | undefined;
    hiddenPlanIds?: Array<string> | undefined;
    ctaLabel?: string | undefined;
    introText?: string | undefined;
    summaryNote?: string | undefined;
    openingMessage?: string | undefined;
    quickReplies?: Array<string> | undefined;
};
export type AnalyticsExperimentsCreateInputTargeting = {
    utmSource?: Array<string> | undefined;
    utmMedium?: Array<string> | undefined;
    utmCampaign?: Array<string> | undefined;
    utmContent?: Array<string> | undefined;
    clickIdKinds?: Array<("gclid") | ("gbraid") | ("wbraid") | ("fbclid") | ("ttclid") | ("oppref")> | undefined;
    paidOnly?: boolean | undefined;
};
export type AnalyticsExperimentsListOutputItems = {
    id: string;
    propertyId: string;
    surface: ("website") | ("form") | ("meeting") | ("checkout") | ("contract") | ("chatbot");
    surfaceTargetId: (string) | (null);
    key: string;
    hypothesis: string;
    variants: Array<{
        key: string;
        weight: number;
        content: (Record<string, string>) | (null);
        config: (AnalyticsExperimentsAllocationUpdateOutputConfig) | (null);
        deploymentId: (string) | (null);
        productBindings: Array<{
            group: string;
            productId: string;
        }>;
    }>;
    goalId: string;
    measureRevenue: boolean;
    trafficPercent: number;
    minSamplePerVariant: number;
    status: ("draft") | ("running") | ("stopped") | ("completed");
    startedAt: (string) | (null);
    stoppedAt: (string) | (null);
    completedAt: (string) | (null);
    winnerVariant: (string) | (null);
    siteId: (string) | (null);
    variantChangeId: (string) | (null);
    cleanupChangeId: (string) | (null);
    allocationMode: ("fixed") | ("optimize");
    lastAllocatedAt: (string) | (null);
    guardrails: Array<{
        goalId: string;
        maxRelativeDrop: number;
    }>;
    stopReason: ({
        code: "guardrail_breach";
        goalId: string;
        variant: string;
        probabilityWorse: number;
        maxRelativeDrop: number;
    }) | (null);
    productStopReason: ({
        code: "product_unavailable";
        productId: string;
        group: string;
        unavailability: ("deleted") | ("not_active") | ("no_checkout_link");
        detectedAt: string;
        variant: string;
    }) | (null);
    targeting: ({
        utmSource: (Array<string>) | (null);
        utmMedium: (Array<string>) | (null);
        utmCampaign: (Array<string>) | (null);
        utmContent: (Array<string>) | (null);
        clickIdKinds: (Array<("gclid") | ("gbraid") | ("wbraid") | ("fbclid") | ("ttclid") | ("oppref")>) | (null);
        paidOnly: (boolean) | (null);
    }) | (null);
    proposal: (AnalyticsExperimentsAllocationUpdateOutputProposal) | (null);
    createdBy: (string) | (null);
    createdAt: string;
    updatedAt: string;
    cleanupProposal: ({
        operation: string;
        args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
        requiredFields: Array<string>;
    }) | (null);
    personalizationGoLive: ({
        operation: "analytics.experiments.winners.publish";
        args: {
            experimentId: string;
            winnerVariant: string;
            rolloutPercent: number;
        };
        requiredFields: Array<string>;
    }) | (null);
    capabilities: {
        canManage: boolean;
    };
};
export type AnalyticsExperimentsWinnersPublishOutput = {
    id: string;
    propertyId: string;
    key: string;
    description: string;
    status: ("active") | ("archived");
    rolloutPercent: number;
    rules: Array<({
        property: string;
        operator: ("eq") | ("neq") | ("contains");
        value: string;
    }) | ({
        property: string;
        operator: "in";
        value: Array<string>;
    })>;
    contactIds: Array<string>;
    payload: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    content: (Record<string, string>) | (null);
    productBindings: Array<{
        group: string;
        productId: string;
    }>;
    archiveReason: ({
        code: "product_unavailable";
        productId: string;
        group: string;
        unavailability: ("deleted") | ("not_active") | ("no_checkout_link");
        detectedAt: string;
    }) | (null);
    createdBy: (string) | (null);
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
};
export type AnalyticsGoalsCreateOutput = {
    id: string;
    propertyId: string;
    key: string;
    name: string;
    definition: {
        eventName: string;
        pathMatch: ({
            kind: ("exact") | ("prefix");
            value: string;
        }) | (null);
        route: (string) | (null);
    };
    status: ("active") | ("archived");
    createdBy: (string) | (null);
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
};
export type AnalyticsInsightsAlertsCreateOutput = {
    id: string;
    propertyId: string;
    insightId: string;
    metric: ("trends_latest") | ("trends_total") | ("funnel_conversion") | ("funnel_completions");
    seriesIndex: number;
    comparator: ("above") | ("below");
    threshold: number;
    paused: boolean;
    triggered: boolean;
    lastValue: (number) | (null);
    lastEvaluatedAt: (string) | (null);
    lastTriggeredAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type AnalyticsInsightsRunOutputResult = {
    id: string;
    site: {
        id: string;
        domain: string;
    };
    window: {
        timeZone: string;
        preset: (string) | (null);
        startDate: string;
        endDate: string;
        startAt: string;
        endAt: string;
    };
    direction: ("next") | ("previous");
    pageKey: ("path") | ("route");
    startPath: (string) | (null);
    goal: ({
        id: string;
        name: string;
    }) | (null);
    depth: number;
    topN: number;
    visitors: number;
    steps: Array<{
        position: number;
        path: string;
        visitors: number;
        via: Array<string>;
    }>;
};
export type AnalyticsInsightsRunOutputResult2 = {
    id: string;
    site: {
        id: string;
        domain: string;
    };
    window: {
        timeZone: string;
        preset: (string) | (null);
        startDate: string;
        endDate: string;
        startAt: string;
        endAt: string;
    };
    windowHours: number;
    steps: Array<AnalyticsInsightsRunOutputSteps>;
    breakdown: ({
        by: ("utm_source") | ("utm_campaign") | ("device_class") | ("browser") | ("country") | ("variant");
        rows: Array<{
            value: string;
            steps: Array<AnalyticsInsightsRunOutputSteps>;
        }>;
    }) | (null);
};
export type AnalyticsInsightsRunOutputSteps = {
    position: number;
    kind: ("event") | ("goal");
    goalId: (string) | (null);
    eventName: string;
    pathMatch: ({
        kind: ("exact") | ("prefix");
        value: string;
    }) | (null);
    route: (string) | (null);
    count: number;
    conversionFromPrevious: (number) | (null);
    conversionFromStart: (number) | (null);
    dropOff: (number) | (null);
    medianSecondsFromPrevious: (number) | (null);
};
export type AnalyticsInsightsSubscriptionsCreateOutput = {
    id: string;
    propertyId: string;
    target: ({
        kind: "insight";
        insightId: string;
    }) | ({
        kind: "dashboard";
        dashboardId: string;
    });
    cadence: ({
        kind: "daily";
    }) | ({
        kind: "weekly";
        weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday");
    }) | ({
        kind: "monthly";
        dayOfMonth: number;
    });
    timeOfDay: string;
    timeZone: string;
    paused: boolean;
    nextRunAt: string;
    lastSentAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type AnalyticsPropertiesCreateOutput = {
    id: string;
    domain: string;
    displayName: string;
    siteKey: string;
    status: ("active") | ("archived");
    trackerScriptUrl: (string) | (null);
    replayEnabled: boolean;
    replaySampleRate: number;
    replayMaskTextSelector: (string) | (null);
    replayBlockSelector: (string) | (null);
    autocaptureSampleRate: number;
    softNavigationVitalsEnabled: boolean;
    excludedIpRanges: Array<string>;
    excludedPaths: Array<string>;
    keyRotatedAt: (string) | (null);
    createdBy: (string) | (null);
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
    capabilities: {
        canManage: boolean;
    };
};
export type AnalyticsReportResultsGetOutputDefinition = {
    metric: ("clients.count") | ("calls.count") | ("meetings.count") | ("contracts.count") | ("payments.count") | ("payments.revenue") | ("email_campaigns.count") | ("acquisition.kpis");
    dimension: ("none") | ("source") | ("status") | ("provider") | ("direction") | ("user") | ("month");
    currency: (string) | (null);
    acquisition: ({
        kpis: Array<("collected_revenue") | ("signed_revenue") | ("ad_spend") | ("roas") | ("cost_per_lead") | ("cost_per_customer") | ("leads") | ("customers")>;
    }) | (null);
};
export type AnalyticsReportsCreateInputDefinition = {
    metric: ("clients.count") | ("calls.count") | ("meetings.count") | ("contracts.count") | ("payments.count") | ("payments.revenue") | ("email_campaigns.count") | ("acquisition.kpis");
    dimension: ("none") | ("source") | ("status") | ("provider") | ("direction") | ("user") | ("month");
    currency?: string | undefined;
    acquisition?: {
        kpis: Array<("collected_revenue") | ("signed_revenue") | ("ad_spend") | ("roas") | ("cost_per_lead") | ("cost_per_customer") | ("leads") | ("customers")>;
    } | undefined;
};
export type AnalyticsReportsScheduleGetOutputSchedule = {
    id: string;
    reportId: string;
    cadence: ({
        kind: "daily";
    }) | ({
        kind: "weekly";
        weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday");
    }) | ({
        kind: "monthly";
        dayOfMonth: number;
    });
    timeOfDay: string;
    timeZone: string;
    recipientUserIds: Array<ApiUserId>;
    paused: boolean;
    nextRunAt: string;
    lastSentAt: (string) | (null);
    lastSentPeriodKey: (string) | (null);
    updatedAt: string;
};
export type AnalyticsSegmentsCreateInputFilters = {
    path?: string | undefined;
    route?: string | undefined;
    referrerHost?: string | undefined;
    utmSource?: string | undefined;
    utmCampaign?: string | undefined;
    country?: string | undefined;
    deviceClass?: string | undefined;
    browser?: string | undefined;
    os?: string | undefined;
    channel?: ("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct") | undefined;
};
export type AnalyticsSegmentsCreateOutputFilters = {
    path: (string) | (null);
    route: (string) | (null);
    referrerHost: (string) | (null);
    utmSource: (string) | (null);
    utmCampaign: (string) | (null);
    country: (string) | (null);
    deviceClass: (string) | (null);
    browser: (string) | (null);
    os: (string) | (null);
    channel: (("paid") | ("organic_search") | ("social") | ("email") | ("ai_assistant") | ("referral") | ("direct")) | (null);
};
export type AnalyticsVideosSummaryGetOutputCurrent = {
    embedLoads: number;
    inViewportImpressions: number;
    uniqueInViewportImpressions: number;
    plays: number;
    uniquePlays: number;
    uniqueViewers: number;
    mutedAutoplayPlays: number;
    playRate: (number) | (null);
    totalWatchSeconds: number;
    avgWatchSecondsPerPlay: (number) | (null);
    avgEngagementPercent: number;
    maxDurationSeconds: number;
    ctaClicks: number;
    attributedFormSubmissions: number;
    attributedBookings: number;
    totalAttributedConversions: number;
    watcherConversionRate: (number) | (null);
    nonWatcherConversionRate: (number) | (null);
    conversionLiftPercent: (number) | (null);
};
export type AnalyticsWebVitalsAlertsCreateOutput = {
    id: string;
    propertyId: string;
    metric: ("lcp") | ("inp") | ("cls") | ("fcp") | ("ttfb");
    threshold: number;
    path: (string) | (null);
    deviceClass: (("desktop") | ("mobile") | ("tablet")) | (null);
    windowDays: number;
    paused: boolean;
    triggered: boolean;
    lastValue: (number) | (null);
    lastEvaluatedAt: (string) | (null);
    lastTriggeredAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type AutomationsCreateOutput = {
    id: string;
    folderId: (string) | (null);
    name: string;
    description: (string) | (null);
    triggerEvent: (string) | (null);
    status: ("draft") | ("active") | ("paused") | ("archived");
    statusReason: (string) | (null);
    createdByUserId: (string) | (null);
    authoringRunId: (string) | (null);
    approvedByUserId: (string) | (null);
    archivedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type AutomationsDraftsGetOutput = {
    id: string;
    automationId: string;
    graph: {
        nodes: Array<AutomationsDraftsGetOutputNodes>;
        edges: Array<AutomationsDraftsGetOutputEdges>;
        clientRules: ({
            entry: ("every_time") | ("once_per_client") | ("not_while_active");
            exitEvents: Array<string>;
        }) | (null);
    };
    compiledArtifact: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    status: ("draft") | ("published") | ("retired");
    updatedByUserId: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type AutomationsDraftsGetOutputEdges = {
    id: string;
    source: string;
    target: string;
    sourceHandle: (string) | (null);
    targetHandle: (string) | (null);
    type: (string) | (null);
    animated: (boolean) | (null);
    label: (string) | (null);
    condition: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    style: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
};
export type AutomationsDraftsGetOutputNodes = {
    id: string;
    type: string;
    definitionId: string;
    configVersion: (number) | (null);
    config: ({
        name?: string | undefined;
    }) & (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>);
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    kind: string;
};
export type AutomationsDraftsUpdateInputEdges = {
    id: string;
    source: string;
    target: string;
    sourceHandle?: (string) | (null) | undefined;
    targetHandle?: (string) | (null) | undefined;
    type?: string | undefined;
    animated?: boolean | undefined;
    label?: string | undefined;
    condition?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined;
    data?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined;
    style?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined;
};
export type AutomationsDraftsUpdateInputNodes = {
    id: string;
    type: string;
    definitionId: string;
    configVersion?: number | undefined;
    config?: (({
        name?: string | undefined;
    }) & (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)) | undefined;
    data?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined;
    position?: {
        x: number;
        y: number;
    } | undefined;
    next?: Array<string> | undefined;
    kind: string;
};
export type AutomationsDraftsUpdateOutputIssues = {
    code: ("DUPLICATE_NODE_ID") | ("INVALID_EDGE") | ("CYCLE_DETECTED") | ("INVALID_TRIGGER_COUNT") | ("UNREACHABLE_NODE") | ("PLACEHOLDER_NODE") | ("UNKNOWN_NODE_DEFINITION") | ("UNAVAILABLE_ACTION_DEFINITION") | ("UNSUPPORTED_ACTION_RUNTIME") | ("INVALID_NODE_CONFIG") | ("INVALID_BRANCH_TARGET") | ("UNKNOWN_VARIABLE_REFERENCE") | ("UNREACHABLE_VARIABLE_REFERENCE") | ("VARIABLE_TYPE_MISMATCH") | ("GRAPH_NODE_LIMIT_EXCEEDED") | ("WAIT_DURATION_LIMIT_EXCEEDED") | ("AGGREGATE_WAIT_DURATION_LIMIT_EXCEEDED");
    message: string;
    nodeId: (string) | (null);
    edgeId: (string) | (null);
    targetNodeId: (string) | (null);
    path: Array<string>;
    variableId: (string) | (null);
    definitionId: (string) | (null);
    configIssue: (string) | (null);
    configIssueCode: (string) | (null);
    configField: (string) | (null);
    configPath: Array<string>;
    expectedDataType: (("string") | ("email") | ("number") | ("date") | ("phone") | ("boolean") | ("url") | ("unknown")) | (null);
    actualDataType: (("string") | ("email") | ("number") | ("date") | ("phone") | ("boolean") | ("url") | ("unknown")) | (null);
};
export type AutomationsRunsActionExecutionsListOutputItems = {
    id: string;
    runId: string;
    nodeId: string;
    actionType: string;
    status: ("queued") | ("running") | ("succeeded") | ("failed") | ("retry_scheduled") | ("skipped");
    attempt: number;
    input: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    output: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    error: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    nextRetryAt: (string) | (null);
    startedAt: (string) | (null);
    finishedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type AutomationsRunsCancelOutput = {
    id: string;
    automationId: string;
    liveVersionId: (string) | (null);
    draftVersionId: (string) | (null);
    status: ("queued") | ("running") | ("waiting") | ("succeeded") | ("failed") | ("cancelled") | ("dead_lettered") | ("skipped");
    mode: ("live") | ("simulation");
    triggerEvent: string;
    sourceEventId: (string) | (null);
    workflowId: (string) | (null);
    parentRunId: (string) | (null);
    attemptNumber: number;
    retryReason: (string) | (null);
    retryActorId: (string) | (null);
    triggerPayload: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    variables: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    payloadRestricted: (boolean) | (null);
    error: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    queuedAt: string;
    startedAt: (string) | (null);
    finishedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type AutomationsRunsExternalOperationsListOutputItems = {
    id: string;
    runId: (string) | (null);
    actionExecutionId: (string) | (null);
    provider: string;
    guarantee: (string) | (null);
    providerOperationKey: (string) | (null);
    providerRequestId: (string) | (null);
    providerResourceId: (string) | (null);
    operationType: string;
    providerOperationId: (string) | (null);
    status: string;
    attempts: number;
    request: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    response: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    reconciliation: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    error: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    confirmedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type AutomationsRunsGetOutputWaits = {
    id: string;
    runId: string;
    nodeId: string;
    status: ("scheduled") | ("released") | ("cancelled") | ("expired");
    resumeAt: string;
    reason: (string) | (null);
    payload: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    releasedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type AutomationsSimulationsCreateOutput = {
    id: string;
    status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled");
    createdAt: string;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
    progress: ({
        completed: number;
        total: (number) | (null);
    }) | (null);
    error: ({
        code: string;
        message: string;
    }) | (null);
    result: ({
        operation: string;
        args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    }) | (null);
    runStatus: ("queued") | ("running") | ("waiting") | ("succeeded") | ("failed") | ("cancelled") | ("dead_lettered") | ("skipped");
    updatedAt: string;
};
export type BillingAiAutonomyBudgetGetOutput = {
    id: string;
    currency: "EUR";
    configured: boolean;
    budgetCents: (number) | (null);
    limits: {
        currency: "EUR";
        minCents: number;
        maxCents: number;
        stepCents: number;
    };
    currentPeriod: {
        currency: "EUR";
        periodStartAt: string;
        periodEndAt: string;
        spentCents: number;
        remainingCents: (number) | (null);
    };
    canManage: boolean;
};
export type ChatbotsArchiveOutput = {
    id: string;
    name: string;
    description: (string) | (null);
    status: ("draft") | ("active") | ("archived");
    mode: ("chat") | ("funnel") | ("support");
    systemPrompt: (string) | (null);
    settings: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    embedSettings: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    leadFields: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>;
    funnelSettings: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    supportSettings: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    avatarStorageId: (string) | (null);
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
};
export type ChatbotsConversationsGetOutputCollectedData = {
    fieldKey: string;
    value: string;
    label: (string) | (null);
    collectedAt: (string) | (null);
    confidence: (number) | (null);
    optionMatch: (("matched_option") | ("unmatched_option")) | (null);
    rawValue: (string) | (null);
    extractionSource: (("visitor_explicit") | ("pending_question_reply")) | (null);
    correctedFrom: (string) | (null);
};
export type ChatbotsConversationsGetOutputMetadata = {
    deviceType: (("mobile") | ("desktop") | ("tablet") | ("unknown")) | (null);
    browser: (string) | (null);
    browserVersion: (string) | (null);
    os: (string) | (null);
    osVersion: (string) | (null);
    country: (string) | (null);
    countryCode: (string) | (null);
    city: (string) | (null);
    pageUrl: (string) | (null);
    referrer: (string) | (null);
    trafficSource: (string) | (null);
    utmSource: (string) | (null);
    utmMedium: (string) | (null);
    utmCampaign: (string) | (null);
    utmTerm: (string) | (null);
    utmContent: (string) | (null);
    utmCampaignId: (string) | (null);
    gclid: (string) | (null);
    gbraid: (string) | (null);
    wbraid: (string) | (null);
    ttclid: (string) | (null);
    ttp: (string) | (null);
    oppref: (string) | (null);
    fbclid: (string) | (null);
    fbp: (string) | (null);
    fbc: (string) | (null);
    metaEventId: (string) | (null);
    eventId: (string) | (null);
    tiktokEventId: (string) | (null);
    userAgent: (string) | (null);
    screenWidth: (number) | (null);
    screenHeight: (number) | (null);
    attribution: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    adsConsent: (boolean) | (null);
    experimentVariants: Array<{
        siteKey: (string) | (null);
        experiment: string;
        variant: string;
    }>;
};
export type ChatbotsGetOutput = {
    id: string;
    name: string;
    description: (string) | (null);
    status: ("draft") | ("active") | ("archived");
    mode: ("chat") | ("funnel") | ("support");
    systemPrompt: (string) | (null);
    settings: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    modelSelection: {
        mode: ("fast") | ("balanced") | ("pro") | ("custom");
        model: string;
        displayName: string;
    };
    embedSettings: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    leadFields: Array<ChatbotsGetOutputLeadFields>;
    funnelSettings: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    supportSettings: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    answerPolicy: ChatbotsGetOutputAnswerPolicy;
    booking: {
        enabled: boolean;
        meetingTypeId: (string) | (null);
    };
    avatarStorageId: (string) | (null);
    capabilities: {
        canUseSupportMode: boolean;
    };
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
    knowledge: {
        totalDocuments: number;
        indexedDocuments: number;
        failedDocuments: number;
        processingDocuments: number;
        pendingDocuments: number;
        deletedDocuments: number;
    };
};
export type ChatbotsGetOutputAnswerPolicy = {
    version: 1;
    rules: (Array<({
        id: string;
        enabled: boolean;
        priority: number;
        label: (string) | (null);
        type: "blocked_topic";
        topics: Array<string>;
        action: ("fallback") | ("block") | ("handoff");
        message: (string) | (null);
    }) | ({
        id: string;
        enabled: boolean;
        priority: number;
        label: (string) | (null);
        type: "allowed_topics";
        topics: Array<string>;
        action: ("fallback") | ("block") | ("handoff");
        message: (string) | (null);
    }) | ({
        id: string;
        enabled: boolean;
        priority: number;
        label: (string) | (null);
        type: "knowledge_only";
        action: ("fallback") | ("block") | ("handoff");
        requireCitations: boolean;
        message: (string) | (null);
    }) | ({
        id: string;
        enabled: boolean;
        priority: number;
        label: (string) | (null);
        type: "required_disclaimer";
        text: string;
        placement: ("append") | ("prepend");
    }) | ({
        id: string;
        enabled: boolean;
        priority: number;
        label: (string) | (null);
        type: "escalation_trigger";
        triggers: Array<string>;
        message: (string) | (null);
    }) | ({
        id: string;
        enabled: boolean;
        priority: number;
        label: (string) | (null);
        type: "blocked_claim";
        patterns: Array<string>;
        action: ("fallback") | ("block") | ("handoff");
        message: (string) | (null);
    }) | ({
        id: string;
        enabled: boolean;
        priority: number;
        label: (string) | (null);
        type: "fallback_behavior";
        when: ("no_knowledge") | ("validation_failed");
        message: string;
    })>) | (null);
    maxRegenerationAttempts: number;
};
export type ChatbotsGetOutputLeadFields = ({
    key: string;
    label: (string) | (null);
    type: (string) | (null);
    fieldType: (string) | (null);
    required: (boolean) | (null);
    showWhen: ({
        fieldKey: string;
        anyOf: Array<string>;
    }) | (null);
}) & (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>)>);
export type ChatbotsRagBatchDeleteOutputJob = {
    id: string;
    status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled");
    createdAt: string;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
    progress: ({
        completed: number;
        total: (number) | (null);
    }) | (null);
    error: ({
        code: string;
        message: string;
    }) | (null);
    result: ({
        operation: string;
        args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    }) | (null);
    queueStatus: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancel_requested") | ("cancelled") | ("dead_lettered");
    chatbotId: (string) | (null);
    sourceId: (string) | (null);
    versionId: (string) | (null);
    operationId: string;
    jobType: ("ingest") | ("refresh") | ("reindex") | ("delete");
    attemptCount: number;
    maxAttempts: number;
    runAfterAt: string;
    lastErrorCode: (string) | (null);
    lastErrorMessage: (string) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    updatedAt: string;
};
export type ChatbotsRagBatchDeleteOutputSource = {
    id: string;
    chatbotId: string;
    createdByUserId: (string) | (null);
    sourceType: ("document") | ("text") | ("url") | ("qa");
    title: string;
    status: ("draft") | ("uploading") | ("ready_for_ingestion") | ("ingesting") | ("searchable") | ("failed") | ("delete_requested") | ("deleted");
    currentVersionId: (string) | (null);
    storageObjectId: (string) | (null);
    question: (string) | (null);
    answer: (string) | (null);
    chunkCount: (number) | (null);
    tags: Array<string>;
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    createdAt: string;
    updatedAt: string;
    deletedAt: (string) | (null);
};
export type ChatbotsRagDocumentsListInput = {
    include?: Array<("question") | ("answer") | ("metadata")> | undefined;
    chatbotId: string;
    limit?: number | undefined;
    cursor?: string | undefined;
    statuses?: Array<("draft") | ("uploading") | ("ready_for_ingestion") | ("ingesting") | ("searchable") | ("failed") | ("delete_requested") | ("deleted")> | undefined;
    sourceTypes?: Array<("document") | ("text") | ("url") | ("qa")> | undefined;
};
export type ChatbotsRagDocumentsSearchOutputItems = {
    id: string;
    chatbotId: string;
    sourceId: string;
    versionId: string;
    chunkIndex: number;
    content: string;
    contentHash: string;
    tokenCount: (number) | (null);
    tags: Array<string>;
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    createdAt: string;
};
export type ChatbotsRagSourcesQaCreateOutputVersion = {
    id: string;
    chatbotId: string;
    sourceId: string;
    versionNumber: number;
    status: ("draft") | ("uploading") | ("ready_for_ingestion") | ("ingesting") | ("searchable") | ("failed") | ("delete_requested") | ("deleted");
    contentHash: string;
    parserVersion: string;
    chunkerVersion: string;
    embeddingModel: string;
    embeddingDimensions: number;
    textContent: (string) | (null);
    sourceUrl: (string) | (null);
    question: (string) | (null);
    answer: (string) | (null);
    bucketAlias: (string) | (null);
    originalObjectKey: (string) | (null);
    contentType: (string) | (null);
    byteSize: (number) | (null);
    checksumSha256: (string) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    createdAt: string;
};
export type ChatbotsSuggestionsArchiveOutput = {
    id: string;
    chatbotId: string;
    kind: ("knowledge_gap") | ("content_review") | ("dropoff") | ("setup");
    fingerprint: string;
    title: string;
    detail: string;
    count: number;
    firstSeenAt: string;
    lastSeenAt: string;
    conversationIds: Array<string>;
    examples: Array<string>;
    status: ("open") | ("dismissed") | ("resolved");
    action: (({
        operation: "chatbots.rag.sources.qa.create";
        args: {
            chatbotId: string;
            question: string;
            suggestionId: string;
        };
    }) | ({
        operation: "chatbots.settings.update";
        args: {
            chatbotId: string;
            section: ("general") | ("behavior") | ("support") | ("answer_policy") | ("lead_fields") | ("funnel") | ("tracking") | ("embed");
        };
    })) | (null);
};
export type ClientsBatchDeleteOutputClients = {
    id: ApiClientId;
    ownerUserId: (ApiUserId) | (null);
    email: (string) | (null);
    firstName: string;
    lastName: string;
    phoneNumber: (string) | (null);
    emails: Array<{
        id: string;
        value: string;
        label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null);
        primary: boolean;
    }>;
    phones: Array<{
        id: string;
        value: string;
        label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null);
        primary: boolean;
    }>;
    company: (string) | (null);
    billingCcEmails: Array<string>;
    vatId: (string) | (null);
    buyerReference: (string) | (null);
    birthDate: (string) | (null);
    recommender: (string) | (null);
    address: ({
        street: (string) | (null);
        postal: (string) | (null);
        city: (string) | (null);
        state: (string) | (null);
        country: (string) | (null);
    }) | (null);
    status: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked");
    source: (("chatbot") | ("close") | ("convex_migration_derived") | ("csv") | ("facebook") | ("form") | ("google") | ("hubspot") | ("instagram") | ("instantly") | ("linkedin") | ("monday") | ("other") | ("out_of_home") | ("phone_intake") | ("pipedrive") | ("pitchlane") | ("product") | ("public_product") | ("recommendation") | ("smartlead") | ("tiktok") | ("website") | ("xlsx") | ("xing") | ("youtube")) | (null);
    utm: (Array<{
        type: string;
        value: (string) | (null);
    }>) | (null);
    gadSource: (string) | (null);
    disqualificationReasonCode: (("no_need") | ("no_budget") | ("bad_timing") | ("not_decision_maker") | ("out_of_target_group") | ("unresponsive") | ("invalid_contact_data") | ("duplicate") | ("went_with_competitor") | ("other")) | (null);
    disqualificationReasonText: (string) | (null);
    customFields: Array<ClientsBatchDeleteOutputCustomFields>;
    tagIds: Array<string>;
    attribution: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    privacyConsent: boolean;
    lastActivityAt: (string) | (null);
    nextFollowUpAt: (string) | (null);
    lastEngagedAt: (string) | (null);
    engagementStatus: (("new") | ("active") | ("inactive") | ("sunset")) | (null);
    unengagedCampaignCount: (number) | (null);
    unengagedStartAt: (string) | (null);
    reEngagementSentAt: (string) | (null);
    version: number;
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
    permanentDeletionAt: (string) | (null);
    owner: ({
        userId: ApiUserId;
        displayName: string;
    }) | (null);
    blocked: boolean;
};
export type ClientsBatchDeleteOutputCustomFields = {
    id: string;
    type: (("text") | ("textarea") | ("number") | ("date") | ("datetime") | ("email") | ("phone_number") | ("address") | ("country") | ("dropdown") | ("select") | ("boolean") | ("currency") | ("url") | ("team_member")) | (null);
    value: (string) | (number) | (boolean) | (null);
    valueId: (string) | (null);
};
export type ClientsConsentEventBatchesCreateOutputEvents = {
    id: string;
    clientId: string;
    purpose: ("marketing_email") | ("email_tracking") | ("marketing_sms") | ("marketing_whatsapp");
    action: ("grant") | ("withdraw");
    channel: ("staff_manual") | ("form") | ("chatbot") | ("double_opt_in") | ("import") | ("preference_center") | ("legacy_record");
    evidenceId: (string) | (null);
    wordingVersion: (string) | (null);
    note: (string) | (null);
    recordedBy: ({
        userId: string;
        displayName: (string) | (null);
    }) | (null);
    actorKind: (("user") | ("agent")) | (null);
    shown: ({
        text: string;
        language: string;
        pageUrl: (string) | (null);
    }) | (null);
    at: string;
};
export type ClientsConsentEventBatchesCreateOutputPurposes = {
    marketingEmail: {
        granted: boolean;
        grant: ({
            at: string;
            channel: ("staff_manual") | ("form") | ("chatbot") | ("double_opt_in") | ("import") | ("preference_center") | ("legacy_record");
            evidenceId: (string) | (null);
            wordingVersion: (string) | (null);
        }) | (null);
    };
    emailTracking: {
        granted: boolean;
        grant: ({
            at: string;
            channel: ("staff_manual") | ("form") | ("chatbot") | ("double_opt_in") | ("import") | ("preference_center") | ("legacy_record");
            evidenceId: (string) | (null);
            wordingVersion: (string) | (null);
        }) | (null);
    };
};
export type ClientsContactPointsCreateOutput = {
    id: string;
    value: string;
    label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null);
    primary: boolean;
    client: ClientsBatchDeleteOutputClients;
    warnings: Array<{
        code: "CONTACT_POINT_PHONE_SHARED";
        message: string;
        value: string;
        clientIds: Array<ApiClientId>;
    }>;
};
export type ClientsCreateInputCustomFields = {
    id: string;
    type?: ("text") | ("textarea") | ("number") | ("date") | ("datetime") | ("email") | ("phone_number") | ("address") | ("country") | ("dropdown") | ("select") | ("boolean") | ("currency") | ("url") | ("team_member") | undefined;
    value?: (string) | (number) | (boolean) | (null) | undefined;
    valueId?: (string) | (null) | undefined;
};
export type ClientsCreateOutput = {
    id: ApiClientId;
    ownerUserId: (ApiUserId) | (null);
    email: (string) | (null);
    firstName: string;
    lastName: string;
    phoneNumber: (string) | (null);
    emails: Array<{
        id: string;
        value: string;
        label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null);
        primary: boolean;
    }>;
    phones: Array<{
        id: string;
        value: string;
        label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null);
        primary: boolean;
    }>;
    company: (string) | (null);
    billingCcEmails: Array<string>;
    vatId: (string) | (null);
    buyerReference: (string) | (null);
    birthDate: (string) | (null);
    recommender: (string) | (null);
    address: ({
        street: (string) | (null);
        postal: (string) | (null);
        city: (string) | (null);
        state: (string) | (null);
        country: (string) | (null);
    }) | (null);
    status: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked");
    source: (("chatbot") | ("close") | ("convex_migration_derived") | ("csv") | ("facebook") | ("form") | ("google") | ("hubspot") | ("instagram") | ("instantly") | ("linkedin") | ("monday") | ("other") | ("out_of_home") | ("phone_intake") | ("pipedrive") | ("pitchlane") | ("product") | ("public_product") | ("recommendation") | ("smartlead") | ("tiktok") | ("website") | ("xlsx") | ("xing") | ("youtube")) | (null);
    utm: (Array<{
        type: string;
        value: (string) | (null);
    }>) | (null);
    gadSource: (string) | (null);
    disqualificationReasonCode: (("no_need") | ("no_budget") | ("bad_timing") | ("not_decision_maker") | ("out_of_target_group") | ("unresponsive") | ("invalid_contact_data") | ("duplicate") | ("went_with_competitor") | ("other")) | (null);
    disqualificationReasonText: (string) | (null);
    customFields: Array<ClientsBatchDeleteOutputCustomFields>;
    tagIds: Array<string>;
    attribution: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    privacyConsent: boolean;
    lastActivityAt: (string) | (null);
    nextFollowUpAt: (string) | (null);
    lastEngagedAt: (string) | (null);
    engagementStatus: (("new") | ("active") | ("inactive") | ("sunset")) | (null);
    unengagedCampaignCount: (number) | (null);
    unengagedStartAt: (string) | (null);
    reEngagementSentAt: (string) | (null);
    version: number;
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
    permanentDeletionAt: (string) | (null);
    owner: ({
        userId: ApiUserId;
        displayName: string;
    }) | (null);
    blocked: boolean;
    warnings: Array<{
        code: "CONTACT_POINT_PHONE_SHARED";
        message: string;
        value: string;
        clientIds: Array<ApiClientId>;
    }>;
};
export type ClientsCustomFieldsArchiveOutputDefinitions = {
    id: string;
    fieldId: string;
    name: string;
    label: (string) | (null);
    type: ("text") | ("textarea") | ("number") | ("date") | ("datetime") | ("email") | ("phone_number") | ("address") | ("country") | ("dropdown") | ("select") | ("boolean") | ("currency") | ("url") | ("team_member");
    currency: (("EUR") | ("USD")) | (null);
    options: Array<{
        id: string;
        value: string;
        index: number;
    }>;
    index: number;
    archived: boolean;
    archivedAt: (string) | (null);
    required: boolean;
    createdAt: (string) | (null);
    updatedAt: (string) | (null);
};
export type ClientsDeleteOutput = {
    id: ApiClientId;
    ownerUserId: (ApiUserId) | (null);
    email: (string) | (null);
    firstName: string;
    lastName: string;
    phoneNumber: (string) | (null);
    emails: Array<{
        id: string;
        value: string;
        label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null);
        primary: boolean;
    }>;
    phones: Array<{
        id: string;
        value: string;
        label: (("work") | ("private") | ("mobile") | ("billing") | ("whatsapp") | ("other")) | (null);
        primary: boolean;
    }>;
    company: (string) | (null);
    billingCcEmails: Array<string>;
    vatId: (string) | (null);
    buyerReference: (string) | (null);
    birthDate: (string) | (null);
    recommender: (string) | (null);
    address: ({
        street: (string) | (null);
        postal: (string) | (null);
        city: (string) | (null);
        state: (string) | (null);
        country: (string) | (null);
    }) | (null);
    status: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked");
    source: (("chatbot") | ("close") | ("convex_migration_derived") | ("csv") | ("facebook") | ("form") | ("google") | ("hubspot") | ("instagram") | ("instantly") | ("linkedin") | ("monday") | ("other") | ("out_of_home") | ("phone_intake") | ("pipedrive") | ("pitchlane") | ("product") | ("public_product") | ("recommendation") | ("smartlead") | ("tiktok") | ("website") | ("xlsx") | ("xing") | ("youtube")) | (null);
    utm: (Array<{
        type: string;
        value: (string) | (null);
    }>) | (null);
    gadSource: (string) | (null);
    disqualificationReasonCode: (("no_need") | ("no_budget") | ("bad_timing") | ("not_decision_maker") | ("out_of_target_group") | ("unresponsive") | ("invalid_contact_data") | ("duplicate") | ("went_with_competitor") | ("other")) | (null);
    disqualificationReasonText: (string) | (null);
    customFields: Array<ClientsBatchDeleteOutputCustomFields>;
    tagIds: Array<string>;
    attribution: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    privacyConsent: boolean;
    lastActivityAt: (string) | (null);
    nextFollowUpAt: (string) | (null);
    lastEngagedAt: (string) | (null);
    engagementStatus: (("new") | ("active") | ("inactive") | ("sunset")) | (null);
    unengagedCampaignCount: (number) | (null);
    unengagedStartAt: (string) | (null);
    reEngagementSentAt: (string) | (null);
    version: number;
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
    permanentDeletionAt: (string) | (null);
    owner: ({
        userId: ApiUserId;
        displayName: string;
    }) | (null);
    blocked: boolean;
    capabilities: {
        canBlock: boolean;
        canUnblock: boolean;
        canArchive: boolean;
        canRestore: boolean;
        canPurge: boolean;
    };
};
export type ClientsFollowUpsCompleteOutput = {
    id: string;
    clientId: ApiClientId;
    visibility: ("private") | ("assigned") | ("global");
    type: ("call") | ("email") | ("meeting") | ("task");
    priority: ("low") | ("normal") | ("high");
    assignedToUserIds: Array<ApiUserId>;
    followUpAt: string;
    note: (string) | (null);
    sourceNoteId: (string) | (null);
    dealId: (string) | (null);
    repeatRule: ({
        frequency: ("daily") | ("weekly") | ("monthly") | ("every_n_days");
        weekdays: (Array<("mon") | ("tue") | ("wed") | ("thu") | ("fri") | ("sat") | ("sun")>) | (null);
        intervalDays: (number) | (null);
        dayOfMonth: (number) | (null);
        untilDate: (string) | (null);
        occurrenceCount: (number) | (null);
    }) | (null);
    occurrenceNumber: number;
    skipped: boolean;
    completed: boolean;
    completedAt: (string) | (null);
    sourcePhoneCallId: (string) | (null);
    completedByPhoneCallId: (string) | (null);
    missedCall: ({
        attempts: number;
        lastMissedAt: string;
        voicemailId: (string) | (null);
        callbackAttempts: number;
    }) | (null);
    deleted: boolean;
    deletedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
    createdByUser: ({
        id: ApiUserId;
        name: (string) | (null);
        email: string;
        firstName: (string) | (null);
        lastName: (string) | (null);
    }) | (null);
    completedByUser: ({
        id: ApiUserId;
        name: (string) | (null);
        email: string;
        firstName: (string) | (null);
        lastName: (string) | (null);
    }) | (null);
    deletedByUser: ({
        id: ApiUserId;
        name: (string) | (null);
        email: string;
        firstName: (string) | (null);
        lastName: (string) | (null);
    }) | (null);
    assignedToUsers: Array<{
        id: ApiUserId;
        name: (string) | (null);
        email: string;
        firstName: (string) | (null);
        lastName: (string) | (null);
    }>;
    canEdit: boolean;
    canComplete: boolean;
    canDelete: boolean;
    canRestore: boolean;
};
export type ClientsFollowUpsCreateInputRepeatRule = {
    frequency: ("daily") | ("weekly") | ("monthly") | ("every_n_days");
    weekdays?: Array<("mon") | ("tue") | ("wed") | ("thu") | ("fri") | ("sat") | ("sun")> | undefined;
    intervalDays?: number | undefined;
    dayOfMonth?: number | undefined;
    untilDate?: string | undefined;
    occurrenceCount?: number | undefined;
};
export type ClientsFollowUpsListOutputItems = {
    id: string;
    clientId: ApiClientId;
    visibility: ("private") | ("assigned") | ("global");
    type: ("call") | ("email") | ("meeting") | ("task");
    priority: ("low") | ("normal") | ("high");
    assignedToUserIds: Array<ApiUserId>;
    followUpAt: string;
    note: (string) | (null);
    sourceNoteId: (string) | (null);
    dealId: (string) | (null);
    repeatRule: ({
        frequency: ("daily") | ("weekly") | ("monthly") | ("every_n_days");
        weekdays: (Array<("mon") | ("tue") | ("wed") | ("thu") | ("fri") | ("sat") | ("sun")>) | (null);
        intervalDays: (number) | (null);
        dayOfMonth: (number) | (null);
        untilDate: (string) | (null);
        occurrenceCount: (number) | (null);
    }) | (null);
    occurrenceNumber: number;
    skipped: boolean;
    completed: boolean;
    completedAt: (string) | (null);
    sourcePhoneCallId: (string) | (null);
    completedByPhoneCallId: (string) | (null);
    missedCall: ({
        attempts: number;
        lastMissedAt: string;
        voicemailId: (string) | (null);
        callbackAttempts: number;
    }) | (null);
    deleted: boolean;
    deletedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
    createdByUser: ({
        id: ApiUserId;
        name: (string) | (null);
        email: string;
        firstName: (string) | (null);
        lastName: (string) | (null);
    }) | (null);
    completedByUser: ({
        id: ApiUserId;
        name: (string) | (null);
        email: string;
        firstName: (string) | (null);
        lastName: (string) | (null);
    }) | (null);
    deletedByUser: ({
        id: ApiUserId;
        name: (string) | (null);
        email: string;
        firstName: (string) | (null);
        lastName: (string) | (null);
    }) | (null);
    assignedToUsers: Array<{
        id: ApiUserId;
        name: (string) | (null);
        email: string;
        firstName: (string) | (null);
        lastName: (string) | (null);
    }>;
    canEdit: boolean;
    canComplete: boolean;
    canDelete: boolean;
    canRestore: boolean;
    client: ({
        id: ApiClientId;
        email: (string) | (null);
        firstName: string;
        lastName: string;
        company: (string) | (null);
        phoneNumber: (string) | (null);
    }) | (null);
};
export type ClientsInboundAssignmentGetOutputSla = {
    enabled: boolean;
    timeoutMinutes: number;
    action: ("reassign_next") | ("notify_owner");
    respectWorkingHours: boolean;
    workingHoursStart: string;
    workingHoursEnd: string;
    workingDays: Array<number>;
    timeZone: (string) | (null);
    priorityGrade: (("warm") | ("hot") | ("sales_ready")) | (null);
    priorityTimeoutMinutes: (number) | (null);
    priorityUserIds: Array<string>;
};
export type ClientsListInputFilters = {
    field: string;
    operator: ("equals") | ("not_equals") | ("contains") | ("not_contains") | ("starts_with") | ("ends_with") | ("is_empty") | ("is_not_empty") | ("in") | ("not_in") | ("after") | ("before") | ("greater_than") | ("less_than");
    value?: string | undefined;
    values?: Array<string> | undefined;
    logicalOperator?: ("and") | ("or") | undefined;
};
export type ClientsNotesBatchGetOutputNotes = {
    id: string;
    clientId: ApiClientId;
    dealId: (string) | (null);
    title: (string) | (null);
    content: string;
    contentPreview: (string) | (null);
    importedAuthor: (string) | (null);
    sourceProvider: (string) | (null);
    noteType: string;
    pinnedAt: (string) | (null);
    mentionedUserIds: Array<string>;
    editedByUserIds: Array<ApiUserId>;
    createdAt: string;
    updatedAt: string;
    deletedAt: (string) | (null);
    pinned: boolean;
    draft: boolean;
    deleted: boolean;
};
export type ClientsOwnerBatchUpdateInputFilter = {
    status?: ("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked") | undefined;
    query?: string | undefined;
    tagIds?: Array<string> | undefined;
    filters?: Array<ClientsListInputFilters> | undefined;
};
export type ClientsOwnerBulkJobsCreateOutput = {
    id: string;
    ownerUserId: (string) | (null);
    status: ("queued") | ("running") | ("completed") | ("failed");
    phase: ("collect") | ("apply");
    matchedCount: number;
    collectedCount: number;
    processedCount: number;
    changedCount: number;
    errorCode: (string) | (null);
    errorMessage: (string) | (null);
    createdAt: string;
    updatedAt: string;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
};
export type ClientsTagsBulkJobsCreateOutput = {
    id: string;
    status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled");
    createdAt: string;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
    progress: ({
        completed: number;
        total: (number) | (null);
    }) | (null);
    error: ({
        code: string;
        message: string;
    }) | (null);
    result: ({
        operation: string;
        args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    }) | (null);
    mode: ("add") | ("remove");
    tagIds: Array<string>;
    changedCount: number;
    updatedAt: string;
};
export type ClientsTouchpointsGetOutput = {
    id: string;
    clientId: string;
    channel: (string) | (null);
    leadSource: (string) | (null);
    sourceType: ("form_entry") | ("slot_reservation") | ("chatbot_conversation") | ("ad_lead") | ("import") | ("manual") | ("whatsapp_message") | ("phone_call") | ("checkout") | ("outreach_event") | ("email_campaign_click");
    sourceId: string;
    occurredAt: string;
    utm: {
        source: (string) | (null);
        medium: (string) | (null);
        campaign: (string) | (null);
        term: (string) | (null);
        content: (string) | (null);
        campaignId: (string) | (null);
    };
    clickIds: {
        gclid: (string) | (null);
        gbraid: (string) | (null);
        wbraid: (string) | (null);
        fbclid: (string) | (null);
        fbc: (string) | (null);
        ttclid: (string) | (null);
        oppref: (string) | (null);
        ctwaClid: (string) | (null);
    };
    ad: {
        provider: (("google") | ("meta") | ("tiktok") | ("openai")) | (null);
        providerAccountId: (string) | (null);
        campaignId: (string) | (null);
        campaignName: (string) | (null);
        adGroupId: (string) | (null);
        adGroupName: (string) | (null);
        adId: (string) | (null);
        adName: (string) | (null);
    };
    landingPageUrl: (string) | (null);
    referrer: (string) | (null);
    visitorId: (string) | (null);
    emailCampaignId: (string) | (null);
    createdAt: string;
};
export type CommunicationsConversationsCreateOutput = {
    id: string;
    clientId: (ApiClientId) | (null);
    clientName: (string) | (null);
    channel: ("email") | ("sms") | ("whatsapp") | ("phone") | ("in_app");
    subject: (string) | (null);
    windowExpiresAt: (string) | (null);
    lastCustomerMessageAt: (string) | (null);
    phoneNumber: (string) | (null);
    profileName: (string) | (null);
    unreadCount: (number) | (null);
    assignedUserId: (ApiUserId) | (null);
    snoozedUntilAt: (string) | (null);
    trashedAt: (string) | (null);
    lastMessagePreview: (string) | (null);
    lastMessageDirection: (("inbound") | ("outbound")) | (null);
    lastMessageStatus: (("queued") | ("sent") | ("delivered") | ("failed") | ("read") | ("received")) | (null);
    lastMessageAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
    windowOpen: (boolean) | (null);
    done: (boolean) | (null);
    permanentDeletionAt: (string) | (null);
};
export type CommunicationsMessagesScheduledCancelOutput = {
    id: string;
    channel: ("email") | ("sms") | ("whatsapp");
    status: ("scheduled") | ("sending") | ("sent") | ("failed") | ("cancelled");
    scheduledAt: string;
    clientId: (string) | (null);
    conversationId: (string) | (null);
    authorUserId: (string) | (null);
    toAddress: (string) | (null);
    subject: (string) | (null);
    bodyPreview: (string) | (null);
    bodyText: (string) | (null);
    templateName: (string) | (null);
    attemptCount: number;
    nextAttemptAt: (string) | (null);
    messageId: (string) | (null);
    failure: ({
        code: string;
        message: string;
        reason: (string) | (null);
        recovery: ({
            operation: string;
            args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
            requiredFields: Array<string>;
        }) | (null);
    }) | (null);
    sentAt: (string) | (null);
    failedAt: (string) | (null);
    cancelledAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
    canEdit: boolean;
    canEditContent: boolean;
    canCancel: boolean;
};
export type CommunicationsMessagesScheduledCreateInputTemplate = {
    templateId?: string | undefined;
    name?: string | undefined;
    language?: string | undefined;
    variables?: Array<string> | undefined;
    header?: ({
        type: "text";
        text: string;
    }) | ({
        type: "image";
        storageObjectId?: string | undefined;
        providerMediaId?: string | undefined;
    }) | ({
        type: "video";
        storageObjectId?: string | undefined;
        providerMediaId?: string | undefined;
    }) | ({
        type: "document";
        storageObjectId?: string | undefined;
        providerMediaId?: string | undefined;
        fileName?: string | undefined;
    }) | undefined;
    buttons?: Array<({
        subType: "url";
        index: number;
        parameters: Array<{
            type: "text";
            text: string;
        }>;
    }) | ({
        subType: "quick_reply";
        index: number;
        parameters: Array<{
            type: "payload";
            payload: string;
        }>;
    })> | undefined;
};
export type CommunicationsReplyClassificationsCreateOutputDecision = {
    definition: string;
    adapter: (string) | (null);
    provider: (string) | (null);
    model: (string) | (null);
    questions: Array<CommunicationsReplyClassificationsCreateOutputQuestions>;
    failures: Array<{
        adapter: string;
        code: ("DECISION_PROVIDER_UNAVAILABLE") | ("DECISION_RATE_LIMITED") | ("DECISION_TIMEOUT") | ("DECISION_QUOTA_EXCEEDED") | ("DECISION_INVALID_REQUEST") | ("DECISION_AUTH_FAILED") | ("DECISION_INVALID_OUTPUT") | ("DECISION_ABSTAINED");
    }>;
};
export type CommunicationsReplyClassificationsCreateOutputQuestions = {
    name: string;
    value: string;
    outcome: ("accept") | ("reject") | ("abstain");
    abstainReason: (("band") | ("refused") | ("missing") | ("invalid_output") | ("unavailable")) | (null);
    topValue: (string) | (null);
    probability: (number) | (null);
    confidence: (number) | (null);
    calibration: (("native") | ("self_reported")) | (null);
    score: (number) | (null);
};
export type ContractsCancelOutput = {
    id: string;
    clientId: ApiClientId;
    templateId: (string) | (null);
    productId: (string) | (null);
    status: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired");
    title: string;
    deliveryMethod: ("email") | ("sms") | ("phone");
    signatureMode: ((("consent") | ("typed") | ("drawn")) | (null)) | (null);
    body: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    lineItems: Array<{
        id: string;
        productId: (string) | (null);
        label: string;
        description: (string) | (null);
        quantity: number;
        unitNetCents: number;
        unitGrossCents: number;
        taxRateBps: number;
        priceBasis: ("net") | ("gross");
        currency: ("EUR") | ("USD");
    }>;
    amountNetCents: number;
    amountGrossCents: number;
    totalNetCents: number;
    totalGrossCents: number;
    currency: ("EUR") | ("USD");
    dueDateDays: number;
    signedAt: (string) | (null);
    sentAt: (string) | (null);
    viewedAt: (string) | (null);
    paidAt: (string) | (null);
    cancelledAt: (string) | (null);
    cancellationReason: (("price") | ("timing") | ("scope") | ("duplicate") | ("client_request") | ("other")) | (null);
    cancellationReasonText: (string) | (null);
    expiresAt: (string) | (null);
    auditFileId: (string) | (null);
    auditStorageId: (string) | (null);
    documentFileId: (string) | (null);
    documentStorageId: (string) | (null);
    documentSha256: (string) | (null);
    documentRenderedAt: (string) | (null);
    clientName: (string) | (null);
    sentToEmail: (string) | (null);
    sentToPhone: (string) | (null);
    paymentConfig: (ContractsCancelOutputPaymentConfig) | (null);
    customSigningCheckboxes: Array<{
        id: string;
        text: {
            en: string;
            de: string;
        };
        required: boolean;
        checked: boolean;
    }>;
    failedPaymentAttempts: (number) | (null);
    externalDebtCollection: ({
        agencyName: string;
        reference: (string) | (null);
        note: (string) | (null);
        handedOverAt: string;
        outcome: (("collected") | ("partially_recovered") | ("uncollectible")) | (null);
        completedAt: (string) | (null);
    }) | (null);
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
};
export type ContractsCancelOutputInstallments = {
    enabled: boolean;
    maxDurationMonths: number;
    minMonths: (number) | (null);
    minAmountCents: (number) | (null);
    currency: (string) | (null);
    providerStrategies: (Array<("stripe_automatic") | ("paypal_automatic") | ("paypal_link") | ("manual")>) | (null);
    upfrontPayment: ({
        enabled: boolean;
        type: ("fixed") | ("percentage");
        value: number;
    }) | (null);
    interest: ({
        enabled: boolean;
        percentage: number;
    }) | (null);
    requireFailedAttempts: (number) | (null);
};
export type ContractsCancelOutputPaymentConfig = {
    mode: (("one_time") | ("subscription")) | (null);
    allowedMethods: ({
        card: (boolean) | (null);
        klarna: (boolean) | (null);
        paypal: (boolean) | (null);
        wallet: (boolean) | (null);
    }) | (null);
    installments: (ContractsCancelOutputInstallments) | (null);
    subscriptionConfig: (ContractsCancelOutputSubscriptionConfig) | (null);
};
export type ContractsCancelOutputSubscriptionConfig = {
    interval: ("monthly") | ("quarterly") | ("yearly");
    intervalCount: 1;
    audience: ("b2b_only") | ("b2c_and_b2b");
    offeringKind: ("ongoing_service") | ("digital_content_immediate_access");
    providerStrategies: Array<("stripe_connect") | ("paypal_vault") | ("manual")>;
    dunningPolicy: ("pause_and_notify") | ("cancel_after_dunning");
};
export type ContractsCsvExportGetInputFilters = {
    field: ("clientName") | ("productName") | ("title") | ("totalGrossCents") | ("totalNetCents") | ("sentAt") | ("signedAt") | ("paidAt") | ("expiresAt") | ("createdAt") | ("status");
    operator: ("equals") | ("not_equals") | ("contains") | ("not_contains") | ("starts_with") | ("ends_with") | ("is_empty") | ("is_not_empty") | ("in") | ("not_in") | ("after") | ("before") | ("greater_than") | ("less_than");
    value?: (string) | (number) | undefined;
    values?: Array<string> | undefined;
    logicalOperator?: ("and") | ("or") | undefined;
};
export type ContractsEnvelopesCompleteCompanyOutputEnvelope = {
    id: string;
    contractId: string;
    status: ("pending_customer") | ("pending_company") | ("completed") | ("cancelled");
    documentVersion: string;
    documentFileId: (string) | (null);
    documentStorageId: (string) | (null);
    documentSha256: (string) | (null);
    completedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
    recipients: Array<ContractsEnvelopesCompleteCompanyOutputRecipients>;
};
export type ContractsEnvelopesCompleteCompanyOutputRecipients = {
    id: string;
    envelopeId: string;
    role: ("customer") | ("company");
    order: (1) | (2);
    clientId: (string) | (null);
    userId: (string) | (null);
    displayName: string;
    status: ("pending") | ("active") | ("completed") | ("cancelled");
    signingEvidence: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    completedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type ContractsFromDraftCreateInputInstallments = {
    enabled: boolean;
    maxDurationMonths: number;
    minMonths?: number | undefined;
    minAmountCents?: number | undefined;
    currency?: string | undefined;
    providerStrategies?: Array<("stripe_automatic") | ("paypal_automatic") | ("paypal_link") | ("manual")> | undefined;
    upfrontPayment?: {
        enabled: boolean;
        type: ("fixed") | ("percentage");
        value: number;
    } | undefined;
    interest?: {
        enabled: boolean;
        percentage: number;
    } | undefined;
    requireFailedAttempts?: number | undefined;
};
export type ContractsFromDraftCreateInputPaymentConfig = {
    mode?: ("one_time") | ("subscription") | undefined;
    allowedMethods?: {
        card?: boolean | undefined;
        klarna?: boolean | undefined;
        paypal?: boolean | undefined;
        wallet?: boolean | undefined;
    } | undefined;
    installments?: ContractsFromDraftCreateInputInstallments | undefined;
    subscriptionConfig?: ContractsCancelOutputSubscriptionConfig | undefined;
};
export type ContractsFromDraftCreateOutput = {
    id: string;
    clientId: ApiClientId;
    templateId: (string) | (null);
    productId: (string) | (null);
    status: ("draft") | ("sent") | ("delivered") | ("delivery_delayed") | ("complained") | ("bounced") | ("opened") | ("clicked") | ("viewed") | ("signed") | ("withdrawn") | ("declined") | ("paid") | ("email_delivery_failed") | ("sms_delivery_failed") | ("cancelled") | ("warning_sent") | ("debt_collection_in_progress") | ("debt_collection_completed") | ("external_payment") | ("expired");
    title: string;
    deliveryMethod: ("email") | ("sms") | ("phone");
    signatureMode: (("consent") | ("typed") | ("drawn")) | (null);
    body: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    lineItems: Array<{
        id: string;
        productId: (string) | (null);
        label: string;
        description: (string) | (null);
        quantity: number;
        unitNetCents: number;
        unitGrossCents: number;
        taxRateBps: number;
        priceBasis: ("net") | ("gross");
        currency: ("EUR") | ("USD");
    }>;
    amountNetCents: number;
    amountGrossCents: number;
    totalNetCents: number;
    totalGrossCents: number;
    currency: ("EUR") | ("USD");
    dueDateDays: number;
    signedAt: (string) | (null);
    sentAt: (string) | (null);
    viewedAt: (string) | (null);
    paidAt: (string) | (null);
    cancelledAt: (string) | (null);
    cancellationReason: (("price") | ("timing") | ("scope") | ("duplicate") | ("client_request") | ("other")) | (null);
    cancellationReasonText: (string) | (null);
    expiresAt: (string) | (null);
    auditFileId: (string) | (null);
    auditStorageId: (string) | (null);
    documentFileId: (string) | (null);
    documentStorageId: (string) | (null);
    documentSha256: (string) | (null);
    documentRenderedAt: (string) | (null);
    clientName: (string) | (null);
    sentToEmail: (string) | (null);
    sentToPhone: (string) | (null);
    paymentConfig: (ContractsCancelOutputPaymentConfig) | (null);
    customSigningCheckboxes: Array<{
        id: string;
        text: {
            en: string;
            de: string;
        };
        required: boolean;
        checked: boolean;
    }>;
    failedPaymentAttempts: (number) | (null);
    externalDebtCollection: ({
        agencyName: string;
        reference: (string) | (null);
        note: (string) | (null);
        handedOverAt: string;
        outcome: (("collected") | ("partially_recovered") | ("uncollectible")) | (null);
        completedAt: (string) | (null);
    }) | (null);
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
};
export type ContractsGetOutputCapabilities = {
    canViewAuditLog: boolean;
    canResendEmail: boolean;
    canResendSms: boolean;
    canDownloadCertificate: boolean;
    canRegenerateAudit: boolean;
    canCopyPublicLink: boolean;
    canSendPaymentLink: boolean;
    canDownloadInvoice: boolean;
    canRegenerateInvoice: boolean;
    canRefundPayment: boolean;
    canVoidPayment: boolean;
    canRecordExternalPayment: boolean;
    canSendPaymentWarning: boolean;
    canSendToDebtCollection: boolean;
    canRecordExternalDebtCollection: boolean;
    canCompleteExternalDebtCollection: boolean;
    canCancel: boolean;
    canDelete: boolean;
    canEdit: boolean;
    canCreateEnvelope: boolean;
};
export type ContractsGetOutputPayments = {
    id: string;
    clientId: (string) | (null);
    contractId: (string) | (null);
    invoiceId: (string) | (null);
    meetingId: (string) | (null);
    status: ("pending") | ("requires_action") | ("succeeded") | ("failed") | ("refunded") | ("cancelled") | ("voided");
    type: ("product") | ("contract") | ("meeting");
    amountCents: number;
    currency: ("EUR") | ("USD");
    provider: string;
    paymentMethod: ("card") | ("klarna") | ("paypal") | ("visa") | ("mastercard") | ("amex") | ("stripe") | ("stripe_card") | ("bank_transfer") | ("transfer") | ("external_payment") | ("manual");
    createdAt: string;
    updatedAt: string;
    lineItems: Array<{
        productId: (string) | (null);
        name: string;
        description: (string) | (null);
        quantity: number;
        unitNetCents: number;
        unitGrossCents: number;
        currency: ("EUR") | ("USD");
        vatPercentage: number;
        vatExemptionReason: (string) | (null);
        priceBasis: (("net") | ("gross")) | (null);
    }>;
    dispute: ({
        state: ("inquiry") | ("open") | ("won") | ("lost") | ("closed");
        amountCents: number;
        currency: string;
        reason: (string) | (null);
        evidenceDueAt: (string) | (null);
        stateChangedAt: string;
    }) | (null);
};
export type ContractsPaymentRemindersGetOutputHistory = {
    id: string;
    stage: ("reminder_sent") | ("warning_sent");
    dunning: ({
        levelPosition: number;
        feeCents: number;
        interestCents: number;
        interestRateBps: number;
        currency: string;
    }) | (null);
    amountCents: ({
        openGrossCents: number;
        totalGrossCents: (number) | (null);
        currency: string;
    }) | (null);
    currency: (string) | (null);
    deliveryStatus: ("queued") | ("sent") | ("delivered") | ("read") | ("failed");
    channel: "email";
    sentAt: (string) | (null);
    recipientEmail: (string) | (null);
    createdAt: string;
};
export type ContractsTemplatesListOutputItems = {
    id: string;
    name: string;
    status: ("draft") | ("active") | ("archived");
    body: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    customSigningCheckboxes: Array<{
        id: string;
        text: {
            en: string;
            de: string;
        };
        required: boolean;
    }>;
    variables: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>;
    version: number;
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
};
export type ConversionsDealWonSettingsGetOutput = {
    id: "deal_won_settings";
    settings: {
        googleAds: {
            connected: boolean;
            conversionAction: (string) | (null);
        };
        metaAds: {
            connected: boolean;
            eventName: (string) | (null);
            suggestedEventName: string;
        };
        tiktok: {
            connected: boolean;
            eventName: (string) | (null);
            suggestedEventName: string;
        };
    };
    capabilities: {
        canManage: boolean;
    };
};
export type CrmWorkspaceTemplatesApplyInputAutomations = {
    id: string;
    ownership: ("template") | ("workspace");
    config: {
        name: string;
        description?: (string) | (null) | undefined;
        triggerEvent: string;
        graph: CrmWorkspaceTemplatesApplyInputGraph;
    };
    previous?: ({
        name: string;
        description?: (string) | (null) | undefined;
        triggerEvent: string;
        graph: CrmWorkspaceTemplatesApplyInputGraph;
    }) | (null) | undefined;
};
export type CrmWorkspaceTemplatesApplyInputChanges = {
    kind: ("custom_field") | ("saved_view") | ("automation");
    id: string;
    action: ("create") | ("update") | ("delete") | ("noop") | ("conflict");
    ownership: ("template") | ("workspace");
    summary: string;
    reason?: ((string) | (null)) | (null) | undefined;
    before: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    after: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    destructive: boolean;
};
export type CrmWorkspaceTemplatesApplyInputColumns = {
    field: (("name") | ("email") | ("firstName") | ("lastName") | ("phoneNumber") | ("status") | ("source") | ("birthDate") | ("company") | ("vatId") | ("buyerReference") | ("recommender") | ("createdAt") | ("updatedAt") | ("lastActivityAt") | ("nextFollowUpAt") | ("lastEngagedAt") | ("engagementStatus") | ("totalScore") | ("utm_source") | ("utm_medium") | ("utm_campaign") | ("utm_term") | ("utm_content") | ("owner") | ("tags")) | (string);
    width?: (number) | (null) | undefined;
    order: number;
};
export type CrmWorkspaceTemplatesApplyInputConditions = {
    id?: (string) | (null) | undefined;
    leftValue?: (Array<({
        type: "text";
        content?: (string) | (null) | undefined;
    }) | ({
        type: "variable";
        id?: (string) | (null) | undefined;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    operator?: (("equals") | ("not_equals") | ("contains") | ("not_contains") | ("greater_than") | ("less_than") | ("greater_than_or_equals") | ("less_than_or_equals") | ("is_empty") | ("is_not_empty")) | (null) | undefined;
    rightValue?: (Array<({
        type: "text";
        content?: (string) | (null) | undefined;
    }) | ({
        type: "variable";
        id?: (string) | (null) | undefined;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig = {
    name: string;
    label: string;
    type: ("text") | ("textarea") | ("number") | ("date") | ("datetime") | ("email") | ("phone_number") | ("address") | ("country") | ("dropdown") | ("select") | ("boolean") | ("currency") | ("url") | ("team_member");
    currency?: (("EUR") | ("USD")) | (null) | undefined;
    options?: Array<{
        id: string;
        value: string;
        index?: number | undefined;
    }> | undefined;
    required?: boolean | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig10 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    field?: (("total_score") | ("fit_score") | ("grade")) | (null) | undefined;
    operator?: (("gte") | ("lte") | ("eq")) | (null) | undefined;
    value: string;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig11 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig12 = {
    email?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    firstName?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    lastName?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    phoneNumber?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    company?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    status?: (string) | (null) | undefined;
    source?: (string) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig13 = {
    title: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    pipelineId?: (string) | (null) | undefined;
    stageId?: (string) | (null) | undefined;
    amountCents?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    currency?: (string) | (null) | undefined;
    expectedCloseDateInput?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig14 = {
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    followUpAtInput: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    note?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    assignee?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    visibility?: (("private") | ("assigned") | ("global")) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig15 = {
    mode: ("create") | ("create_and_send");
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    productId?: (string) | (null) | undefined;
    productQuantity?: number | undefined;
    description?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    amountNetCents?: (number) | (null) | undefined;
    currency?: (string) | (null) | undefined;
    taxRate?: (number) | (null) | undefined;
    amountQuantity?: number | undefined;
    dueDateDays?: number | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig16 = {
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    note: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig17 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    reason?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    priority?: (("low") | ("normal") | ("high")) | (null) | undefined;
    assignedUserId?: (string) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig18 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    source?: (("forms") | ("bookings") | ("webinars") | ("trials") | ("imports") | ("chatbots") | ("lead_ads") | ("inbound_messages") | ("outreach_replies") | ("manual_or_api")) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig19 = {
    cadenceId: string;
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    ownerUserId?: (string) | (null) | undefined;
    skipIfAlreadyEnrolled?: (boolean) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig2 = {
    connectionId: string;
    toolId: string;
    catalogRevision: number;
    arguments?: Record<string, (null) | (string) | (number) | (boolean) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined;
    itemsPath: string;
    itemIdPath: string;
    intervalMinutes?: number | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig20 = {
    sequenceId: string;
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig21 = {
    email?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    phoneNumber?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    createIfNotFound?: (boolean) | (null) | undefined;
    firstName?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    lastName?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    company?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    status?: (string) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig22 = {
    goal: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig23 = {
    bundleIds: Array<string>;
    memberId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    memberEmail?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    disableAccessEmail?: (boolean) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig24 = {
    courseIds: Array<string>;
    memberId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    memberEmail?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    disableAccessEmail?: (boolean) | (null) | undefined;
    sendLoginLink?: (boolean) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig25 = {
    email: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    firstName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    lastName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    phoneNumber?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    locale?: (("academy_default") | ("de") | ("en")) | (null) | undefined;
    disableWelcomeEmail?: (boolean) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig26 = {
    email: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig27 = {
    hubIds: Array<string>;
    memberId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    memberEmail?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig28 = {
    dealId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    expectedVersion: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    outcome: ("open") | ("won") | ("lost");
    lostReasonCode?: (("no_budget") | ("no_need") | ("bad_timing") | ("went_with_competitor") | ("unresponsive") | ("not_decision_maker") | ("price") | ("other")) | (null) | undefined;
    lostReasonText?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig29 = {
    dealId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    expectedVersion: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    stageId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    pipelineId?: (string) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig3 = {
    cadenceId?: (string) | (null) | undefined;
    exitReason?: ((("manual_stop") | ("cadence_archived") | ("replied") | ("call_answered") | ("meeting_booked") | ("tag_added") | ("deal_stage_changed") | ("unsubscribed") | ("client_unreachable")) | (null)) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig30 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    assigneeUserId: string;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig31 = {
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    eventType: ("payment_received") | ("contract_signed") | ("meeting_booked") | ("deal_won");
    providers?: (("all") | ("meta_ads") | ("google_ads") | ("tiktok") | ("openai_ads")) | (null) | undefined;
    valueCents?: (number) | (null) | undefined;
    currency?: (string) | (null) | undefined;
    dealId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    sourceEntityId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig32 = {
    productId: string;
    templateId: string;
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    deliveryMethod: ("email") | ("sms");
    date?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    invoiceCreation?: ("signature") | ("payment") | undefined;
    dueDateDays?: number | undefined;
    contractId?: (string) | (null) | undefined;
    amountNet?: (number) | (null) | undefined;
    amountGross?: (number) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig33 = {
    recipientUserIds: Array<string>;
    title: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    body?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    entityType?: (string) | (null) | undefined;
    entityId?: (string) | (null) | undefined;
    ctaPath?: (string) | (null) | undefined;
    ctaHash?: (string) | (null) | undefined;
    channels?: Array<("in_app") | ("push")> | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig34 = {
    mode: ("template") | ("draft");
    templateOfferId?: (string) | (null) | undefined;
    title?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    offerId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig35 = {
    recipientLogic: string;
    recipientStaticPhone?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    recipientFieldKey?: (string) | (null) | undefined;
    messageBody: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    clientId?: (string) | (null) | undefined;
    providerAccountId?: (string) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig36 = {
    templateName?: (string) | (null) | undefined;
    templateLanguage?: (string) | (null) | undefined;
    messageType?: (string) | (null) | undefined;
    recipientLogic: string;
    recipient?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    recipientStaticPhone?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    recipientFieldKey?: (string) | (null) | undefined;
    messageBody?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    templateVariables?: ((Record<string, Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>>) | (string)) | (null) | undefined;
    clientId?: (string) | (null) | undefined;
    providerAccountId?: (string) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig37 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    cadenceId?: (string) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig38 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    sequenceId?: (string) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig39 = {
    dealId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    expectedVersion: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    title?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    description?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    amountCents?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    currency?: (string) | (null) | undefined;
    expectedCloseDateInput?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    ownerUserId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig4 = {
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    tags: Array<string>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig40 = {
    mode?: (("duration") | ("until_timestamp") | ("send_window") | ("for_event")) | (null) | undefined;
    durationValue?: (number) | (null) | undefined;
    unit?: (("minutes") | ("hours") | ("days")) | (null) | undefined;
    timestamp?: (Array<({
        type: "text";
        content?: (string) | (null) | undefined;
    }) | ({
        type: "variable";
        id?: (string) | (null) | undefined;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    offsetDirection?: (("before") | ("after")) | (null) | undefined;
    offsetValue?: (number) | (null) | undefined;
    offsetUnit?: (("minutes") | ("hours") | ("days")) | (null) | undefined;
    daysOfWeek?: (Array<number>) | (null) | undefined;
    startHour?: (number) | (null) | undefined;
    startMinute?: (number) | (null) | undefined;
    endHour?: (number) | (null) | undefined;
    endMinute?: (number) | (null) | undefined;
    timezone?: (string) | (null) | undefined;
    eventType?: (string) | (null) | undefined;
    correlationClientId?: (Array<({
        type: "text";
        content?: (string) | (null) | undefined;
    }) | ({
        type: "variable";
        id?: (string) | (null) | undefined;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    timeoutValue?: (number) | (null) | undefined;
    timeoutUnit?: (("minutes") | ("hours") | ("days")) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig41 = {
    url: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    method: ("GET") | ("POST") | ("PUT") | ("PATCH") | ("DELETE");
    headers?: (Array<CrmWorkspaceTemplatesApplyInputHeaders>) | (null) | undefined;
    contentType?: (string) | (null) | undefined;
    body?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    authType?: (("none") | ("bearer") | ("basic") | ("api_key")) | (null) | undefined;
    authBearerToken?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    authBasicUsername?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    authBasicPassword?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    authApiKeyHeader?: (string) | (null) | undefined;
    authApiKeyValue?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    timeoutMs?: (number) | (null) | undefined;
    followRedirects?: (boolean) | (null) | undefined;
    retryEnabled?: (boolean) | (null) | undefined;
    retryCount?: (number) | (null) | undefined;
    retryDelayMs?: (number) | (null) | undefined;
    retryOnStatus?: (Array<number>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig42 = {
    recipientInput: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    subject?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    body?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    emailTemplateId?: (string) | (null) | undefined;
    emailComponents?: (Array<{
        id?: (string) | (null) | undefined;
        type: ("heading") | ("text") | ("form_fields_table") | ("image") | ("divider") | ("button");
        props: CrmWorkspaceTemplatesApplyInputProps;
    }>) | (null) | undefined;
    emailTemplateName?: (string) | (null) | undefined;
    emailPurpose?: (("marketing") | ("transactional")) | (null) | undefined;
    senderEmailAccountId?: (string) | (null) | undefined;
    senderDomainId?: (string) | (null) | undefined;
    clientId?: (string) | (null) | undefined;
    providerAccountId?: (string) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig43 = {
    targetAutomationId: string;
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    payload?: (Array<CrmWorkspaceTemplatesApplyInputHeaders>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig44 = {
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    firstName?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    lastName?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    email?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    phoneNumber?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    company?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    status?: (string) | (null) | undefined;
    customFields?: (Array<CrmWorkspaceTemplatesApplyInputHeaders>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig45 = {
    name?: (string) | (null) | undefined;
    input: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    context?: (Array<CrmWorkspaceTemplatesApplyInputContext>) | (null) | undefined;
    branches: Array<{
        id: string;
        label: string;
        description: string;
    }>;
};
export type CrmWorkspaceTemplatesApplyInputConfig46 = {
    name?: (string) | (null) | undefined;
    input: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    context?: (Array<CrmWorkspaceTemplatesApplyInputContext>) | (null) | undefined;
    rubric: {
        targetCustomerProfile: string;
        disqualifiers: Array<string>;
        requiredSignals: Array<string>;
    };
};
export type CrmWorkspaceTemplatesApplyInputConfig47 = {
    filterType?: ("if_condition") | (null) | undefined;
    conditionGroups?: (Array<{
        id?: (string) | (null) | undefined;
        conditions?: (Array<CrmWorkspaceTemplatesApplyInputConditions>) | (null) | undefined;
        logicOperator?: (("and") | ("or")) | (null) | undefined;
    }>) | (null) | undefined;
    groupLogicOperator?: (("and") | ("or")) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig48 = {
    tool?: (CrmWorkspaceTemplatesApplyInputTool) | (null) | undefined;
    arguments?: (Record<string, Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig5 = {
    prompt: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    model?: (string) | (null) | undefined;
    provider?: (string) | (null) | undefined;
    temperature?: (number) | (null) | undefined;
    maxTokens?: (number) | (null) | undefined;
    responseFormat?: (string) | (null) | undefined;
    outputSchema?: (Record<string, ({
        type: "string";
    }) | ({
        type: "number";
    }) | ({
        type: "boolean";
    }) | ({
        type: "enum";
        values: Array<string>;
    })>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig6 = {
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    ownerUserId: string;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig7 = {
    targetAutomationId?: (string) | (null) | undefined;
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig8 = {
    newStatus: string;
    clientId?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputConfig9 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
    audienceId: string;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesApplyInputContext = {
    label: string;
    value: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>;
};
export type CrmWorkspaceTemplatesApplyInputEdges = {
    id: string;
    source: string;
    target: string;
    sourceHandle?: (string) | (null) | undefined;
    targetHandle?: (string) | (null) | undefined;
    type?: (string) | (null) | undefined;
    animated?: (boolean) | (null) | undefined;
    label?: (string) | (null) | undefined;
    condition?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    style?: (Record<string, (string) | (number)>) | (null) | undefined;
};
export type CrmWorkspaceTemplatesApplyInputExpected = {
    name: string;
    label: string;
    type: ("text") | ("textarea") | ("number") | ("date") | ("datetime") | ("email") | ("phone_number") | ("address") | ("country") | ("dropdown") | ("select") | ("boolean") | ("currency") | ("url") | ("team_member");
    currency?: (("EUR") | ("USD")) | (null) | undefined;
    options?: Array<{
        id: string;
        value: string;
        index?: number | undefined;
    }> | undefined;
    required?: boolean | undefined;
    archived: boolean;
};
export type CrmWorkspaceTemplatesApplyInputFilters = {
    id?: (string) | (null) | undefined;
    field: (("name") | ("email") | ("firstName") | ("lastName") | ("phoneNumber") | ("status") | ("source") | ("birthDate") | ("company") | ("vatId") | ("buyerReference") | ("recommender") | ("createdAt") | ("updatedAt") | ("lastActivityAt") | ("nextFollowUpAt") | ("lastEngagedAt") | ("engagementStatus") | ("totalScore") | ("utm_source") | ("utm_medium") | ("utm_campaign") | ("utm_term") | ("utm_content") | ("owner") | ("tags")) | (string);
    operator: ("equals") | ("not_equals") | ("contains") | ("not_contains") | ("starts_with") | ("ends_with") | ("is_empty") | ("is_not_empty") | ("in") | ("not_in") | ("after") | ("before") | ("greater_than") | ("less_than");
    value?: (string) | (null) | undefined;
    values?: (Array<string>) | (null) | undefined;
    type?: (string) | (null) | undefined;
    logicalOperator?: (("and") | ("or")) | (null) | undefined;
    disabled?: (boolean) | (null) | undefined;
    disabledReason?: (string) | (null) | undefined;
};
export type CrmWorkspaceTemplatesApplyInputGraph = {
    nodes: Array<(CrmWorkspaceTemplatesApplyInputNodes) | (CrmWorkspaceTemplatesApplyInputNodes97) | (CrmWorkspaceTemplatesApplyInputNodes2) | (CrmWorkspaceTemplatesApplyInputNodes3) | (CrmWorkspaceTemplatesApplyInputNodes4) | (CrmWorkspaceTemplatesApplyInputNodes5) | (CrmWorkspaceTemplatesApplyInputNodes6) | (CrmWorkspaceTemplatesApplyInputNodes7) | (CrmWorkspaceTemplatesApplyInputNodes8) | (CrmWorkspaceTemplatesApplyInputNodes9) | (CrmWorkspaceTemplatesApplyInputNodes10) | (CrmWorkspaceTemplatesApplyInputNodes11) | (CrmWorkspaceTemplatesApplyInputNodes12) | (CrmWorkspaceTemplatesApplyInputNodes13) | (CrmWorkspaceTemplatesApplyInputNodes14) | (CrmWorkspaceTemplatesApplyInputNodes15) | (CrmWorkspaceTemplatesApplyInputNodes16) | (CrmWorkspaceTemplatesApplyInputNodes17) | (CrmWorkspaceTemplatesApplyInputNodes18) | (CrmWorkspaceTemplatesApplyInputNodes19) | (CrmWorkspaceTemplatesApplyInputNodes20) | (CrmWorkspaceTemplatesApplyInputNodes21) | (CrmWorkspaceTemplatesApplyInputNodes22) | (CrmWorkspaceTemplatesApplyInputNodes23) | (CrmWorkspaceTemplatesApplyInputNodes24) | (CrmWorkspaceTemplatesApplyInputNodes25) | (CrmWorkspaceTemplatesApplyInputNodes26) | (CrmWorkspaceTemplatesApplyInputNodes27) | (CrmWorkspaceTemplatesApplyInputNodes28) | (CrmWorkspaceTemplatesApplyInputNodes29) | (CrmWorkspaceTemplatesApplyInputNodes30) | (CrmWorkspaceTemplatesApplyInputNodes31) | (CrmWorkspaceTemplatesApplyInputNodes32) | (CrmWorkspaceTemplatesApplyInputNodes33) | (CrmWorkspaceTemplatesApplyInputNodes34) | (CrmWorkspaceTemplatesApplyInputNodes35) | (CrmWorkspaceTemplatesApplyInputNodes36) | (CrmWorkspaceTemplatesApplyInputNodes37) | (CrmWorkspaceTemplatesApplyInputNodes38) | (CrmWorkspaceTemplatesApplyInputNodes39) | (CrmWorkspaceTemplatesApplyInputNodes40) | (CrmWorkspaceTemplatesApplyInputNodes41) | (CrmWorkspaceTemplatesApplyInputNodes42) | (CrmWorkspaceTemplatesApplyInputNodes43) | (CrmWorkspaceTemplatesApplyInputNodes44) | (CrmWorkspaceTemplatesApplyInputNodes45) | (CrmWorkspaceTemplatesApplyInputNodes46) | (CrmWorkspaceTemplatesApplyInputNodes47) | (CrmWorkspaceTemplatesApplyInputNodes48) | (CrmWorkspaceTemplatesApplyInputNodes49) | (CrmWorkspaceTemplatesApplyInputNodes50) | (CrmWorkspaceTemplatesApplyInputNodes51) | (CrmWorkspaceTemplatesApplyInputNodes52) | (CrmWorkspaceTemplatesApplyInputNodes53) | (CrmWorkspaceTemplatesApplyInputNodes54) | (CrmWorkspaceTemplatesApplyInputNodes55) | (CrmWorkspaceTemplatesApplyInputNodes56) | (CrmWorkspaceTemplatesApplyInputNodes57) | (CrmWorkspaceTemplatesApplyInputNodes58) | (CrmWorkspaceTemplatesApplyInputNodes59) | (CrmWorkspaceTemplatesApplyInputNodes60) | (CrmWorkspaceTemplatesApplyInputNodes61) | (CrmWorkspaceTemplatesApplyInputNodes62) | (CrmWorkspaceTemplatesApplyInputNodes63) | (CrmWorkspaceTemplatesApplyInputNodes64) | (CrmWorkspaceTemplatesApplyInputNodes65) | (CrmWorkspaceTemplatesApplyInputNodes66) | (CrmWorkspaceTemplatesApplyInputNodes67) | (CrmWorkspaceTemplatesApplyInputNodes68) | (CrmWorkspaceTemplatesApplyInputNodes69) | (CrmWorkspaceTemplatesApplyInputNodes70) | (CrmWorkspaceTemplatesApplyInputNodes71) | (CrmWorkspaceTemplatesApplyInputNodes72) | (CrmWorkspaceTemplatesApplyInputNodes73) | (CrmWorkspaceTemplatesApplyInputNodes74) | (CrmWorkspaceTemplatesApplyInputNodes75) | (CrmWorkspaceTemplatesApplyInputNodes76) | (CrmWorkspaceTemplatesApplyInputNodes77) | (CrmWorkspaceTemplatesApplyInputNodes98) | (CrmWorkspaceTemplatesApplyInputNodes78) | (CrmWorkspaceTemplatesApplyInputNodes79) | (CrmWorkspaceTemplatesApplyInputNodes80) | (CrmWorkspaceTemplatesApplyInputNodes81) | (CrmWorkspaceTemplatesApplyInputNodes82) | (CrmWorkspaceTemplatesApplyInputNodes83) | (CrmWorkspaceTemplatesApplyInputNodes84) | (CrmWorkspaceTemplatesApplyInputNodes85) | (CrmWorkspaceTemplatesApplyInputNodes86) | (CrmWorkspaceTemplatesApplyInputNodes87) | (CrmWorkspaceTemplatesApplyInputNodes88) | (CrmWorkspaceTemplatesApplyInputNodes89) | (CrmWorkspaceTemplatesApplyInputNodes90) | (CrmWorkspaceTemplatesApplyInputNodes91) | (CrmWorkspaceTemplatesApplyInputNodes92) | (CrmWorkspaceTemplatesApplyInputNodes93) | (CrmWorkspaceTemplatesApplyInputNodes94) | (CrmWorkspaceTemplatesApplyInputNodes95) | (CrmWorkspaceTemplatesApplyInputNodes99) | (CrmWorkspaceTemplatesApplyInputNodes100) | (CrmWorkspaceTemplatesApplyInputNodes101) | (CrmWorkspaceTemplatesApplyInputNodes147) | (CrmWorkspaceTemplatesApplyInputNodes102) | (CrmWorkspaceTemplatesApplyInputNodes103) | (CrmWorkspaceTemplatesApplyInputNodes104) | (CrmWorkspaceTemplatesApplyInputNodes105) | (CrmWorkspaceTemplatesApplyInputNodes106) | (CrmWorkspaceTemplatesApplyInputNodes107) | (CrmWorkspaceTemplatesApplyInputNodes108) | (CrmWorkspaceTemplatesApplyInputNodes109) | (CrmWorkspaceTemplatesApplyInputNodes110) | (CrmWorkspaceTemplatesApplyInputNodes111) | (CrmWorkspaceTemplatesApplyInputNodes112) | (CrmWorkspaceTemplatesApplyInputNodes113) | (CrmWorkspaceTemplatesApplyInputNodes114) | (CrmWorkspaceTemplatesApplyInputNodes115) | (CrmWorkspaceTemplatesApplyInputNodes116) | (CrmWorkspaceTemplatesApplyInputNodes117) | (CrmWorkspaceTemplatesApplyInputNodes118) | (CrmWorkspaceTemplatesApplyInputNodes140) | (CrmWorkspaceTemplatesApplyInputNodes119) | (CrmWorkspaceTemplatesApplyInputNodes120) | (CrmWorkspaceTemplatesApplyInputNodes121) | (CrmWorkspaceTemplatesApplyInputNodes122) | (CrmWorkspaceTemplatesApplyInputNodes123) | (CrmWorkspaceTemplatesApplyInputNodes124) | (CrmWorkspaceTemplatesApplyInputNodes125) | (CrmWorkspaceTemplatesApplyInputNodes126) | (CrmWorkspaceTemplatesApplyInputNodes127) | (CrmWorkspaceTemplatesApplyInputNodes128) | (CrmWorkspaceTemplatesApplyInputNodes129) | (CrmWorkspaceTemplatesApplyInputNodes141) | (CrmWorkspaceTemplatesApplyInputNodes130) | (CrmWorkspaceTemplatesApplyInputNodes131) | (CrmWorkspaceTemplatesApplyInputNodes132) | (CrmWorkspaceTemplatesApplyInputNodes133) | (CrmWorkspaceTemplatesApplyInputNodes134) | (CrmWorkspaceTemplatesApplyInputNodes135) | (CrmWorkspaceTemplatesApplyInputNodes142) | (CrmWorkspaceTemplatesApplyInputNodes143) | (CrmWorkspaceTemplatesApplyInputNodes136) | (CrmWorkspaceTemplatesApplyInputNodes144) | (CrmWorkspaceTemplatesApplyInputNodes145) | (CrmWorkspaceTemplatesApplyInputNodes146) | (CrmWorkspaceTemplatesApplyInputNodes137) | (CrmWorkspaceTemplatesApplyInputNodes96) | (CrmWorkspaceTemplatesApplyInputNodes138) | (CrmWorkspaceTemplatesApplyInputNodes139)>;
    edges?: Array<CrmWorkspaceTemplatesApplyInputEdges> | undefined;
    clientRules?: ({
        entry?: ("every_time") | ("once_per_client") | ("not_while_active") | undefined;
        exitEvents?: Array<string> | undefined;
    }) | (null) | undefined;
};
export type CrmWorkspaceTemplatesApplyInputHeaders = {
    key?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
    value?: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content?: (string) | (null) | undefined;
        label?: (string) | (null) | undefined;
        dataType?: (string) | (null) | undefined;
        entity?: (string) | (null) | undefined;
        iconName?: (string) | (null) | undefined;
    })>) | (null) | undefined;
};
export type CrmWorkspaceTemplatesApplyInputNodes = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "account_deleted";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes10 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "chatbot_lead_created";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        chatbotId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes100 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "ai_generate";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig5;
};
export type CrmWorkspaceTemplatesApplyInputNodes101 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "assign_client_owner";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig6;
};
export type CrmWorkspaceTemplatesApplyInputNodes102 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "cancel_running_automations";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig7;
};
export type CrmWorkspaceTemplatesApplyInputNodes103 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "change_client_status";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig8;
};
export type CrmWorkspaceTemplatesApplyInputNodes104 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "check_audience_membership";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig9;
};
export type CrmWorkspaceTemplatesApplyInputNodes105 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "check_lead_score";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig10;
};
export type CrmWorkspaceTemplatesApplyInputNodes106 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "complete_follow_up";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig11;
};
export type CrmWorkspaceTemplatesApplyInputNodes107 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "create_client";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig12;
};
export type CrmWorkspaceTemplatesApplyInputNodes108 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "create_deal";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig13;
};
export type CrmWorkspaceTemplatesApplyInputNodes109 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "create_follow_up";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig14;
};
export type CrmWorkspaceTemplatesApplyInputNodes11 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "client_birthday";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        daysBefore?: number | undefined;
        runTime?: string | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes110 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "create_invoice";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig15;
};
export type CrmWorkspaceTemplatesApplyInputNodes111 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "create_note";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig16;
};
export type CrmWorkspaceTemplatesApplyInputNodes112 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "delete_client";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig11;
};
export type CrmWorkspaceTemplatesApplyInputNodes113 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "enqueue_power_dialer";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig17;
};
export type CrmWorkspaceTemplatesApplyInputNodes114 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "enrich_client";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig18;
};
export type CrmWorkspaceTemplatesApplyInputNodes115 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "enroll_in_sales_cadence";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig19;
};
export type CrmWorkspaceTemplatesApplyInputNodes116 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "enroll_in_sequence";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig20;
};
export type CrmWorkspaceTemplatesApplyInputNodes117 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "find_client";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig21;
};
export type CrmWorkspaceTemplatesApplyInputNodes118 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "flow_start_run";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig22;
};
export type CrmWorkspaceTemplatesApplyInputNodes119 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "learningsuite_add_bundles";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig23;
};
export type CrmWorkspaceTemplatesApplyInputNodes12 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "client_created";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes120 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "learningsuite_add_courses";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig24;
};
export type CrmWorkspaceTemplatesApplyInputNodes121 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "learningsuite_create_member";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig25;
};
export type CrmWorkspaceTemplatesApplyInputNodes122 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "learningsuite_get_member_by_email";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig26;
};
export type CrmWorkspaceTemplatesApplyInputNodes123 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "learningsuite_give_hub_access";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig27;
};
export type CrmWorkspaceTemplatesApplyInputNodes124 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "mark_deal_outcome";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig28;
};
export type CrmWorkspaceTemplatesApplyInputNodes125 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "move_deal_stage";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig29;
};
export type CrmWorkspaceTemplatesApplyInputNodes126 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "reassign_follow_up";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig30;
};
export type CrmWorkspaceTemplatesApplyInputNodes127 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "record_conversion_event";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig31;
};
export type CrmWorkspaceTemplatesApplyInputNodes128 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "remove_tag";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig4;
};
export type CrmWorkspaceTemplatesApplyInputNodes129 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "send_contract";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig32;
};
export type CrmWorkspaceTemplatesApplyInputNodes13 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "client_deleted";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes130 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "send_notification";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig33;
};
export type CrmWorkspaceTemplatesApplyInputNodes131 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "send_offer";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig34;
};
export type CrmWorkspaceTemplatesApplyInputNodes132 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "send_sms";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig35;
};
export type CrmWorkspaceTemplatesApplyInputNodes133 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "send_whatsapp";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig36;
};
export type CrmWorkspaceTemplatesApplyInputNodes134 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "stop_sales_cadence";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig37;
};
export type CrmWorkspaceTemplatesApplyInputNodes135 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "stop_sequence";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig38;
};
export type CrmWorkspaceTemplatesApplyInputNodes136 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "update_deal";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig39;
};
export type CrmWorkspaceTemplatesApplyInputNodes137 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "wait_until";
    kind: "wait";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig40;
};
export type CrmWorkspaceTemplatesApplyInputNodes138 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "path_parent";
    kind: "path";
    configVersion?: (number) | (null) | undefined;
    config: {
        branches: Array<{
            id: string;
            name?: (string) | (null) | undefined;
            targetNodeId?: (string) | (null) | undefined;
            conditions?: (Array<CrmWorkspaceTemplatesApplyInputConditions>) | (null) | undefined;
            logicOperator?: (("and") | ("or")) | (null) | undefined;
        }>;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes139 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "path_child";
    kind: "path";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: (string) | (null) | undefined;
        labelLetter?: (string) | (null) | undefined;
        conditions?: (Array<CrmWorkspaceTemplatesApplyInputConditions>) | (null) | undefined;
        logicOperator?: (("and") | ("or")) | (null) | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes14 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "client_enriched";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes140 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "http_request";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig41;
};
export type CrmWorkspaceTemplatesApplyInputNodes141 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "send_email";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig42;
};
export type CrmWorkspaceTemplatesApplyInputNodes142 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "trigger_automation";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig43;
};
export type CrmWorkspaceTemplatesApplyInputNodes143 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "update_client";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig44;
};
export type CrmWorkspaceTemplatesApplyInputNodes144 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "ai_route";
    kind: "path";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig45;
};
export type CrmWorkspaceTemplatesApplyInputNodes145 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "ai_qualify_gate";
    kind: "path";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig46;
};
export type CrmWorkspaceTemplatesApplyInputNodes146 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "if_condition";
    kind: "filter";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig47;
};
export type CrmWorkspaceTemplatesApplyInputNodes147 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "call_external_tool";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig48;
};
export type CrmWorkspaceTemplatesApplyInputNodes15 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "client_inactivity";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        basis: ("no_client_activity") | ("no_reply_after_outbound") | ("no_meeting_booked") | ("no_completed_session") | ("status_unchanged_since_created");
        days: number;
        status?: ((string) | (null)) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes16 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "client_lifecycle_event";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        eventName?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes17 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "client_owner_changed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes18 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "client_status_changed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes19 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "client_updated";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes2 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "audience_membership_changed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        audienceId?: (string) | (null) | undefined;
        change?: (("any") | ("entered") | ("exited")) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes20 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "commercial_subscription_cancelled";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes21 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "contract_anniversary";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        daysBefore?: number | undefined;
        runTime?: string | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes22 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "contract_cancelled";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes23 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "contract_opened";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes24 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "contract_sent";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes25 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "contract_signed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes26 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "contract_viewed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes27 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "deal_created";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes28 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "deal_lost";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        lostReasonCode?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes29 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "deal_stage_changed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        pipelineId?: (string) | (null) | undefined;
        fromStageId?: (string) | (null) | undefined;
        toStageId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes3 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "call_completed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes30 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "deal_won";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes31 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "dunning_level_escalated";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        dunningLevel?: ((number) | (null)) | (null) | undefined;
        previousLevel?: ((number) | (null)) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes32 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "email_bounced";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        bounceType?: ((("any") | ("hard") | ("soft")) | (null)) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes33 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "email_link_clicked";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        linkUrl?: ((string) | (null)) | (null) | undefined;
        linkUrlMatch?: ((("contains") | ("equals")) | (null)) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes34 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "email_opened";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes35 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "email_unsubscribed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        unsubscribeSource?: ((("any") | ("campaign") | ("sequence")) | (null)) | (null) | undefined;
        campaignId?: (string) | (null) | undefined;
        sequenceId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes36 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "follow_up_completed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes37 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "follow_up_overdue";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes38 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "form_submission";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        formId: string;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes39 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "group_session_attendee_attended";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes4 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "call_inbound_missed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes40 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "group_session_attendee_no_show";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes41 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "group_session_ended";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes42 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "inbound_message_received";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        channel?: (("any") | ("email") | ("sms") | ("whatsapp")) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes43 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "inbound_reply_classified";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes44 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "incoming_webhook";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes45 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "invoice_overdue";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes46 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "lead_score_grade_changed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        nextGrade?: (("any") | ("cold") | ("warm") | ("hot") | ("sales_ready")) | (null) | undefined;
        direction?: (("any") | ("up") | ("down")) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes47 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "lead_score_threshold_crossed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        threshold?: (("10") | ("20") | ("30") | ("40") | ("50") | ("60") | ("70") | ("80") | ("90") | ("100")) | (null) | undefined;
        direction?: (("any") | ("up") | ("down")) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes48 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "marketing_link_clicked";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        linkId?: (string) | (null) | undefined;
        campaignId?: (string) | (null) | undefined;
        slug?: (string) | (null) | undefined;
        clientId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes49 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "meeting_booked";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes5 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "call_not_reached";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes50 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "meeting_cancelled_by_guest";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes51 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "meeting_cancelled_by_host";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes52 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "meeting_completed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes53 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "meeting_no_show";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes54 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "meeting_reminder";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        reminderOffset?: (number) | (null) | undefined;
        reminderUnit?: (("minutes") | ("hours") | ("days")) | (null) | undefined;
        meetingTypeId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes55 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "meeting_rescheduled";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes56 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "note_created";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes57 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "offer_accepted";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes58 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "offer_declined";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes59 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "offer_expired";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes6 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "call_started";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes60 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "offer_finalized";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes61 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "offer_sent";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes62 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "offer_viewed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes63 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "outreach_lead_status_changed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes64 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "outreach_video_viewed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes65 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "payment_failed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes66 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "payment_method_updated";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes67 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "payment_received";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        productId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes68 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "payment_refunded";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes69 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "payment_upcoming";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes7 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "chargeback_received";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes70 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "plan_cancelled";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes71 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "plan_completed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes72 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "plan_created";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes73 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "plan_revised";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes74 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "program_end_approaching";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        daysBefore?: number | undefined;
        runTime?: string | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes75 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "recurring_schedule";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        weekday?: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday") | undefined;
        runTime?: string | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes76 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "review_received";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        platform?: (("any") | ("google") | ("moreflow")) | (null) | undefined;
        reviewSourceId?: (string) | (null) | undefined;
        rating?: (("1") | ("2") | ("3") | ("4") | ("5") | ("any")) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes77 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "sales_cadence_completed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        cadenceId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes78 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "subscription_cancel_scheduled";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes79 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "subscription_cancelled";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes8 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "chatbot_conversation_started";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        chatbotId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes80 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "subscription_created";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes81 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "subscription_defaulted";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes82 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "subscription_payment_failed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes83 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "subscription_renewed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes84 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "subscription_withdrawn";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes85 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "tag_added";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        tagId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes86 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "tag_removed";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        tagId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes87 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "video_share_watch_milestone_reached";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        milestone?: (("25") | ("50") | ("75") | ("100")) | (null) | undefined;
        sequenceId?: (string) | (null) | undefined;
        salesCadenceId?: (string) | (null) | undefined;
        hostedVideoId?: (string) | (null) | undefined;
        emailCampaignId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes88 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "webinar_attendance_finalized";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes89 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "webinar_attendee_joined";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes9 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "chatbot_handoff_requested";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        chatbotId?: (string) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes90 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "webinar_chat_message_sent";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes91 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "webinar_offer_clicked";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes92 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "webinar_offer_purchased";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes93 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "webinar_replay_published";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes94 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "webinar_replay_registered";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes95 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "webinar_watch_milestone_reached";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: {
        milestone?: (("25") | ("50") | ("75") | ("100")) | (null) | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes96 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "join";
    kind: "join";
    configVersion?: (number) | (null) | undefined;
    config: {
        mode?: ("any") | ("all") | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputNodes97 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "api_poll";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig2;
};
export type CrmWorkspaceTemplatesApplyInputNodes98 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "sales_cadence_exited";
    kind: "trigger";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig3;
};
export type CrmWorkspaceTemplatesApplyInputNodes99 = {
    id: string;
    type: string;
    position?: ({
        x: number;
        y: number;
    }) | (null) | undefined;
    next?: Array<string> | undefined;
    data?: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null) | undefined;
    definitionId: "add_tag";
    kind: "action";
    configVersion?: (number) | (null) | undefined;
    config: CrmWorkspaceTemplatesApplyInputConfig4;
};
export type CrmWorkspaceTemplatesApplyInputParameters = {
    pointer: string;
    title?: (string) | (null) | undefined;
    description?: (string) | (null) | undefined;
    type: ("string") | ("number") | ("integer") | ("boolean") | ("json");
    format?: (("email") | ("url") | ("date")) | (null) | undefined;
    enumValues?: (Array<string>) | (null) | undefined;
    required: boolean;
};
export type CrmWorkspaceTemplatesApplyInputProps = {
    content?: string | undefined;
    alignment?: string | undefined;
    fontSize?: string | undefined;
    fontWeight?: string | undefined;
    fontFamily?: (string) | (null) | undefined;
    src?: string | undefined;
    alt?: string | undefined;
    text?: string | undefined;
    url?: string | undefined;
    size?: string | undefined;
    width?: string | undefined;
    backgroundColor?: string | undefined;
    textColor?: string | undefined;
    label?: string | undefined;
    fields?: Array<{
        label: string;
        value: string;
    }> | undefined;
};
export type CrmWorkspaceTemplatesApplyInputRetire = {
    kind: "saved_view";
    id: string;
    ownership: "template";
    expected: {
        name: string;
        type: ("table") | ("kanban");
        settings?: CrmWorkspaceTemplatesApplyInputSettings | undefined;
        filters?: Array<CrmWorkspaceTemplatesApplyInputFilters> | undefined;
        favorite?: boolean | undefined;
        global?: boolean | undefined;
        order?: number | undefined;
    };
};
export type CrmWorkspaceTemplatesApplyInputSettings = {
    resource?: (("clients") | ("contracts") | ("deals")) | (null) | undefined;
    columns?: (Array<CrmWorkspaceTemplatesApplyInputColumns>) | (null) | undefined;
    hiddenStatuses?: (Array<("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked")>) | (null) | undefined;
    statusOrder?: (Array<("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked")>) | (null) | undefined;
    sort?: ({
        field: string;
        direction: ("asc") | ("desc");
    }) | (null) | undefined;
};
export type CrmWorkspaceTemplatesApplyInputTemplate = {
    schemaVersion: 1;
    templateId: string;
    templateVersion: number;
    name: string;
    compatibility: {
        minSchemaVersion: 1;
        maxSchemaVersion?: (number) | (null) | undefined;
        requiredCapabilities?: Array<("crm.custom_fields.v1") | ("crm.saved_views.v1") | ("automations.drafts.v1")> | undefined;
    };
    fields?: Array<{
        id: string;
        ownership: ("template") | ("workspace");
        config: CrmWorkspaceTemplatesApplyInputConfig;
        previous?: (CrmWorkspaceTemplatesApplyInputConfig) | (null) | undefined;
    }> | undefined;
    views?: Array<CrmWorkspaceTemplatesApplyInputViews> | undefined;
    automations?: Array<CrmWorkspaceTemplatesApplyInputAutomations> | undefined;
    retire?: Array<({
        kind: "custom_field";
        id: string;
        ownership: "template";
        expected: CrmWorkspaceTemplatesApplyInputExpected;
    }) | (CrmWorkspaceTemplatesApplyInputRetire) | ({
        kind: "automation";
        id: string;
        ownership: "template";
        expected: {
            name: string;
            description?: (string) | (null) | undefined;
            triggerEvent: string;
            graph: CrmWorkspaceTemplatesApplyInputGraph;
        };
    })> | undefined;
};
export type CrmWorkspaceTemplatesApplyInputTool = {
    connectionId: string;
    toolId: string;
    catalogRevision: number;
    protocol: ("mcp") | ("openapi");
    name: string;
    description?: (string) | (null) | undefined;
    method?: (string) | (null) | undefined;
    path?: (string) | (null) | undefined;
    parameters: Array<CrmWorkspaceTemplatesApplyInputParameters>;
    responseFields: Array<{
        key: string;
        type: ("string") | ("email") | ("url") | ("date") | ("number") | ("boolean") | ("unknown");
        enumValues?: (Array<string>) | (null) | undefined;
    }>;
};
export type CrmWorkspaceTemplatesApplyInputViews = {
    id: string;
    ownership: ("template") | ("workspace");
    config: {
        name: string;
        type: ("table") | ("kanban");
        settings?: CrmWorkspaceTemplatesApplyInputSettings | undefined;
        filters?: Array<CrmWorkspaceTemplatesApplyInputFilters> | undefined;
        favorite?: boolean | undefined;
        global?: boolean | undefined;
        order?: number | undefined;
    };
    previous?: ({
        name: string;
        type: ("table") | ("kanban");
        settings?: CrmWorkspaceTemplatesApplyInputSettings | undefined;
        filters?: Array<CrmWorkspaceTemplatesApplyInputFilters> | undefined;
        favorite?: boolean | undefined;
        global?: boolean | undefined;
        order?: number | undefined;
    }) | (null) | undefined;
};
export type CrmWorkspaceTemplatesExportOutputAutomations = {
    id: string;
    ownership: ("template") | ("workspace");
    config: {
        name: string;
        description: (string) | (null);
        triggerEvent: string;
        graph: CrmWorkspaceTemplatesExportOutputGraph;
    };
    previous: ({
        name: string;
        description: (string) | (null);
        triggerEvent: string;
        graph: CrmWorkspaceTemplatesExportOutputGraph;
    }) | (null);
};
export type CrmWorkspaceTemplatesExportOutputColumns = {
    field: (("name") | ("email") | ("firstName") | ("lastName") | ("phoneNumber") | ("status") | ("source") | ("birthDate") | ("company") | ("vatId") | ("buyerReference") | ("recommender") | ("createdAt") | ("updatedAt") | ("lastActivityAt") | ("nextFollowUpAt") | ("lastEngagedAt") | ("engagementStatus") | ("totalScore") | ("utm_source") | ("utm_medium") | ("utm_campaign") | ("utm_term") | ("utm_content") | ("owner") | ("tags")) | (string);
    width: (number) | (null);
    order: number;
};
export type CrmWorkspaceTemplatesExportOutputConditions = {
    id: (string) | (null);
    leftValue: Array<({
        type: "text";
        content: (string) | (null);
    }) | ({
        type: "variable";
        id: (string) | (null);
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    operator: (("equals") | ("not_equals") | ("contains") | ("not_contains") | ("greater_than") | ("less_than") | ("greater_than_or_equals") | ("less_than_or_equals") | ("is_empty") | ("is_not_empty")) | (null);
    rightValue: Array<({
        type: "text";
        content: (string) | (null);
    }) | ({
        type: "variable";
        id: (string) | (null);
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
};
export type CrmWorkspaceTemplatesExportOutputConfig = {
    name: string;
    label: string;
    type: ("text") | ("textarea") | ("number") | ("date") | ("datetime") | ("email") | ("phone_number") | ("address") | ("country") | ("dropdown") | ("select") | ("boolean") | ("currency") | ("url") | ("team_member");
    currency: (("EUR") | ("USD")) | (null);
    options: Array<{
        id: string;
        value: string;
        index: number;
    }>;
    required: boolean;
};
export type CrmWorkspaceTemplatesExportOutputConfig10 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    reason: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    priority: (("low") | ("normal") | ("high")) | (null);
    assignedUserId: (string) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig11 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    source: (("forms") | ("bookings") | ("webinars") | ("trials") | ("imports") | ("chatbots") | ("lead_ads") | ("inbound_messages") | ("outreach_replies") | ("manual_or_api")) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig12 = {
    cadenceId: string;
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    ownerUserId: (string) | (null);
    skipIfAlreadyEnrolled: (boolean) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig13 = {
    email: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    phoneNumber: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    createIfNotFound: (boolean) | (null);
    firstName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    lastName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    company: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    status: (string) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig14 = {
    bundleIds: Array<string>;
    memberId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    memberEmail: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    disableAccessEmail: (boolean) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig15 = {
    courseIds: Array<string>;
    memberId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    memberEmail: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    disableAccessEmail: (boolean) | (null);
    sendLoginLink: (boolean) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig16 = {
    email: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    firstName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    lastName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    phoneNumber: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    locale: (("academy_default") | ("de") | ("en")) | (null);
    disableWelcomeEmail: (boolean) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig17 = {
    hubIds: Array<string>;
    memberId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    memberEmail: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig18 = {
    dealId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    expectedVersion: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    outcome: ("open") | ("won") | ("lost");
    lostReasonCode: (("no_budget") | ("no_need") | ("bad_timing") | ("went_with_competitor") | ("unresponsive") | ("not_decision_maker") | ("price") | ("other")) | (null);
    lostReasonText: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig19 = {
    dealId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    expectedVersion: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    stageId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    pipelineId: (string) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig2 = {
    prompt: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    model: (string) | (null);
    provider: (string) | (null);
    temperature: number;
    maxTokens: (number) | (null);
    responseFormat: (string) | (null);
    outputSchema: (Record<string, ({
        type: "string";
    }) | ({
        type: "number";
    }) | ({
        type: "boolean";
    }) | ({
        type: "enum";
        values: Array<string>;
    })>) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig20 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    eventType: ("payment_received") | ("contract_signed") | ("meeting_booked") | ("deal_won");
    providers: (("all") | ("meta_ads") | ("google_ads") | ("tiktok") | ("openai_ads")) | (null);
    valueCents?: number | undefined;
    currency?: string | undefined;
    dealId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    sourceEntityId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig21 = {
    productId: string;
    templateId: string;
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    deliveryMethod: ("email") | ("sms");
    date: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    invoiceCreation: ("signature") | ("payment");
    dueDateDays: number;
    contractId: (string) | (null);
    amountNet: number;
    amountGross: number;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig22 = {
    recipientUserIds: Array<string>;
    title: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    body: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    entityType: (string) | (null);
    entityId: (string) | (null);
    ctaPath: (string) | (null);
    ctaHash: (string) | (null);
    channels: Array<("in_app") | ("push")>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig23 = {
    mode: ("template") | ("draft");
    templateOfferId: (string) | (null);
    title: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    offerId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig24 = {
    recipientLogic: string;
    recipientStaticPhone: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    recipientFieldKey: (string) | (null);
    messageBody: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    clientId: (string) | (null);
    providerAccountId: (string) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig25 = {
    templateName: (string) | (null);
    templateLanguage: (string) | (null);
    messageType: (string) | (null);
    recipientLogic: string;
    recipient: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    recipientStaticPhone: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    recipientFieldKey: (string) | (null);
    messageBody: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    templateVariables: ((Record<string, Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>>) | (string)) | (null);
    clientId: (string) | (null);
    providerAccountId: (string) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig26 = {
    dealId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    expectedVersion: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    title: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    description: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    amountCents: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    currency: (string) | (null);
    expectedCloseDateInput: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    ownerUserId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig27 = {
    name: (string) | (null);
    input: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    context: Array<{
        label: string;
        value: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
    }>;
    branches: Array<{
        id: string;
        label: string;
        description: string;
    }>;
};
export type CrmWorkspaceTemplatesExportOutputConfig28 = {
    name: (string) | (null);
    input: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    context: Array<{
        label: string;
        value: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
    }>;
    rubric: {
        targetCustomerProfile: string;
        disqualifiers: Array<string>;
        requiredSignals: Array<string>;
    };
};
export type CrmWorkspaceTemplatesExportOutputConfig29 = {
    mode: (("duration") | ("until_timestamp") | ("send_window") | ("for_event")) | (null);
    durationValue: (number) | (null);
    unit: (("minutes") | ("hours") | ("days")) | (null);
    timestamp: Array<({
        type: "text";
        content: (string) | (null);
    }) | ({
        type: "variable";
        id: (string) | (null);
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    offsetDirection: (("before") | ("after")) | (null);
    offsetValue: (number) | (null);
    offsetUnit: (("minutes") | ("hours") | ("days")) | (null);
    daysOfWeek: Array<number>;
    startHour: (number) | (null);
    startMinute: (number) | (null);
    endHour: (number) | (null);
    endMinute: (number) | (null);
    timezone: (string) | (null);
    eventType: (string) | (null);
    correlationClientId: Array<({
        type: "text";
        content: (string) | (null);
    }) | ({
        type: "variable";
        id: (string) | (null);
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    timeoutValue: (number) | (null);
    timeoutUnit: (("minutes") | ("hours") | ("days")) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig3 = {
    targetAutomationId: (string) | (null);
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig30 = {
    tool: (CrmWorkspaceTemplatesExportOutputTool) | (null);
    arguments: (Record<string, Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>>) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig31 = {
    url: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    method: ("GET") | ("POST") | ("PUT") | ("PATCH") | ("DELETE");
    headers: Array<CrmWorkspaceTemplatesExportOutputHeaders>;
    contentType: (string) | (null);
    body: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    authType: (("none") | ("bearer") | ("basic") | ("api_key")) | (null);
    authBearerToken: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    authBasicUsername: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    authBasicPassword: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    authApiKeyHeader: (string) | (null);
    authApiKeyValue: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    timeoutMs: (number) | (null);
    followRedirects: (boolean) | (null);
    retryEnabled: (boolean) | (null);
    retryCount: (number) | (null);
    retryDelayMs: (number) | (null);
    retryOnStatus: Array<number>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig32 = {
    recipientInput: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    subject: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    body: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    emailTemplateId: (string) | (null);
    emailComponents: Array<{
        id: (string) | (null);
        type: ("heading") | ("text") | ("form_fields_table") | ("image") | ("divider") | ("button");
        props: CrmWorkspaceTemplatesApplyInputProps;
    }>;
    emailTemplateName: (string) | (null);
    emailPurpose: (("marketing") | ("transactional")) | (null);
    senderEmailAccountId: (string) | (null);
    senderDomainId: (string) | (null);
    clientId: (string) | (null);
    providerAccountId: (string) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig33 = {
    targetAutomationId: string;
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    payload: Array<CrmWorkspaceTemplatesExportOutputHeaders>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig34 = {
    clientId: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>) | (null);
    firstName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    lastName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    email: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    phoneNumber: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    company: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    status: (string) | (null);
    customFields: Array<CrmWorkspaceTemplatesExportOutputHeaders>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig4 = {
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    field: (("total_score") | ("fit_score") | ("grade")) | (null);
    operator: (("gte") | ("lte") | ("eq")) | (null);
    value: string;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig5 = {
    email: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    firstName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    lastName: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    phoneNumber: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    company: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    status: (string) | (null);
    source: (string) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig6 = {
    title: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    pipelineId: (string) | (null);
    stageId: (string) | (null);
    amountCents: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    currency: (string) | (null);
    expectedCloseDateInput: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig7 = {
    clientId: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>) | (null);
    followUpAtInput: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    note: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    assignee: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    visibility: (("private") | ("assigned") | ("global")) | (null);
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig8 = {
    mode: ("create") | ("create_and_send");
    clientId: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    productId?: string | undefined;
    productQuantity: number;
    description: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    amountNetCents?: number | undefined;
    currency?: string | undefined;
    taxRate?: number | undefined;
    amountQuantity: number;
    dueDateDays: number;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputConfig9 = {
    clientId: (Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>) | (null);
    note: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    name?: string | undefined;
};
export type CrmWorkspaceTemplatesExportOutputEdges = {
    id: string;
    source: string;
    target: string;
    sourceHandle: (string) | (null);
    targetHandle: (string) | (null);
    type: (string) | (null);
    animated: (boolean) | (null);
    label: (string) | (null);
    condition: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    style: (Record<string, (string) | (number)>) | (null);
};
export type CrmWorkspaceTemplatesExportOutputExpected = {
    name: string;
    label: string;
    type: ("text") | ("textarea") | ("number") | ("date") | ("datetime") | ("email") | ("phone_number") | ("address") | ("country") | ("dropdown") | ("select") | ("boolean") | ("currency") | ("url") | ("team_member");
    currency: (("EUR") | ("USD")) | (null);
    options: Array<{
        id: string;
        value: string;
        index: number;
    }>;
    required: boolean;
    archived: boolean;
};
export type CrmWorkspaceTemplatesExportOutputFilters = {
    id: (string) | (null);
    field: (("name") | ("email") | ("firstName") | ("lastName") | ("phoneNumber") | ("status") | ("source") | ("birthDate") | ("company") | ("vatId") | ("buyerReference") | ("recommender") | ("createdAt") | ("updatedAt") | ("lastActivityAt") | ("nextFollowUpAt") | ("lastEngagedAt") | ("engagementStatus") | ("totalScore") | ("utm_source") | ("utm_medium") | ("utm_campaign") | ("utm_term") | ("utm_content") | ("owner") | ("tags")) | (string);
    operator: ("equals") | ("not_equals") | ("contains") | ("not_contains") | ("starts_with") | ("ends_with") | ("is_empty") | ("is_not_empty") | ("in") | ("not_in") | ("after") | ("before") | ("greater_than") | ("less_than");
    value: (string) | (null);
    values: Array<string>;
    type: (string) | (null);
    logicalOperator: (("and") | ("or")) | (null);
    disabled: (boolean) | (null);
    disabledReason: (string) | (null);
};
export type CrmWorkspaceTemplatesExportOutputGraph = {
    nodes: Array<(CrmWorkspaceTemplatesExportOutputNodes) | (CrmWorkspaceTemplatesExportOutputNodes2) | (CrmWorkspaceTemplatesExportOutputNodes3) | (CrmWorkspaceTemplatesExportOutputNodes4) | (CrmWorkspaceTemplatesExportOutputNodes5) | (CrmWorkspaceTemplatesExportOutputNodes6) | (CrmWorkspaceTemplatesExportOutputNodes7) | (CrmWorkspaceTemplatesExportOutputNodes8) | (CrmWorkspaceTemplatesExportOutputNodes9) | (CrmWorkspaceTemplatesExportOutputNodes10) | (CrmWorkspaceTemplatesExportOutputNodes11) | (CrmWorkspaceTemplatesExportOutputNodes12) | (CrmWorkspaceTemplatesExportOutputNodes13) | (CrmWorkspaceTemplatesExportOutputNodes14) | (CrmWorkspaceTemplatesExportOutputNodes15) | (CrmWorkspaceTemplatesExportOutputNodes16) | (CrmWorkspaceTemplatesExportOutputNodes17) | (CrmWorkspaceTemplatesExportOutputNodes18) | (CrmWorkspaceTemplatesExportOutputNodes19) | (CrmWorkspaceTemplatesExportOutputNodes20) | (CrmWorkspaceTemplatesExportOutputNodes21) | (CrmWorkspaceTemplatesExportOutputNodes22) | (CrmWorkspaceTemplatesExportOutputNodes23) | (CrmWorkspaceTemplatesExportOutputNodes24) | (CrmWorkspaceTemplatesExportOutputNodes25) | (CrmWorkspaceTemplatesExportOutputNodes26) | (CrmWorkspaceTemplatesExportOutputNodes27) | (CrmWorkspaceTemplatesExportOutputNodes28) | (CrmWorkspaceTemplatesExportOutputNodes29) | (CrmWorkspaceTemplatesExportOutputNodes30) | (CrmWorkspaceTemplatesExportOutputNodes31) | (CrmWorkspaceTemplatesExportOutputNodes32) | (CrmWorkspaceTemplatesExportOutputNodes33) | (CrmWorkspaceTemplatesExportOutputNodes34) | (CrmWorkspaceTemplatesExportOutputNodes35) | (CrmWorkspaceTemplatesExportOutputNodes36) | (CrmWorkspaceTemplatesExportOutputNodes37) | (CrmWorkspaceTemplatesExportOutputNodes38) | (CrmWorkspaceTemplatesExportOutputNodes39) | (CrmWorkspaceTemplatesExportOutputNodes40) | (CrmWorkspaceTemplatesExportOutputNodes41) | (CrmWorkspaceTemplatesExportOutputNodes42) | (CrmWorkspaceTemplatesExportOutputNodes43) | (CrmWorkspaceTemplatesExportOutputNodes44) | (CrmWorkspaceTemplatesExportOutputNodes45) | (CrmWorkspaceTemplatesExportOutputNodes46) | (CrmWorkspaceTemplatesExportOutputNodes47) | (CrmWorkspaceTemplatesExportOutputNodes48) | (CrmWorkspaceTemplatesExportOutputNodes49) | (CrmWorkspaceTemplatesExportOutputNodes50) | (CrmWorkspaceTemplatesExportOutputNodes51) | (CrmWorkspaceTemplatesExportOutputNodes52) | (CrmWorkspaceTemplatesExportOutputNodes53) | (CrmWorkspaceTemplatesExportOutputNodes54) | (CrmWorkspaceTemplatesExportOutputNodes55) | (CrmWorkspaceTemplatesExportOutputNodes56) | (CrmWorkspaceTemplatesExportOutputNodes57) | (CrmWorkspaceTemplatesExportOutputNodes58) | (CrmWorkspaceTemplatesExportOutputNodes59) | (CrmWorkspaceTemplatesExportOutputNodes60) | (CrmWorkspaceTemplatesExportOutputNodes61) | (CrmWorkspaceTemplatesExportOutputNodes62) | (CrmWorkspaceTemplatesExportOutputNodes63) | (CrmWorkspaceTemplatesExportOutputNodes64) | (CrmWorkspaceTemplatesExportOutputNodes65) | (CrmWorkspaceTemplatesExportOutputNodes66) | (CrmWorkspaceTemplatesExportOutputNodes67) | (CrmWorkspaceTemplatesExportOutputNodes68) | (CrmWorkspaceTemplatesExportOutputNodes69) | (CrmWorkspaceTemplatesExportOutputNodes70) | (CrmWorkspaceTemplatesExportOutputNodes71) | (CrmWorkspaceTemplatesExportOutputNodes72) | (CrmWorkspaceTemplatesExportOutputNodes73) | (CrmWorkspaceTemplatesExportOutputNodes74) | (CrmWorkspaceTemplatesExportOutputNodes75) | (CrmWorkspaceTemplatesExportOutputNodes76) | (CrmWorkspaceTemplatesExportOutputNodes77) | (CrmWorkspaceTemplatesExportOutputNodes78) | (CrmWorkspaceTemplatesExportOutputNodes79) | (CrmWorkspaceTemplatesExportOutputNodes80) | (CrmWorkspaceTemplatesExportOutputNodes81) | (CrmWorkspaceTemplatesExportOutputNodes82) | (CrmWorkspaceTemplatesExportOutputNodes83) | (CrmWorkspaceTemplatesExportOutputNodes84) | (CrmWorkspaceTemplatesExportOutputNodes85) | (CrmWorkspaceTemplatesExportOutputNodes86) | (CrmWorkspaceTemplatesExportOutputNodes87) | (CrmWorkspaceTemplatesExportOutputNodes88) | (CrmWorkspaceTemplatesExportOutputNodes89) | (CrmWorkspaceTemplatesExportOutputNodes90) | (CrmWorkspaceTemplatesExportOutputNodes91) | (CrmWorkspaceTemplatesExportOutputNodes92) | (CrmWorkspaceTemplatesExportOutputNodes93) | (CrmWorkspaceTemplatesExportOutputNodes94) | (CrmWorkspaceTemplatesExportOutputNodes95) | (CrmWorkspaceTemplatesExportOutputNodes96) | (CrmWorkspaceTemplatesExportOutputNodes97) | (CrmWorkspaceTemplatesExportOutputNodes98) | (CrmWorkspaceTemplatesExportOutputNodes112) | (CrmWorkspaceTemplatesExportOutputNodes99) | (CrmWorkspaceTemplatesExportOutputNodes143) | (CrmWorkspaceTemplatesExportOutputNodes113) | (CrmWorkspaceTemplatesExportOutputNodes100) | (CrmWorkspaceTemplatesExportOutputNodes101) | (CrmWorkspaceTemplatesExportOutputNodes114) | (CrmWorkspaceTemplatesExportOutputNodes102) | (CrmWorkspaceTemplatesExportOutputNodes115) | (CrmWorkspaceTemplatesExportOutputNodes116) | (CrmWorkspaceTemplatesExportOutputNodes117) | (CrmWorkspaceTemplatesExportOutputNodes118) | (CrmWorkspaceTemplatesExportOutputNodes119) | (CrmWorkspaceTemplatesExportOutputNodes103) | (CrmWorkspaceTemplatesExportOutputNodes120) | (CrmWorkspaceTemplatesExportOutputNodes121) | (CrmWorkspaceTemplatesExportOutputNodes122) | (CrmWorkspaceTemplatesExportOutputNodes104) | (CrmWorkspaceTemplatesExportOutputNodes123) | (CrmWorkspaceTemplatesExportOutputNodes105) | (CrmWorkspaceTemplatesExportOutputNodes144) | (CrmWorkspaceTemplatesExportOutputNodes124) | (CrmWorkspaceTemplatesExportOutputNodes125) | (CrmWorkspaceTemplatesExportOutputNodes126) | (CrmWorkspaceTemplatesExportOutputNodes106) | (CrmWorkspaceTemplatesExportOutputNodes127) | (CrmWorkspaceTemplatesExportOutputNodes128) | (CrmWorkspaceTemplatesExportOutputNodes129) | (CrmWorkspaceTemplatesExportOutputNodes107) | (CrmWorkspaceTemplatesExportOutputNodes130) | (CrmWorkspaceTemplatesExportOutputNodes108) | (CrmWorkspaceTemplatesExportOutputNodes131) | (CrmWorkspaceTemplatesExportOutputNodes145) | (CrmWorkspaceTemplatesExportOutputNodes132) | (CrmWorkspaceTemplatesExportOutputNodes133) | (CrmWorkspaceTemplatesExportOutputNodes134) | (CrmWorkspaceTemplatesExportOutputNodes135) | (CrmWorkspaceTemplatesExportOutputNodes109) | (CrmWorkspaceTemplatesExportOutputNodes110) | (CrmWorkspaceTemplatesExportOutputNodes146) | (CrmWorkspaceTemplatesExportOutputNodes147) | (CrmWorkspaceTemplatesExportOutputNodes136) | (CrmWorkspaceTemplatesExportOutputNodes137) | (CrmWorkspaceTemplatesExportOutputNodes138) | (CrmWorkspaceTemplatesExportOutputNodes139) | (CrmWorkspaceTemplatesExportOutputNodes140) | (CrmWorkspaceTemplatesExportOutputNodes111) | (CrmWorkspaceTemplatesExportOutputNodes141) | (CrmWorkspaceTemplatesExportOutputNodes142)>;
    edges: Array<CrmWorkspaceTemplatesExportOutputEdges>;
    clientRules: ({
        entry: ("every_time") | ("once_per_client") | ("not_while_active");
        exitEvents: Array<string>;
    }) | (null);
};
export type CrmWorkspaceTemplatesExportOutputHeaders = {
    key: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
    value: Array<({
        type: "text";
        content: string;
    }) | ({
        type: "variable";
        id: string;
        content: (string) | (null);
        label: (string) | (null);
        dataType: (string) | (null);
        entity: (string) | (null);
        iconName: (string) | (null);
    })>;
};
export type CrmWorkspaceTemplatesExportOutputNodes = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "account_deleted";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes10 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "chatbot_handoff_requested";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        chatbotId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes100 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "change_client_status";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        newStatus: string;
        clientId?: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })> | undefined;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes101 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "check_audience_membership";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        clientId: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
        audienceId: string;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes102 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "complete_follow_up";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        clientId: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes103 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "delete_client";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        clientId: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes104 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "enroll_in_sequence";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        sequenceId: string;
        clientId: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes105 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "flow_start_run";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        goal: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes106 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "learningsuite_get_member_by_email";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        email: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes107 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "reassign_follow_up";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        clientId: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
        assigneeUserId: string;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes108 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "remove_tag";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        clientId: (Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>) | (null);
        tags: Array<string>;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes109 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "stop_sales_cadence";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        clientId: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
        cadenceId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes11 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "chatbot_lead_created";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        chatbotId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes110 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "stop_sequence";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        clientId: Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>;
        sequenceId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes111 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "join";
    kind: "join";
    configVersion: (number) | (null);
    config: {
        mode: ("any") | ("all");
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes112 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "ai_generate";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig2;
};
export type CrmWorkspaceTemplatesExportOutputNodes113 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "cancel_running_automations";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig3;
};
export type CrmWorkspaceTemplatesExportOutputNodes114 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "check_lead_score";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig4;
};
export type CrmWorkspaceTemplatesExportOutputNodes115 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "create_client";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig5;
};
export type CrmWorkspaceTemplatesExportOutputNodes116 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "create_deal";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig6;
};
export type CrmWorkspaceTemplatesExportOutputNodes117 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "create_follow_up";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig7;
};
export type CrmWorkspaceTemplatesExportOutputNodes118 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "create_invoice";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig8;
};
export type CrmWorkspaceTemplatesExportOutputNodes119 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "create_note";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig9;
};
export type CrmWorkspaceTemplatesExportOutputNodes12 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "client_birthday";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        daysBefore: number;
        runTime: string;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes120 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "enqueue_power_dialer";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig10;
};
export type CrmWorkspaceTemplatesExportOutputNodes121 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "enrich_client";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig11;
};
export type CrmWorkspaceTemplatesExportOutputNodes122 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "enroll_in_sales_cadence";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig12;
};
export type CrmWorkspaceTemplatesExportOutputNodes123 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "find_client";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig13;
};
export type CrmWorkspaceTemplatesExportOutputNodes124 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "learningsuite_add_bundles";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig14;
};
export type CrmWorkspaceTemplatesExportOutputNodes125 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "learningsuite_add_courses";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig15;
};
export type CrmWorkspaceTemplatesExportOutputNodes126 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "learningsuite_create_member";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig16;
};
export type CrmWorkspaceTemplatesExportOutputNodes127 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "learningsuite_give_hub_access";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig17;
};
export type CrmWorkspaceTemplatesExportOutputNodes128 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "mark_deal_outcome";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig18;
};
export type CrmWorkspaceTemplatesExportOutputNodes129 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "move_deal_stage";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig19;
};
export type CrmWorkspaceTemplatesExportOutputNodes13 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "client_created";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes130 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "record_conversion_event";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig20;
};
export type CrmWorkspaceTemplatesExportOutputNodes131 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "send_contract";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig21;
};
export type CrmWorkspaceTemplatesExportOutputNodes132 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "send_notification";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig22;
};
export type CrmWorkspaceTemplatesExportOutputNodes133 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "send_offer";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig23;
};
export type CrmWorkspaceTemplatesExportOutputNodes134 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "send_sms";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig24;
};
export type CrmWorkspaceTemplatesExportOutputNodes135 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "send_whatsapp";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig25;
};
export type CrmWorkspaceTemplatesExportOutputNodes136 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "update_deal";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig26;
};
export type CrmWorkspaceTemplatesExportOutputNodes137 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "ai_route";
    kind: "path";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig27;
};
export type CrmWorkspaceTemplatesExportOutputNodes138 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "ai_qualify_gate";
    kind: "path";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig28;
};
export type CrmWorkspaceTemplatesExportOutputNodes139 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "if_condition";
    kind: "filter";
    configVersion: (number) | (null);
    config: {
        filterType: ("if_condition") | (null);
        conditionGroups: Array<{
            id: (string) | (null);
            conditions: Array<CrmWorkspaceTemplatesExportOutputConditions>;
            logicOperator: (("and") | ("or")) | (null);
        }>;
        groupLogicOperator: (("and") | ("or")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes14 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "client_deleted";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes140 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "wait_until";
    kind: "wait";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig29;
};
export type CrmWorkspaceTemplatesExportOutputNodes141 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "path_parent";
    kind: "path";
    configVersion: (number) | (null);
    config: {
        branches: Array<{
            id: string;
            name: (string) | (null);
            targetNodeId: (string) | (null);
            conditions: Array<CrmWorkspaceTemplatesExportOutputConditions>;
            logicOperator: (("and") | ("or")) | (null);
        }>;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes142 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "path_child";
    kind: "path";
    configVersion: (number) | (null);
    config: {
        name: (string) | (null);
        labelLetter: (string) | (null);
        conditions: Array<CrmWorkspaceTemplatesExportOutputConditions>;
        logicOperator: (("and") | ("or")) | (null);
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes143 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "call_external_tool";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig30;
};
export type CrmWorkspaceTemplatesExportOutputNodes144 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "http_request";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig31;
};
export type CrmWorkspaceTemplatesExportOutputNodes145 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "send_email";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig32;
};
export type CrmWorkspaceTemplatesExportOutputNodes146 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "trigger_automation";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig33;
};
export type CrmWorkspaceTemplatesExportOutputNodes147 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "update_client";
    kind: "action";
    configVersion: (number) | (null);
    config: CrmWorkspaceTemplatesExportOutputConfig34;
};
export type CrmWorkspaceTemplatesExportOutputNodes15 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "client_enriched";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes16 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "client_inactivity";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        basis: ("no_client_activity") | ("no_reply_after_outbound") | ("no_meeting_booked") | ("no_completed_session") | ("status_unchanged_since_created");
        days: number;
        status: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes17 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "client_lifecycle_event";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        eventName: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes18 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "client_owner_changed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes19 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "client_status_changed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes2 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "api_poll";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        connectionId: string;
        toolId: string;
        catalogRevision: number;
        arguments: Record<string, (null) | (string) | (number) | (boolean) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
        itemsPath: string;
        itemIdPath: string;
        intervalMinutes: number;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes20 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "client_updated";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes21 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "commercial_subscription_cancelled";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes22 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "contract_anniversary";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        daysBefore: number;
        runTime: string;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes23 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "contract_cancelled";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes24 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "contract_opened";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes25 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "contract_sent";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes26 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "contract_signed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes27 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "contract_viewed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes28 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "deal_created";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes29 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "deal_lost";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        lostReasonCode: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes3 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "audience_membership_changed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        audienceId: (string) | (null);
        change: (("any") | ("entered") | ("exited")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes30 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "deal_stage_changed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        pipelineId: (string) | (null);
        fromStageId: (string) | (null);
        toStageId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes31 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "deal_won";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes32 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "dunning_level_escalated";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        dunningLevel: (number) | (null);
        previousLevel: (number) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes33 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "email_bounced";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        bounceType: (("any") | ("hard") | ("soft")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes34 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "email_link_clicked";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        linkUrl: (string) | (null);
        linkUrlMatch: (("contains") | ("equals")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes35 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "email_opened";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes36 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "email_unsubscribed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        unsubscribeSource: (("any") | ("campaign") | ("sequence")) | (null);
        campaignId: (string) | (null);
        sequenceId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes37 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "follow_up_completed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes38 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "follow_up_overdue";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes39 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "form_submission";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        formId: string;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes4 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "call_completed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes40 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "group_session_attendee_attended";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes41 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "group_session_attendee_no_show";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes42 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "group_session_ended";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes43 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "inbound_message_received";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        channel: (("any") | ("email") | ("sms") | ("whatsapp")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes44 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "inbound_reply_classified";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes45 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "incoming_webhook";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes46 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "invoice_overdue";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes47 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "lead_score_grade_changed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        nextGrade: (("any") | ("cold") | ("warm") | ("hot") | ("sales_ready")) | (null);
        direction: (("any") | ("up") | ("down")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes48 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "lead_score_threshold_crossed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        threshold: (("10") | ("20") | ("30") | ("40") | ("50") | ("60") | ("70") | ("80") | ("90") | ("100")) | (null);
        direction: (("any") | ("up") | ("down")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes49 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "marketing_link_clicked";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        linkId: (string) | (null);
        campaignId: (string) | (null);
        slug: (string) | (null);
        clientId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes5 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "call_inbound_missed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes50 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "meeting_booked";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes51 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "meeting_cancelled_by_guest";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes52 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "meeting_cancelled_by_host";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes53 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "meeting_completed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes54 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "meeting_no_show";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes55 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "meeting_reminder";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        reminderOffset: (number) | (null);
        reminderUnit: (("minutes") | ("hours") | ("days")) | (null);
        meetingTypeId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes56 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "meeting_rescheduled";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes57 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "note_created";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes58 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "offer_accepted";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes59 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "offer_declined";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes6 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "call_not_reached";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes60 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "offer_expired";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes61 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "offer_finalized";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes62 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "offer_sent";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes63 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "offer_viewed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes64 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "outreach_lead_status_changed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes65 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "outreach_video_viewed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes66 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "payment_failed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes67 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "payment_method_updated";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes68 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "payment_received";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        productId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes69 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "payment_refunded";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes7 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "call_started";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes70 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "payment_upcoming";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes71 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "plan_cancelled";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes72 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "plan_completed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes73 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "plan_created";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes74 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "plan_revised";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes75 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "program_end_approaching";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        daysBefore: number;
        runTime: string;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes76 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "recurring_schedule";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday");
        runTime: string;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes77 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "review_received";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        platform: (("any") | ("google") | ("moreflow")) | (null);
        reviewSourceId: (string) | (null);
        rating: (("1") | ("2") | ("3") | ("4") | ("5") | ("any")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes78 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "sales_cadence_completed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        cadenceId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes79 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "sales_cadence_exited";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        cadenceId: (string) | (null);
        exitReason: (("manual_stop") | ("cadence_archived") | ("replied") | ("call_answered") | ("meeting_booked") | ("tag_added") | ("deal_stage_changed") | ("unsubscribed") | ("client_unreachable")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes8 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "chargeback_received";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes80 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "subscription_cancel_scheduled";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes81 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "subscription_cancelled";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes82 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "subscription_created";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes83 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "subscription_defaulted";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes84 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "subscription_payment_failed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes85 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "subscription_renewed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes86 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "subscription_withdrawn";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes87 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "tag_added";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        tagId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes88 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "tag_removed";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        tagId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes89 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "video_share_watch_milestone_reached";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        milestone: (("25") | ("50") | ("75") | ("100")) | (null);
        sequenceId: (string) | (null);
        salesCadenceId: (string) | (null);
        hostedVideoId: (string) | (null);
        emailCampaignId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes9 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "chatbot_conversation_started";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        chatbotId: (string) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes90 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "webinar_attendance_finalized";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes91 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "webinar_attendee_joined";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes92 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "webinar_chat_message_sent";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes93 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "webinar_offer_clicked";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes94 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "webinar_offer_purchased";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes95 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "webinar_replay_published";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes96 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "webinar_replay_registered";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes97 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "webinar_watch_milestone_reached";
    kind: "trigger";
    configVersion: (number) | (null);
    config: {
        milestone: (("25") | ("50") | ("75") | ("100")) | (null);
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes98 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "add_tag";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        clientId: (Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>) | (null);
        tags: Array<string>;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputNodes99 = {
    id: string;
    type: string;
    position: ({
        x: number;
        y: number;
    }) | (null);
    next: Array<string>;
    data: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    definitionId: "assign_client_owner";
    kind: "action";
    configVersion: (number) | (null);
    config: {
        clientId: (Array<({
            type: "text";
            content: string;
        }) | ({
            type: "variable";
            id: string;
            content: (string) | (null);
            label: (string) | (null);
            dataType: (string) | (null);
            entity: (string) | (null);
            iconName: (string) | (null);
        })>) | (null);
        ownerUserId: string;
        name?: string | undefined;
    };
};
export type CrmWorkspaceTemplatesExportOutputSettings = {
    resource: (("clients") | ("contracts") | ("deals")) | (null);
    columns: Array<CrmWorkspaceTemplatesExportOutputColumns>;
    hiddenStatuses: Array<("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked")>;
    statusOrder: Array<("lead") | ("contact_attempt") | ("appointment_scheduled") | ("appointment_attended") | ("no_show") | ("contract_sent") | ("contract_viewed") | ("contract_signed") | ("payment_reminder_sent") | ("sent_to_collections") | ("contract_cancelled") | ("paid") | ("not_qualified") | ("follow_up") | ("blocked")>;
    sort: ({
        field: string;
        direction: ("asc") | ("desc");
    }) | (null);
};
export type CrmWorkspaceTemplatesExportOutputTemplate = {
    schemaVersion: 1;
    templateId: string;
    templateVersion: number;
    name: string;
    compatibility: {
        minSchemaVersion: 1;
        maxSchemaVersion: (number) | (null);
        requiredCapabilities: Array<("crm.custom_fields.v1") | ("crm.saved_views.v1") | ("automations.drafts.v1")>;
    };
    fields: Array<{
        id: string;
        ownership: ("template") | ("workspace");
        config: CrmWorkspaceTemplatesExportOutputConfig;
        previous: (CrmWorkspaceTemplatesExportOutputConfig) | (null);
    }>;
    views: Array<CrmWorkspaceTemplatesExportOutputViews>;
    automations: Array<CrmWorkspaceTemplatesExportOutputAutomations>;
    retire: Array<({
        kind: "custom_field";
        id: string;
        ownership: "template";
        expected: CrmWorkspaceTemplatesExportOutputExpected;
    }) | ({
        kind: "saved_view";
        id: string;
        ownership: "template";
        expected: {
            name: string;
            type: ("table") | ("kanban");
            settings: CrmWorkspaceTemplatesExportOutputSettings;
            filters: Array<CrmWorkspaceTemplatesExportOutputFilters>;
            favorite: boolean;
            global: boolean;
            order: number;
        };
    }) | ({
        kind: "automation";
        id: string;
        ownership: "template";
        expected: {
            name: string;
            description: (string) | (null);
            triggerEvent: string;
            graph: CrmWorkspaceTemplatesExportOutputGraph;
        };
    })>;
};
export type CrmWorkspaceTemplatesExportOutputTool = {
    connectionId: string;
    toolId: string;
    catalogRevision: number;
    protocol: ("mcp") | ("openapi");
    name: string;
    description: (string) | (null);
    method: (string) | (null);
    path: (string) | (null);
    parameters: Array<{
        pointer: string;
        title: (string) | (null);
        description: (string) | (null);
        type: ("string") | ("number") | ("integer") | ("boolean") | ("json");
        format: (("email") | ("url") | ("date")) | (null);
        enumValues: (Array<string>) | (null);
        required: boolean;
    }>;
    responseFields: Array<{
        key: string;
        type: ("string") | ("email") | ("url") | ("date") | ("number") | ("boolean") | ("unknown");
        enumValues: (Array<string>) | (null);
    }>;
};
export type CrmWorkspaceTemplatesExportOutputViews = {
    id: string;
    ownership: ("template") | ("workspace");
    config: {
        name: string;
        type: ("table") | ("kanban");
        settings: CrmWorkspaceTemplatesExportOutputSettings;
        filters: Array<CrmWorkspaceTemplatesExportOutputFilters>;
        favorite: boolean;
        global: boolean;
        order: number;
    };
    previous: ({
        name: string;
        type: ("table") | ("kanban");
        settings: CrmWorkspaceTemplatesExportOutputSettings;
        filters: Array<CrmWorkspaceTemplatesExportOutputFilters>;
        favorite: boolean;
        global: boolean;
        order: number;
    }) | (null);
};
export type CrmWorkspaceTemplatesPlanOutputChanges = {
    kind: ("custom_field") | ("saved_view") | ("automation");
    id: string;
    action: ("create") | ("update") | ("delete") | ("noop") | ("conflict");
    ownership: ("template") | ("workspace");
    summary: string;
    reason: (string) | (null);
    before: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    after: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    destructive: boolean;
};
export type DealsArchiveOutput = {
    id: string;
    title: string;
    description: (string) | (null);
    status: ("open") | ("won") | ("lost");
    lostReasonCode: (("no_budget") | ("no_need") | ("bad_timing") | ("went_with_competitor") | ("unresponsive") | ("not_decision_maker") | ("price") | ("other")) | (null);
    lostReasonText: (string) | (null);
    amountCents: (number) | (null);
    currency: string;
    expectedCloseDate: (string) | (null);
    closedAt: (string) | (null);
    stageEnteredAt: string;
    version: number;
    pipelineId: string;
    stageId: string;
    clientId: (string) | (null);
    ownerUserId: (string) | (null);
    stage: {
        id: string;
        name: string;
        probability: number;
    };
    client: ({
        id: ApiClientId;
        displayName: string;
    }) | (null);
    owner: ({
        id: ApiUserId;
        displayName: string;
    }) | (null);
    ownerName: (string) | (null);
    archivedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
    nextStep: ({
        followUpId: string;
        dueAt: string;
        title: string;
    }) | (null);
    workCounts: ({
        notes: number;
        openFollowUps: number;
        comments: number;
    }) | (null);
    attention: ({
        pastExpectedClose: boolean;
        stale: boolean;
        needsAttention: boolean;
        daysInStage: number;
    }) | (null);
    customFields: Array<ClientsBatchDeleteOutputCustomFields>;
    source: ({
        status: ("credited") | ("untracked") | ("manual");
        touchpointId: (string) | (null);
        touch: (DealsArchiveOutputTouch) | (null);
    }) | (null);
    capabilities: {
        canEdit: boolean;
        canMove: boolean;
        canChangeOutcome: boolean;
        canChangeOwner: boolean;
        canArchive: boolean;
        canComment: boolean;
    };
};
export type DealsArchiveOutputTouch = {
    touchType: ("form_entry") | ("slot_reservation") | ("chatbot_conversation") | ("ad_lead") | ("import") | ("manual") | ("whatsapp_message") | ("phone_call") | ("checkout") | ("outreach_event") | ("email_campaign_click");
    occurredAt: string;
    channel: (string) | (null);
    leadSource: (string) | (null);
    campaignId: (string) | (null);
    campaignName: (string) | (null);
    utm: {
        source: (string) | (null);
        medium: (string) | (null);
        campaign: (string) | (null);
        campaignId: (string) | (null);
    };
    ad: {
        provider: (("google") | ("meta") | ("tiktok") | ("openai")) | (null);
        adGroupId: (string) | (null);
        adId: (string) | (null);
    };
    clickIds: {
        gclid: (string) | (null);
        gbraid: (string) | (null);
        wbraid: (string) | (null);
        fbclid: (string) | (null);
        fbc: (string) | (null);
        ttclid: (string) | (null);
        oppref: (string) | (null);
        ctwaClid: (string) | (null);
    };
};
export type DealsCohortCloseRateExportOutputTotals = {
    totalDeals: number;
    wonCount: number;
    lostCount: number;
    pendingCount: number;
    resolvedCloseRate: (number) | (null);
    overallCloseRate: (number) | (null);
    averageDaysToClose: (number) | (null);
    byCurrency: Array<{
        currency: string;
        wonAmountCents: number;
        lostAmountCents: number;
        pendingAmountCents: number;
    }>;
};
export type DealsFileLinksCreateOutputFile = {
    id: string;
    parentId: (string) | (null);
    name: string;
    folder: boolean;
    storageObjectId: (string) | (null);
    clientId: (string) | (null);
    contractId: (string) | (null);
    invoiceId: (string) | (null);
    userId: (string) | (null);
    documentType: (string) | (null);
    mimeType: (string) | (null);
    sizeBytes: (number) | (null);
    uploadedByClient: boolean;
    hiddenFromClient: boolean;
    deleted: boolean;
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    path: Array<string>;
    createdByActorId: (string) | (null);
    createdAt: string;
    updatedAt: string;
    deletedAt: (string) | (null);
    restoredAt: (string) | (null);
};
export type DealsPipelinesCreateOutputStages = {
    createdAt: string;
    updatedAt: string;
    pipelineId: string;
    id: string;
    name: string;
    position: number;
    probability: number;
    won: boolean;
    lost: boolean;
    requiredFields: Array<({
        kind: "core";
        field: ("dealValue") | ("expectedCloseDate") | ("clientEmail") | ("clientPhone");
    }) | ({
        kind: "deal_custom_field";
        fieldId: string;
    })>;
    dealCount: number;
};
export type DealsPipelinesListOutputStages = {
    createdAt: string;
    updatedAt: string;
    pipelineId: string;
    id: string;
    name: string;
    position: number;
    probability: number;
    won: boolean;
    lost: boolean;
    requiredFields: Array<({
        kind: "core";
        field: ("dealValue") | ("expectedCloseDate") | ("clientEmail") | ("clientPhone");
    }) | ({
        kind: "deal_custom_field";
        fieldId: string;
    })>;
};
export type DealsPipelinesWonHandoffGetOutput = {
    enabled: boolean;
    activateClientPortal: boolean;
    commercialAction: ("none") | ("create_offer_draft") | ("create_contract_draft") | ("create_invoice_draft");
    onboardingTasks: Array<{
        title: string;
        dueOffsetDays: number;
        type: ("call") | ("email") | ("meeting") | ("task");
        priority: ("low") | ("normal") | ("high");
    }>;
    id: string;
    pipelineId: string;
    configured: boolean;
    updatedAt: (string) | (null);
    capabilities: {
        canManage: boolean;
    };
};
export type DealsWonHandoffsCreateOutputConfig = {
    enabled: boolean;
    activateClientPortal: boolean;
    commercialAction: ("none") | ("create_offer_draft") | ("create_contract_draft") | ("create_invoice_draft");
    onboardingTasks: Array<{
        title: string;
        dueOffsetDays: number;
        type: ("call") | ("email") | ("meeting") | ("task");
        priority: ("low") | ("normal") | ("high");
    }>;
};
export type DomainsDnsDelegationVerifyOutputZone = {
    id: string;
    domain: string;
    provider: "cloudflare";
    status: ("pending_delegation") | ("active") | ("moved");
    assignedNameservers: Array<string>;
    originalNameservers: Array<string>;
    importCapturedAt: (string) | (null);
    delegationCheckedAt: (string) | (null);
    activatedAt: (string) | (null);
    canManage: boolean;
    createdAt: string;
    updatedAt: string;
};
export type DomainsDnsRecordsCreateOutput = {
    id: string;
    zoneId: string;
    record: {
        id: string;
        type: ("A") | ("AAAA") | ("CNAME") | ("MX") | ("TXT") | ("CAA") | ("SRV") | ("NS");
        name: string;
        content: string;
        ttlSeconds: number;
        priority: (number) | (null);
        proxied: (boolean) | (null);
        comment: (string) | (null);
    };
    mailImpact: Array<{
        kind: ("mx") | ("spf") | ("spf_duplicate") | ("dkim") | ("dmarc") | ("dmarc_duplicate") | ("spf_address") | ("mx_host");
        name: string;
        explanation: string;
    }>;
};
export type DomainsDnsZonesImportOutputEntries = {
    name: string;
    type: ("A") | ("AAAA") | ("CNAME") | ("MX") | ("TXT") | ("CAA") | ("SRV") | ("NS");
    status: ("match") | ("missing_in_zone") | ("different") | ("only_in_zone") | ("unverified");
    live: Array<{
        content: string;
        priority: (number) | (null);
        ttlSeconds: (number) | (null);
        proxied: (boolean) | (null);
    }>;
    zone: Array<{
        content: string;
        priority: (number) | (null);
        ttlSeconds: (number) | (null);
        proxied: (boolean) | (null);
    }>;
    mailRelated: boolean;
};
export type EmailCampaignsAudiencesCreateInput = {
    id?: string | undefined;
    name: string;
    description?: string | undefined;
    filters?: Array<EmailCampaignsAudiencesCreateInputFilters> | undefined;
    filterLogic?: ("and") | ("or") | undefined;
    includeTags?: Array<string> | undefined;
    excludeTags?: Array<string> | undefined;
    tagLogic?: ("any") | ("all") | undefined;
    estimatedCount?: number | undefined;
};
export type EmailCampaignsAudiencesCreateInputFilters = {
    id?: string | undefined;
    field: string;
    operator: ("equals") | ("not_equals") | ("contains") | ("not_contains") | ("starts_with") | ("ends_with") | ("is_empty") | ("is_not_empty") | ("in") | ("not_in") | ("after") | ("before") | ("greater_than") | ("less_than");
    value?: string | undefined;
    values?: Array<string> | undefined;
    type?: string | undefined;
    logicalOperator?: ("and") | ("or") | undefined;
    disabled?: boolean | undefined;
    disabledReason?: string | undefined;
};
export type EmailCampaignsAudiencesCreateOutput = {
    id: string;
    name: string;
    description: (string) | (null);
    filters: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>;
    filterLogic: ("and") | ("or");
    includeTagIds: Array<string>;
    excludeTagIds: Array<string>;
    tagLogic: ("any") | ("all");
    estimatedCount: (number) | (null);
    createdAt: string;
    updatedAt: string;
};
export type EmailCampaignsAudiencesPreviewCountGetOutputWarmup = {
    sendingDomainId: string;
    domain: string;
    preset: ("conservative") | ("standard") | ("fast");
    status: ("established") | ("warming") | ("slowed") | ("paused");
    dailyLimit: (number) | (null);
    sentInWindow: number;
    remaining: (number) | (null);
    reason: (("bounce_rate") | ("complaint_rate") | ("deferral_rate")) | (null);
    nextWindowAt: string;
    heldCount: number;
    estimatedDelayedCount: (number) | (null);
    timeZone: (string) | (null);
    projected: (boolean) | (null);
    estimatedCompletionAt: (string) | (null);
};
export type EmailCampaignsCreateInputPitch = {
    highlights?: Array<{
        text: string;
    }> | undefined;
    toolStack?: {
        heading?: (string) | (null) | undefined;
        summary?: (string) | (null) | undefined;
        tools: Array<{
            name: string;
            replacementNote?: (string) | (null) | undefined;
        }>;
    } | undefined;
    caseStudy?: {
        heading?: (string) | (null) | undefined;
        metric?: (string) | (null) | undefined;
        quote: string;
        authorName?: (string) | (null) | undefined;
        authorRole?: (string) | (null) | undefined;
        url?: (string) | (null) | undefined;
    } | undefined;
};
export type EmailCampaignsCreateInputVideo = {
    mode: ("individual") | ("same");
    assignmentIds?: Array<string> | undefined;
    hostedVideoId: (string) | (null);
    page: {
        headline: (string) | (null);
        message: (string) | (null);
        action: ("book") | ("link") | ("none");
        meetingTypeId: (string) | (null);
        linkLabel: (string) | (null);
        linkUrl: (string) | (null);
        pitch?: (EmailCampaignsCreateInputPitch) | (null) | undefined;
        showSender: boolean;
    };
    notifyOnEngagement?: boolean | undefined;
};
export type EmailCampaignsCreateOutput = {
    id: string;
    audienceId: (string) | (null);
    name: string;
    subject: string;
    previewText: (string) | (null);
    templateId: (string) | (null);
    templateName: (string) | (null);
    fromName: (string) | (null);
    replyTo: (string) | (null);
    senderLocalPart: (string) | (null);
    sendingDomainId: (string) | (null);
    topic: ("newsletter") | ("sequences") | ("product_updates");
    excludeRoleAddresses: boolean;
    status: ("draft") | ("scheduled") | ("sending") | ("paused") | ("sent") | ("failed") | ("cancelled") | ("deleted");
    scheduledFor: (string) | (null);
    scheduledJobId: (string) | (null);
    waitingForSendingDomain: boolean;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
    error: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    sentAt: (string) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    createdAt: string;
    updatedAt: string;
    audienceName: string;
    audience: (EmailCampaignsAudiencesCreateOutput) | (null);
    metrics: (EmailCampaignsCreateOutputMetrics) | (null);
    capabilities: {
        canCancelSchedule: boolean;
        canEdit: boolean;
        canPause: boolean;
        canDelete: boolean;
        canResume: boolean;
        canSchedule: boolean;
        canSendNow: boolean;
        canSendTest: boolean;
        canSend: (boolean) | (null);
        canSendWhenDomainVerified: (boolean) | (null);
    };
    video: (EmailCampaignsCreateOutputVideo) | (null);
    videoSenderAvatarUrl: (string) | (null);
    sendBlockers: Array<EmailCampaignsCreateOutputSendBlockers>;
    sendWarnings: Array<EmailCampaignsCreateOutputSendBlockers>;
    audienceCounts: ({
        eligibleCount: number;
        skippedByReason: Record<string, number>;
        roleAddressCount: number;
    }) | (null);
    recipientsByStatus: ({
        pending: number;
        queued: number;
        sent: number;
        delivered: number;
        opened: number;
        clicked: number;
        bounced: number;
        failed: number;
        unsubscribed: number;
        skipped: number;
    }) | (null);
    abTest: (EmailCampaignsCreateOutputAbTest) | (null);
    effectiveSender: (EmailCampaignsCreateOutputEffectiveSender) | (null);
    warmup: (EmailCampaignsAudiencesPreviewCountGetOutputWarmup) | (null);
    revenue: ({
        currencies: Array<{
            currency: string;
            totalNetCents: number;
            attributedPaymentCount: number;
            revenuePerRecipientCents: (number) | (null);
            revenuePerClickCents: (number) | (null);
        }>;
        attributedPaymentCount: number;
        conversionRate: (number) | (null);
        lookbackDays: number;
    }) | (null);
    schedule: (EmailCampaignsCreateOutputSchedule) | (null);
};
export type EmailCampaignsCreateOutputAbTest = {
    config: {
        variantB: {
            subject: (string) | (null);
            templateId: (string) | (null);
        };
        testPercent: number;
        winnerMetric: ("opens") | ("clicks");
        waitMinutes: number;
    };
    state: (("testing") | ("test_sent") | ("decided") | ("released")) | (null);
    testSentAt: (string) | (null);
    variants: Array<EmailCampaignsCreateOutputVariants>;
    winner: ({
        variant: ("a") | ("b");
        reason: ("higher_rate") | ("tie") | ("insufficient_data");
        metric: ("opens") | ("clicks");
        rates: {
            a: (number) | (null);
            b: (number) | (null);
        };
        decidedAt: string;
    }) | (null);
};
export type EmailCampaignsCreateOutputEffectiveSender = {
    status: ("resolved") | ("pending") | ("unverified") | ("missing") | ("ambiguous") | ("lookup_unavailable");
    from: (string) | (null);
    fromAddress: (string) | (null);
    replyTo: (string) | (null);
    sendingDomainId: (string) | (null);
    domain: (string) | (null);
    domainSource: (("explicit") | ("reply_to") | ("account_default") | ("only_verified")) | (null);
    accountName: (string) | (null);
};
export type EmailCampaignsCreateOutputMetrics = {
    id: string;
    campaignId: string;
    recipientCount: number;
    queuedCount: number;
    sentCount: number;
    deliveredCount: number;
    openedCount: number;
    clickedCount: number;
    bouncedCount: number;
    complainedCount: number;
    uniqueOpens: number;
    uniqueClicks: number;
    uniqueHumanOpens: number;
    uniqueHumanClicks: number;
    trackedDeliveredCount: number;
    untrackedDeliveredCount: number;
    failedCount: number;
    unsubscribedCount: number;
    permanentBouncedCount: number;
    transientBouncedCount: number;
    undeterminedBouncedCount: number;
    delayedCount: number;
    abuseComplainedCount: number;
    otherComplainedCount: number;
    rates: EmailCampaignsCreateOutputRates;
    recipientsByStatus: {
        pending: number;
        queued: number;
        sent: number;
        delivered: number;
        opened: number;
        clicked: number;
        bounced: number;
        failed: number;
        unsubscribed: number;
        skipped: number;
    };
    updatedAt: string;
};
export type EmailCampaignsCreateOutputPitch = {
    highlights: Array<{
        text: string;
    }>;
    toolStack: ({
        heading: (string) | (null);
        summary: (string) | (null);
        tools: Array<{
            name: string;
            replacementNote: (string) | (null);
        }>;
    }) | (null);
    caseStudy: ({
        heading: (string) | (null);
        metric: (string) | (null);
        quote: string;
        authorName: (string) | (null);
        authorRole: (string) | (null);
        url: (string) | (null);
    }) | (null);
};
export type EmailCampaignsCreateOutputRates = {
    deliveryRate: (number) | (null);
    openRate: (number) | (null);
    clickRate: (number) | (null);
    clickToOpenRate: (number) | (null);
    bounceRate: (number) | (null);
    complaintRate: (number) | (null);
    unsubscribeRate: (number) | (null);
    humanOpenRate: (number) | (null);
    humanClickRate: (number) | (null);
    humanClickToOpenRate: (number) | (null);
};
export type EmailCampaignsCreateOutputSchedule = {
    mode: ("scheduled_time") | ("when_domain_verified");
    scheduledFor: (string) | (null);
    queuedAt: (string) | (null);
    approvedRecipientCount: (number) | (null);
    waitingDomain: ({
        id: string;
        domain: (string) | (null);
    }) | (null);
    templateSnapshot: (EmailCampaignsCreateOutputTemplateSnapshot) | (null);
};
export type EmailCampaignsCreateOutputSendBlockers = {
    code: string;
    message: string;
    reason: (string) | (null);
    context: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    recovery: ({
        operation: string;
        args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
        requiredFields: Array<string>;
    }) | (null);
};
export type EmailCampaignsCreateOutputTemplateSnapshot = {
    id: (string) | (null);
    name: (string) | (null);
    subject: (string) | (null);
    previewText: (string) | (null);
    components: Array<{
        id: (string) | (null);
        type: string;
        props: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    }>;
    body: (string) | (null);
    snapshotAt: (string) | (null);
};
export type EmailCampaignsCreateOutputVariants = {
    variant: ("a") | ("b");
    recipients: number;
    delivered: number;
    trackedDelivered: number;
    uniqueOpens: number;
    uniqueClicks: number;
    uniqueHumanOpens: number;
    uniqueHumanClicks: number;
    openRate: (number) | (null);
    clickRate: (number) | (null);
    humanOpenRate: (number) | (null);
    humanClickRate: (number) | (null);
};
export type EmailCampaignsCreateOutputVideo = {
    mode: ("individual") | ("same");
    assignmentIds: Array<string>;
    hostedVideoId: (string) | (null);
    page: {
        headline: (string) | (null);
        message: (string) | (null);
        action: ("book") | ("link") | ("none");
        meetingTypeId: (string) | (null);
        linkLabel: (string) | (null);
        linkUrl: (string) | (null);
        pitch: (EmailCampaignsCreateOutputPitch) | (null);
        showSender: boolean;
    };
    notifyOnEngagement: boolean;
};
export type EmailCampaignsDomainVerifiedSendsCreateInputUpdates = {
    name?: string | undefined;
    subject?: string | undefined;
    previewText?: string | undefined;
    audienceId?: string | undefined;
    templateId?: string | undefined;
    templateName?: string | undefined;
    fromName?: string | undefined;
    replyTo?: string | undefined;
    senderLocalPart?: (string) | (null) | undefined;
    sendingDomainId?: (string) | (null) | undefined;
    abTest?: ({
        variantB: {
            subject?: string | undefined;
            templateId?: string | undefined;
        };
        testPercent: number;
        winnerMetric: ("opens") | ("clicks");
        waitMinutes: number;
    }) | (null) | undefined;
    disableTracking?: boolean | undefined;
    excludeRoleAddresses?: boolean | undefined;
    topic?: ("newsletter") | ("product_updates") | undefined;
};
export type EmailCampaignsListOutputItems = {
    id: string;
    audienceId: (string) | (null);
    name: string;
    subject: string;
    previewText: (string) | (null);
    templateId: (string) | (null);
    templateName: (string) | (null);
    fromName: (string) | (null);
    replyTo: (string) | (null);
    senderLocalPart: (string) | (null);
    sendingDomainId: (string) | (null);
    topic: ("newsletter") | ("sequences") | ("product_updates");
    excludeRoleAddresses: boolean;
    status: ("draft") | ("scheduled") | ("sending") | ("paused") | ("sent") | ("failed") | ("cancelled") | ("deleted");
    scheduledFor: (string) | (null);
    scheduledJobId: (string) | (null);
    waitingForSendingDomain: boolean;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
    error: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    sentAt: (string) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    createdAt: string;
    updatedAt: string;
    audienceName: string;
    audience: (EmailCampaignsAudiencesCreateOutput) | (null);
    metrics: (EmailCampaignsCreateOutputMetrics) | (null);
    capabilities: {
        canCancelSchedule: boolean;
        canEdit: boolean;
        canPause: boolean;
        canDelete: boolean;
        canResume: boolean;
        canSchedule: boolean;
        canSendNow: boolean;
        canSendTest: boolean;
        canSend: (boolean) | (null);
        canSendWhenDomainVerified: (boolean) | (null);
    };
    video: (EmailCampaignsCreateOutputVideo) | (null);
    videoSenderAvatarUrl: (string) | (null);
    sendBlockers: Array<EmailCampaignsCreateOutputSendBlockers>;
    sendWarnings: Array<EmailCampaignsCreateOutputSendBlockers>;
    audienceCounts: null;
    recipientsByStatus: null;
    abTest: (EmailCampaignsCreateOutputAbTest) | (null);
    effectiveSender: null;
    warmup: null;
    revenue: ({
        currencies: Array<{
            currency: string;
            totalNetCents: number;
            attributedPaymentCount: number;
            revenuePerRecipientCents: (number) | (null);
            revenuePerClickCents: (number) | (null);
        }>;
        attributedPaymentCount: number;
        conversionRate: (number) | (null);
        lookbackDays: number;
    }) | (null);
    schedule: null;
};
export type EmailCampaignsSequencesCreateInputSteps = {
    id: string;
    subject: string;
    templateId: string;
    delayAfterPreviousMinutes: number;
    sendWindow?: {
        timezone?: string | undefined;
        startHour: number;
        endHour: number;
    } | undefined;
    exitConditions?: Array<("replied") | ("unsubscribed") | ("converted") | ("tag_added")> | undefined;
    exitTagId?: string | undefined;
    video?: EmailCampaignsSequencesCreateInputVideo | undefined;
    variantB?: {
        subject: string;
        templateId: string;
    } | undefined;
    variantBSplitPercent?: number | undefined;
    disableTracking?: boolean | undefined;
};
export type EmailCampaignsSequencesCreateInputVideo = {
    mode: ("individual") | ("same");
    hostedVideoId: (string) | (null);
    assignmentIds?: Array<string> | undefined;
    notifyOnEngagement: boolean;
    page: {
        headline: (string) | (null);
        message: (string) | (null);
        action: ("book") | ("link") | ("none");
        meetingTypeId: (string) | (null);
        linkLabel: (string) | (null);
        linkUrl: (string) | (null);
        pitch?: (EmailCampaignsCreateInputPitch) | (null) | undefined;
        showSender: boolean;
    };
};
export type EmailCampaignsSequencesCreateOutput = {
    id: string;
    sequenceId: string;
    status: ("active") | ("paused");
    revision: number;
    name: string;
    audienceId: (string) | (null);
    fromName: (string) | (null);
    purpose: ("re_engagement") | (null);
    stepCount: number;
    steps: Array<EmailCampaignsSequencesCreateOutputSteps>;
    replyTo: (string) | (null);
};
export type EmailCampaignsSequencesCreateOutputSteps = {
    id: string;
    subject: string;
    templateId: string;
    delayAfterPreviousMinutes: number;
    sendWindow: ({
        timezone: (string) | (null);
        startHour: number;
        endHour: number;
    }) | (null);
    exitConditions: Array<("replied") | ("unsubscribed") | ("converted") | ("tag_added")>;
    exitTagId: (string) | (null);
    video: (EmailCampaignsSequencesCreateOutputVideo) | (null);
    variantB: ({
        subject: string;
        templateId: string;
    }) | (null);
    variantBSplitPercent: (number) | (null);
    disableTracking: (boolean) | (null);
};
export type EmailCampaignsSequencesCreateOutputVideo = {
    mode: ("individual") | ("same");
    hostedVideoId: (string) | (null);
    assignmentIds: Array<string>;
    notifyOnEngagement: boolean;
    page: {
        headline: (string) | (null);
        message: (string) | (null);
        action: ("book") | ("link") | ("none");
        meetingTypeId: (string) | (null);
        linkLabel: (string) | (null);
        linkUrl: (string) | (null);
        pitch: (EmailCampaignsCreateOutputPitch) | (null);
        showSender: boolean;
    };
};
export type EmailCampaignsSequencesMetricsGetOutput = {
    id: string;
    sequenceId: string;
    outreach: (EmailCampaignsSequencesMetricsGetOutputOutreach) | (null);
    enrolled: number;
    active: number;
    exited: number;
    exitedByReason: Record<string, number>;
    steps: Array<{
        stepId: string;
        variant: ("a") | ("b");
        sentCount: number;
        deliveredCount: number;
        trackedDeliveredCount: number;
        bouncedCount: number;
        uniqueOpens: number;
        uniqueClicks: number;
        uniqueHumanOpens: number;
        uniqueHumanClicks: number;
        rates: EmailCampaignsCreateOutputRates;
    }>;
    stepsTruncated: boolean;
};
export type EmailCampaignsSequencesMetricsGetOutputOutreach = {
    eligible: number;
    skipped: number;
    sent: number;
    videoRecipients: number;
    played: (number) | (null);
    watched50: (number) | (null);
    booked: (number) | (null);
    replied: (number) | (null);
    contacts: Array<{
        clientId: (ApiClientId) | (null);
        email: (string) | (null);
        sent: boolean;
        reasons: Array<string>;
        played: (boolean) | (null);
        watched50: (boolean) | (null);
        booked: (boolean) | (null);
        replied: (boolean) | (null);
    }>;
    steps: Array<EmailCampaignsSequencesMetricsGetOutputSteps>;
};
export type EmailCampaignsSequencesMetricsGetOutputSteps = {
    eligible: number;
    skipped: number;
    sent: number;
    videoRecipients: number;
    played: (number) | (null);
    watched50: (number) | (null);
    booked: (number) | (null);
    replied: (number) | (null);
    contacts: Array<{
        clientId: (ApiClientId) | (null);
        email: (string) | (null);
        sent: boolean;
        reasons: Array<string>;
        played: (boolean) | (null);
        watched50: (boolean) | (null);
        booked: (boolean) | (null);
        replied: (boolean) | (null);
    }>;
    stepId: string;
};
export type EmailCampaignsTemplatesCreateOutput = {
    id: string;
    name: string;
    subject: (string) | (null);
    previewText: (string) | (null);
    description: (string) | (null);
    components: Array<{
        id: (string) | (null);
        type: string;
        props: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    }>;
    status: ("draft") | ("active") | ("archived");
    createdAt: string;
    updatedAt: string;
};
export type EmailDeliverabilityInsightsGetOutputReason = {
    code: ("TENANT_NOT_ISOLATED") | ("PROVIDER_NOT_CONFIGURED") | ("VDM_NOT_ENABLED") | ("PROVIDER_ACCESS_DENIED") | ("PROVIDER_UNAVAILABLE");
    message: string;
    recovery: ({
        operation: string;
        args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
        requiredFields: Array<string>;
    }) | (null);
};
export type EmailSendingDomainsWarmupGetOutput = {
    id: string;
    sendingDomainId: string;
    domain: string;
    preset: ("conservative") | ("standard") | ("fast");
    status: ("established") | ("warming") | ("slowed") | ("paused");
    dailyLimit: (number) | (null);
    sentInWindow: number;
    remaining: (number) | (null);
    reason: (("bounce_rate") | ("complaint_rate") | ("deferral_rate")) | (null);
    nextWindowAt: string;
    presets: Array<{
        preset: ("conservative") | ("standard") | ("fast");
        initialDailyLimit: number;
        growthFactor: number;
        rampDays: number;
    }>;
    windowStartedAt: string;
    rampStartedAt: (string) | (null);
    rampStartReason: (("existing_sender") | ("audience_import")) | (null);
    capabilities: {
        canManage: boolean;
    };
};
export type EmailTrackingSettingsGetOutput = {
    id: "tracking_settings";
    transactional: {
        level: ("off") | ("consent_only") | ("all_recipients");
        acceptance: ({
            acceptedAt: string;
            acceptedByUserId: (string) | (null);
            basis: ("owner_session") | ("legacy_default");
        }) | (null);
    };
    campaign: {
        level: ("off") | ("consent_only") | ("all_recipients");
        acceptance: ({
            acceptedAt: string;
            acceptedByUserId: (string) | (null);
            basis: ("owner_session") | ("legacy_default");
        }) | (null);
    };
    legacyDefaultClasses: Array<("transactional") | ("campaign")>;
    capabilities: {
        canManage: boolean;
        canAcceptAllRecipients: boolean;
    };
};
export type FormsDraftGetOutputComponents = {
    id: string;
    type: string;
    label: (string) | (null);
    size: (("small") | ("medium") | ("large") | ("full")) | (null);
    required: (boolean) | (null);
    showLabel: (boolean) | (null);
    showPlaceholder: (boolean) | (null);
    placeholder: (string) | (null);
    options: ((Array<string>) | (Array<{
        id: string;
        value: string;
        label: string;
    }>)) | (null);
    importAs: (string) | (null);
    storageObjectId: (string) | (null);
    storageRef: ({
        kind: "object";
        storageObjectId: string;
    }) | (null);
    fileName: (string) | (null);
    contentType: (string) | (null);
    name: (string) | (null);
    title: (string) | (null);
    fieldId: (string) | (null);
    groupId: (string) | (null);
    multipleSelect: (boolean) | (null);
    verifyPhone: (boolean) | (null);
    checkboxText: (string) | (null);
    content: (string) | (null);
    src: (string) | (null);
    alt: (string) | (null);
    addressData: ({
        street: string;
        postal: string;
        city: string;
        state: string;
        country: string;
    }) | (null);
    clientFieldToMap: (string) | (null);
    sourceClientFieldId: (string) | (null);
    customFieldDropdown: (boolean) | (null);
    defaultValue: (string) | (null);
    tagMapping: ({
        mode: ("allowlist") | ("match_existing");
        allowedTagIds: Array<string>;
    }) | (null);
};
export type FormsDraftGetOutputPages = {
    id: string;
    type: (("regular") | ("thank_you")) | (null);
    title: (string) | (null);
    description: (string) | (null);
    components: Array<FormsDraftGetOutputComponents>;
    content: ((Array<{
        id: string;
        type: string;
        props: (FormsDraftGetOutputProps) | (null);
    }>) | (string)) | (null);
    order: (number) | (null);
};
export type FormsDraftGetOutputProps = {
    content: (string) | (null);
    fontSize: (string) | (null);
    fontWeight: (string) | (null);
    fontFamily: (string) | (null);
    alignment: (string) | (null);
    src: (string) | (null);
    alt: (string) | (null);
    text: (string) | (null);
    url: (string) | (null);
    size: (string) | (null);
    width: (string) | (null);
    backgroundColor: (string) | (null);
    textColor: (string) | (null);
    label: (string) | (null);
    fields: Array<{
        label: string;
        value: string;
    }>;
    storageObjectId: (string) | (null);
    storageRef: ({
        kind: "object";
        storageObjectId: string;
    }) | (null);
    fileName: (string) | (null);
    contentType: (string) | (null);
};
export type FormsDraftGetOutputSettings = {
    submitButtonText: (string) | (null);
    continueButtonText: (string) | (null);
    submitButtonWidth: (string) | (null);
    submitButtonUppercase: (boolean) | (null);
    submitButtonBold: (boolean) | (null);
    borderRadius: (string) | (null);
    primaryColor: (string) | (null);
    fontSize: (string) | (null);
    theme: (string) | (null);
    themeMode: (("light") | ("dark") | ("system")) | (null);
    privacyMode: (boolean) | (null);
    thankYouPageUrl: (string) | (null);
    tags: Array<string>;
    metaPixelId: (string) | (null);
    metaEventFormStarted: (string) | (null);
    metaEventFormSubmitted: (string) | (null);
    tiktokPixelId: (string) | (null);
    tiktokEventFormSubmitted: (string) | (null);
    googleAdsConversionActionIdFormStarted: (string) | (null);
    googleAdsConversionActionIdFormSubmitted: (string) | (null);
    spamProtection: ({
        honeypotField: (string) | (null);
        turnstileMode: (string) | (null);
        captchaMode: (string) | (null);
        mode: (string) | (null);
        requireCaptcha: (boolean) | (null);
        captchaRequired: (boolean) | (null);
        requireTurnstile: (boolean) | (null);
        turnstileRequired: (boolean) | (null);
    }) | (null);
};
export type FormsSubmissionsGetOutputProcessing = {
    clientLink: ("pending") | ("succeeded") | ("failed") | ("skipped");
    googleAdsConversion: ("pending") | ("succeeded") | ("failed") | ("skipped");
    activity: ("pending") | ("succeeded") | ("failed") | ("skipped");
    automationDispatch: ("pending") | ("succeeded") | ("failed") | ("skipped");
    retryable: boolean;
    errors: Array<{
        code: string;
        message: string;
        sideEffect: string;
    }>;
    updatedAt: string;
};
export type InstallmentsGetOutputAcceptedTerms = {
    rulesVersion: string;
    source: ({
        type: "product";
        id: string;
    }) | ({
        type: "contract";
        id: string;
    });
    acceptedAt: string;
    currency: ("EUR") | ("USD");
    months: number;
    totalAmountCents: number;
    upfrontRequiredCents: number;
    upfrontVoluntaryCents: number;
    upfrontAmountCents: number;
    financedAmountCents: number;
    feeAmountCents: number;
    totalPayableCents: number;
    monthlyAmountCents: number;
};
export type InstallmentsGetOutputAttempts = {
    id: string;
    planId: string;
    installmentPaymentId: (string) | (null);
    provider: ("stripe") | ("paypal") | ("manual") | ("bank_transfer");
    status: ("created") | ("processing") | ("pending") | ("ambiguous") | ("paid") | ("failed") | ("requires_action") | ("cancelled") | ("refunded") | ("disputed");
    currency: ("EUR") | ("USD");
    amountCents: number;
    providerPaymentId: (string) | (null);
    providerOrderId: (string) | (null);
    providerCaptureId: (string) | (null);
    errorMessage: (string) | (null);
    nextRetryAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type InstallmentsGetOutputConsentSnapshot = {
    acceptedAt: string;
    ipAddress: (string) | (null);
    userAgent: (string) | (null);
    locale: ("en") | ("de");
    disclosureVersion: string;
    disclosureText: Record<string, string>;
    termsAccepted: boolean;
    automaticCollectionConsent: boolean;
    savedPaymentMethodConsent: boolean;
    identityVerification: ({
        method: ("portal_session") | ("contract_signing_otp");
        verifiedAt: string;
        sessionId: string;
        contractSigningOtpId: (string) | (null);
    }) | (null);
};
export type InstallmentsGetOutputRevisions = {
    id: string;
    planId: string;
    actorType: ("seller") | ("client") | ("system") | ("provider");
    actorUserId: (string) | (null);
    fromVersion: number;
    toVersion: number;
    reason: string;
    beforeTerms: InstallmentsGetOutputAcceptedTerms;
    afterTerms: InstallmentsGetOutputAcceptedTerms;
    consentSnapshot: (InstallmentsGetOutputConsentSnapshot) | (null);
    createdAt: string;
};
export type InstallmentsGetOutputSchedule = {
    sellerCharge: {
        action: ("charge") | ("wait") | ("buyer_approval") | ("none");
        reason: ("eligible") | ("paid") | ("pending") | ("unknown") | ("buyer_approval") | ("retryable_decline") | ("terminal_decline") | ("blocked") | ("suspended") | ("paypal_link") | ("reconciliation");
    };
    id: string;
    planId: string;
    installmentNumber: number;
    dueAt: string;
    currency: ("EUR") | ("USD");
    amountCents: number;
    paidAmountCents: number;
    status: ("scheduled") | ("due") | ("processing") | ("paid") | ("failed") | ("cancelled") | ("refunded") | ("disputed");
    kind: ("upfront") | ("installment");
    providerPaymentId: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type IntegrationsExternalToolsConnectionsToolsImportOutput = {
    id: string;
    connectionId: string;
    revision: number;
    sourceFingerprint: string;
    toolCount: number;
    status: ("pending") | ("active") | ("superseded") | ("failed");
    createdByUserId: (string) | (null);
    createdAt: string;
    updatedAt: string;
    tools: Array<IntegrationsExternalToolsConnectionsToolsImportOutputTools>;
};
export type IntegrationsExternalToolsConnectionsToolsImportOutputRequestMapping = {
    method: ("get") | ("put") | ("post") | ("delete") | ("options") | ("head") | ("patch") | ("trace");
    pathTemplate: string;
    serverUrl: string;
    parameters: Array<{
        name: string;
        location: ("path") | ("query") | ("header");
        required: boolean;
        style: ("simple") | ("label") | ("matrix") | ("form") | ("space_delimited") | ("pipe_delimited") | ("deep_object");
        explode: boolean;
        allowReserved: boolean;
    }>;
    requestBody: ({
        contentType: string;
        required: boolean;
    }) | (null);
};
export type IntegrationsExternalToolsConnectionsToolsImportOutputTools = {
    id: string;
    connectionId: string;
    toolId: string;
    remoteName: string;
    description: (string) | (null);
    inputSchema: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    outputSchema: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    annotations: (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    requestMapping: (IntegrationsExternalToolsConnectionsToolsImportOutputRequestMapping) | (null);
    catalogRevision: number;
    policy: ("disabled") | ("ask_before_use") | ("allow_automatically");
    status: ("active") | ("removed");
    requiresReview: boolean;
    createdAt: string;
    updatedAt: string;
};
export type IntegrationsExternalToolsOpenApiSpecsPreviewOutput = {
    dialect: ("swagger_2") | ("openapi_3_0") | ("openapi_3_1");
    specVersion: string;
    format: ("json") | ("yaml");
    fingerprint: string;
    byteLength: number;
    provenance: ("provided") | ("ai_drafted");
    title: (string) | (null);
    apiVersion: (string) | (null);
    description: (string) | (null);
    servers: Array<IntegrationsExternalToolsOpenApiSpecsPreviewOutputServers>;
    securitySchemes: Array<IntegrationsExternalToolsOpenApiSpecsPreviewOutputSecuritySchemes>;
    endpointCount: number;
    endpoints: Array<IntegrationsExternalToolsOpenApiSpecsPreviewOutputEndpoints>;
    warnings: Array<IntegrationsExternalToolsOpenApiSpecsPreviewOutputWarnings>;
    warningsTruncated: boolean;
};
export type IntegrationsExternalToolsOpenApiSpecsPreviewOutputEndpoints = {
    name: string;
    method: ("get") | ("put") | ("post") | ("delete") | ("options") | ("head") | ("patch") | ("trace");
    pathTemplate: string;
    operationId: (string) | (null);
    summary: (string) | (null);
    tags: Array<string>;
    deprecated: boolean;
    securitySchemeNames: Array<string>;
    authOptional: boolean;
    readOnly: boolean;
    idempotent: boolean;
    destructive: boolean;
    unsupportedReason: (("cookie_parameter_required") | ("parameter_unsupported") | ("request_body_unsupported") | ("too_many_parameters") | ("server_unsupported") | ("path_template_invalid") | ("name_conflict") | ("schema_too_large") | ("schema_unsupported")) | (null);
    provenance: ("provided") | ("ai_drafted");
};
export type IntegrationsExternalToolsOpenApiSpecsPreviewOutputSecuritySchemes = {
    name: string;
    kind: ("http_bearer") | ("http_basic") | ("http_other") | ("api_key") | ("oauth2") | ("open_id_connect") | ("mutual_tls") | ("unknown");
    location: (("header") | ("query") | ("cookie")) | (null);
    parameterName: (string) | (null);
    description: (string) | (null);
    credentialKind: (("bearer") | ("basic") | ("api_key")) | (null);
    oauth2Flows: Array<{
        grantType: ("authorization_code") | ("client_credentials");
        authorizationUrl: (string) | (null);
        tokenUrl: string;
        scopes: Array<{
            name: string;
            description: (string) | (null);
        }>;
    }>;
    unsupportedReason: (("oauth2_not_available") | ("cookie_credential_unsupported") | ("managed_header") | ("mutual_tls_unsupported") | ("scheme_unrecognized")) | (null);
};
export type IntegrationsExternalToolsOpenApiSpecsPreviewOutputServers = {
    urlTemplate: string;
    description: (string) | (null);
    variables: Array<{
        name: string;
        defaultValue: string;
        allowedValues: (Array<string>) | (null);
        description: (string) | (null);
    }>;
    defaultUrl: (string) | (null);
    unsupportedReason: (("not_https") | ("relative_without_source") | ("invalid_url")) | (null);
};
export type IntegrationsExternalToolsOpenApiSpecsPreviewOutputWarnings = {
    code: ("reference_cycle_widened") | ("composition_widened") | ("schema_keyword_dropped") | ("schema_truncated") | ("parameter_dropped") | ("request_body_dropped") | ("endpoint_unsupported") | ("duplicate_operation_id") | ("server_unsupported") | ("security_scheme_unsupported") | ("selected_endpoint_missing");
    location: string;
    message: string;
};
export type InvoicesCancelOutput = {
    id: string;
    clientId: string;
    contractId: (string) | (null);
    invoiceNumber: number;
    status: ("draft") | ("sent") | ("paid") | ("overdue") | ("cancelled") | ("refunded");
    type: ("contract") | ("product") | ("meeting") | ("offer") | ("manual");
    totalNetCents: number;
    totalGrossCents: number;
    currency: ("EUR") | ("USD");
    dueAt: (string) | (null);
    sentAt: (string) | (null);
    paidAt: (string) | (null);
    clientFirstName: (string) | (null);
    clientLastName: (string) | (null);
    clientName: (string) | (null);
    sentToEmail: (string) | (null);
    ccEmails: Array<string>;
    language: (("de") | ("en")) | (null);
    servicePeriodStartDate: (string) | (null);
    servicePeriodEndDate: (string) | (null);
    createdAt: string;
    updatedAt: string;
    lineItems: Array<{
        productId: (string) | (null);
        name: string;
        description: (string) | (null);
        quantity: number;
        unitNetCents: number;
        unitGrossCents: number;
        currency: ("EUR") | ("USD");
        vatPercentage: number;
        vatExemptionReason: (string) | (null);
        priceBasis: (("net") | ("gross")) | (null);
    }>;
    correctionDocument: ({
        id: string;
        invoiceNumber: number;
        kind: ("cancellation") | ("credit_note");
        totalGrossCents: number;
        currency: ("EUR") | ("USD");
        createdAt: string;
        reversedBy: ({
            id: string;
            invoiceNumber: number;
            createdAt: string;
        }) | (null);
    }) | (null);
};
export type MarketingAdsRecommendationApplicationsCreateOutputRecommendation = {
    id: string;
    code: ("PAUSE_ZERO_CONVERSION_SPEND") | ("REDUCE_BUDGET_UNPROFITABLE") | ("INCREASE_BUDGET_PROFITABLE") | ("RAISE_BID_PROFITABLE") | ("REDUCE_BUDGET_ABOVE_TARGET_CPA") | ("INCREASE_BUDGET_BELOW_TARGET_CPA") | ("REFRESH_CREATIVE_FATIGUE") | ("LANDING_VARIANT_LOSES_REVENUE") | ("LANDING_VARIANT_LEADS_REVENUE");
    severity: ("info") | ("warning") | ("critical");
    provider: ("meta_ads") | ("google_ads") | ("tiktok_ads");
    level: ("campaign") | ("ad_set");
    resourceId: string;
    resourceName: string;
    action: ({
        kind: "none";
    }) | ({
        kind: "pause";
    }) | ({
        kind: "set_daily_budget";
        dailyBudgetCents: number;
        currency: (string) | (null);
    }) | ({
        kind: "set_bid";
        bidCents: number;
        currency: (string) | (null);
    }) | ({
        kind: "add_negative_keywords";
        keywordCount: number;
    }) | ({
        kind: "update_copy_url";
        updatedFields: Array<string>;
    });
    evidence: Record<string, (number) | (string) | (boolean) | (null)>;
    canApply: boolean;
    nextOperations: Array<{
        operationId: string;
        args: Record<string, string>;
    }>;
};
export type MarketingBusinessContextGetOutput = {
    id: string;
    seoSiteId: (string) | (null);
    websiteUrl: (string) | (null);
    audience: (string) | (null);
    offer: (string) | (null);
    services: (Array<string>) | (null);
    capacity: ({
        newClientsPerWeek: number;
    }) | (null);
    permittedBudget: ({
        amountCents: number;
        currency: string;
        period: "month";
    }) | (null);
    offerTiers: (string) | (null);
    ltv: (string) | (null);
    funnelStages: (Array<string>) | (null);
    icpObjections: (Array<string>) | (null);
    brandVoice: (string) | (null);
    details: Array<{
        field: ("websiteUrl") | ("audience") | ("offer") | ("services");
        value: (string) | (Array<string>);
        provenance: ("inferred") | ("confirmed") | ("user_entered");
        sourceUrl: (string) | (null);
        updatedAt: string;
    }>;
    gaps: Array<{
        field: ("websiteUrl") | ("audience") | ("offer") | ("services");
        reason: "missing";
    }>;
    constraintDetails: Array<{
        field: ("capacity") | ("permittedBudget");
        value: ({
            newClientsPerWeek: number;
        }) | ({
            amountCents: number;
            currency: string;
            period: "month";
        });
        provenance: ("inferred") | ("confirmed") | ("user_entered");
        sourceUrl: (string) | (null);
        updatedAt: string;
    }>;
    constraintGaps: Array<{
        field: ("capacity") | ("permittedBudget");
        reason: "missing";
    }>;
};
export type MarketingExperimentsCreateOutput = {
    id: string;
    createdByUserId: string;
    sourceAgentId: (string) | (null);
    hypothesis: string;
    targetId: (string) | (null);
    metric: ("cost_per_lead") | ("roas") | ("spend") | ("leads") | ("conversions");
    scope: {
        provider: ("google_ads") | ("meta_ads") | ("tiktok_ads");
        externalAccountId: string;
        campaignId: (string) | (null);
    };
    expectedDirection: ("increase") | ("decrease");
    expectedMagnitudePct: number;
    evaluationWindowDays: number;
    status: ("proposed") | ("running") | ("evaluating") | ("kept") | ("reverted") | ("inconclusive") | ("closed");
    revision: number;
    applied: (MarketingExperimentsCreateOutputApplied) | (null);
    baselineValue: (number) | (null);
    observedValue: (number) | (null);
    observedDeltaPct: (number) | (null);
    observedAt: (string) | (null);
    decision: (("keep") | ("revert") | ("inconclusive") | ("missing_history")) | (null);
    decisionReason: (string) | (null);
    evaluatedAt: (string) | (null);
    compensation: ({
        operationId: string;
        status: ("succeeded") | ("needs_approval") | ("denied");
        evaluatedAt: string;
        policyRule: (string) | (null);
        reason: (string) | (null);
    }) | (null);
    lastError: ({
        code: string;
        message: string;
    }) | (null);
    closedByUserId: (string) | (null);
    closedAt: (string) | (null);
    closeReason: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type MarketingExperimentsCreateOutputApplied = {
    operationId: string;
    input: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    compensationOperationId: string;
    compensationInput: Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    runId: (string) | (null);
    stepId: (string) | (null);
    appliedAt: string;
    evaluateAt: string;
};
export type MarketingGoogleAdsAdsGetOutputItem = {
    id: string;
    adId: string;
    adGroupId: string;
    campaignId: string;
    campaignName: string;
    adGroupName: string;
    status: string;
    type: "responsive_search_ad";
    headlines: Array<{
        text: string;
        pinnedField: (string) | (null);
    }>;
    descriptions: Array<{
        text: string;
        pinnedField: (string) | (null);
    }>;
    path1: (string) | (null);
    path2: (string) | (null);
    finalUrls: Array<string>;
    finalMobileUrls: Array<string>;
    metrics: {
        currency: (string) | (null);
        spendCents: number;
        impressions: number;
        clicks: number;
        conversions: number;
        conversionValueCents: (number) | (null);
        ctr: number;
        averageCpcCents: number;
        cpaCents: (number) | (null);
        roas: (number) | (null);
    };
};
export type MarketingGoogleAdsBidAdjustmentsUpdateInputCriterion = {
    type: "ad_schedule";
    dayOfWeek: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday");
    startHour: number;
    startMinute: ("zero") | ("fifteen") | ("thirty") | ("forty_five");
    endHour: number;
    endMinute: ("zero") | ("fifteen") | ("thirty") | ("forty_five");
};
export type MarketingMetaAdsAdsGetOutputAd = {
    id: string;
    adSetId: string;
    campaignId: string;
    name: string;
    status: string;
    effectiveStatus: string;
    objective: (string) | (null);
    optimizationGoal: (string) | (null);
    conversionEvent: (string) | (null);
    creative: MarketingMetaAdsAdsGetOutputCreative;
    metrics: (MarketingMetaAdsAdsGetOutputMetrics) | (null);
};
export type MarketingMetaAdsAdsGetOutputCreative = {
    id: (string) | (null);
    name: (string) | (null);
    type: ("image") | ("video") | ("unsupported");
    contentAvailability: ("available") | ("unavailable") | ("unsupported_type");
    pageId: (string) | (null);
    primaryText: (string) | (null);
    headline: (string) | (null);
    description: (string) | (null);
    linkUrl: (string) | (null);
    callToAction: (string) | (null);
    imageHash: (string) | (null);
    imageUrl: (string) | (null);
    videoId: (string) | (null);
    thumbnailUrl: (string) | (null);
    objectStoryId: (string) | (null);
};
export type MarketingMetaAdsAdsGetOutputMetrics = {
    currency: (string) | (null);
    spendCents: number;
    impressions: number;
    clicks: number;
    conversions: (number) | (null);
    purchases: (number) | (null);
    leads: (number) | (null);
    conversionValueCents: (number) | (null);
    ctr: number;
    cpcCents: (number) | (null);
    cpaCents: (number) | (null);
    roas: (number) | (null);
    frequency: (number) | (null);
};
export type MarketingMetaAdsConversionSettingsGetOutputReadiness = {
    ready: boolean;
    code: ("META_ADS_READY") | ("META_ADS_CONNECTION_REQUIRED") | ("META_ADS_REAUTHENTICATION_REQUIRED") | ("META_ADS_ACCOUNT_SELECTION_REQUIRED") | ("META_ADS_PIXEL_REQUIRED") | ("META_CONVERSIONS_NOT_RECEIVING") | ("META_CONVERSIONS_HEALTH_UNKNOWN");
    recoveryOperationId: (("marketing.metaAds.connection.initiate") | ("marketing.metaAds.accounts.list") | ("marketing.metaAds.pixels.list") | ("marketing.metaAds.conversionSettings.update") | ("marketing.metaAds.conversionTracking.status.get")) | (null);
};
export type MarketingOpenaiAdsAdGroupsCreateOutputAdGroup = {
    id: string;
    campaignId: (string) | (null);
    name: string;
    description: (string) | (null);
    status: string;
    contextHints: Array<string>;
    billingEventType: (string) | (null);
    bidStrategy: (string) | (null);
    maxBidCents: (number) | (null);
    currency: (string) | (null);
    createdAt: (string) | (null);
    updatedAt: (string) | (null);
};
export type MarketingOpenaiAdsAdsCreateOutputAd = {
    id: string;
    adGroupId: (string) | (null);
    name: string;
    status: string;
    reviewStatus: (string) | (null);
    reviewReasons: Array<string>;
    creative: {
        type: string;
        title: (string) | (null);
        body: (string) | (null);
        targetUrl: (string) | (null);
        fileIds: Array<string>;
        imageUrls: Array<string>;
    };
    servingIssues: (Array<{
        code: (string) | (null);
        message: string;
    }>) | (null);
    createdAt: (string) | (null);
    updatedAt: (string) | (null);
};
export type MarketingOpenaiAdsCampaignsCreateOutputCampaign = {
    id: string;
    name: string;
    description: (string) | (null);
    status: string;
    biddingType: (string) | (null);
    budget: {
        period: (("daily") | ("lifetime")) | (null);
        amountCents: (number) | (null);
        currency: (string) | (null);
    };
    conversionEventSettingIds: Array<string>;
    countries: Array<string>;
    locationIds: Array<string>;
    startAt: (string) | (null);
    endAt: (string) | (null);
    createdAt: (string) | (null);
    updatedAt: (string) | (null);
};
export type MarketingOpenaiAdsInsightsListOutputMetrics = {
    currency: (string) | (null);
    spendCents: number;
    impressions: number;
    clicks: number;
    conversions: number;
    clickThroughConversions: (number) | (null);
    viewThroughConversions: (number) | (null);
    conversionValueCents: (number) | (null);
    ctr: number;
    cpcCents: (number) | (null);
    cpmCents: (number) | (null);
    cpaCents: (number) | (null);
    roas: (number) | (null);
};
export type MarketingPerformanceHistoryGetOutputTotals = {
    rowCount: number;
    dayCount: number;
    currency: (string) | (null);
    mixedCurrency: boolean;
    spendCents: (number) | (null);
    impressions: number;
    clicks: number;
    conversions: number;
    leads: number;
    conversionValueCents: (number) | (null);
    ctr: (number) | (null);
    cpcCents: (number) | (null);
    cplSpendCents: (number) | (null);
    cplCents: (number) | (null);
    cplNote: (string) | (null);
    cpaCents: (number) | (null);
    roas: (number) | (null);
    averagePosition: (number) | (null);
};
export type MarketingTargetsCreateOutput = {
    id: string;
    createdByUserId: string;
    metric: ("cost_per_lead") | ("roas") | ("spend") | ("leads") | ("conversions") | ("organic_clicks") | ("organic_impressions") | ("average_position") | ("keyword_position");
    scope: ({
        provider: ("google_ads") | ("meta_ads") | ("tiktok_ads");
        externalAccountId: string;
        campaignId: (string) | (null);
    }) | ({
        provider: "google_search_console";
        property: string;
    }) | ({
        provider: "dataforseo";
        keywordId: string;
        seoSiteId: (string) | (null);
    });
    targetValue: number;
    direction: ("at_most") | ("at_least");
    evaluationWindowDays: number;
    baseline: number;
    baselineValue: number;
    baselineObservedAt: string;
    currentValue: (number) | (null);
    currentObservedAt: (string) | (null);
    delta: (number) | (null);
    trend: ("up") | ("down") | ("flat") | ("unavailable");
    targetMet: (boolean) | (null);
    status: ("active") | ("retired");
    revision: number;
    retiredByUserId: (string) | (null);
    retiredAt: (string) | (null);
    retirementReason: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type MarketingTiktokAdsAdGroupsUpdateOutputPrevious = {
    name: (string) | (null);
    scheduleEndTime: (string) | (null);
    dayparting: (Array<{
        weekday: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday");
        start: string;
        end: string;
    }>) | (null);
    pacing: (("pacing_mode_smooth") | ("pacing_mode_fast")) | (null);
    locationIds: (Array<string>) | (null);
    gender: (("gender_unlimited") | ("gender_male") | ("gender_female")) | (null);
    operatingSystems: Array<("android") | ("ios")>;
    ageGroups: Array<("age_13_17") | ("age_18_24") | ("age_25_34") | ("age_35_44") | ("age_45_54") | ("age_55_100")>;
    languages: Array<string>;
    interestCategoryIds: Array<string>;
    behaviors: Array<({
        actionScene: "video_related";
        categoryIds: Array<string>;
        userActions: Array<("watched_to_end") | ("liked") | ("commented") | ("shared")>;
        periodDays: (0) | (7) | (15);
    }) | ({
        actionScene: "creator_related";
        categoryIds: Array<string>;
        userActions: Array<("following") | ("view_homepage")>;
    }) | ({
        actionScene: "hashtag_related";
        categoryIds: Array<string>;
        userActions: Array<"view_hashtag">;
    })>;
    audienceIds: Array<string>;
    excludedAudienceIds: Array<string>;
};
export type MarketingTiktokAdsAdsUpdateOutputPrevious = {
    name: string;
    adText: (string) | (null);
    callToAction: (string) | (null);
    landingPageUrl: (string) | (null);
    pageId: (string) | (null);
    adFormat: (string) | (null);
    videoId: (string) | (null);
    coverImageId: (string) | (null);
    imageIds: Array<string>;
    tiktokItemId: (string) | (null);
    identityType: (string) | (null);
    identityId: (string) | (null);
    identityAuthorizedBusinessCenterId: (string) | (null);
};
export type MarketingTiktokAdsSparkPostAuthorizationsCreateOutputPost = {
    itemId: string;
    identityType: ("AUTH_CODE") | ("TT_USER") | ("BC_AUTH_TT");
    identityId: (string) | (null);
    identityAuthorizedBusinessCenterId: (string) | (null);
    displayName: (string) | (null);
    caption: (string) | (null);
    itemType: (string) | (null);
    postStatus: (string) | (null);
    authorization: {
        status: (string) | (null);
        startTime: (string) | (null);
        endTime: (string) | (null);
    };
    video: {
        durationSeconds: (number) | (null);
        width: (number) | (null);
        height: (number) | (null);
        posterUrl: (string) | (null);
        previewUrl: (string) | (null);
    };
    usableForAdsCreate: boolean;
};
export type MediaAssetsCreateOutput = {
    id: string;
    ownerUserId: (string) | (null);
    sourceKind: ("upload") | ("generated") | ("narration") | ("render");
    storageObjectId: string;
    contentType: string;
    byteSize: number;
    sha256: (string) | (null);
    durationSeconds: (number) | (null);
    width: (number) | (null);
    height: (number) | (null);
    rotationDegrees: (number) | (null);
    title: (string) | (null);
    sourceRunId: (string) | (null);
    sourceOperationId: (string) | (null);
    variantIndex: (number) | (null);
    format: (("square") | ("portrait") | ("landscape") | ("story")) | (null);
    status: ("active") | ("archived") | ("deleted");
    sourceVersion: string;
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
};
export type MediaImagesCreateInputQuote = {
    quoteId: string;
    inputFingerprint: string;
    revisionFingerprint: string;
    pricingVersion: string;
    spendDomain: ("none") | ("ai_generation");
    estimatedMicroCents: number;
    estimatedCents: number;
    currency?: "EUR" | undefined;
    expiresAt: string;
    reservedAt: (string) | (null);
    settledAt: (string) | (null);
};
export type MediaImagesEstimateOutput = {
    quote: {
        quoteId: string;
        inputFingerprint: string;
        revisionFingerprint: string;
        pricingVersion: string;
        spendDomain: ("none") | ("ai_generation");
        estimatedMicroCents: number;
        estimatedCents: number;
        currency: "EUR";
        expiresAt: string;
        reservedAt: (string) | (null);
        settledAt: (string) | (null);
    };
};
export type MediaJobsCancelOutput = {
    id: string;
    kind: ("generation") | ("transcription");
    currency: "EUR";
    reservedCents: (number) | (null);
    settledCents: (number) | (null);
    reservedMicroCents: (number) | (null);
    settledMicroCents: (number) | (null);
    resourceId: string;
    status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled");
    createdAt: string;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
    progress: ({
        completed: number;
        total: (number) | (null);
    }) | (null);
    error: ({
        code: string;
        message: string;
        retryable: boolean;
        recoveryOperationId: (string) | (null);
    }) | (null);
    result: ({
        operation: string;
        args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    }) | (null);
    cancellationRequested: boolean;
    providerTaskId: (string) | (null);
    updatedAt: string;
};
export type MediaTranscriptionsCreateOutputTranscript = {
    id: string;
    sourceAssetId: (string) | (null);
    storageObjectId: string;
    sourceVersion: string;
    language: (string) | (null);
    status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled");
    text: (string) | (null);
    segments: Array<{
        start: number;
        end: number;
        text: string;
    }>;
    durationSeconds: (number) | (null);
    error: ({
        code: string;
        message: string;
        retryable: boolean;
    }) | (null);
    createdAt: string;
    updatedAt: string;
    completedAt: (string) | (null);
};
export type MediaUploadSessionsCancelOutput = {
    id: string;
    storageObjectId: string;
    contentType: string;
    byteSize: number;
    partSize: number;
    expectedPartCount: number;
    sha256: (string) | (null);
    fingerprint: string;
    provider: (string) | (null);
    status: ("pending") | ("uploading") | ("completed") | ("failed") | ("aborted") | ("expired");
    expiresAt: string;
    staleAt: string;
    parts: Array<{
        partNumber: number;
        etag: string;
        byteSize: number;
        checksumSha256Base64: (string) | (null);
        uploadedAt: string;
    }>;
    createdAt: string;
    updatedAt: string;
    completedAt: (string) | (null);
};
export type MeetingsAttendanceUpdateOutput = {
    id: string;
    meetingTypeId: (string) | (null);
    calendarId: (string) | (null);
    clientId: (ApiClientId) | (null);
    dealId: (string) | (null);
    title: string;
    status: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show");
    startsAt: string;
    endsAt: string;
    timezone: string;
    locationType: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("custom_link") | ("moreflow_room");
    location: (string) | (null);
    meetingLink: (string) | (null);
    notes: (string) | (null);
    guestEmail: (string) | (null);
    guestName: (string) | (null);
    cancellationReason: (string) | (null);
    flowAssistant: (("off") | ("host_adds") | ("auto_join")) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    hostUserId: (ApiUserId) | (null);
    createdAt: string;
    updatedAt: string;
    groupSessionId: (string) | (null);
};
export type MeetingsAvailabilityDaysListOutputCalendarIssue = {
    kind: ("reconnect_required") | ("unavailable");
    code: string;
    calendarId: string;
    calendarName: string;
    provider: ("google") | ("outlook") | ("apple");
    recovery: ({
        operation: string;
        args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
        requiredFields: Array<string>;
    }) | (null);
};
export type MeetingsAvailabilityRulesListOutputItems = {
    id: string;
    meetingTypeId: (string) | (null);
    timezone: string;
    weeklyWindows: Array<{
        day: ("monday") | ("tuesday") | ("wednesday") | ("thursday") | ("friday") | ("saturday") | ("sunday");
        start: string;
        end: string;
        available: boolean;
    }>;
    dateOverrides: Array<{
        date: string;
        available: boolean;
        start: (string) | (null);
        end: (string) | (null);
    }>;
    metadata: {
        name: (string) | (null);
        default: (boolean) | (null);
        global: (boolean) | (null);
    };
    createdAt: string;
    updatedAt: string;
};
export type MeetingsContextGetOutputHandoff = {
    clientLinked: boolean;
    activeFollowUpPresent: boolean;
    openContractPresent: boolean;
    latestContract: ({
        id: string;
        clientId: ApiClientId;
        status: string;
        title: string;
        amountGrossCents: number;
        currency: string;
        sentAt: (string) | (null);
        signedAt: (string) | (null);
        createdAt: string;
    }) | (null);
    nextBestAction: ("set_outcome") | ("create_follow_up") | ("send_contract") | ("view_client") | ("reschedule") | ("none");
};
export type MeetingsGroupSessionsCancellationsCreateOutputSession = {
    id: string;
    meetingTypeId: string;
    meetingTypeName: string;
    startsAt: string;
    endsAt: string;
    status: ("scheduled") | ("cancelled");
    origin: ("availability") | ("scheduled");
    capacity: number;
    capacityOverride: (number) | (null);
    booked: number;
    seatsRemaining: number;
    attendedCount: number;
    noShowCount: number;
    title: (string) | (null);
    description: (string) | (null);
    meetingLink: (string) | (null);
};
export type MeetingsGroupSessionsEngagementGetOutputAttendee = {
    meetingId: string;
    clientId: (ApiClientId) | (null);
    name: string;
    email: (string) | (null);
    status: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show");
    firstJoinedAt: (string) | (null);
    lastSeenAt: (string) | (null);
    watchedSeconds: number;
    watchedRatio: number;
    milestonesReached: Array<number>;
    chatCount: number;
    offerClickedAt: (string) | (null);
    offerPurchasedAt: (string) | (null);
    joinClickCount: number;
    joinFirstClickedAt: (string) | (null);
    joinLastClickedAt: (string) | (null);
    finalizedAt: (string) | (null);
};
export type MeetingsGroupSessionsWaitlistEntriesCreateOutput = {
    id: string;
    entryId: string;
    position: (number) | (null);
    guestName: string;
    guestEmail: string;
    language: ("de") | ("en");
    status: ("waiting") | ("offered") | ("promoted") | ("expired") | ("left");
    offerExpiresAt: (string) | (null);
    closedReason: (("left") | ("removed_by_host") | ("offer_expired") | ("promotion_failed") | ("session_cancelled") | ("session_started") | ("disabled") | ("limit_lowered") | ("cutoff_passed")) | (null);
    joinedAt: string;
    meetingId: (string) | (null);
};
export type MeetingsParticipantsDeleteOutput = {
    id: string;
    meetingId: string;
    kind: ("member") | ("external") | ("agent");
    role: ("host") | ("participant");
    origin: ("organizer") | ("booking") | ("invited") | ("joined");
    userId: (ApiUserId) | (null);
    clientId: (ApiClientId) | (null);
    email: (string) | (null);
    displayName: (string) | (null);
    linkIssuedAt: (string) | (null);
    removedAt: (string) | (null);
    createdAt: string;
};
export type MeetingsPublicBookingsCancelOutput = {
    id: string;
    accountId: ApiAccountId;
    title: string;
    status: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show");
    startsAt: string;
    endsAt: string;
    timezone: string;
    language: ("de") | ("en");
    dateFormat: ("dd.MM.yyyy") | ("yyyy-MM-dd") | ("MM/dd/yyyy");
    locationType: string;
    location: (string) | (null);
    meetingLink: (string) | (null);
    meetingType: (MeetingsPublicBookingsCancelOutputMeetingType) | (null);
    canReschedule: boolean;
    canCancel: boolean;
    guestManageCutoffMinutes: number;
    guestManageCutoffAt: string;
    blockedByCutoff: boolean;
    hostName: (string) | (null);
    contactEmail: (string) | (null);
    bookingPath: (string) | (null);
};
export type MeetingsPublicBookingsCancelOutputMeetingType = {
    id: string;
    accountId: ApiAccountId;
    name: string;
    description: (string) | (null);
    slug: string;
    durationMinutes: number;
    maxAttendees: number;
    color: (string) | (null);
    timezone: string;
    paymentRequired: boolean;
    bufferBeforeMinutes: number;
    bufferAfterMinutes: number;
    calendarId: (string) | (null);
    locationType: (("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("custom_link") | ("moreflow_room")) | (null);
    locationAddress: ({
        street: string;
        postal: string;
        city: string;
        state: (string) | (null);
        country: string;
    }) | (null);
    assignedUser: ({
        firstName: (string) | (null);
        lastName: (string) | (null);
        avatarUrl: (string) | (null);
    }) | (null);
    hostAssignmentMode: ("single") | ("round_robin");
    hosts: Array<{
        firstName: (string) | (null);
        lastName: (string) | (null);
        avatarUrl: (string) | (null);
    }>;
    customBookingCheckboxes: Array<{
        id: string;
        text: {
            en: string;
            de: string;
        };
        required: boolean;
    }>;
    bookingPhoneField: (("required") | ("optional") | ("hidden")) | (null);
    previewDays: (number) | (null);
    blockAllDayEvents: boolean;
    products: Array<{
        id: string;
        name: string;
        description: (string) | (null);
        priceGrossCents: number;
        priceNetCents: number;
        vatPercentage: number;
        currency: (string) | (null);
    }>;
    totalAmountGrossCents: (number) | (null);
    totalAmountNetCents: (number) | (null);
    currency: (string) | (null);
};
export type MeetingsRoomsAgentCreateOutputSession = {
    id: string;
    meetingId: string;
    status: ("requested") | ("joining") | ("active") | ("leaving") | ("ended") | ("failed");
    connection: (("connected") | ("reconnecting")) | (null);
    endReason: (("removed_by_host") | ("room_ended") | ("session_ended") | ("no_humans") | ("nobody_joined") | ("window_closed") | ("max_duration") | ("replaced") | ("provider_rejected") | ("join_failed") | ("connection_lost")) | (null);
    addedByUserId: (ApiUserId) | (null);
    transcriptionLanguage: ("de") | ("en") | ("multi");
    requestedAt: string;
    activatedAt: (string) | (null);
    leaveRequestedAt: (string) | (null);
    endedAt: (string) | (null);
};
export type MeetingsRoomsSuggestionsAcceptOutput = {
    id: string;
    meetingId: string;
    kind: ("follow_up_meeting") | ("client_follow_up");
    status: ("pending") | ("accepted") | ("dismissed") | ("superseded");
    title: string;
    quote: string;
    payload: ({
        kind: "follow_up_meeting";
        meetingTypeId: (string) | (null);
        slotStartsAt: string;
        availabilityStatus: ("free") | ("conflict") | ("meeting_type_required") | ("unknown");
        alternateSlotStartsAt: Array<string>;
    }) | ({
        kind: "client_follow_up";
        clientId: ApiClientId;
        dueDate: (string) | (null);
    });
    acceptedMeetingId: (string) | (null);
    acceptedFollowUpId: (string) | (null);
    createdAt: string;
    updatedAt: string;
    resolvedAt: (string) | (null);
};
export type MeetingsTypesArchiveOutput = {
    id: string;
    title: string;
    description: (string) | (null);
    slug: string;
    durationMinutes: number;
    maxAttendees: number;
    groupSessionMode: ("weekly_and_scheduled") | ("scheduled_only");
    waitlistEnabled: (boolean) | (null);
    waitlistMaxEntries: (number) | (null);
    waitlistCutoffMinutes: (number) | (null);
    webinarDelivery: (("external_link") | ("live_room") | ("premiere")) | (null);
    webinarVideoId: (string) | (null);
    webinarReplayEnabled: (boolean) | (null);
    webinarReplayAvailableHours: (number) | (null);
    webinarAttendanceMinimumSeconds: (number) | (null);
    webinarOffers: Array<{
        offerId: (string) | (null);
        productId: (string) | (null);
        appearAtSeconds: (number) | (null);
    }>;
    webinarAutoPublishReplay: (boolean) | (null);
    webinarAutoPublishMode: (("session_replay") | ("evergreen")) | (null);
    color: (string) | (null);
    default: (boolean) | (null);
    type: (("setting") | ("closing") | ("consulting") | ("team")) | (null);
    timezone: string;
    global: (boolean) | (null);
    status: ("draft") | ("published") | ("archived");
    paymentRequired: boolean;
    bufferBeforeMinutes: number;
    bufferAfterMinutes: number;
    guestManageCutoffMinutes: number;
    calendarId: (string) | (null);
    location: (("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("custom_link") | ("moreflow_room")) | (null);
    locationAddress: ({
        street: (string) | (null);
        postal: (string) | (null);
        city: (string) | (null);
        state: (string) | (null);
        country: (string) | (null);
    }) | (null);
    locationUrl: (string) | (null);
    productIds: (Array<string>) | (null);
    publicVisible: (boolean) | (null);
    blockAllDayEvents: (boolean) | (null);
    previewDays: (number) | (null);
    confirmationEmailSubject: (string) | (null);
    confirmationEmailBody: (string) | (null);
    customBookingCheckboxes: Array<{
        id: string;
        text: {
            en: string;
            de: string;
        };
        required: boolean;
    }>;
    bookingPhoneField: (("required") | ("optional") | ("hidden")) | (null);
    flowAssistant: (("off") | ("host_adds") | ("auto_join")) | (null);
    hostAssignmentMode: ("single") | ("round_robin");
    hosts: Array<{
        userId: ApiUserId;
        position: number;
        calendarId: (string) | (null);
        calendarAvailabilityId: (string) | (null);
        idsToCheck: Array<string>;
        idToWrite: (string) | (null);
        active: boolean;
    }>;
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    createdAt: string;
    updatedAt: string;
};
export type MeetingsWebinarFunnelsArchiveOutput = {
    id: string;
    slug: string;
    title: string;
    description: (string) | (null);
    mode: ("session_replay") | ("evergreen");
    status: ("draft") | ("published") | ("expired") | ("archived");
    hostedVideoId: string;
    meetingTypeId: (string) | (null);
    groupSessionId: (string) | (null);
    gate: {
        requireName: boolean;
        requirePrivacyConsent: boolean;
    };
    expiryHours: (number) | (null);
    expiresAt: (string) | (null);
    ctas: Array<MeetingsWebinarFunnelsArchiveOutputCtas>;
    handouts: Array<({
        title: string;
        url: string;
    }) | ({
        title: string;
        storageObjectId: string;
    })>;
    captionLanguage: (string) | (null);
    publishedAt: (string) | (null);
    archivedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
    publicPath: (string) | (null);
    publicUrl: (string) | (null);
    readiness: {
        effectiveStatus: ("draft") | ("published") | ("expired") | ("archived");
        open: boolean;
        videoReady: boolean;
        problems: Array<string>;
    };
    registrationCount: number;
    canManage: boolean;
};
export type MeetingsWebinarFunnelsArchiveOutputCtas = {
    key: string;
    target: ({
        kind: "offer";
        offerId: string;
    }) | ({
        kind: "product";
        productId: string;
    }) | ({
        kind: "booking";
        bookingMeetingTypeId: string;
    });
    trigger: ({
        kind: "at_seconds";
        appearAtSeconds: number;
    }) | ({
        kind: "at_percent";
        appearAtPercent: number;
    }) | ({
        kind: "video_end";
    });
    visibleForSeconds: (number) | (null);
};
export type MeetingsWorkbenchGetOutputItems = {
    meeting: MeetingsWorkbenchGetOutputMeeting;
    client: ({
        id: ApiClientId;
        firstName: string;
        lastName: string;
        displayName: string;
        email: (string) | (null);
        phoneNumber: (string) | (null);
        company: (string) | (null);
        status: string;
        blocked: boolean;
    }) | (null);
    meetingType: ({
        id: string;
        title: string;
        slug: string;
        durationMinutes: number;
        timezone: string;
        status: ("draft") | ("published") | ("archived");
        paymentRequired: boolean;
    }) | (null);
    calendar: ({
        id: string;
        provider: ("google") | ("outlook") | ("manual") | ("apple");
        displayName: string;
        timezone: string;
        selected: boolean;
    }) | (null);
    activeFollowUp: ({
        id: string;
        clientId: ApiClientId;
        followUpAt: string;
        note: (string) | (null);
        completed: boolean;
        assignedToUserIds: Array<ApiUserId>;
    }) | (null);
    latestContract: ({
        id: string;
        clientId: ApiClientId;
        status: string;
        title: string;
        amountGrossCents: number;
        currency: string;
        sentAt: (string) | (null);
        signedAt: (string) | (null);
        createdAt: string;
    }) | (null);
    handoff: MeetingsContextGetOutputHandoff;
};
export type MeetingsWorkbenchGetOutputMeeting = {
    id: string;
    meetingTypeId: (string) | (null);
    calendarId: (string) | (null);
    clientId: (ApiClientId) | (null);
    title: string;
    status: ("scheduled") | ("rescheduled") | ("cancelled") | ("completed") | ("no_show");
    startsAt: string;
    endsAt: string;
    timezone: string;
    locationType: ("physical") | ("phone") | ("google_meet") | ("microsoft_teams") | ("custom_link") | ("moreflow_room");
    cancellationReason: (string) | (null);
    createdAt: string;
    updatedAt: string;
    groupSessionId: (string) | (null);
};
export type NotificationsReminderPreferencesUpdateOutputAccountReminderSettings = {
    paymentReminderEnabled: (boolean) | (null);
    warningEnabled: (boolean) | (null);
    warningDays: ((3) | (5) | (7) | (14) | (30)) | (null);
    contractReminderEnabled: (boolean) | (null);
    paymentReminderIntervals: (string) | (null);
    contractReminderIntervals: (string) | (null);
    meetingReminderEnabled: (boolean) | (null);
    meetingReminderIntervals: (string) | (null);
    meetingReminderEmailEnabled: (boolean) | (null);
    meetingReminderSmsEnabled: (boolean) | (null);
    meetingReminderWhatsappEnabled: (boolean) | (null);
    offerReminderEnabled: (boolean) | (null);
    offerReminderIntervals: (string) | (null);
    offerReminderSmsEnabled: (boolean) | (null);
    contractReminderSmsEnabled: (boolean) | (null);
    paymentReminderSmsEnabled: (boolean) | (null);
};
export type NotificationsUserListOutputItems = {
    id: string;
    userId: string;
    type: string;
    title: string;
    bodyPreview: (string) | (null);
    entityType: (string) | (null);
    entityId: (string) | (null);
    dedupeKey: (string) | (null);
    eventAt: string;
    ctaPath: (string) | (null);
    ctaHash: (string) | (null);
    status: ("unseen") | ("seen") | ("archived");
    deliveryStatus: ("pending") | ("delivered") | ("failed");
    deliveredAt: (string) | (null);
    readAt: (string) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    createdAt: string;
};
export type OffersAcceptOutputAcceptedSnapshot = {
    sections: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>;
    lineItems: Array<{
        id: string;
        productId: (string) | (null);
        label: string;
        description: (string) | (null);
        quantity: number;
        amountNetCents: number;
        amountGrossCents: number;
        taxRateBps: (number) | (null);
        priceBasis: ("net") | ("gross");
        optional: (boolean) | (null);
        currency: ("EUR") | ("USD");
    }>;
    contract: ({
        templateId: (string) | (null);
    }) | (null);
    terms: (string) | (null);
    ctaText: (string) | (null);
};
export type OffersCancelOutput = {
    id: string;
    clientId: ApiClientId;
    status: ("draft") | ("sent") | ("viewed") | ("accepted") | ("declined") | ("expired") | ("cancelled");
    title: string;
    workflow: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment");
    currency: ("EUR") | ("USD");
    amountNetCents: number;
    amountGrossCents: number;
    totalNetCents: number;
    totalGrossCents: number;
    latestVersionId: (string) | (null);
    acceptedVersionId: (string) | (null);
    acceptedSnapshot: OffersAcceptOutputAcceptedSnapshot;
    acceptedOptionIds: Array<string>;
    dealId: (string) | (null);
    generatedContractId: (string) | (null);
    generatedInvoiceId: (string) | (null);
    generatedPaymentId: (string) | (null);
    shortLink: (string) | (null);
    sentAt: (string) | (null);
    viewedAt: (string) | (null);
    acceptedAt: (string) | (null);
    declinedAt: (string) | (null);
    finalizedAt: (string) | (null);
    sentToEmail: (string) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    createdAt: string;
    updatedAt: string;
    latestVersion: ({
        id: string;
        offerId: string;
        version: number;
        content: OffersAcceptOutputAcceptedSnapshot;
        optionIds: Array<string>;
        amountNetCents: number;
        amountGrossCents: number;
        totalNetCents: number;
        totalGrossCents: number;
        currency: ("EUR") | ("USD");
        createdAt: string;
    }) | (null);
    validUntilAt: (string) | (null);
};
export type OffersCreateInputContent = ({
    sections?: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>> | undefined;
    lineItems?: Array<OffersCreateInputLineItems> | undefined;
    contract?: {
        templateId?: string | undefined;
    } | undefined;
    terms?: string | undefined;
    ctaText?: string | undefined;
}) & (Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>);
export type OffersCreateInputLineItems = {
    id: string;
    productId?: string | undefined;
    label: string;
    description?: string | undefined;
    quantity?: number | undefined;
    amountNetCents: number;
    amountGrossCents: number;
    taxRateBps?: number | undefined;
    priceBasis?: ("net") | ("gross") | undefined;
    optional?: boolean | undefined;
    currency?: string | undefined;
};
export type OffersGetOutputNextAction = {
    code: ("send") | ("client_identity_required") | ("client_qualification_required") | ("awaiting_view") | ("follow_up") | ("expiring_soon") | ("expire") | ("awaiting_signature") | ("awaiting_payment") | ("payment_processing") | ("retry_payment") | ("completed") | ("none");
    operationId: (("offers.send") | ("offers.expire") | ("offers.get") | ("payments.checkout.offer.create") | ("clients.update") | ("clients.get")) | (null);
    href: (string) | (null);
    dueState: ("none") | ("scheduled") | ("due_soon") | ("overdue");
    dueAt: (string) | (null);
    urgency: ("none") | ("info") | ("warning") | ("critical");
    recovery: ({
        operation: string;
        args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
        requiredFields: Array<string>;
    }) | (null);
};
export type OffersGetOutputTracking = {
    reference: string;
    bucket: ("draft") | ("active") | ("finalized");
    lastActivityAt: string;
    nextAction: OffersGetOutputNextAction;
    client: {
        id: string;
        name: (string) | (null);
        email: (string) | (null);
        company: (string) | (null);
    };
    capabilities: {
        canEdit: boolean;
        canSend: boolean;
        canResend: boolean;
        canCancel: boolean;
        canExpire: boolean;
        canDecline: boolean;
        canDownloadInvoice: boolean;
        canRevise: boolean;
    };
    links: {
        publicUrl: (string) | (null);
        paymentUrl: (string) | (null);
        contractUrl: (string) | (null);
        invoiceUrl: (string) | (null);
    };
    records: {
        contractId: (string) | (null);
        invoiceId: (string) | (null);
        paymentId: (string) | (null);
    };
};
export type OffersRevisionsCreateInput = {
    offerId: string;
    title?: string | undefined;
    workflow?: ("invoice_before_payment") | ("payment_before_invoice") | ("contract_before_payment") | undefined;
    content?: OffersCreateInputContent | undefined;
    totalNetCents?: number | undefined;
    totalGrossCents?: number | undefined;
    amountNetCents?: number | undefined;
    amountGrossCents?: number | undefined;
    currency?: ("EUR") | ("USD") | undefined;
    validUntilAt?: (string) | (null) | undefined;
    metadata?: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)> | undefined;
};
export type OperationsPreflightOutputNextAction = {
    kind: ("authenticate") | ("reauthorize") | ("retry") | ("approve") | ("discover");
    instruction: string;
    resourceMetadataPath: (string) | (null);
    settingsPath: (string) | (null);
    documentationPath: (string) | (null);
    requiredScopes: Array<string>;
    retryAfterSeconds: (number) | (null);
    idempotency: (("same_key") | ("new_key") | ("add_header")) | (null);
};
export type OperationsPreflightOutputOperation = {
    id: string;
    kind: ("query") | ("mutation") | ("job");
    providerCost: ({
        kind: "unknown";
    }) | ({
        kind: "free";
    }) | ({
        currency: string;
        ceilingCents: (number) | (null);
        estimateOperation: (string) | (null);
        kind: "paid";
    }) | ({
        currency: string;
        ceilingCents: (number) | (null);
        estimateOperation: (string) | (null);
        kind: "paid_on_cache_miss";
    });
    effect: (("read") | ("local_reversible_write") | ("bulk_write") | ("external_communication") | ("financial_commitment") | ("provider_administration") | ("irreversible_write")) | (null);
    confirmation: (("never") | ("policy") | ("always")) | (null);
    reversibility: (("not_applicable") | ("reversible") | ("partially_reversible") | ("irreversible")) | (null);
    deprecated: ({
        since: string;
        sunsetAt: string;
        successorOperationId: string;
    }) | (null);
};
export type OutreachConnectionsGetOutput = {
    id: string;
    connectionId: string;
    provider: ("instantly") | ("smartlead") | ("pitchlane");
    label: (string) | (null);
    workspaceName: (string) | (null);
    status: ("connected") | ("needs_attention") | ("disconnected");
    providerCapabilities: {
        replies: boolean;
        leadStatusWriteBack: boolean;
        videoEngagement: boolean;
        historyBackfill: boolean;
    };
    webhook: {
        registeredCount: number;
        lastDeliveryAt: (string) | (null);
        lastFailure: ({
            code: string;
            message: string;
            occurredAt: string;
        }) | (null);
        disabledDetectedAt: (string) | (null);
    };
    lastVerifiedAt: (string) | (null);
    lastVerificationFailure: ({
        code: string;
        message: string;
        occurredAt: string;
    }) | (null);
    connectedAt: string;
    disconnectedAt: (string) | (null);
    capabilities: {
        canManage: boolean;
    };
};
export type OutreachSettingsGetOutputSettings = {
    dealCreation: {
        mode: ("never") | ("on_interested_or_meeting") | ("on_any_engagement");
        pipelineId: (string) | (null);
        stageId: (string) | (null);
    };
    followUpTaskOnFirstVideoView: {
        enabled: boolean;
        dueInDays: 0;
    };
    ownerUserId: (string) | (null);
    writeBack: {
        enabled: boolean;
        statusMapping: Partial<Record<"interested" | "not_interested" | "meeting_booked" | "meeting_completed" | "deal_won" | "deal_lost", string>>;
    };
    engagedSignals: {
        reply: boolean;
        positiveLabel: boolean;
        meetingBooked: boolean;
        videoView: boolean;
        linkClick: boolean;
    };
    syncedCampaigns: {
        campaignIds: Array<string>;
    };
};
export type PartnersAlertRulesListOutputItems = {
    id: string;
    enabled: boolean;
    threshold: (number) | (null);
    thresholdUnit: (("days") | ("cents")) | (null);
    thresholdMin: (number) | (null);
    thresholdMax: (number) | (null);
    defaultThreshold: (number) | (null);
    default: boolean;
    updatedAt: (string) | (null);
    updatedByUserId: (string) | (null);
    capabilities: {
        canManage: boolean;
    };
};
export type PartnersClientsHealthListOutputFailures = {
    sendingDomain: {
        verified: number;
        failing: number;
    };
    phoneVerified: boolean;
    paymentConnection: (("connected") | ("missing")) | (null);
    incidents: {
        availability: ("available") | ("unavailable");
        openDeadLetters: (number) | (null);
        failedWebhookDeliveries: (number) | (null);
        failedIntegrationOperations: (number) | (null);
        countCapped: boolean;
    };
};
export type PartnersClientsHealthListOutputItems = {
    targetAccountId: string;
    approvedRole: (("admin") | ("sales")) | (null);
    financialsVisible: boolean;
    clientName: (string) | (null);
    status: ("ready") | ("pending_first_check");
    observedAt: (string) | (null);
    setup: ({
        completed: number;
        total: number;
        completionStatus: ("complete") | ("in_progress");
    }) | (null);
    integrations: Array<{
        provider: string;
        status: string;
        lastErrorCode: (string) | (null);
    }>;
    wallet: ({
        balanceMicroCents: number;
        currency: "EUR";
        blocked: boolean;
        blockReason: (string) | (null);
    }) | (null);
    subscription: ({
        status: string;
        statusKey: ("active") | ("trialing") | ("cancelling") | ("past_due") | ("unpaid") | ("paused") | ("incomplete") | ("ended");
        dunning: boolean;
    }) | (null);
    failures: (PartnersClientsHealthListOutputFailures) | (null);
    lastActivityAt: (string) | (null);
    attention: boolean;
    signals: Array<{
        ruleCode: string;
        detail: Record<string, (string) | (number) | (boolean) | (null)>;
    }>;
    openAlerts: Array<{
        alertId: string;
        ruleCode: string;
        openedAt: string;
        detail: Record<string, (string) | (number) | (boolean) | (null)>;
    }>;
};
export type PartnersCollaborationsDeleteOutput = {
    id: string;
    targetAccountId: ApiAccountId;
    clientName: (string) | (null);
    status: ("pending") | ("active") | ("declined") | ("ended") | ("expired");
    role: (("admin") | ("sales")) | (null);
    requestedRole: ("admin") | ("sales");
    requestVia: ("code") | ("referral") | ("client_transfer");
    requestedAt: string;
    decidedAt: (string) | (null);
    lastUsedAt: (string) | (null);
    clientTransfer: (PartnersCollaborationsDeleteOutputClientTransfer) | (null);
    expiresAt: (string) | (null);
    agentAccess: ("off") | ("read_only") | ("match_role");
    capabilities: {
        canEnd: boolean;
    };
};
export type PartnersCollaborationsDeleteOutputClientTransfer = {
    status: ("open") | ("accepted") | ("cancelled") | ("expired");
    purpose: ("client_build") | ("lead_preview");
    ownerEmail: string;
    ownerName: string;
    createdAt: string;
    offeredAt: (string) | (null);
    offerCount: number;
    expiresAt: string;
    acceptedAt: (string) | (null);
    closedAt: (string) | (null);
    capabilities: {
        canOffer: boolean;
        canChangeOwner: boolean;
        canCancel: boolean;
    };
};
export type PartnersWorkspaceTemplatesGetOutput = {
    id: string;
    templateId: string;
    templateVersion: number;
    name: string;
    sourceAccountId: (string) | (null);
    counts: {
        fields: number;
        views: number;
        automations: number;
        retire: number;
    };
    updatedAt: string;
    capabilities: {
        canSave: boolean;
        canDelete: boolean;
    };
    template: CrmWorkspaceTemplatesExportOutputTemplate;
};
export type PhoneCallHangUpsCreateOutputCall = {
    id: string;
    sessionKey: string;
    phoneNumberId: (string) | (null);
    clientId: (ApiClientId) | (null);
    dealId: (string) | (null);
    status: ("queued") | ("initiated") | ("ringing") | ("in_progress") | ("answered") | ("completed") | ("busy") | ("failed") | ("missed") | ("no_answer") | ("canceled");
    direction: ("inbound") | ("outbound");
    fromNumber: string;
    toNumber: string;
    providerCallId: (string) | (null);
    callAttemptId: (string) | (null);
    powerDialerSessionId: (string) | (null);
    powerDialerItemId: (string) | (null);
    parentProviderCallId: (string) | (null);
    providerEventId: (string) | (null);
    userId: (string) | (null);
    answeredByUserId: (ApiUserId) | (null);
    assignedUserId: (string) | (null);
    normalizedRemoteNumber: (string) | (null);
    clientResolution: ("unique") | ("unknown") | ("ambiguous") | ("invalid");
    clientDisplayName: (string) | (null);
    clientLink: (string) | (null);
    phoneCallRecordingId: (string) | (null);
    voicemailId: (string) | (null);
    routingContext: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    sessionBranch: (string) | (null);
    activeBranch: (string) | (null);
    invitedUserIds: Array<string>;
    participantStates: Array<Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>;
    sessionTimers: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    recordingState: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
    startedAt: (string) | (null);
    answeredAt: (string) | (null);
    endedAt: (string) | (null);
    lastTwilioEventAt: (string) | (null);
    lastActivityAt: (string) | (null);
    networkQuality: (PhoneCallHangUpsCreateOutputNetworkQuality) | (null);
    providerNetworkQuality: (PhoneCallHangUpsCreateOutputProviderNetworkQuality) | (null);
    timeToAnswerMs: (number) | (null);
    wrapUp: (PhoneCallHangUpsCreateOutputWrapUp) | (null);
    callControl: (PhoneCallHangUpsCreateOutputCallControl) | (null);
    dialFailure: (PhoneCallHangUpsCreateOutputDialFailure) | (null);
    answeredBy: (("human") | ("machine_start") | ("machine_end_beep") | ("machine_end_silence") | ("machine_end_other") | ("fax") | ("unknown")) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    capabilities: ({
        canEditWrapUp: boolean;
    }) | (null);
    createdAt: string;
    updatedAt: string;
    durationSeconds: (number) | (null);
};
export type PhoneCallHangUpsCreateOutputCallControl = {
    mode: ("bridged") | ("conference");
    onHold: boolean;
    holdSeconds: number;
    transfer: ({
        id: string;
        kind: ("blind") | ("warm");
        status: ("dialing") | ("consulting") | ("completed") | ("cancelled") | ("failed");
        target: ({
            type: "member";
            userId: string;
        }) | ({
            type: "number";
            phoneNumber: string;
        });
    }) | (null);
    segments: Array<{
        userId: (string) | (null);
        phoneNumber: (string) | (null);
        role: ("agent") | ("transferee");
        startedAt: string;
        endedAt: (string) | (null);
    }>;
};
export type PhoneCallHangUpsCreateOutputDialFailure = {
    reason: ("number_not_in_service") | ("invalid_number") | ("destination_not_permitted") | ("busy") | ("unreachable") | ("declined") | ("no_answer") | ("carrier_error");
    providerStatus: (string) | (null);
    sipResponseCode: (number) | (null);
    providerErrorCode: (string) | (null);
    occurredAt: (string) | (null);
};
export type PhoneCallHangUpsCreateOutputInbound = {
    mos: ({
        avg: (number) | (null);
        min: (number) | (null);
        max: (number) | (null);
    }) | (null);
    rttMs: ({
        avg: (number) | (null);
        min: (number) | (null);
        max: (number) | (null);
    }) | (null);
    jitterMs: ({
        avg: (number) | (null);
        min: (number) | (null);
        max: (number) | (null);
    }) | (null);
    packetLossPct: ({
        avg: (number) | (null);
        min: (number) | (null);
        max: (number) | (null);
    }) | (null);
    twilioInternalLatencyMs: ({
        avg: (number) | (null);
        min: (number) | (null);
        max: (number) | (null);
    }) | (null);
    packetsReceived: (number) | (null);
    packetsSent: (number) | (null);
    packetsLost: (number) | (null);
    codec: (string) | (null);
};
export type PhoneCallHangUpsCreateOutputMetrics = {
    mos: {
        observedMs: number;
        badMs: number;
        badFraction: (number) | (null);
        longestBadMs: number;
        min: (number) | (null);
        max: (number) | (null);
        histogramMs: Array<number>;
    };
    rtt: {
        observedMs: number;
        badMs: number;
        badFraction: (number) | (null);
        longestBadMs: number;
        min: (number) | (null);
        max: (number) | (null);
        histogramMs: Array<number>;
    };
    jitter: {
        observedMs: number;
        badMs: number;
        badFraction: (number) | (null);
        longestBadMs: number;
        min: (number) | (null);
        max: (number) | (null);
        histogramMs: Array<number>;
    };
    packetLoss: {
        observedMs: number;
        badMs: number;
        badFraction: (number) | (null);
        longestBadMs: number;
        min: (number) | (null);
        max: (number) | (null);
        histogramMs: Array<number>;
    };
};
export type PhoneCallHangUpsCreateOutputNetworkQuality = {
    sampleCount: number;
    mosAvg: (number) | (null);
    mosMin: (number) | (null);
    rttAvgMs: (number) | (null);
    rttMaxMs: (number) | (null);
    jitterAvgMs: (number) | (null);
    jitterMaxMs: (number) | (null);
    packetLossAvgPct: (number) | (null);
    packetLossMaxPct: (number) | (null);
    warnings: Array<string>;
    codec: (string) | (null);
    edge: (string) | (null);
    home: (string) | (null);
    voiceRegion: (string) | (null);
    agentTimezone: (string) | (null);
    agentLocale: (string) | (null);
    agentPlatform: (string) | (null);
    agentClient: (string) | (null);
    connectedDurationMs: (number) | (null);
    qualityTime: (PhoneCallHangUpsCreateOutputQualityTime) | (null);
    warningTime: Array<{
        name: string;
        raisedCount: number;
        activeMs: number;
        openAtEnd: (boolean) | (null);
    }>;
    receivedAudio: ({
        frameCount: number;
        sampleCount: number;
        peak: number;
        rmsDbfs: number;
        nearFullScaleSamplePct: number;
        clippedFramePct: number;
        longestNearFullScaleRun: number;
        clippedRunCount: number;
    }) | (null);
    uplink: ({
        pollCount: number;
        packetsSent: number;
        packetLossPct: (number) | (null);
        packetLossMaxPct: (number) | (null);
        jitterAvgMs: (number) | (null);
        jitterMaxMs: (number) | (null);
        rttAvgMs: (number) | (null);
        rttMaxMs: (number) | (null);
    }) | (null);
    inputAudio: ({
        pollCount: number;
        levelAvgDbfs: (number) | (null);
        levelPeak: (number) | (null);
        silentPollPct: (number) | (null);
        mutedPollPct: number;
    }) | (null);
    playout: ({
        pollCount: number;
        concealedPct: (number) | (null);
        concealedMaxPct: (number) | (null);
        concealmentEvents: (number) | (null);
        jitterBufferDelayAvgMs: (number) | (null);
    }) | (null);
    source: (("client") | ("twilio_insights")) | (null);
    remoteCountry: (string) | (null);
    localCountry: (string) | (null);
    agentCountry: (string) | (null);
    reportedAt: string;
};
export type PhoneCallHangUpsCreateOutputProviderNetworkQuality = {
    source: "twilio_insights";
    processingState: (string) | (null);
    callType: (string) | (null);
    edges: Array<{
        edge: ("sdk") | ("client") | ("sip") | ("carrier");
        edgeLocation: (string) | (null);
        mediaRegion: (string) | (null);
        inbound: (PhoneCallHangUpsCreateOutputInbound) | (null);
        outbound: (PhoneCallHangUpsCreateOutputInbound) | (null);
    }>;
    postDialDelayMs: (number) | (null);
    connectedDurationMs: (number) | (null);
    tags: Array<string>;
    fetchedAt: string;
};
export type PhoneCallHangUpsCreateOutputQualityTime = {
    version: 1;
    expectedSampleIntervalMs: number;
    thresholds: {
        mosBelow: number;
        rttAboveMs: number;
        jitterAboveMs: number;
        packetLossAbovePct: number;
    };
    connectedSampleCount: number;
    observedMs: number;
    unobservedMs: number;
    gapCount: number;
    preConnect: ({
        sampleCount: number;
        observedMs: number;
        badMs: number;
    }) | (null);
    combined: {
        observedMs: number;
        badMs: number;
        badFraction: (number) | (null);
        longestBadMs: number;
        badIntervalCount: number;
    };
    metrics: PhoneCallHangUpsCreateOutputMetrics;
};
export type PhoneCallHangUpsCreateOutputWrapUp = {
    outcome: ("connected") | ("interested") | ("not_interested") | ("no_answer") | ("voicemail") | ("busy") | ("wrong_number") | ("callback_requested") | ("callback_later") | ("converted");
    note: (string) | (null);
    recordedByUserId: (string) | (null);
    recordedAt: (string) | (null);
    source: (("user") | ("answering_machine_detection")) | (null);
};
export type PhoneCallsGetOutputFlowIntake = {
    intakeSessionId: string;
    firstName: string;
    lastName: (string) | (null);
    reason: string;
    email: (string) | (null);
    callbackNumber: (string) | (null);
    clientResolution: ("matched") | ("created") | ("ambiguous");
    clientId: (string) | (null);
    followUpId: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type PhoneCallsQualityRollupGetOutputBadAudio = {
    observedMs: number;
    unobservedMs: number;
    combinedBadMs: number;
    combinedBadFraction: (number) | (null);
    longestBadMs: number;
    badAudioCalls: number;
    sustainedBadAudioCalls: number;
    sustainedBadMsThreshold: number;
    metrics: PhoneCallsQualityRollupGetOutputMetrics;
    rttTimeP95UpperMs: (number) | (null);
    jitterTimeP95UpperMs: (number) | (null);
    packetLossTimeP95UpperPct: (number) | (null);
    mosTimeP05LowerBound: (number) | (null);
    thresholds: {
        mosBelow: number;
        rttAboveMs: number;
        jitterAboveMs: number;
        packetLossAbovePct: number;
    };
};
export type PhoneCallsQualityRollupGetOutputMetrics = {
    mos: {
        observedMs: number;
        badMs: number;
        badFraction: (number) | (null);
    };
    rtt: {
        observedMs: number;
        badMs: number;
        badFraction: (number) | (null);
    };
    jitter: {
        observedMs: number;
        badMs: number;
        badFraction: (number) | (null);
    };
    packetLoss: {
        observedMs: number;
        badMs: number;
        badFraction: (number) | (null);
    };
};
export type PhoneCallsSummaryCreateOutputSummary = {
    transcriptionId: string;
    summaryText: string;
    summary: string;
    keyPoints: Array<string>;
    commitments: Array<{
        id: (string) | (null);
        note: string;
        followUpAt: (string) | (null);
        evidence: (string) | (null);
        status: (("proposed") | ("accepted")) | (null);
    }>;
    language: ("de") | ("en");
    generatedAt: string;
    aiUsageId: (string) | (null);
};
export type PhoneNumbersCallTrackingGetOutputAssignment = {
    id: string;
    phoneNumberId: string;
    channel: ("google") | ("meta") | ("tiktok") | ("openai") | ("other");
    utmSource: (string) | (null);
    utmMedium: (string) | (null);
    utmCampaign: (string) | (null);
    campaignId: (string) | (null);
    campaignName: (string) | (null);
    adAccountId: (string) | (null);
    adGroupId: (string) | (null);
    adId: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type PhoneNumbersGetOutputRoutingSchedule = {
    weeklyHours: PhoneNumbersGetOutputWeeklyHours;
    closures: Array<{
        startDate: string;
        endDate: string;
        label: (string) | (null);
    }>;
    afterHours: ({
        type: "voicemail";
    }) | ({
        type: "user";
        userId: string;
    }) | ({
        type: "external_number";
        phoneNumber: string;
    }) | ({
        type: "hangup";
    }) | ({
        type: "flow_intake";
        knowledgeChatbotId: (string) | (null);
        meetingTypeId: (string) | (null);
    });
    greeting: (({
        type: "text";
        text: string;
        language: ("de-DE") | ("en-US") | ("en-GB");
    }) | ({
        type: "audio";
        storageObjectId: string;
    })) | (null);
};
export type PhoneNumbersGetOutputWeeklyHours = {
    monday: Array<{
        start: string;
        end: string;
    }>;
    tuesday: Array<{
        start: string;
        end: string;
    }>;
    wednesday: Array<{
        start: string;
        end: string;
    }>;
    thursday: Array<{
        start: string;
        end: string;
    }>;
    friday: Array<{
        start: string;
        end: string;
    }>;
    saturday: Array<{
        start: string;
        end: string;
    }>;
    sunday: Array<{
        start: string;
        end: string;
    }>;
};
export type ProductsArchiveOutput = {
    id: string;
    name: string;
    description: (string) | (null);
    status: ("draft") | ("active") | ("archived");
    link: (string) | (null);
    contractTemplateId: (string) | (null);
    priceCents: number;
    currency: ("EUR") | ("USD");
    taxRateBps: number;
    vatExemptionReason: (string) | (null);
    taxCode: (string) | (null);
    billingMode: ("one_time") | ("subscription");
    subscriptionConfig: (ContractsCancelOutputSubscriptionConfig) | (null);
    digitalAssetStorageId: (string) | (null);
    publicVisible: (boolean) | (null);
    metadata: ProductsArchiveOutputMetadata;
    createdAt: string;
    updatedAt: string;
    archivedAt: (string) | (null);
    priceNetCents: number;
    priceGrossCents: number;
    netPrice: boolean;
    enabled: boolean;
    paymentConfig: (ContractsCancelOutputPaymentConfig) | (null);
    capabilities: {
        canUpdate: boolean;
        canSetStatus: boolean;
        canDuplicate: boolean;
        canArchive: boolean;
        canManageAssets: boolean;
        canManageLink: boolean;
    };
};
export type ProductsArchiveOutputMetadata = {
    bundledProductIds: Array<string>;
    digitalAssets: Array<{
        id: string;
        storageId: string;
        filename: string;
        contentType: (string) | (null);
        size: number;
        createdAt: string;
    }>;
    paymentConfig: (ContractsCancelOutputPaymentConfig) | (null);
    priceNetCents: (number) | (null);
    priceGrossCents: (number) | (null);
    currency: (("EUR") | ("USD")) | (null);
    type: (string) | (null);
    netPrice: (boolean) | (null);
    upsellProductId: (string) | (null);
    upsellDiscountType: (("percentage") | ("fixed")) | (null);
    upsellDiscountValue: (number) | (null);
    bundlePricingMode: (("discount") | ("fixed_price")) | (null);
    bundleDiscountType: (("percentage") | ("fixed")) | (null);
    bundleDiscountValue: (number) | (null);
    limit: (number) | (null);
    bought: (number) | (null);
    videoLink: (string) | (null);
    timeLimit: (boolean) | (null);
    startAt: (string) | (null);
    endAt: (string) | (null);
};
export type ProductsDiscountCodeReactivationsCreateOutput = {
    id: string;
    name: string;
    description: (string) | (null);
    type: ("percentage") | ("fixed");
    percentageBps: (number) | (null);
    amountCents: (number) | (null);
    currency: ("EUR") | ("USD");
    limit: (number) | (null);
    usageCount: number;
    expiresAt: (string) | (null);
    net: boolean;
    status: ("active") | ("archived");
    productIds: Array<string>;
    createdAt: string;
    updatedAt: string;
};
export type SitesAnalyticsDisableOutput = {
    id: string;
    name: string;
    slug: string;
    repositoryConnectionId: string;
    productionBranch: string;
    propertyId: (string) | (null);
    currentProductionDeploymentId: (string) | (null);
    rootDirectory: (string) | (null);
    installCommand: (string) | (null);
    buildCommand: (string) | (null);
    previewProtection: ("off") | ("sign_in") | ("password");
    imageOptimizationEnabled: boolean;
    productionUrl: (string) | (null);
    canonicalUrl: (string) | (null);
    repositoryFullName: (string) | (null);
    latestDeployment: ({
        id: string;
        kind: ("preview") | ("production");
        status: ("queued") | ("building") | ("uploading") | ("ready") | ("failed") | ("superseded");
        commitSha: string;
        commitMessage: (string) | (null);
        branch: string;
        pullRequestNumber: (number) | (null);
        createdAt: string;
    }) | (null);
    health: {
        status: ("unknown") | ("healthy") | ("unhealthy");
        url: (string) | (null);
        httpStatus: (number) | (null);
        latencyMs: (number) | (null);
        error: (string) | (null);
        checkedAt: (string) | (null);
        changedAt: (string) | (null);
    };
    createdAt: string;
    updatedAt: string;
    capabilities: {
        canManage: boolean;
    };
};
export type SitesCreateOutputDeployment = {
    id: string;
    siteId: string;
    kind: ("preview") | ("production");
    status: ("queued") | ("building") | ("uploading") | ("ready") | ("failed") | ("superseded");
    fromFork: boolean;
    awaitingApproval: boolean;
    commitSha: string;
    commitMessage: (string) | (null);
    commitAuthor: ({
        login: string;
        avatarUrl: (string) | (null);
    }) | (null);
    branch: string;
    pullRequestNumber: (number) | (null);
    scriptName: string;
    previewUrl: (string) | (null);
    stablePreviewUrl: (string) | (null);
    error: (string) | (null);
    failureCategory: (("platform") | ("build")) | (null);
    live: boolean;
    servedFromStableScript: boolean;
    readyAt: (string) | (null);
    promotedAt: (string) | (null);
    cancelledAt: (string) | (null);
    scriptDeletedAt: (string) | (null);
    restorable: boolean;
    cancellable: boolean;
    waitingFor: (({
        deploymentId: string;
        commitSha: string;
        reason: "lane";
    }) | ({
        reason: "build_capacity";
        startedAt: string;
    })) | (null);
    supersededBy: ({
        deploymentId: string;
        commitSha: string;
    }) | (null);
    imageOptimizationSummary: ({
        imagesChecked: number;
        imagesOptimized: number;
        bytesBefore: number;
        bytesAfter: number;
        avifGenerated: number;
        webpGenerated: number;
        warnings: Array<string>;
    }) | (null);
    createdAt: string;
    updatedAt: string;
};
export type SitesDeploymentsPublishOutputSite = {
    id: string;
    name: string;
    slug: string;
    repositoryConnectionId: string;
    productionBranch: string;
    propertyId: (string) | (null);
    currentProductionDeploymentId: (string) | (null);
    rootDirectory: (string) | (null);
    installCommand: (string) | (null);
    buildCommand: (string) | (null);
    previewProtection: ("off") | ("sign_in") | ("password");
    imageOptimizationEnabled: boolean;
    productionUrl: (string) | (null);
    canonicalUrl: (string) | (null);
    repositoryFullName: (string) | (null);
    latestDeployment: ({
        id: string;
        kind: ("preview") | ("production");
        status: ("queued") | ("building") | ("uploading") | ("ready") | ("failed") | ("superseded");
        commitSha: string;
        commitMessage: (string) | (null);
        branch: string;
        pullRequestNumber: (number) | (null);
        createdAt: string;
    }) | (null);
    health: {
        status: ("unknown") | ("healthy") | ("unhealthy");
        url: (string) | (null);
        httpStatus: (number) | (null);
        latencyMs: (number) | (null);
        error: (string) | (null);
        checkedAt: (string) | (null);
        changedAt: (string) | (null);
    };
    createdAt: string;
    updatedAt: string;
};
export type SitesDomainsCreateOutput = {
    id: string;
    siteId: string;
    hostname: string;
    mode: ("managed_zone") | ("custom_hostname");
    status: ("pending_dns") | ("pending_certificate") | ("active") | ("failed");
    redirectHostnames: Array<string>;
    dnsRecords: Array<{
        type: ("CNAME") | ("TXT");
        name: string;
        value: string;
        purpose: ("routing") | ("ownership") | ("certificate");
    }>;
    replacedDnsRecords: Array<{
        type: ("A") | ("AAAA") | ("CNAME");
        name: string;
        content: string;
        proxied: boolean;
        ttlSeconds: number;
    }>;
    errors: Array<string>;
    checkedAt: (string) | (null);
    routing: (({
        state: "correct";
    }) | ({
        state: "missing";
    }) | ({
        state: "points_elsewhere";
        current: Array<{
            type: ("A") | ("AAAA") | ("CNAME");
            name: string;
            value: string;
        }>;
    }) | ({
        state: "unknown";
    })) | (null);
    createdAt: string;
    updatedAt: string;
};
export type SitesMigrationsBuildsCreateOutput = {
    id: string;
    migrationId: string;
    scope: ("preview") | ("full");
    planRevision: number;
    maxChargeMicroCents: number;
    currency: ("EUR") | ("USD");
    status: ("queued") | ("running") | ("succeeded") | ("failed");
    result: (SitesMigrationsBuildsCreateOutputResult) | (null);
    error: ({
        code: string;
        message: string;
    }) | (null);
    createdAt: string;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
    updatedAt: string;
};
export type SitesMigrationsBuildsCreateOutputResult = {
    previewUrl: string;
    stopReason: ("built") | ("parity_passed") | ("cap_reached") | ("iterations_exhausted") | ("parity_unavailable") | ("iteration_failed") | ("parity_regressed");
    sessions: Array<SitesMigrationsBuildsCreateOutputSessions>;
    parity: ({
        verdict: ("pass") | ("fail") | ("partial");
        threshold: number;
        urls: Array<{
            path: string;
            verdict: ("pass") | ("fail") | ("error");
            maxDifferenceRatio: (number) | (null);
        }>;
        styleMismatches: Array<string>;
    }) | (null);
    forms: Array<{
        sourcePath: string;
        route: string;
        formId: string;
        published: boolean;
        unsupportedFields: Array<string>;
    }>;
    flagged: Array<{
        kind: ("media") | ("font") | ("form");
        name: string;
        reason: string;
    }>;
    chargedMicroCents: number;
    currency: ("EUR") | ("USD");
};
export type SitesMigrationsBuildsCreateOutputSessions = {
    index: number;
    changeId: (string) | (null);
    previewUrl: (string) | (null);
    gates: Array<{
        id: string;
        passed: boolean;
    }>;
    parity: ({
        verdict: ("pass") | ("fail") | ("partial");
        threshold: number;
        urls: Array<{
            path: string;
            verdict: ("pass") | ("fail") | ("error");
            maxDifferenceRatio: (number) | (null);
        }>;
        styleMismatches: Array<string>;
    }) | (null);
    costMicroCents: number;
    currency: ("EUR") | ("USD");
};
export type SitesMigrationsCancelOutput = {
    id: string;
    sourceUrl: string;
    sourceHost: string;
    mode: ("keep") | ("modernize") | ("match_style");
    referenceUrl: (string) | (null);
    stage: ("created") | ("crawl") | ("plan") | ("build") | ("hand_over") | ("parity") | ("publish");
    stageStatus: ("pending") | ("running") | ("succeeded") | ("failed");
    stageError: ({
        code: string;
        message: string;
    }) | (null);
    ownership: SitesMigrationsCancelOutputOwnership;
    stagingConnectionId: (string) | (null);
    siteId: (string) | (null);
    siteDeletedAt: (string) | (null);
    handOver: SitesMigrationsCancelOutputHandOver;
    parityReport: ({
        buildId: string;
        planRevision: number;
        urlsChecked: number;
        redirectsChecked: number;
        visualChecked: boolean;
        checkedAt: string;
    }) | (null);
    publishHost: (string) | (null);
    dnsWaitStartedAt: (string) | (null);
    watchingSinceAt: (string) | (null);
    previewUrl: (string) | (null);
    expiresAt: (string) | (null);
    latestBuilds: {
        preview: ({
            id: string;
            status: ("queued") | ("running") | ("succeeded") | ("failed");
        }) | (null);
        full: ({
            id: string;
            status: ("queued") | ("running") | ("succeeded") | ("failed");
        }) | (null);
    };
    createdAt: string;
    updatedAt: string;
};
export type SitesMigrationsCancelOutputHandOver = {
    state: ("not_started") | ("in_progress") | ("completed") | ("site_deleted");
    repository: (string) | (null);
    nextStep: (("repository") | ("connect") | ("site") | ("verify") | ("staging")) | (null);
    lastError: ({
        step: ("repository") | ("connect") | ("site") | ("verify") | ("staging");
        code: string;
        message: string;
    }) | (null);
};
export type SitesMigrationsCancelOutputOwnership = {
    state: ("unverified") | ("verified");
    token: string;
    method: (("dns_txt") | ("meta_tag") | ("well_known_file")) | (null);
    verifiedAt: (string) | (null);
    challenges: {
        host: string;
        dnsTxt: {
            name: string;
            value: string;
        };
        metaTag: {
            url: string;
            html: string;
        };
        wellKnownFile: {
            url: string;
            content: string;
        };
    };
};
export type SitesMigrationsCrawlsCreateOutput = {
    id: string;
    migrationId: string;
    target: ("source") | ("reference");
    scope: ("key_pages") | ("full");
    status: ("queued") | ("running") | ("succeeded") | ("failed");
    result: (SitesMigrationsCrawlsCreateOutputResult) | (null);
    error: ({
        code: string;
        message: string;
    }) | (null);
    createdAt: string;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
};
export type SitesMigrationsCrawlsCreateOutputChrome = {
    logo: ({
        src: string;
        alt: (string) | (null);
        width: (number) | (null);
        height: (number) | (null);
    }) | (null);
    navigation: Array<{
        label: string;
        href: string;
    }>;
    headerCta: ({
        label: string;
        href: string;
    }) | (null);
    footerLinks: Array<{
        label: string;
        href: string;
    }>;
    footerNote: (string) | (null);
    footerCta: ({
        title: string;
        action: ({
            label: string;
            href: string;
        }) | (null);
    }) | (null);
    footerColumns: Array<{
        title: string;
        links: Array<{
            label: string;
            href: string;
        }>;
    }>;
    footerSocial: Array<{
        network: string;
        label: string;
        href: string;
    }>;
    footerAbout: ({
        text: Array<string>;
        logo: ({
            src: string;
            alt: (string) | (null);
            width: (number) | (null);
            height: (number) | (null);
        }) | (null);
    }) | (null);
};
export type SitesMigrationsCrawlsCreateOutputPages = {
    path: string;
    url: string;
    kind: ("page") | ("post");
    status: (number) | (null);
    title: (string) | (null);
    imageCount: number;
    internalLinkCount: number;
    forms: Array<{
        provider: string;
        action: (string) | (null);
        method: string;
        fields: Array<{
            name: string;
            type: string;
            required: boolean;
        }>;
    }>;
    booking: Array<string>;
    plugins: Array<{
        kind: ("shop") | ("membership") | ("course");
        name: string;
    }>;
    screenshots: Array<{
        viewport: ("desktop") | ("mobile");
        key: (string) | (null);
        width: (number) | (null);
        height: (number) | (null);
        error: (string) | (null);
    }>;
    design: Array<{
        viewport: ("desktop") | ("mobile");
        key: (string) | (null);
        elementCount: (number) | (null);
        error: (string) | (null);
    }>;
    artefactKey: (string) | (null);
    error: (string) | (null);
};
export type SitesMigrationsCrawlsCreateOutputResult = {
    origin: string;
    sitemapUrl: (string) | (null);
    pages: Array<SitesMigrationsCrawlsCreateOutputPages>;
    skipped: Array<{
        path: string;
        reason: ("robots") | ("cap");
    }>;
    fonts: Array<{
        family: string;
        source: ("google_fonts") | ("bunny_fonts") | ("adobe_fonts") | ("font_service") | ("self_hosted") | ("css");
        license: ("open") | ("commercial_or_unknown");
        generic: (("serif") | ("sans_serif") | ("monospace") | ("cursive")) | (null);
    }>;
    flagged: Array<{
        kind: ("shop") | ("membership") | ("course") | ("font");
        name: string;
        paths: Array<string>;
        reason: string;
    }>;
    wordpress: {
        detected: boolean;
        posts: number;
    };
    style: ({
        colors: Array<string>;
        fontFamilies: Array<string>;
        fontSizes: Array<number>;
        spacing: Array<number>;
        sections: Array<string>;
    }) | (null);
    chrome: (SitesMigrationsCrawlsCreateOutputChrome) | (null);
    robotsRespected: boolean;
};
export type SitesMigrationsPlansGenerateOutputPages = {
    sourcePath: string;
    sourceUrl: string;
    kind: ("page") | ("post");
    route: string;
    included: boolean;
    title: (string) | (null);
    head: ({
        description: (string) | (null);
        social: Array<{
            key: string;
            content: string;
        }>;
        jsonLd: Array<string>;
    }) | (null);
    blocks: Array<({
        type: "heading";
        level: number;
        text: string;
    }) | ({
        type: ("paragraph") | ("list_item") | ("quote");
        text: string;
        bold: Array<string>;
    })>;
    images: Array<{
        src: string;
        alt: (string) | (null);
        width: (number) | (null);
        height: (number) | (null);
        blockIndex: (number) | (null);
        background: (true) | (null);
    }>;
    sections: Array<({
        type: ("hero") | ("text") | ("features") | ("gallery") | ("testimonials") | ("team") | ("pricing") | ("faq") | ("cta") | ("posts") | ("custom");
        blockEnd: number;
        images: Array<number>;
    }) | ({
        type: "contact_form";
        blockEnd: number;
        images: [];
        form: {
            provider: string;
            action: (string) | (null);
            method: string;
            fields: Array<{
                name: string;
                type: string;
                required: boolean;
            }>;
        };
        action: "create_moreflow_form";
    }) | ({
        type: "booking";
        blockEnd: number;
        images: [];
        provider: string;
        action: "moreflow_scheduling_link";
    }) | ({
        type: "link_out";
        blockEnd: number;
        images: [];
        kind: ("shop") | ("membership") | ("course");
        name: string;
        href: string;
    })>;
};
export type SitesMigrationsPlansGenerateOutputPlan = {
    schemaVersion: 1;
    mode: ("keep") | ("modernize") | ("match_style");
    scope: ("key_pages") | ("full");
    sourceCrawlId: string;
    referenceCrawlId: (string) | (null);
    tokens: SitesMigrationsPlansGenerateOutputTokens;
    pages: Array<SitesMigrationsPlansGenerateOutputPages>;
    urlMap: Array<{
        from: string;
        to: string;
    }>;
    redirects: Array<{
        from: string;
        to: string;
        status: 301;
    }>;
    contentFiles: Array<{
        path: string;
        route: string;
    }>;
    assets: Array<{
        url: string;
        pages: Array<string>;
        bytes: (number) | (null);
        handling: ("repository") | ("original_url");
        role: (("logo") | ("image")) | (null);
    }>;
    chrome: (SitesMigrationsCrawlsCreateOutputChrome) | (null);
    flagged: Array<{
        kind: ("shop") | ("membership") | ("course") | ("font") | ("media") | ("form") | ("booking");
        name: string;
        paths: Array<string>;
        reason: string;
        action: string;
    }>;
};
export type SitesMigrationsPlansGenerateOutputTokens = {
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
    };
    fonts: {
        heading: {
            family: string;
            license: "open";
            hosting: "self_hosted";
            replaces: (string) | (null);
        };
        body: {
            family: string;
            license: "open";
            hosting: "self_hosted";
            replaces: (string) | (null);
        };
    };
    typeScale: Array<number>;
    spacing: Array<number>;
    sectionOrder: Array<("hero") | ("text") | ("features") | ("gallery") | ("testimonials") | ("team") | ("pricing") | ("faq") | ("cta") | ("posts") | ("contact_form") | ("booking") | ("link_out") | ("custom")>;
};
export type SitesSeoActionsCreateOutput = {
    id: string;
    workId: string;
    seoSiteId: (string) | (null);
    createdByUserId: string;
    title: string;
    description: (string) | (null);
    kind: ("research") | ("monitor") | ("prepare_draft") | ("prepare_change") | ("publication") | ("measurement");
    priority: number;
    targetDate: (string) | (null);
    planningStatus: ("draft") | ("planned") | ("blocked") | ("canceled") | ("completed");
    executionStatus: ("idle") | ("queued") | ("running") | ("succeeded") | ("failed") | ("canceled");
    reviewStatus: ("not_required") | ("pending") | ("approved") | ("rejected");
    publicationStatus: ("not_applicable") | ("pending") | ("merged") | ("live") | ("failed");
    measurementStatus: ("not_started") | ("measuring") | ("measured") | ("failed");
    control: ("manual") | ("delegated");
    improvement: (SitesSeoActionsCreateOutputImprovement) | (null);
    aiEvaluation: (SitesSeoActionsCreateOutputAiEvaluation) | (null);
    handoff: ({
        kind: "ai_answer_block";
        promptId: string;
        pageUrl: string;
        question: string;
        answer: string;
        faqMarkdown: string;
        faqHtml: string;
        jsonLdScript: string;
        generatedAt: string;
        verifiedAt: (string) | (null);
    }) | (null);
    offsiteHandoff: ({
        kind: "ai_offsite_action";
        promptId: string;
        sourceUrl: string;
        sourceDomain: string;
        sourceTitle: (string) | (null);
        bucket: ("claim") | ("earn") | ("contest");
        sitePageUrl: string;
        guidance: string;
        preparedAt: string;
        completedAt: (string) | (null);
        completionNote: (string) | (null);
    }) | (null);
    spec: (SitesSeoActionsCreateOutputSpec) | (null);
    allowedOperationIds: Array<string>;
    requiresReview: boolean;
    estimatedCostCents: (number) | (null);
    maxCostCents: (number) | (null);
    reservedCostCents: number;
    budgetReservationId: (string) | (null);
    actualCostCents: (number) | (null);
    lastError: ({
        code: string;
        message: string;
        recovery: ({
            operation: string;
            args: (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (null);
            requiredFields: Array<string>;
        }) | (null);
        attempts: (number) | (null);
        retryAt: (string) | (null);
    }) | (null);
    links: SitesSeoActionsCreateOutputLinks;
    authorityRevision: number;
    fenceToken: string;
    revision: number;
    createdAt: string;
    updatedAt: string;
    lastProgressAt: (string) | (null);
    currency: "EUR";
    preview: ({
        files: Array<{
            path: string;
            contentPreview: (string) | (null);
            truncated: boolean;
        }>;
        urls: Array<string>;
    }) | (null);
    verification: {
        strategy: ("none") | ("live_fetch") | ("recheck_ai");
        status: ("not_applicable") | ("pending") | ("verified") | ("failed");
    };
    capabilities: {
        canRequestReview: boolean;
        canApprove: boolean;
        canReject: boolean;
        canExecute: boolean;
        canCancel: boolean;
    };
};
export type SitesSeoActionsCreateOutputAiAnswer = {
    promptId: string;
    prompt: string;
    pageUrl: string;
    state: ("not_mentioned") | ("not_cited");
    answeredModels: number;
    checkedModels: number;
    competitorDomains: Array<string>;
    recheckDays: number;
    diagnosis: (("crawler_or_index_blocked") | ("negative_stance") | ("offsite_dominated") | ("missing_page") | ("weak_page")) | (null);
    diagnosisReasons: Array<string>;
};
export type SitesSeoActionsCreateOutputAiEvaluation = {
    promptId: string;
    prompt: string;
    baselineAt: string;
    evaluatedAt: string;
    comparison: Array<{
        model: string;
        modelChanged: boolean;
        baseline: ("absent") | ("mentioned") | ("cited");
        current: (("absent") | ("mentioned") | ("cited")) | (null);
        checkedAt: (string) | (null);
        change: (("improved") | ("declined") | ("same")) | (null);
    }>;
    decision: ("improved") | ("declined") | ("unchanged") | ("inconclusive");
    reasons: Array<string>;
    recrawledSinceChange: (boolean) | (null);
    aiAssistantOutcome: ({
        status: ("measured") | ("not_measured");
        window: ({
            dateFrom: string;
            dateTo: string;
        }) | (null);
        pageUrl: string;
        sessions: (number) | (null);
        keyEvents: (number) | (null);
    }) | (null);
    interpretation: "descriptive_comparison_not_causality";
};
export type SitesSeoActionsCreateOutputBaseline = {
    id: string;
    period: {
        fromDate: string;
        toDate: string;
    };
    collectedAt: string;
    metrics: {
        clicks: (number) | (null);
        impressions: (number) | (null);
        ctr: (number) | (null);
        position: (number) | (null);
    };
    coverage: ("complete") | ("partial") | ("unknown");
    freshness: ("fresh") | ("stale") | ("unknown");
    sourceResultId: string;
    rowCount: number;
};
export type SitesSeoActionsCreateOutputContentBrief = {
    schemaVersion: 1;
    kind: ("improve_existing_page") | ("consolidate_competing_pages") | ("create_new_guide") | ("create_distinct_landing_page");
    clusterKey: string;
    dedupeKey: string;
    representativeKeyword: string;
    keywords: Array<string>;
    intent: ("informational") | ("navigational") | ("commercial") | ("transactional") | ("unknown");
    locale: string;
    locationCode: number;
    service: (string) | (null);
    targetUrl: (string) | (null);
    proposedUrl: (string) | (null);
    competingUrls: Array<string>;
    evidenceRefs: Array<string>;
    whyNow: string;
    successMetric: {
        metric: ("organic_clicks_and_impressions") | ("qualified_organic_leads") | ("indexation_and_impressions") | ("consolidation_traffic_retention");
        measurementWindowDays: number;
        targetDescription: string;
    };
    confidence: ("high") | ("medium") | ("low");
    effort: ("low") | ("medium") | ("high");
    estimatedCostTier: ("free") | ("low") | ("medium");
    serpBlueprint: (SitesSeoActionsCreateOutputSerpBlueprint) | (null);
    queryFanouts: (SitesSeoActionsCreateOutputQueryFanouts) | (null);
};
export type SitesSeoActionsCreateOutputCopy = {
    key: "not_found_redirects";
    params: {
        startDate: string;
        endDate: string;
        hits: number;
        searchHits: number;
        redirectedCount: number;
        unmatchedCount: number;
        unmatched: Array<{
            path: string;
            reason: ("identifier_path") | ("unsupported_characters") | ("no_live_match") | ("ambiguous_live_match") | ("over_limit");
            hits: number;
        }>;
    };
};
export type SitesSeoActionsCreateOutputCopy2 = {
    key: "content_decay";
    params: {
        metric: ("organic_sessions") | ("search_clicks");
        recentWeeks: number;
        recentWeeklyAverage: number;
        baselineWeeks: number;
        baselineWeeklyAverage: number;
        relativeDropPercent: number;
        decliningWeeks: number;
        minimumBaselinePerWeek: number;
        seasonalityChecked: boolean;
    };
};
export type SitesSeoActionsCreateOutputEvaluation = {
    id: string;
    observation: SitesSeoActionsCreateOutputBaseline;
    decision: ("promising") | ("inconclusive") | ("needs_investigation");
    reasons: Array<string>;
    evaluatedAt: string;
    changes: {
        clicks: (number) | (null);
        impressions: (number) | (null);
        ctr: (number) | (null);
        position: (number) | (null);
    };
    interpretation: "descriptive_comparison_not_causality";
    nextEligibleAt: string;
    experimentRunning: (boolean) | (null);
    experimentIds: Array<string>;
    windowAnchor: (("deployment") | ("live_verified")) | (null);
};
export type SitesSeoActionsCreateOutputImprovement = {
    version: 1;
    hypothesis: string;
    scope: {
        propertyUrl: string;
        pageUrl: string;
        query: (string) | (null);
        country: (string) | (null);
        device: (("desktop") | ("mobile") | ("tablet")) | (null);
        searchType: "web";
    };
    baseline: SitesSeoActionsCreateOutputBaseline;
    sourceRevision: number;
    policy: {
        windowDays: number;
        lagDays: number;
        minimumImpressions: number;
        cooldownDays: number;
    };
    live: ({
        publicationId: string;
        commitSha: string;
        deploymentId: (string) | (null);
        verifiedAt: string;
        canonicalUrl: string;
        shippingDeployment: ({
            deploymentId: string;
            goLiveAt: string;
        }) | (null);
    }) | (null);
    nextEvaluationAt: (string) | (null);
    evaluation: (SitesSeoActionsCreateOutputEvaluation) | (null);
    investigationResolution: ({
        resolvedAt: string;
        resolvedByUserId: string;
        note: (string) | (null);
    }) | (null);
};
export type SitesSeoActionsCreateOutputItems = {
    question: string;
    dimension: ("pricing") | ("process") | ("eligibility") | ("comparison") | ("objection") | ("topic");
    source: ("people_also_ask") | ("ai_mode") | ("crm_question") | ("buyer_dimension");
    status: "missing_fact_gap";
    missingFact: ("pricing_model") | ("process_steps") | ("turnaround_time") | ("eligibility") | ("service_area") | ("comparison_basis") | ("credentials") | ("risk_terms") | ("topic_detail");
};
export type SitesSeoActionsCreateOutputLinks = {
    opportunityId: (string) | (null);
    findingId: (string) | (null);
    contentRevisionId: (string) | (null);
    executionIds: Array<string>;
    reviewRequestId: (string) | (null);
    repositoryChangeId: (string) | (null);
    pullRequestUrl: (string) | (null);
    previewUrl: (string) | (null);
    publicationId: (string) | (null);
    measurementIds: Array<string>;
};
export type SitesSeoActionsCreateOutputParams = {
    pageUrl: string;
    topQueries: Array<string>;
    impressions: number;
    ctr: number;
    organicSessions: (number) | (null);
    bounceShare: (number) | (null);
    scrollPageViews: (number) | (null);
    scrollStopDepth: ((0) | (25) | (50) | (75)) | (null);
    scrollStopShare: (number) | (null);
    businessScore: number;
    outcomeScore: number;
    rankDecline: boolean;
    previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
};
export type SitesSeoActionsCreateOutputQueryFanouts = {
    schemaVersion: 1;
    items: Array<({
        question: string;
        dimension: ("pricing") | ("process") | ("eligibility") | ("comparison") | ("objection") | ("topic");
        source: ("people_also_ask") | ("ai_mode") | ("crm_question") | ("buyer_dimension");
        status: "grounded";
        evidenceRefs: Array<string>;
    }) | (SitesSeoActionsCreateOutputItems)>;
};
export type SitesSeoActionsCreateOutputSerpBlueprint = {
    schemaVersion: 1;
    dominantFormat: ("guide") | ("service_landing") | ("comparison") | ("category_directory") | ("product") | ("mixed");
    inferredIntent: ("informational") | ("navigational") | ("commercial") | ("transactional") | ("unknown");
    serpFeatures: Array<("ai_overview") | ("people_also_ask") | ("local_pack") | ("featured_snippet") | ("video") | ("shopping")>;
    paaQuestions: Array<string>;
    commonHeadingThemes: Array<string>;
    observedTopDomains: Array<string>;
    sampleSize: number;
    capturedAt: string;
    fromCache: boolean;
};
export type SitesSeoActionsCreateOutputSpec = {
    executorId: string;
    params: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    riskTier: ("low") | ("medium") | ("high");
    rationale: string;
    expectedEffect: string;
    copy: (({
        key: "llms_txt";
        params: {
            path: string;
        };
    }) | ({
        key: "llms_txt_audit";
        params: {
            path: string;
            finding: string;
        };
    }) | ({
        key: "discovery_defect";
        params: {
            finding: string;
        };
    }) | ({
        key: "weak_ctr_title";
        params: {
            pageUrl: string;
            impressions: number;
            ctr: number;
            businessScore: number;
            outcomeScore: number;
            rankDecline: boolean;
            previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
        };
    }) | ({
        key: "verified_content_gap";
        params: {
            pageUrl: string;
            finding: string;
            askedTopics: Array<string>;
            businessScore: number;
            outcomeScore: number;
            rankDecline: boolean;
            previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
        };
    }) | ({
        key: "useful_internal_link";
        params: {
            pageUrl: string;
            destinationUrl: string;
            businessScore: number;
            outcomeScore: number;
            rankDecline: boolean;
            previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
        };
    }) | (SitesSeoActionsCreateOutputCopy) | ({
        key: "search_intent_mismatch";
        params: SitesSeoActionsCreateOutputParams;
    }) | (SitesSeoActionsCreateOutputCopy2)) | (null);
    aiAnswer: (SitesSeoActionsCreateOutputAiAnswer) | (null);
    valueBasis: ({
        kind: ("value_per_organic_visitor") | ("search_potential");
        valuePerVisitorCents: (number) | (null);
        currency: (string) | (null);
        sessions: (number) | (null);
        window: ({
            dateFrom: string;
            dateTo: string;
        }) | (null);
    }) | (null);
    contentBrief: (SitesSeoActionsCreateOutputContentBrief) | (null);
    managedApproval: ({
        consentId: string;
        contextRevision: number;
        purpose: ("existing_page_edits") | ("new_content");
    }) | (null);
    evidenceRefs: Array<string>;
    dedupeKey: string;
    planId: string;
    dependsOn: Array<string>;
};
export type SitesSeoAiImprovementsCreateOutput = {
    id: string;
    baseline: {
        promptId: string;
        prompt: string;
        siteDomain: string;
        webSearch: boolean;
        savedAt: string;
        snapshots: Array<SitesSeoAiImprovementsCreateOutputSnapshots>;
    };
    steps: Array<("answer_question") | ("identify_business") | ("support_claims") | ("review_sources") | ("publish_and_recheck")>;
    article: ({
        id: string;
        status: ("draft") | ("needs_review") | ("approved") | ("archived");
        currentRevision: number;
    }) | (null);
    comparison: Array<{
        model: string;
        modelChanged: boolean;
        baseline: ("absent") | ("mentioned") | ("cited");
        current: (("absent") | ("mentioned") | ("cited")) | (null);
        checkedAt: (string) | (null);
        change: (("improved") | ("declined") | ("same")) | (null);
    }>;
    diagnosis: (SitesSeoAiImprovementsCreateOutputDiagnosis) | (null);
};
export type SitesSeoAiImprovementsCreateOutputDiagnosis = {
    kind: ("crawler_or_index_blocked") | ("negative_stance") | ("offsite_dominated") | ("missing_page") | ("weak_page");
    matchedPageUrl: (string) | (null);
    reasons: Array<string>;
    citedSources: Array<{
        url: string;
        domain: string;
        title: (string) | (null);
        bucket: ("claim") | ("earn") | ("contest");
    }>;
};
export type SitesSeoAiImprovementsCreateOutputSnapshots = {
    id: string;
    assistant: (("chat_gpt") | ("claude") | ("gemini") | ("perplexity") | ("google_ai_mode")) | (null);
    model: string;
    checkedAt: string;
    mentioned: boolean;
    cited: boolean;
    excerpt: string;
    citedDomains: Array<string>;
    citedSources: Array<{
        url: string;
        domain: string;
        title: (string) | (null);
        bucket: ("claim") | ("earn") | ("contest");
    }>;
};
export type SitesSeoAiPromptsCreateOutput = {
    id: string;
    prompt: string;
    models: Array<("chat_gpt") | ("claude") | ("gemini") | ("perplexity") | ("google_ai_mode")>;
    webSearch: boolean;
    createdAt: string;
    removedAt: (string) | (null);
    intent: (("shortlist") | ("comparison") | ("pricing") | ("use_case") | ("objection")) | (null);
    linkedKeyword: (string) | (null);
    targetPageUrl: (string) | (null);
};
export type SitesSeoAiPromptsRunOutput = {
    id: string;
    status: ("succeeded") | ("failed") | ("cancelled");
    completedAt: string;
    snapshots: Array<SitesSeoAiPromptsRunOutputSnapshots>;
    costCents: number;
    costMicroCents: number;
    currency: "USD";
    method: (string) | (null);
    processed: number;
    pending: number;
    failures: Array<{
        promptId: string;
        model: string;
        code: string;
        message: string;
    }>;
    skipped: boolean;
    skipReason: (string) | (null);
};
export type SitesSeoAiPromptsRunOutputSnapshots = {
    id: string;
    promptId: string;
    assistant: ("chat_gpt") | ("claude") | ("gemini") | ("perplexity") | ("google_ai_mode");
    model: string;
    checkedAt: string;
    mentioned: boolean;
    cited: boolean;
    citedDomains: Array<string>;
    citedSources: Array<{
        url: string;
        domain: string;
        title: (string) | (null);
    }>;
    excerpt: string;
    costCents: number;
    costMicroCents: number;
    currency: "USD";
    stance: ("recommended") | ("listed_neutrally") | ("negative") | ("unknown");
    stanceAudit: (CommunicationsReplyClassificationsCreateOutputDecision) | (null);
};
export type SitesSeoArticlesApproveOutput = {
    id: string;
    targetId: string;
    workId: (string) | (null);
    opportunityId: (string) | (null);
    brief: SitesSeoArticlesApproveOutputBrief;
    currentRevision: number;
    approvedRevision: (number) | (null);
    status: ("draft") | ("needs_review") | ("approved") | ("archived");
    createdAt: string;
    updatedAt: string;
    revision: (SitesSeoArticlesApproveOutputRevision) | (null);
};
export type SitesSeoArticlesApproveOutputBrief = {
    aiVisibility: (({
        promptId: string;
        prompt: string;
        siteDomain: string;
        webSearch: boolean;
        savedAt: string;
        snapshots: Array<SitesSeoAiImprovementsCreateOutputSnapshots>;
    }) | (null)) | (null);
    primaryKeyword: string;
    secondaryKeywords: Array<string>;
    searchIntent: ("informational") | ("navigational") | ("commercial") | ("transactional") | ("unknown");
    locale: string;
    businessContext: string;
    sourceEvidence: Array<{
        sourceId: string;
        summary: string;
    }>;
    unsupportedFacts: Array<string>;
    serpBlueprint: (SitesSeoActionsCreateOutputSerpBlueprint) | (null);
    queryFanouts: (SitesSeoActionsCreateOutputQueryFanouts) | (null);
};
export type SitesSeoArticlesApproveOutputRevision = {
    id: string;
    articleId: string;
    revision: number;
    content: {
        title: string;
        slug: string;
        metaTitle: string;
        metaDescription: string;
        outline: Array<string>;
        body: string;
    };
    provenance: ("generated") | ("human") | ("imported") | ("refined");
    sourceRevision: (number) | (null);
    createdAt: string;
    createdBy: ("user") | ("flow") | ("ai");
};
export type SitesSeoArticlesCreateInputBrief = {
    aiVisibility?: ({
        promptId: string;
        prompt: string;
        siteDomain: string;
        webSearch: boolean;
        savedAt: string;
        snapshots: Array<SitesSeoArticlesCreateInputSnapshots>;
    }) | (null) | undefined;
    primaryKeyword: string;
    secondaryKeywords: Array<string>;
    searchIntent: ("informational") | ("navigational") | ("commercial") | ("transactional") | ("unknown");
    locale: string;
    businessContext: string;
    sourceEvidence: Array<{
        sourceId: string;
        summary: string;
    }>;
    unsupportedFacts: Array<string>;
    serpBlueprint?: SitesSeoActionsCreateOutputSerpBlueprint | undefined;
    queryFanouts?: SitesSeoActionsCreateOutputQueryFanouts | undefined;
};
export type SitesSeoArticlesCreateInputSnapshots = {
    id: string;
    assistant?: ("chat_gpt") | ("claude") | ("gemini") | ("perplexity") | ("google_ai_mode") | undefined;
    model: string;
    checkedAt: string;
    mentioned: boolean;
    cited: boolean;
    excerpt: string;
    citedDomains: Array<string>;
    citedSources?: Array<{
        url: string;
        domain: string;
        title: (string) | (null);
        bucket: ("claim") | ("earn") | ("contest");
    }> | undefined;
};
export type SitesSeoAuditFindingsAssignOutputEvidence = {
    id: string;
    provenance: {
        sourceKind: ("manual") | ("research_result") | ("rank_snapshot") | ("search_console") | ("tracked_keyword") | ("ai_suggestion") | ("audit_finding");
        sourceOperationId: string;
        sourceResourceId: (string) | (null);
        provider: (string) | (null);
        capturedAt: string;
        locator: (string) | (null);
    };
    completeness: ("complete") | ("partial") | ("unknown");
    observed: Array<{
        field: string;
        value: (string) | (number) | (boolean) | (null);
        unit: (string) | (null);
    }>;
    limitation: (string) | (null);
};
export type SitesSeoAuditFindingsAssignOutputFinding = {
    id: string;
    fingerprint: string;
    rule: string;
    reportId: string;
    pageUrl: (string) | (null);
    severity: ("error") | ("warning") | ("info");
    message: string;
    action: string;
    evidence: Array<SitesSeoAuditFindingsAssignOutputEvidence>;
    status: ("open") | ("dismissed") | ("deferred") | ("resolved") | ("unknown");
    comparison: ("new") | ("persistent") | ("resolved") | ("unknown");
    decisionNote: (string) | (null);
    linkedWorkId: (string) | (null);
    linkedActionId: (string) | (null);
    revision: number;
    firstObservedAt: string;
    lastObservedAt: string;
    observations: Array<SitesSeoAuditFindingsAssignOutputObservations>;
};
export type SitesSeoAuditFindingsAssignOutputObservations = {
    id: string;
    reportId: string;
    observedAt: string;
    state: ("present") | ("absent") | ("unknown");
    comparison: ("new") | ("persistent") | ("resolved") | ("unknown");
    severity: ("error") | ("warning") | ("info");
    evidence: Array<SitesSeoAuditFindingsAssignOutputEvidence>;
    previousObservationId: (string) | (null);
};
export type SitesSeoAuditsCreateOutput = {
    id: string;
    siteId: (string) | (null);
    siteUrl: string;
    sourceOperationId: string;
    startedAt: string;
    completedAt: string;
    completeness: ("complete") | ("partial") | ("unknown");
    bounded: true;
    scope: SitesSeoAuditsCreateOutputScope;
    provenance: Array<{
        sourceKind: ("manual") | ("research_result") | ("rank_snapshot") | ("search_console") | ("tracked_keyword") | ("ai_suggestion") | ("audit_finding");
        sourceOperationId: string;
        sourceResourceId: (string) | (null);
        provider: (string) | (null);
        capturedAt: string;
        locator: (string) | (null);
    }>;
    findingIds: Array<string>;
    recheckOfAuditId: (string) | (null);
    revision: number;
    findings: Array<SitesSeoAuditFindingsAssignOutputFinding>;
    replay: boolean;
};
export type SitesSeoAuditsCreateOutputScope = {
    siteUrl: string;
    scopeKey: string;
    requestedUrls: Array<string>;
    maximumPages: number;
    pagesDiscovered: number;
    pagesPlanned: (number) | (null);
    pagesAudited: number;
    skippedPages: number;
    truncated: boolean;
    truncationReason: (("deadline") | ("rate_limited") | ("bot_challenge") | ("page_limit") | ("sitemap_limit") | ("link_check_limit")) | (null);
    bounded: true;
};
export type SitesSeoBacklinksInboundLinksListOutputItems = {
    id: string;
    sourceUrl: string;
    sourceDomain: string;
    targetUrl: string;
    anchor: (string) | (null);
    dofollow: boolean;
    spamScore: (number) | (null);
    domainRank: (number) | (null);
    status: ("live") | ("lost") | ("broken_target") | ("recovered") | ("disavowed");
    reviewState: ("none") | ("ignored_false_positive") | ("disavow_included");
    targetHttpStatus: (number) | (null);
    firstSeenAt: string;
    lastSeenAt: string;
    lostAt: (string) | (null);
    toxic: boolean;
    riskScore: number;
    reasons: Array<string>;
    broken: ({
        redirectUrl: (string) | (null);
        similarity: number;
        authorityImpact: number;
    }) | (null);
};
export type SitesSeoBacklinksOpportunitiesDismissOutput = {
    id: string;
    status: ("suggested") | ("accepted") | ("claim_ready") | ("outreach_drafted") | ("outreach_approved") | ("outreach_sent") | ("replied") | ("live_verified") | ("dismissed") | ("snoozed"); /** @deprecated Use resumeAt instead. Scheduled for removal on 2027-01-21. */
    snoozedUntil: (string) | (null);
    resumeAt: (string) | (null);
};
export type SitesSeoBacklinksOutreachApproveAndSendOutput = {
    subject: string;
    body: string;
    recipientEmail: (string) | (null);
    recipientName: (string) | (null);
    sitePageUrl: string;
    followUpCount: (0) | (1) | (2);
    contactStatus: ("manual_required") | ("unverified") | ("verified");
    verificationMethod: "dns";
    targetPage: {
        url: string;
        title: string;
        excerpt: string;
    };
    presendGuard: {
        allowed: boolean;
        reasons: Array<string>;
    };
    opportunityId: string;
    targetDomain: string;
    status: string;
    cadenceStatus: string;
    cadenceId: (string) | (null);
    enrollmentId: (string) | (null);
    crmClientId: (string) | (null);
    approvedBy: (string) | (null);
    approvedAt: (string) | (null);
    senderMailbox: (string) | (null);
    scheduledSteps: number;
    currentStep: (number) | (null);
    nextDueAt: (string) | (null);
    lastContactedAt: (string) | (null); /** @deprecated Use cooldownEndsAt instead. Scheduled for removal on 2027-01-21. */
    cooldownUntil: (string) | (null);
    cooldownEndsAt: (string) | (null);
};
export type SitesSeoBacklinksOutreachCampaignsListOutputItems = {
    id: string;
    name: string;
    connectionId: (string) | (null);
    provider: (("instantly") | ("smartlead")) | (null);
    providerCampaignId: (string) | (null);
    status: ("draft") | ("enrolling") | ("launching") | ("active") | ("paused") | ("needs_attention") | ("completed");
    recoverable: boolean;
    readyToApprove: number;
    enrolled: number;
    sent: number;
    replied: number;
    liveVerified: number;
    targets: Array<{
        id: string;
        targetDomain: string;
        targetUrl: (string) | (null);
        recipientEmail: string;
        subject: string;
        body: string;
        sitePageUrl: string;
        followUps: Array<string>;
        status: string;
        enrolledAt: (string) | (null);
        repliedAt: (string) | (null);
    }>;
};
export type SitesSeoBacklinksOutreachDraftsCreateOutput = {
    subject: string;
    body: string;
    recipientEmail: (string) | (null);
    recipientName: (string) | (null);
    sitePageUrl: string;
    followUpCount: (0) | (1) | (2);
    contactStatus: ("manual_required") | ("unverified") | ("verified");
    verificationMethod: "dns";
    targetPage: {
        url: string;
        title: string;
        excerpt: string;
    };
    presendGuard: {
        allowed: boolean;
        reasons: Array<string>;
    };
    id: string;
};
export type SitesSeoBacklinksOutreachPrepareOutput = {
    subject: string;
    body: string;
    recipientEmail: (string) | (null);
    recipientName: (string) | (null);
    sitePageUrl: string;
    followUpCount: (0) | (1) | (2);
    contactStatus: ("manual_required") | ("unverified") | ("verified");
    verificationMethod: "dns";
    targetPage: {
        url: string;
        title: string;
        excerpt: string;
    };
    presendGuard: {
        allowed: boolean;
        reasons: Array<string>;
    };
};
export type SitesSeoBacklinksOverviewGetOutput = {
    id: string;
    items: Array<Record<string, ((string) | (number) | (boolean) | (null)) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>>;
    totalCount: number;
    sourceTotalCount: (number) | (null);
    costCents: (number) | (null);
    costMicroCents: (number) | (null);
    currency: "USD";
    fetchedAt: string;
    dataAsOfAt: string;
    fromCache: boolean;
    providerPath: (string) | (null);
    researchLog: Array<{
        kind: string;
        inputs: (string) | (null);
        rows: (number) | (null);
        rendered: (string) | (null);
        fetchedAt: (string) | (null);
        costCents: (number) | (null);
        costMicroCents: (number) | (null);
        currency: "USD";
    }>;
    failures: Array<{
        seed: string;
        message: string;
        code: (string) | (null);
    }>;
};
export type SitesSeoCheckRunsCreateOutput = {
    id: string;
    status: ("queued") | ("running") | ("completed") | ("failed");
    sources: Array<("google") | ("ai")>;
    domain: (string) | (null);
    google: (SitesSeoCheckRunsCreateOutputGoogle) | (null);
    ai: (SitesSeoCheckRunsCreateOutputGoogle) | (null);
    error: ({
        code: string;
        message: string;
    }) | (null);
    createdAt: string;
    updatedAt: string;
    completedAt: (string) | (null);
};
export type SitesSeoCheckRunsCreateOutputGoogle = {
    status: ("pending") | ("running") | ("succeeded") | ("partial") | ("skipped") | ("failed");
    deferred: (number) | (null);
    processed: (number) | (null);
    pending: (number) | (null);
    failures: Array<{
        model: string;
        message: string;
    }>;
    skipReason: (string) | (null);
    code: (string) | (null);
    message: (string) | (null);
};
export type SitesSeoIndexCoverageScheduleRechecksOutputDiagnosis = {
    reasons: Array<SitesSeoIndexCoverageScheduleRechecksOutputReasons>;
    fixability: (("fix_via_repo") | ("submit") | ("content") | ("wait") | ("external")) | (null);
    recovery: ({
        operation: string;
        args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
        requiresApproval: boolean;
    }) | (null);
};
export type SitesSeoIndexCoverageScheduleRechecksOutputReasons = {
    code: ("robots_disallow") | ("noindex_meta") | ("noindex_header") | ("canonical_points_elsewhere") | ("missing_from_sitemap") | ("redirect") | ("fetch_error_4xx") | ("fetch_error_5xx") | ("soft_404") | ("orphan") | ("crawled_not_indexed") | ("discovered_not_indexed") | ("google_chose_different_canonical") | ("duplicate_without_canonical") | ("thin") | ("recent_submission") | ("recheck_not_due") | ("site_not_verified") | ("provider_unavailable");
    fixability: ("fix_via_repo") | ("submit") | ("content") | ("wait") | ("external");
    recovery: {
        operation: string;
        args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
        requiresApproval: boolean;
    };
};
export type SitesSeoIndexCoverageScheduleRechecksOutputScheduled = {
    id: string;
    seoSiteId: string;
    siteUrl: string;
    url: string;
    sources: Array<string>;
    firstSeenAt: string;
    lastSeenAt: string;
    lastInspectedAt: (string) | (null);
    googleLastCrawledAt: (string) | (null);
    richResultsVerdict: (string) | (null);
    verdict: ("indexed") | ("not_indexed") | ("unknown");
    coverageState: (string) | (null);
    indexingState: (string) | (null);
    robotsTxtState: (string) | (null);
    pageFetchState: (string) | (null);
    googleCanonical: (string) | (null);
    userCanonical: (string) | (null);
    sitemapsReported: Array<string>;
    referringUrlCount: number;
    crawlHttpStatus: (number) | (null);
    crawlNoindex: (boolean) | (null);
    crawlCanonical: (string) | (null);
    internalLinkCount: (number) | (null);
    internalLinkCountComplete: (boolean) | (null);
    impressions90d: number;
    clicks90d: number;
    lifecycle: ("new") | ("inspected_indexed") | ("inspected_not_indexed") | ("fix_in_progress") | ("submitted") | ("awaiting_recheck") | ("indexed") | ("stalled") | ("excluded");
    recheckAfterAt: (string) | (null);
    recheckCount: number;
    submissions: Array<{
        channel: ("indexnow") | ("google") | ("google_indexing_api") | ("sitemap");
        status: ("submitted") | ("accepted") | ("failed");
        submittedAt: string;
        responseCode: (number) | (null);
        detail: (string) | (null);
    }>;
    diagnosis: (SitesSeoIndexCoverageScheduleRechecksOutputDiagnosis) | (null);
    priority: number;
    excluded: boolean;
    linkedActionId: (string) | (null);
    revision: number;
};
export type SitesSeoLocalGridRunsCreateOutputPoints = {
    rowIndex: number;
    columnIndex: number;
    lat: number;
    lng: number;
    status: ("pending") | ("ranked") | ("not_found") | ("failed");
    rank: (number) | (null);
    matchedTitle: (string) | (null);
    matchedPlaceId: (string) | (null);
    matchedCid: (string) | (null);
    matchedDomain: (string) | (null);
    matchedUrl: (string) | (null);
    matchedConfidence: (("high") | ("medium") | ("low")) | (null);
    costCents: number;
    costMicroCents: number;
    currency: "USD";
    checkedAt: (string) | (null);
};
export type SitesSeoOpportunitiesAssignOutputDemand = {
    field: ("demand") | ("businessValue") | ("reachability");
    available: boolean;
    unavailableReason: (("page_not_observed") | ("no_impressions_recorded") | ("no_position") | ("outcomes_not_measured") | ("no_outcomes_recorded")) | (null);
    raw: (number) | (null);
    transformed: (number) | (null);
    normalized: (number) | (null);
    method: ("log_percentile_rank") | ("percentile_rank") | ("position_curve");
    population: number;
    nominalWeight: number;
    effectiveWeight: number;
    contribution: number;
};
export type SitesSeoOpportunitiesAssignOutputOpportunity = {
    id: string;
    seoSiteId: string;
    siteDomain: string;
    market: ({
        locationCode: number;
        languageCode: string;
    }) | (null);
    kind: ("keyword") | ("content") | ("page") | ("technical") | ("investigate");
    keyword: (string) | (null);
    targetUrl: (string) | (null);
    title: string;
    rationale: string;
    uncertainty: (string) | (null);
    priority: number;
    prioritySource: ("derived") | ("user");
    pageScore: ({
        total: number;
        components: {
            demand: SitesSeoOpportunitiesAssignOutputDemand;
            businessValue: SitesSeoOpportunitiesAssignOutputDemand;
            reachability: SitesSeoOpportunitiesAssignOutputDemand;
        };
        pageCount: number;
        disclosure: string;
    }) | (null);
    evidence: Array<SitesSeoAuditFindingsAssignOutputEvidence>;
    sourceResultIds: Array<string>;
    decision: ("unreviewed") | ("selected") | ("dismissed") | ("deferred") | ("adopted");
    decisionRecord: ({
        decision: ("unreviewed") | ("selected") | ("dismissed") | ("deferred") | ("adopted");
        decidedAt: string;
        decidedByUserId: (string) | (null);
        note: (string) | (null);
    }) | (null);
    planOrder: number;
    revision: number;
    linkedWorkId: (string) | (null);
    linkedActionId: (string) | (null);
    linkedTrackedKeywordId: (string) | (null);
    dedupeKey: string;
    createdAt: string;
    updatedAt: string;
};
export type SitesSeoOutcomesCreateOutputAiAssistant = {
    channel: "ai_assistant";
    coverage: {
        status: ("complete") | ("not_measured");
        limitations: Array<string>;
    };
    sessions: (number) | (null);
    keyEvents: (number) | (null);
    landingPages: Array<{
        landingPageUrl: string;
        sessions: number;
        keyEvents: number;
    }>;
    sources: Array<{
        source: string;
        sessions: number;
        keyEvents: number;
    }>;
    provenance: Array<{
        provider: string;
        sourceOperationId: string;
        sourceResultId: string;
        collectedAt: string;
        propertyUrl: string;
        disclosure: (string) | (null);
    }>;
};
export type SitesSeoOutcomesCreateOutputCoverage = {
    status: ("complete") | ("partial") | ("not_measured") | ("unknown");
    denominator: ("deduped_organic_search_key_events") | ("eligible_crm_outcomes") | ("unknown");
    eligibleOrganicEvents: number;
    excludedPaidOrSocialEvents: number;
    excludedOtherChannels: number;
    crmOutcomesSeen: (number) | (null);
    matchedCrmOutcomes: (number) | (null);
    unmatchedOrganicEvents: (number) | (null);
    matchRatePercent: (number) | (null);
    limitations: Array<string>;
};
export type SitesSeoOutcomesCreateOutputKeywordAttribution = {
    status: ("unavailable") | ("evidenced");
    reason: ("anonymous_queries_never_joined_to_people") | ("actual_evidence_verified");
    claims: Array<{
        keyword: string;
        landingPageUrl: string;
        evidenceSource: ("verified_landing_page_experiment") | ("verified_single_query_page");
        attributedOutcomes: number;
    }>;
};
export type SitesSeoOutcomesCreateOutputOrganicOutcomes = {
    status: ("partial") | ("not_measured");
    limitations: Array<("identify_requires_consent") | ("visit_link_disabled") | ("unlinked_outcomes") | ("payment_without_currency") | ("not_read_for_window")>;
    bookings: (number) | (null);
    contracts: (number) | (null);
    revenueByCurrency: (Array<{
        revenueCents: number;
        currency: string;
    }>) | (null);
    unlinkedOutcomes: (number) | (null);
    landingPages: Array<{
        landingPageUrl: string;
        bookings: number;
        contracts: number;
        revenueByCurrency: Array<{
            revenueCents: number;
            currency: string;
        }>;
    }>;
};
export type SitesSeoOutcomesCreateOutputReport = {
    status: ("measured") | ("partial") | ("not_measured") | ("unknown");
    siteUrl: string;
    landingPageUrl: (string) | (null);
    fromDate: string;
    toDate: string;
    attributionModel: ("first_touch") | ("last_non_direct") | ("linear") | ("provider_reported") | ("not_available");
    counts: {
        organicSearchKeyEvents: (number) | (null);
        leads: (number) | (null);
        bookings: (number) | (null);
        revenueCents: (number) | (null);
        currency: (string) | (null);
    };
    revenueByCurrency: Array<{
        revenueCents: number;
        currency: string;
    }>;
    excludedChannels: {
        organicSearch: number;
        paidSearch: number;
        organicSocial: number;
        paidSocial: number;
        direct: number;
        referral: number;
        email: number;
        unknown: number;
    };
    coverage: SitesSeoOutcomesCreateOutputCoverage;
    provenance: Array<{
        provider: string;
        sourceOperationId: string;
        sourceResultId: string;
        collectedAt: string;
        propertyUrl: string;
        disclosure: (string) | (null);
    }>;
    disclosure: {
        interpretation: "observed_attribution_not_causality";
        pageViewsAreNotLeads: true;
        queryLevelAttributionAvailable: false;
    };
    aiAssistant: SitesSeoOutcomesCreateOutputAiAssistant;
    organicOutcomes: SitesSeoOutcomesCreateOutputOrganicOutcomes;
    siteAttribution: (SitesSeoOutcomesCreateOutputSiteAttribution) | (null);
    experimentRunning: (boolean) | (null);
    experimentIds: Array<string>;
};
export type SitesSeoOutcomesCreateOutputSiteAttribution = {
    siteId: (string) | (null);
    siteUrl: string;
    landingPageUrl: (string) | (null);
    window: {
        fromDate: string;
        toDate: string;
    };
    previousWindow: {
        fromDate: string;
        toDate: string;
    };
    source: ("owned_analytics") | ("google_analytics") | ("crm") | ("combined") | ("none");
    freshness: {
        collectedAt: (string) | (null);
        asOfAt: string;
    };
    completeness: ("complete") | ("partial") | ("unavailable");
    measurementState: ("measured") | ("zero") | ("partial") | ("estimated") | ("unavailable");
    currency: {
        primaryCurrency: (string) | (null);
        mixed: boolean;
        currencies: Array<string>;
    };
    funnel: {
        eligibleOrganicSessions: (number) | (null);
        forms: (number) | (null);
        bookings: (number) | (null);
        qualifiedLeads: (number) | (null);
        openOpportunities: (number) | (null);
        recordedSales: (number) | (null);
    };
    pipeline: {
        openOpportunities: (number) | (null);
        valueByCurrency: Array<{
            currency: string;
            amountCents: number;
        }>;
        singleCurrency: (string) | (null);
        singleCurrencyValueCents: (number) | (null);
    };
    realizedRevenue: {
        recordedSales: (number) | (null);
        revenueByCurrency: Array<{
            currency: string;
            amountCents: number;
        }>;
        singleCurrency: (string) | (null);
        singleCurrencyRevenueCents: (number) | (null);
    };
    stageTransitions: {
        dedupedEventsRemoved: number;
        dedupedEntitiesResolved: number;
        lostOpportunities: number;
        lateConversions: number;
    };
    excluded: {
        nonOrganicOutcomes: number;
        unlinkedOutcomes: number;
        deniedTrackingOutcomes: number;
        crossSiteFiltered: number;
    };
    keywordAttribution: SitesSeoOutcomesCreateOutputKeywordAttribution;
    searchReporting: {
        preserved: true;
        note: (string) | (null);
    };
    attributionLimits: Array<("identify_requires_consent") | ("visit_link_disabled") | ("denied_tracking") | ("unlinked_outcomes") | ("low_volume") | ("late_conversions_included") | ("mixed_currency") | ("payment_without_currency") | ("anonymous_queries_never_joined_to_people") | ("tracking_unavailable") | ("estimated_values_present") | ("crm_partial")>;
};
export type SitesSeoPageSpeedChecksCreateOutput = {
    id: string;
    siteDomain: string;
    status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled");
    createdAt: string;
    startedAt: (string) | (null);
    completedAt: (string) | (null);
    progress: ({
        completed: number;
        total: (number) | (null);
    }) | (null);
    error: ({
        code: string;
        message: string;
    }) | (null);
    result: ({
        operation: string;
        args: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    }) | (null);
    auditId: (string) | (null);
    results: Array<SitesSeoPageSpeedChecksCreateOutputResults>;
    fieldVitals: Array<SitesSeoPageSpeedChecksCreateOutputFieldVitals>;
    costCents: number;
    costMicroCents: number;
    currency: "USD";
    replay: boolean;
};
export type SitesSeoPageSpeedChecksCreateOutputDiagnostics = {
    lcp: ({
        element: ({
            selector: (string) | (null);
            snippet: (string) | (null);
            label: (string) | (null);
        }) | (null);
        subparts: ({
            ttfbMs: (number) | (null);
            loadDelayMs: (number) | (null);
            loadDurationMs: (number) | (null);
            renderDelayMs: (number) | (null);
        }) | (null);
    }) | (null);
    layoutShifts: Array<{
        element: {
            selector: (string) | (null);
            snippet: (string) | (null);
            label: (string) | (null);
        };
        score: (number) | (null);
    }>;
    mainThreadScripts: Array<{
        url: string;
        totalMs: (number) | (null);
        scriptingMs: (number) | (null);
    }>;
    thirdParties: Array<{
        entity: string;
        blockingMs: (number) | (null);
        mainThreadMs: (number) | (null);
    }>;
};
export type SitesSeoPageSpeedChecksCreateOutputFieldVitals = {
    url: string;
    state: ("measured") | ("not_measured");
    reason: (("no_analytics_site") | ("no_event_store") | ("event_store_unavailable") | ("no_page_loads")) | (null);
    window: ({
        startDate: string;
        endDate: string;
    }) | (null);
    pageLoads: (number) | (null);
    minimumSamples: number;
    lcp: ({
        state: ("measured") | ("below_minimum_sample") | ("not_measured");
        samples: number;
        p75: (number) | (null);
        rating: (("good") | ("needs_improvement") | ("poor")) | (null);
    }) | (null);
    inp: ({
        state: ("measured") | ("below_minimum_sample") | ("not_measured");
        samples: number;
        p75: (number) | (null);
        rating: (("good") | ("needs_improvement") | ("poor")) | (null);
    }) | (null);
    cls: ({
        state: ("measured") | ("below_minimum_sample") | ("not_measured");
        samples: number;
        p75: (number) | (null);
        rating: (("good") | ("needs_improvement") | ("poor")) | (null);
    }) | (null);
    devices: {
        mobile: SitesSeoPageSpeedChecksCreateOutputMobile;
        desktop: SitesSeoPageSpeedChecksCreateOutputMobile;
    };
};
export type SitesSeoPageSpeedChecksCreateOutputMobile = {
    state: ("measured") | ("not_measured");
    pageLoads: (number) | (null);
    lcp: ({
        state: ("measured") | ("below_minimum_sample") | ("not_measured");
        samples: number;
        p75: (number) | (null);
        rating: (("good") | ("needs_improvement") | ("poor")) | (null);
    }) | (null);
    inp: ({
        state: ("measured") | ("below_minimum_sample") | ("not_measured");
        samples: number;
        p75: (number) | (null);
        rating: (("good") | ("needs_improvement") | ("poor")) | (null);
    }) | (null);
    cls: ({
        state: ("measured") | ("below_minimum_sample") | ("not_measured");
        samples: number;
        p75: (number) | (null);
        rating: (("good") | ("needs_improvement") | ("poor")) | (null);
    }) | (null);
};
export type SitesSeoPageSpeedChecksCreateOutputResults = {
    id: string;
    runId: string;
    siteDomain: string;
    url: string;
    device: ("desktop") | ("mobile");
    status: ("queued") | ("succeeded") | ("failed");
    taskId: (string) | (null);
    metrics: ({
        performanceScore: (number) | (null);
        lcpMs: (number) | (null);
        clsScore: (number) | (null);
        tbtMs: (number) | (null);
        fcpMs: (number) | (null);
        ttfbMs: (number) | (null);
    }) | (null);
    diagnostics: (SitesSeoPageSpeedChecksCreateOutputDiagnostics) | (null);
    costCents: number;
    costMicroCents: number;
    currency: "USD";
    requestedAt: string;
    measuredAt: (string) | (null);
    error: (string) | (null);
};
export type SitesSeoPerformanceComparisonsCreateOutputAggregate = {
    observed: boolean;
    metrics: {
        clicks: (number) | (null);
        impressions: (number) | (null);
        ctr: (number) | (null);
        position: (number) | (null);
    };
    rowCount: number;
    coverage: {
        status: ("complete") | ("partial") | ("unknown");
        observedRows: number;
        expectedRows: (number) | (null);
        denominator: ("provider_rows") | ("requested_scope") | ("unknown");
        disclosure: string;
    };
    freshness: {
        state: ("fresh") | ("stale") | ("unknown");
        collectedAt: (string) | (null);
        maxAgeHours: (number) | (null);
    };
    provenance: Array<{
        sourceOperationId: string;
        sourceResultId: string;
    }>;
};
export type SitesSeoPlansGetOutput = {
    id: string;
    seoSiteId: string;
    evidenceDigest: string;
    evidenceSummary: ({
        digest: string;
        truncated: boolean;
        sourceCounts: Record<string, number>;
    }) | (null);
    mode: ("approve_first") | ("autopilot") | ("full_autonomy");
    status: ("draft") | ("running") | ("completed") | ("failed") | ("canceled");
    proposals: Array<SitesSeoPlansGetOutputProposals>;
    accepted: Array<SitesSeoPlansGetOutputAccepted>;
    rejected: Array<(SitesSeoPlansGetOutputRejected) | ({
        pageUrl: string;
        playbook: string;
        reason: string;
        recovery: (string) | (null);
    })>;
    actionIds: Array<string>;
    createdAt: string;
    updatedAt: string;
    lastRunAt: (string) | (null);
    error: (string) | (null);
};
export type SitesSeoPlansGetOutputAccepted = {
    executorId: string;
    params: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    title: string;
    rationale: string;
    expectedEffect: string;
    evidenceRefs: Array<string>;
    priority: number;
    copy: (({
        key: "llms_txt";
        params: {
            path: string;
        };
    }) | ({
        key: "llms_txt_audit";
        params: {
            path: string;
            finding: string;
        };
    }) | ({
        key: "discovery_defect";
        params: {
            finding: string;
        };
    }) | ({
        key: "weak_ctr_title";
        params: {
            pageUrl: string;
            impressions: number;
            ctr: number;
            businessScore: number;
            outcomeScore: number;
            rankDecline: boolean;
            previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
        };
    }) | ({
        key: "verified_content_gap";
        params: {
            pageUrl: string;
            finding: string;
            askedTopics: Array<string>;
            businessScore: number;
            outcomeScore: number;
            rankDecline: boolean;
            previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
        };
    }) | ({
        key: "useful_internal_link";
        params: {
            pageUrl: string;
            destinationUrl: string;
            businessScore: number;
            outcomeScore: number;
            rankDecline: boolean;
            previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
        };
    }) | (SitesSeoActionsCreateOutputCopy) | ({
        key: "search_intent_mismatch";
        params: SitesSeoActionsCreateOutputParams;
    }) | (SitesSeoActionsCreateOutputCopy2)) | (null);
    aiAnswer: (SitesSeoActionsCreateOutputAiAnswer) | (null);
    valueBasis: ({
        kind: ("value_per_organic_visitor") | ("search_potential");
        valuePerVisitorCents: (number) | (null);
        currency: (string) | (null);
        sessions: (number) | (null);
        window: ({
            dateFrom: string;
            dateTo: string;
        }) | (null);
    }) | (null);
    contentBrief: (SitesSeoActionsCreateOutputContentBrief) | (null);
    dedupeKey: string;
    riskTier: ("low") | ("medium") | ("high");
    requiresReview: boolean;
    executor: {
        id: string;
        riskTier: ("low") | ("medium") | ("high");
        operationIds: Array<string>;
        sideEffects: Array<string>;
        verify: ("none") | ("live_fetch") | ("recheck_ai");
    };
};
export type SitesSeoPlansGetOutputProposals = {
    executorId: string;
    params: Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>;
    title: string;
    rationale: string;
    expectedEffect: string;
    evidenceRefs: Array<string>;
    priority: number;
    copy: (({
        key: "llms_txt";
        params: {
            path: string;
        };
    }) | ({
        key: "llms_txt_audit";
        params: {
            path: string;
            finding: string;
        };
    }) | ({
        key: "discovery_defect";
        params: {
            finding: string;
        };
    }) | ({
        key: "weak_ctr_title";
        params: {
            pageUrl: string;
            impressions: number;
            ctr: number;
            businessScore: number;
            outcomeScore: number;
            rankDecline: boolean;
            previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
        };
    }) | ({
        key: "verified_content_gap";
        params: {
            pageUrl: string;
            finding: string;
            askedTopics: Array<string>;
            businessScore: number;
            outcomeScore: number;
            rankDecline: boolean;
            previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
        };
    }) | ({
        key: "useful_internal_link";
        params: {
            pageUrl: string;
            destinationUrl: string;
            businessScore: number;
            outcomeScore: number;
            rankDecline: boolean;
            previousDecision: (("promising") | ("inconclusive") | ("needs_investigation")) | (null);
        };
    }) | (SitesSeoActionsCreateOutputCopy) | ({
        key: "search_intent_mismatch";
        params: SitesSeoActionsCreateOutputParams;
    }) | (SitesSeoActionsCreateOutputCopy2)) | (null);
    aiAnswer: (SitesSeoActionsCreateOutputAiAnswer) | (null);
    valueBasis: ({
        kind: ("value_per_organic_visitor") | ("search_potential");
        valuePerVisitorCents: (number) | (null);
        currency: (string) | (null);
        sessions: (number) | (null);
        window: ({
            dateFrom: string;
            dateTo: string;
        }) | (null);
    }) | (null);
    contentBrief: (SitesSeoActionsCreateOutputContentBrief) | (null);
    dedupeKey: (string) | (null);
};
export type SitesSeoPlansGetOutputRejected = {
    index: number;
    proposal: (string) | (number) | (boolean) | (null) | (Array<(string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>) | (Record<string, (string) | (number) | (boolean) | (null) | (Array<ApiJsonValue>) | (Record<string, ApiJsonValue>)>);
    code: ("UNKNOWN_EXECUTOR") | ("INVALID_PARAMS") | ("DUPLICATE") | ("OPT_IN_REQUIRED") | ("REPOSITORY_REQUIRED");
    reasonCode: ("UNKNOWN_EXECUTOR") | ("INVALID_PARAMS") | ("DUPLICATE") | ("OPT_IN_REQUIRED") | ("REPOSITORY_REQUIRED");
    message: string;
    executorId: (string) | (null);
    dedupeKey: (string) | (null);
};
export type SitesSeoPublicationsCreateOutput = {
    id: string;
    articleId: (string) | (null);
    articleRevisionId: (string) | (null);
    targetId: string;
    repositoryChangeId: (string) | (null);
    status: ("prepared") | ("approved") | ("merged") | ("deploy_not_seen") | ("live") | ("measuring") | ("rolled_back") | ("failed") | ("external");
    source: ("repository_provider") | ("deployment_provider") | ("user_reported");
    commitSha: (string) | (null);
    liveUrl: (string) | (null);
    deploymentId: (string) | (null);
    lastEventId: (string) | (null);
    lastEventAt: (string) | (null);
    failureReason: (string) | (null);
    userReported: boolean;
    createdAt: string;
    updatedAt: string;
    verification: (SitesSeoPublicationsCreateOutputVerification) | (null);
    stateTimestamps: (Partial<Record<"prepared" | "approved" | "merged" | "deploy_not_seen" | "live" | "measuring" | "rolled_back" | "failed" | "external", string>>) | (null);
    liveCheck: ({
        mergedAt: string;
        attempts: number;
        lastCheckedAt: (string) | (null);
        lastReason: (string) | (null);
        nextCheckAt: (string) | (null);
        windowEndsAt: string;
    }) | (null);
    validation: ({
        kind: ("repository_checks") | ("structured_reapply_parse") | ("post_deploy_watch");
        repositoryChecks: ("configured") | ("none");
    }) | (null);
    rollback: ({
        repositoryChangeId: string;
        mergeSha: (string) | (null);
    }) | (null);
    nextAction: ({
        operation: string;
        reason: string;
    }) | (null);
};
export type SitesSeoPublicationsCreateOutputVerification = {
    deploymentId: (string) | (null);
    deploymentProvider: (("vercel") | ("moreflow") | ("none")) | (null);
    commitSha: string;
    canonicalUrl: string;
    fetchedAt: string;
    freshStartAt: (string) | (null);
    baselineId: string;
    articleRevisionId: (string) | (null);
    reviewedCode: ({
        repositoryChangeId: string;
        baseSha: string;
        reviewedHeadSha: string;
        sourcePath: string;
        beforeSourceSha256: string;
        afterSourceSha256: string;
    }) | (null);
};
export type SitesSeoRankTrackingOverviewGetOutputKeywords = {
    id: string;
    keyword: string;
    device: ("desktop") | ("mobile");
    position: (number) | (null);
    previousPosition: (number) | (null);
    movement7d: (number) | (null);
    movement28d: (number) | (null);
    bestPosition: (number) | (null);
    url: (string) | (null);
    serpFeatures: Array<string>;
    aiOverview: ({
        present: boolean;
        ownCited: boolean;
    }) | (null);
    lastCheckedAt: (string) | (null);
    checks: number;
    trend: ("up") | ("down") | ("flat") | ("new") | ("unranked");
    history: Array<{
        checkedAt: string;
        position: (number) | (null);
    }>;
};
export type SitesSeoRankTrackingRunOutputSnapshots = {
    id: string;
    keywordId: string;
    device: ("desktop") | ("mobile");
    checkedAt: string;
    position: (number) | (null);
    url: (string) | (null);
    serpFeatures: Array<string>;
    aiOverview: ({
        present: boolean;
        ownCited: boolean;
        citedDomains: Array<string>;
    }) | (null);
    method: ("queued") | ("live");
    costCents: number;
    costMicroCents: number;
    currency: "USD";
};
export type SitesSeoResearchFunnelGetOutputIdeas = {
    keyword: string;
    searchVolume: (number) | (null);
    difficulty: (number) | (null);
    intent: ("informational") | ("navigational") | ("commercial") | ("transactional") | ("unknown");
    cpcCents: (number) | (null);
    cpcMicroCents: (number) | (null);
    currency: "USD";
    competition: (number) | (null);
    source: (string) | (null);
    seed: (string) | (null);
};
export type SitesSeoSiteContextCreateOutput = {
    id: string;
    companyId: (string) | (null);
    name: string;
    websiteUrl: (string) | (null);
    domain: (string) | (null);
    targetDomain: (string) | (null);
    goals: Array<string>;
    competitors: Array<string>;
    brandAliases: Array<string>;
    market: ({
        locationCode: string;
        languageCode: string;
        locationName: (string) | (null);
    }) | (null);
    searchConsoleProperty: ({
        siteUrl: string;
        integrationId: (string) | (null);
    }) | (null);
    analyticsProperty: ({
        propertyId: string;
        displayName: (string) | (null);
        integrationId: (string) | (null);
    }) | (null);
    repositoryConnectionId: (string) | (null);
    siteId: (string) | (null);
    origin: ("account_default") | ("user_selected") | ("legacy_backfill");
    automationMode: ("approve_first") | ("autopilot") | ("full_autonomy");
    fullAutonomyConsent: ({
        consentId: string;
        userId: string;
        consentedAt: string;
        contextRevision: number;
    }) | (null);
    indexingApiOptIn: boolean;
    publicRoot: (string) | (null);
    automationPaused: boolean;
    automationPausedAt: (string) | (null);
    revision: number;
    createdByUserId: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type SitesSeoSiteContextGetOutput = {
    id: string;
    companyId: (string) | (null);
    name: string;
    websiteUrl: (string) | (null);
    domain: (string) | (null);
    targetDomain: (string) | (null);
    goals: Array<string>;
    competitors: Array<string>;
    brandAliases: Array<string>;
    market: ({
        locationCode: string;
        languageCode: string;
        locationName: (string) | (null);
    }) | (null);
    searchConsoleProperty: ({
        siteUrl: string;
        integrationId: (string) | (null);
    }) | (null);
    analyticsProperty: ({
        propertyId: string;
        displayName: (string) | (null);
        integrationId: (string) | (null);
    }) | (null);
    repositoryConnectionId: (string) | (null);
    siteId: (string) | (null);
    origin: ("account_default") | ("user_selected") | ("legacy_backfill");
    automationMode: ("approve_first") | ("autopilot") | ("full_autonomy");
    fullAutonomyConsent: ({
        consentId: string;
        userId: string;
        consentedAt: string;
        contextRevision: number;
    }) | (null);
    indexingApiOptIn: boolean;
    publicRoot: (string) | (null);
    automationPaused: boolean;
    automationPausedAt: (string) | (null);
    revision: number;
    createdByUserId: (string) | (null);
    createdAt: string;
    updatedAt: string;
    readiness: {
        ready: boolean;
        requirements: Array<("website") | ("search_console") | ("analytics") | ("repository")>;
        missing: Array<SitesSeoSiteContextGetOutputMissing>;
    };
};
export type SitesSeoSiteContextGetOutputMissing = {
    requirement: ("website") | ("search_console") | ("analytics") | ("repository");
    code: ("website_missing") | ("search_console_property_missing") | ("search_console_connection_missing") | ("search_console_connection_unavailable") | ("analytics_property_missing") | ("analytics_connection_missing") | ("analytics_connection_unavailable") | ("repository_connection_missing") | ("repository_connection_unavailable");
    message: string;
    recovery: string;
};
export type SitesSeoTargetsCreateOutput = {
    targetId: string;
    connectionId: string;
    publicUrl: string;
    canonicalUrl: (string) | (null);
    locale: (string) | (null);
    sourcePath: string;
    contentType: ("page") | ("blog_article") | ("technical_fix");
    baseSha: (string) | (null);
    configFingerprint: string;
    supportedEditActions: Array<("create_article") | ("update_content") | ("update_metadata") | ("technical_fix")>;
    confidence: ("high") | ("medium") | ("low") | ("unresolved");
    confidenceReason: string;
    ambiguous: boolean;
    dynamicRoute: boolean;
    supported: boolean;
    readOnly: boolean;
    stale: {
        base: boolean;
        config: boolean;
    };
    verifiedAt: string;
    id: string;
};
export type SitesSeoWebsiteAnalysisCreateOutput = {
    id: string;
    websiteUrl: string;
    domain: string;
    language: ("de") | ("en");
    page: {
        title: (string) | (null);
        description: (string) | (null);
        headings: Array<string>;
    };
    profile: {
        summary: string;
        audience: string;
        services: Array<string>;
    };
    suggestedKeywords: Array<{
        keyword: string;
        reason: string;
        source: ("ranking") | ("ai");
        position: (number) | (null);
        searchVolume: (number) | (null);
    }>;
    rankedKeywordCount: number;
    generatedAt: string;
    dataAsOfAt: string;
    fromCache: boolean;
};
export type SitesSeoWorkActivityListOutputData = {
    revision: (number) | (null);
    control: (("delegated") | ("manual")) | (null);
    status: (("active") | ("paused") | ("blocked") | ("completed") | ("redirected")) | (null);
    scheduled: (boolean) | (null);
    executed: (boolean) | (null);
    claim: (("none") | ("improved") | ("declined") | ("unchanged")) | (null);
    message: (string) | (null);
};
export type SitesSeoWorkActivityListOutputItems = {
    id: string;
    workId: string;
    type: ("created") | ("steered") | ("paused") | ("resumed") | ("taken_over") | ("action_started") | ("action_succeeded") | ("action_failed") | ("measurement") | ("blocked") | ("completed") | ("redirected");
    actor: ("user") | ("flow") | ("system");
    actorUserId: (ApiUserId) | (null);
    operationId: (string) | (null);
    summary: string;
    data: SitesSeoWorkActivityListOutputData;
    createdAt: string;
};
export type SitesSeoWorkEvidenceListOutputItems = {
    id: string;
    workId: string;
    eventId: (string) | (null);
    sourceOperationId: string;
    kind: ("action") | ("measurement") | ("blocker");
    executed: boolean;
    claim: ("none") | ("improved") | ("declined") | ("unchanged");
    summary: string;
    observations: Array<{
        metric: string;
        baselineValue: (number) | (null);
        currentValue: (number) | (null);
        targetValue: (number) | (null);
        unit: (string) | (null);
    }>;
    recordedAt: string;
};
export type StorageInlineUploadsCreateOutputObject = {
    id: string;
    objectKey: string;
    contentType: string;
    byteSize: (number) | (null);
    sha256: (string) | (null);
    originalName: (string) | (null);
    visibility: ("private") | ("public") | ("account") | ("client");
    purpose: string;
    status: ("pending") | ("uploading") | ("uploaded") | ("delete_requested") | ("deleted") | ("failed") | ("aborted");
    resourceType: (string) | (null);
    resourceId: (string) | (null);
    clientId: (ApiClientId) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null)>;
};
export type StorageUploadsCompleteOutputObject = {
    id: string;
    accountId: ApiAccountId;
    objectKey: string;
    contentType: string;
    byteSize: (number) | (null);
    sha256: (string) | (null);
    originalName: (string) | (null);
    visibility: ("private") | ("public") | ("account") | ("client");
    purpose: string;
    status: ("pending") | ("uploading") | ("uploaded") | ("delete_requested") | ("deleted") | ("failed") | ("aborted");
    resourceType: (string) | (null);
    resourceId: (string) | (null);
    clientId: (ApiClientId) | (null);
    metadata: Record<string, (string) | (number) | (boolean) | (null)>;
};
export type SupportCasesCreateOutputCase = {
    id: string;
    entryPoint: ("general_chat") | ("bug_report");
    owner: ("flow") | ("human");
    state: ("open") | ("waiting_on_customer") | ("resolved") | ("closed");
    conversationId: string;
    canReply: boolean;
    createdAt: string;
    updatedAt: string;
    lastCustomerMessageAt: (string) | (null);
    lastOperatorReplyAt: (string) | (null);
    resolvedAt: (string) | (null);
};
export type UsersCurrentGetOutput = {
    id: ApiUserId;
    email: string;
    firstName: string;
    lastName: string;
    role: ("owner") | ("admin") | ("sales") | ("billing");
    status: ("pending") | ("active") | ("removed") | ("disabled");
    timezone: (string) | (null);
    lastActiveAt: (string) | (null);
    accessKind: (("member") | ("collaborator")) | (null);
    partner: ({
        partnerAccountId: string;
        name: (string) | (null);
    }) | (null);
    createdAt: string;
    updatedAt: string;
    capabilities: {
        canManageAccount: boolean;
        canManageAccountSettings: boolean;
        canManageBilling: boolean;
        canManageCallingSettings: boolean;
        canManageIntegrations: boolean;
        canManageTeam: boolean;
    };
};
export type UsersInvitesCreateOutputUser = {
    id: ApiUserId;
    email: string;
    firstName: string;
    lastName: string;
    role: ("owner") | ("admin") | ("sales") | ("billing");
    status: ("pending") | ("active") | ("removed") | ("disabled");
    timezone: (string) | (null);
    lastActiveAt: (string) | (null);
    accessKind: (("member") | ("collaborator")) | (null);
    partner: ({
        partnerAccountId: string;
        name: (string) | (null);
    }) | (null);
    createdAt: string;
    updatedAt: string;
};
export type VideosCaptionsGetOutputTracks = {
    id: string;
    hostedVideoId: string;
    language: string;
    label: string;
    source: ("auto") | ("manual");
    status: ("processing") | ("ready") | ("errored");
    vttUrl: (string) | (null);
    transcriptUrl: (string) | (null);
    cues: (Array<{
        start: number;
        end: number;
        text: string;
    }>) | (null);
    fullText: (string) | (null);
    errorMessage: (string) | (null);
    createdAt: string;
    updatedAt: string;
};
export type VideosDeleteOutput = {
    id: string;
    storageObjectId: (string) | (null);
    title: (string) | (null);
    provider: ("mux") | ("r2_hls");
    status: ("processing") | ("ready") | ("errored") | ("deleted");
    durationSeconds: (number) | (null);
    playable: boolean;
    errorMessage: (string) | (null);
    accessMode: ("signed") | ("public");
    publicKey: (string) | (null);
    manifestRevision: number;
    playerConfig: (VideosDeleteOutputPlayerConfig) | (null);
    chapters: (Array<{
        title: string;
        startSeconds: number;
    }>) | (null);
    posterSeconds: (number) | (null);
    previewStartSeconds: (number) | (null);
    customPosterStorageObjectId: (string) | (null);
    posterUrl: (string) | (null);
    mediaBytes: (number) | (null);
    aspectRatio: (string) | (null);
    allowedOrigins: (Array<string>) | (null);
    createdAt: string;
    readyAt: (string) | (null);
    deletedAt: (string) | (null);
};
export type VideosDeleteOutputPlayerConfig = {
    accentColor: (string) | (null);
    playButtonStyle: (("circle") | ("rounded") | ("minimal")) | (null);
    posterMode: (("static") | ("animated") | ("hero")) | (null);
    heroUnmuteMode: (boolean) | (null);
    autoplay: (boolean) | (null);
    loop: (boolean) | (null);
    muted: (boolean) | (null);
    controls: (boolean) | (null);
    controlToggles: ({
        play: (boolean) | (null);
        volume: (boolean) | (null);
        speed: (boolean) | (null);
        quality: (boolean) | (null);
        captions: (boolean) | (null);
        chapters: (boolean) | (null);
        pip: (boolean) | (null);
        fullscreen: (boolean) | (null);
    }) | (null);
    showTitle: (boolean) | (null);
    showChapters: (boolean) | (null);
    showTranscript: (boolean) | (null);
    allowDownload: (boolean) | (null);
    endCta: ({
        label: string;
        url: string;
        atSeconds: (number) | (null);
        openInNewTab: (boolean) | (null);
        ctaId: (string) | (null);
    }) | (null);
};
export type VideosImportsCreateInputControlToggles = {
    play?: (boolean) | (null) | undefined;
    volume?: (boolean) | (null) | undefined;
    speed?: (boolean) | (null) | undefined;
    quality?: (boolean) | (null) | undefined;
    captions?: (boolean) | (null) | undefined;
    chapters?: (boolean) | (null) | undefined;
    pip?: (boolean) | (null) | undefined;
    fullscreen?: (boolean) | (null) | undefined;
};
export type VideosImportsCreateInputPlayerConfig = {
    accentColor?: (string) | (null) | undefined;
    playButtonStyle?: (("circle") | ("rounded") | ("minimal")) | (null) | undefined;
    posterMode?: (("static") | ("animated") | ("hero")) | (null) | undefined;
    heroUnmuteMode?: (boolean) | (null) | undefined;
    autoplay?: (boolean) | (null) | undefined;
    loop?: (boolean) | (null) | undefined;
    muted?: (boolean) | (null) | undefined;
    controls?: (boolean) | (null) | undefined;
    controlToggles?: (VideosImportsCreateInputControlToggles) | (null) | undefined;
    showTitle?: (boolean) | (null) | undefined;
    showChapters?: (boolean) | (null) | undefined;
    showTranscript?: (boolean) | (null) | undefined;
    allowDownload?: (boolean) | (null) | undefined;
    endCta?: ({
        label: string;
        url: string;
        atSeconds?: (number) | (null) | undefined;
        openInNewTab?: (boolean) | (null) | undefined;
        ctaId?: (string) | (null) | undefined;
    }) | (null) | undefined;
};
export type VideosSharesCreateOutput = {
    id: string;
    hostedVideoId: string;
    clientId: (ApiClientId) | (null);
    emailCampaignId: (string) | (null);
    salesCadenceId: (string) | (null);
    meetingTypeId: (string) | (null);
    personalMessage: (string) | (null);
    headline: (string) | (null);
    mergeFields: (Record<string, string>) | (null);
    actionLink: ({
        label: string;
        url: string;
    }) | (null);
    showSender: boolean;
    notifyOnEngagement: boolean;
    pitch: (EmailCampaignsCreateOutputPitch) | (null);
    status: ("active") | ("revoked");
    createdAt: string;
    updatedAt: string;
    revokedAt: (string) | (null);
    views: VideosSharesCreateOutputViews;
    token: string;
    path: string;
};
export type VideosSharesCreateOutputViews = {
    firstOpenedAt: (string) | (null);
    lastOpenedAt: (string) | (null);
    openCount: number;
    firstPlayedAt: (string) | (null);
    playCount: number;
    maxWatchedPercent: number;
    reached25At: (string) | (null);
    reached50At: (string) | (null);
    reached75At: (string) | (null);
    reached100At: (string) | (null);
    bookedAt: (string) | (null);
    bookingId: (string) | (null);
};
export type VideosSharesGetOutput = {
    id: string;
    hostedVideoId: string;
    clientId: (ApiClientId) | (null);
    emailCampaignId: (string) | (null);
    salesCadenceId: (string) | (null);
    meetingTypeId: (string) | (null);
    personalMessage: (string) | (null);
    headline: (string) | (null);
    mergeFields: (Record<string, string>) | (null);
    actionLink: ({
        label: string;
        url: string;
    }) | (null);
    showSender: boolean;
    notifyOnEngagement: boolean;
    pitch: (EmailCampaignsCreateOutputPitch) | (null);
    status: ("active") | ("revoked");
    createdAt: string;
    updatedAt: string;
    revokedAt: (string) | (null);
    views: VideosSharesCreateOutputViews;
};
export type VideosSharesListInput = {
    include?: Array<("clientId") | ("emailCampaignId") | ("salesCadenceId") | ("meetingTypeId") | ("personalMessage") | ("headline") | ("mergeFields") | ("actionLink") | ("pitch") | ("revokedAt") | ("views") | ("watchAnalytics")> | undefined;
    hostedVideoId?: string | undefined;
    clientId?: ApiClientId | undefined;
    emailCampaignId?: string | undefined;
    salesCadenceId?: string | undefined;
    standalone?: boolean | undefined;
    status?: ("active") | ("revoked") | undefined;
    limit?: number | undefined;
    cursor?: string | undefined;
};
export type WebhooksDeliveriesGetOutput = {
    id: string;
    endpointId: string;
    eventId: string;
    attempt: number;
    status: ("queued") | ("retrying") | ("delivered") | ("failed") | ("exhausted");
    httpStatus: (number) | (null);
    durationMs: (number) | (null);
    requestExcerpt: (string) | (null);
    responseExcerpt: (string) | (null);
    error: (string) | (null);
    nextAttemptAt: string;
    leaseExpiresAt: (string) | (null);
    completedAt: (string) | (null);
    createdAt: string;
    updatedAt: string;
    capabilities: {
        canManage: boolean;
        canCreate: boolean;
        canEnable: boolean;
        canRedeliver: boolean;
    };
};
export type WebhooksEndpointsCreateOutput = {
    id: string;
    name: string;
    url: string;
    subscriptions: Array<{
        type: string;
        version: number;
    }>;
    status: ("active") | ("disabled") | ("auto_disabled");
    failureStreak: number;
    lastSuccessAt: (string) | (null);
    lastFailureAt: (string) | (null);
    disabledReason: (string) | (null);
    createdAt: string;
    updatedAt: string;
    capabilities: {
        canManage: boolean;
        canCreate: boolean;
        canEnable: boolean;
        canRedeliver: boolean;
    };
    secret: string;
};
export type WebhooksEndpointsEnabledUpdateOutput = {
    id: string;
    name: string;
    url: string;
    subscriptions: Array<{
        type: string;
        version: number;
    }>;
    status: ("active") | ("disabled") | ("auto_disabled");
    failureStreak: number;
    lastSuccessAt: (string) | (null);
    lastFailureAt: (string) | (null);
    disabledReason: (string) | (null);
    createdAt: string;
    updatedAt: string;
    capabilities: {
        canManage: boolean;
        canCreate: boolean;
        canEnable: boolean;
        canRedeliver: boolean;
    };
};
