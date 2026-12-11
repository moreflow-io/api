import type { ApiJsonValue, ApiClientId, OperationInvoker, PublicApiOperationMetadata, RequestOptions } from '../client-core.js';
import type { ApiOperationError, ResearchLeadsCandidatesListOutputContact, ResearchLeadsCrawlsCreateOutput, ResearchLeadsDiscoveriesCreateInput, ResearchLeadsDiscoveriesCreateOutput, ResearchLeadsPlaybooksCreateInputCrawlConfig, ResearchLeadsPlaybooksCreateInputImportConfig, ResearchLeadsPlaybooksCreateInputScoringCriteria, ResearchLeadsPlaybooksCreateOutput, ResearchLeadsPlaybooksCreateOutputCrawlConfig, ResearchLeadsPlaybooksCreateOutputDiscoveryConfig, ResearchLeadsPlaybooksCreateOutputImportConfig, ResearchLeadsPlaybooksCreateOutputScoringCriteria } from '../shared-types.generated.js';
export type ResearchContractMap = {
    "research.leads.attribution.get": {
        input: {
            startAt?: string | undefined;
            endAt?: string | undefined;
            playbookId?: string | undefined;
            minimumScore?: number | undefined;
        };
        output: {
            id: "attribution";
            startAt: string;
            endAt: string;
            minimumScore: number;
            currency: "EUR";
            totals: {
                discovered: number;
                crawled: number;
                scoredAboveThreshold: number;
                imported: number;
                enrolled: number;
                replied: number;
                meetingBooked: number;
                dealsCreated: number;
                contractsSigned: number;
                paidCustomers: number;
                collectedRevenueCents: number;
                currency: "EUR";
                replyRate: (number) | (null);
                bookingRate: (number) | (null);
                closeRate: (number) | (null);
            };
            byPlaybook: Array<{
                playbookId: string;
                name: (string) | (null);
                discovered: number;
                crawled: number;
                scoredAboveThreshold: number;
                imported: number;
                enrolled: number;
                replied: number;
                meetingBooked: number;
                dealsCreated: number;
                contractsSigned: number;
                paidCustomers: number;
                collectedRevenueCents: number;
                currency: "EUR";
                replyRate: (number) | (null);
                bookingRate: (number) | (null);
                closeRate: (number) | (null);
            }>;
            byDiscovery: Array<{
                discoveryId: string;
                playbookId: (string) | (null);
                queries: Array<string>;
                discovered: number;
                crawled: number;
                scoredAboveThreshold: number;
                imported: number;
                enrolled: number;
                replied: number;
                meetingBooked: number;
                dealsCreated: number;
                contractsSigned: number;
                paidCustomers: number;
                collectedRevenueCents: number;
                currency: "EUR";
                replyRate: (number) | (null);
                bookingRate: (number) | (null);
                closeRate: (number) | (null);
            }>;
            bySignal: Array<{
                kind: ("technology") | ("tracking_technology") | ("commercial_signal");
                slug: string;
                discovered: number;
                crawled: number;
                scoredAboveThreshold: number;
                imported: number;
                enrolled: number;
                replied: number;
                meetingBooked: number;
                dealsCreated: number;
                contractsSigned: number;
                paidCustomers: number;
                collectedRevenueCents: number;
                currency: "EUR";
                replyRate: (number) | (null);
                bookingRate: (number) | (null);
                closeRate: (number) | (null);
            }>;
            truncated: boolean;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR")>;
    };
    "research.leads.candidateImports.create": {
        input: {
            jobId: string;
            candidateIds?: Array<string> | undefined;
            minimumScore?: number | undefined;
            suppressAntiSpamClause?: boolean | undefined;
            persistAntiSpamSuppressions?: boolean | undefined;
            tags?: Array<string> | undefined;
            requireDeliverableEmail?: boolean | undefined;
            tagDetectedTechnologies?: boolean | undefined;
            customFieldMappings?: Array<{
                signal: ("outreach_hook") | ("detected_pain_point") | ("suggested_subject_line") | ("detected_technologies") | ("legal_notice_owner") | ("legal_notice_phone") | ("source_url");
                fieldId: string;
            }> | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            jobId: string;
            created: number;
            duplicates: number;
            suppressed: number;
            ineligible: number;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_EMAILS_UNCHECKED")>;
    };
    "research.leads.candidates.list": {
        input: {
            jobId?: string | undefined;
            discoveryId?: string | undefined;
            limit?: number | undefined;
            cursor?: string | undefined;
            technologies?: Array<string> | undefined;
            excludeAntiSpamClause?: boolean | undefined;
            minimumScore?: number | undefined;
            importStatus?: ("created") | ("duplicate") | ("suppressed") | ("ineligible") | ("unimported") | undefined;
            emailCheck?: ("deliverable") | ("undeliverable_domain") | ("disposable") | ("role_address") | ("no_email") | ("unknown") | ("unchecked") | undefined;
            commercialSignals?: Array<("booking_widget") | ("checkout") | ("careers_page") | ("lead_magnet")> | undefined;
            adPixelDetected?: boolean | undefined;
        };
        output: {
            items: Array<{
                id: string;
                companyName: string;
                website: (string) | (null);
                industry: (string) | (null);
                country: (string) | (null);
                employeeCount: (number) | (null);
                contact: (ResearchLeadsCandidatesListOutputContact) | (null);
                contacts: Array<ResearchLeadsCandidatesListOutputContact>;
                socialUrls: ({
                    linkedin: (string) | (null);
                    instagram: (string) | (null);
                    facebook: (string) | (null);
                    x: (string) | (null);
                    youtube: (string) | (null);
                    tiktok: (string) | (null);
                }) | (null);
                technologies: Array<{
                    slug: string;
                    category: ("booking") | ("checkout") | ("crm") | ("cms") | ("courses") | ("forms") | ("other");
                    evidenceUrl: string;
                }>;
                trackingTechnologies: Array<{
                    slug: string;
                    category: ("ads") | ("analytics");
                    evidenceUrl: string;
                }>;
                legalNotice: ({
                    url: (string) | (null);
                    ownerName: (string) | (null);
                    companyLegalName: (string) | (null);
                    phone: (string) | (null);
                    email: (string) | (null);
                    antiSpamClauseDetected: boolean;
                    antiSpamEvidence: (string) | (null);
                }) | (null);
                commercialSignals: ({
                    signals: Array<{
                        signal: ("booking_widget") | ("checkout") | ("careers_page") | ("lead_magnet");
                        evidenceUrl: string;
                    }>;
                    socialProfiles: Array<{
                        network: ("facebook") | ("instagram") | ("linkedin") | ("youtube") | ("tiktok") | ("x") | ("xing") | ("pinterest");
                        url: string;
                    }>;
                }) | (null);
                provenance: {
                    sourceUrls: Array<string>;
                    evidence: string;
                    collectedAt: string;
                    legalBasis: "legitimate_interest_b2b";
                };
                enrichment: ({
                    provider: ("apify") | ("bright_data");
                    providerRecordId: (string) | (null);
                    enrichedAt: string;
                }) | (null);
                icpScore: (number) | (null);
                importResult: ({
                    status: ("created") | ("duplicate") | ("suppressed") | ("ineligible");
                    clientId: (ApiClientId) | (null);
                    matchedOn: (("email") | ("phone")) | (null);
                    reason: (string) | (null);
                    evidence: (string) | (null);
                    recordedAt: string;
                }) | (null);
                contactImports: Array<{
                    status: ("created") | ("duplicate") | ("suppressed") | ("ineligible");
                    clientId: (ApiClientId) | (null);
                    matchedOn: (("email") | ("phone")) | (null);
                    reason: (string) | (null);
                    evidence: (string) | (null);
                    recordedAt: string;
                    contactKey: string;
                }>;
                emailCheck: ({
                    result: ("deliverable") | ("undeliverable_domain") | ("disposable") | ("role_address") | ("no_email") | ("unknown");
                    method: "dns";
                    email: (string) | (null);
                    checkedAt: string;
                }) | (null);
                personalization: ({
                    outreachHook: string;
                    detectedPainPoint: string;
                    suggestedSubjectLine: string;
                    language: ("de") | ("en");
                    source: ("ai") | ("edited");
                    evidence: Array<string>;
                    generatedAt: string;
                    updatedAt: string;
                }) | (null);
                jobId: (string) | (null);
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_DISCOVERY_NOT_FOUND") | ("INVALID_CURSOR")>;
    };
    "research.leads.crawls.create": {
        input: {
            rootUrl: string;
            allowedDomains?: Array<string> | undefined;
            maxDepth?: number | undefined;
            maxPages?: number | undefined;
            customTechMatchers?: Array<{
                slug: string;
                category?: ("booking") | ("checkout") | ("crm") | ("cms") | ("courses") | ("forms") | ("ads") | ("analytics") | ("other") | undefined;
                hostPatterns?: Array<string> | undefined;
                urlPatterns?: Array<string> | undefined;
                generatorPatterns?: Array<string> | undefined;
            }> | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: ResearchLeadsCrawlsCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_URL_INVALID") | ("LEAD_CRAWL_DOMAIN_INVALID") | ("LEAD_CRAWL_CONFLICT") | ("LEAD_CRAWL_FAILED")>;
    };
    "research.leads.discoveries.create": {
        input: ResearchLeadsDiscoveriesCreateInput & {
            confirm?: true | undefined;
        };
        output: ResearchLeadsDiscoveriesCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEB_SEARCH_PROVIDER_NOT_CONFIGURED") | ("WEB_SEARCH_PROVIDER_ERROR")>;
    };
    "research.leads.discoveries.get": {
        input: {
            discoveryId: string;
        };
        output: ResearchLeadsDiscoveriesCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_DISCOVERY_NOT_FOUND")>;
    };
    "research.leads.discoveries.list": {
        input: {
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<{
                queries: Array<string>;
                maxResultsPerQuery: number;
                country: (string) | (null);
                source: ("web_search") | ("google_places") | ("url_list");
                regionCode: (string) | (null);
                locationBias: ({
                    latitude: number;
                    longitude: number;
                    radiusMeters: number;
                }) | (null);
                id: string;
                status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled");
                createdAt: string;
                jobCount: number;
                domainCount: number;
                playbookId: (string) | (null);
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "research.leads.discoveryCrawls.create": {
        input: {
            discoveryId: string;
            domains: Array<string>;
            allowedDomains?: Array<string> | undefined;
            maxDepth?: number | undefined;
            maxPages?: number | undefined;
            customTechMatchers?: Array<{
                slug: string;
                category?: ("booking") | ("checkout") | ("crm") | ("cms") | ("courses") | ("forms") | ("ads") | ("analytics") | ("other") | undefined;
                hostPatterns?: Array<string> | undefined;
                urlPatterns?: Array<string> | undefined;
                generatorPatterns?: Array<string> | undefined;
            }> | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            discoveryId: string;
            status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled");
            jobs: Array<ResearchLeadsCrawlsCreateOutput>;
            failures: Array<{
                domain: string;
                code: string;
                message: string;
            }>;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_DISCOVERY_NOT_FOUND") | ("LEAD_DISCOVERY_DOMAINS_INVALID") | ("LEAD_CRAWL_URL_INVALID") | ("LEAD_CRAWL_DOMAIN_INVALID") | ("LEAD_CRAWL_CONFLICT") | ("LEAD_CRAWL_FAILED")>;
    };
    "research.leads.emailChecks.create": {
        input: {
            jobId: string;
            candidateIds?: Array<string> | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            jobId: string;
            checked: number;
            results: Array<{
                result: ("deliverable") | ("undeliverable_domain") | ("disposable") | ("role_address") | ("no_email") | ("unknown");
                count: number;
            }>;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_CANDIDATES_NOT_FOUND") | ("LEAD_CRAWL_CONFLICT")>;
    };
    "research.leads.enrichments.create": {
        input: {
            jobId: string;
            candidateIds?: Array<string> | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: ResearchLeadsCrawlsCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_CANDIDATES_NOT_FOUND") | ("LEAD_CRAWL_CONFLICT") | ("LEAD_ENRICHMENT_PROVIDER_NOT_CONFIGURED") | ("LEAD_ENRICHMENT_FAILED")>;
    };
    "research.leads.extractions.create": {
        input: {
            jobId: string;
        } & {
            confirm?: true | undefined;
        };
        output: ResearchLeadsCrawlsCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_CRAWL_NOT_READY") | ("LEAD_CRAWL_EMPTY") | ("LEAD_CRAWL_CONFLICT") | ("LEAD_EXTRACTION_FAILED")>;
    };
    "research.leads.jobs.list": {
        input: {
            status?: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled") | undefined;
            discoveryId?: string | undefined;
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<{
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
                rootUrl: string;
                pageCount: number;
                candidateCount: number;
                skippedUrlCount: number;
                playbookId: (string) | (null);
                discoveryId: (string) | (null);
                stepCounts: {
                    candidates: number;
                    extracted: number;
                    enriched: number;
                    scored: number;
                    emailChecked: number;
                    imported: number;
                    enrolled: (number) | (null);
                };
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "research.leads.personalizations.create": {
        input: {
            jobId: string;
            candidateIds?: Array<string> | undefined;
            offerContext: {
                offer: string;
                targetAngle?: string | undefined;
                language: ("de") | ("en");
                tone?: ("friendly") | ("professional") | ("direct") | undefined;
            };
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            jobId: string;
            personalized: number;
            skipped: number;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_CANDIDATES_NOT_FOUND") | ("LEAD_CRAWL_CONFLICT") | ("LEAD_PERSONALIZATION_FAILED")>;
    };
    "research.leads.personalizations.update": {
        input: {
            jobId: string;
            candidateId: string;
            outreachHook?: string | undefined;
            detectedPainPoint?: string | undefined;
            suggestedSubjectLine?: string | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            companyName: string;
            website: (string) | (null);
            industry: (string) | (null);
            country: (string) | (null);
            employeeCount: (number) | (null);
            contact: (ResearchLeadsCandidatesListOutputContact) | (null);
            contacts: Array<ResearchLeadsCandidatesListOutputContact>;
            socialUrls: ({
                linkedin: (string) | (null);
                instagram: (string) | (null);
                facebook: (string) | (null);
                x: (string) | (null);
                youtube: (string) | (null);
                tiktok: (string) | (null);
            }) | (null);
            technologies: Array<{
                slug: string;
                category: ("booking") | ("checkout") | ("crm") | ("cms") | ("courses") | ("forms") | ("other");
                evidenceUrl: string;
            }>;
            trackingTechnologies: Array<{
                slug: string;
                category: ("ads") | ("analytics");
                evidenceUrl: string;
            }>;
            legalNotice: ({
                url: (string) | (null);
                ownerName: (string) | (null);
                companyLegalName: (string) | (null);
                phone: (string) | (null);
                email: (string) | (null);
                antiSpamClauseDetected: boolean;
                antiSpamEvidence: (string) | (null);
            }) | (null);
            commercialSignals: ({
                signals: Array<{
                    signal: ("booking_widget") | ("checkout") | ("careers_page") | ("lead_magnet");
                    evidenceUrl: string;
                }>;
                socialProfiles: Array<{
                    network: ("facebook") | ("instagram") | ("linkedin") | ("youtube") | ("tiktok") | ("x") | ("xing") | ("pinterest");
                    url: string;
                }>;
            }) | (null);
            provenance: {
                sourceUrls: Array<string>;
                evidence: string;
                collectedAt: string;
                legalBasis: "legitimate_interest_b2b";
            };
            enrichment: ({
                provider: ("apify") | ("bright_data");
                providerRecordId: (string) | (null);
                enrichedAt: string;
            }) | (null);
            icpScore: (number) | (null);
            importResult: ({
                status: ("created") | ("duplicate") | ("suppressed") | ("ineligible");
                clientId: (ApiClientId) | (null);
                matchedOn: (("email") | ("phone")) | (null);
                reason: (string) | (null);
                evidence: (string) | (null);
                recordedAt: string;
            }) | (null);
            contactImports: Array<{
                status: ("created") | ("duplicate") | ("suppressed") | ("ineligible");
                clientId: (ApiClientId) | (null);
                matchedOn: (("email") | ("phone")) | (null);
                reason: (string) | (null);
                evidence: (string) | (null);
                recordedAt: string;
                contactKey: string;
            }>;
            emailCheck: ({
                result: ("deliverable") | ("undeliverable_domain") | ("disposable") | ("role_address") | ("no_email") | ("unknown");
                method: "dns";
                email: (string) | (null);
                checkedAt: string;
            }) | (null);
            personalization: ({
                outreachHook: string;
                detectedPainPoint: string;
                suggestedSubjectLine: string;
                language: ("de") | ("en");
                source: ("ai") | ("edited");
                evidence: Array<string>;
                generatedAt: string;
                updatedAt: string;
            }) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_CANDIDATES_NOT_FOUND") | ("LEAD_PERSONALIZATION_NOT_FOUND") | ("LEAD_CRAWL_CONFLICT")>;
    };
    "research.leads.playbooks.create": {
        input: {
            name: string;
            description?: string | undefined;
            templateKey?: string | undefined;
            discoveryConfig?: ResearchLeadsDiscoveriesCreateInput | undefined;
            crawlConfig?: ResearchLeadsPlaybooksCreateInputCrawlConfig | undefined;
            scoringCriteria?: ResearchLeadsPlaybooksCreateInputScoringCriteria | undefined;
            personalizationConfig?: ({
                offer: string;
                targetAngle?: string | undefined;
                language: ("de") | ("en");
                tone?: ("friendly") | ("professional") | ("direct") | undefined;
            }) | (null) | undefined;
            importConfig?: ResearchLeadsPlaybooksCreateInputImportConfig | undefined;
            defaultCadenceId?: (string) | (null) | undefined;
            schedule?: {
                enabled: boolean;
                frequency?: ("weekly") | ("biweekly") | undefined;
                maxNewDomainsPerRun?: number | undefined;
                minimumReviewScore?: number | undefined;
                nextRunAt?: string | undefined;
            } | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: ResearchLeadsPlaybooksCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_PLAYBOOK_TEMPLATE_NOT_FOUND") | ("LEAD_PLAYBOOK_NAME_TAKEN") | ("LEAD_PLAYBOOK_CADENCE_NOT_FOUND")>;
    };
    "research.leads.playbooks.delete": {
        input: {
            playbookId: string;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            deleted: true;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_PLAYBOOK_NOT_FOUND")>;
    };
    "research.leads.playbooks.get": {
        input: {
            playbookId: string;
        };
        output: ResearchLeadsPlaybooksCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_PLAYBOOK_NOT_FOUND")>;
    };
    "research.leads.playbooks.list": {
        input: {
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<ResearchLeadsPlaybooksCreateOutput>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "research.leads.playbooks.run": {
        input: {
            playbookId: string;
            maxCrawlDomains?: number | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            playbookId: string;
            discoveryId: string;
            status: ("queued") | ("running") | ("succeeded") | ("failed") | ("cancelled");
            domainCount: number;
            newDomainCount: number;
            jobs: Array<ResearchLeadsCrawlsCreateOutput>;
            failures: Array<{
                domain: string;
                code: string;
                message: string;
            }>;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_PLAYBOOK_NOT_FOUND") | ("WEB_SEARCH_PROVIDER_NOT_CONFIGURED") | ("WEB_SEARCH_PROVIDER_ERROR") | ("LEAD_CRAWL_URL_INVALID") | ("LEAD_CRAWL_DOMAIN_INVALID") | ("LEAD_CRAWL_CONFLICT") | ("LEAD_CRAWL_FAILED")>;
    };
    "research.leads.playbooks.update": {
        input: {
            playbookId: string;
            name?: string | undefined;
            description?: (string) | (null) | undefined;
            discoveryConfig?: ResearchLeadsDiscoveriesCreateInput | undefined;
            crawlConfig?: ResearchLeadsPlaybooksCreateInputCrawlConfig | undefined;
            scoringCriteria?: ResearchLeadsPlaybooksCreateInputScoringCriteria | undefined;
            personalizationConfig?: ({
                offer: string;
                targetAngle?: string | undefined;
                language: ("de") | ("en");
                tone?: ("friendly") | ("professional") | ("direct") | undefined;
            }) | (null) | undefined;
            importConfig?: ResearchLeadsPlaybooksCreateInputImportConfig | undefined;
            defaultCadenceId?: (string) | (null) | undefined;
            schedule?: {
                enabled: boolean;
                frequency?: ("weekly") | ("biweekly") | undefined;
                maxNewDomainsPerRun?: number | undefined;
                minimumReviewScore?: number | undefined;
                nextRunAt?: string | undefined;
            } | undefined;
        } & {
            confirm?: true | undefined;
        };
        output: ResearchLeadsPlaybooksCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_PLAYBOOK_NOT_FOUND") | ("LEAD_PLAYBOOK_NAME_TAKEN") | ("LEAD_PLAYBOOK_CADENCE_NOT_FOUND")>;
    };
    "research.leads.playbookTemplates.list": {
        input: {
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<{
                key: string;
                name: string;
                description: string;
                vertical: string;
                discoveryConfig: ResearchLeadsPlaybooksCreateOutputDiscoveryConfig;
                crawlConfig: ResearchLeadsPlaybooksCreateOutputCrawlConfig;
                scoringCriteria: ResearchLeadsPlaybooksCreateOutputScoringCriteria;
                personalizationConfig: ({
                    offer: string;
                    targetAngle: (string) | (null);
                    language: ("de") | ("en");
                    tone: ("friendly") | ("professional") | ("direct");
                }) | (null);
                importConfig: ResearchLeadsPlaybooksCreateOutputImportConfig;
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "research.leads.reviewQueue.list": {
        input: {
            playbookId?: string | undefined;
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<{
                id: string;
                playbookId: string;
                playbookName: string;
                discoveryId: (string) | (null);
                scheduledFor: string;
                completedAt: (string) | (null);
                minimumReviewScore: number;
                reviewReadyCount: number;
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "research.leads.reviewQueue.update": {
        input: {
            runId: string;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            status: "reviewed";
            reviewedAt: string;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_RADAR_RUN_NOT_FOUND")>;
    };
    "research.leads.scores.create": {
        input: {
            jobId: string;
            criteria: ResearchLeadsPlaybooksCreateInputScoringCriteria;
        } & {
            confirm?: true | undefined;
        };
        output: ResearchLeadsCrawlsCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND") | ("LEAD_CRAWL_CONFLICT")>;
    };
    "research.leads.status.get": {
        input: {
            jobId: string;
        };
        output: ResearchLeadsCrawlsCreateOutput;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_CRAWL_NOT_FOUND")>;
    };
    "research.leads.suppressions.delete": {
        input: {
            id: string;
        } & {
            confirm?: true | undefined;
        };
        output: Record<string, never>;
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("NOT_FOUND")>;
    };
    "research.leads.suppressions.list": {
        input: {
            type?: ("email") | ("domain") | undefined;
            limit?: number | undefined;
            cursor?: string | undefined;
        };
        output: {
            items: Array<{
                id: string;
                type: ("email") | ("domain");
                value: string;
                reason: (string) | (null);
                createdAt: string;
                updatedAt: string;
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("INVALID_CURSOR")>;
    };
    "research.leads.suppressions.update": {
        input: {
            email?: string | undefined;
            domain?: string | undefined;
            reason: string;
        } & {
            confirm?: true | undefined;
        };
        output: {
            id: string;
            type: ("email") | ("domain");
            value: string;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("CONFIRMATION_REQUIRED") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("INVALID_STATE") | ("IDEMPOTENCY_KEY_REQUIRED") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("LEAD_SUPPRESSION_INVALID")>;
    };
    "research.web.pages.get": {
        input: {
            url: string;
            maximumCharacters?: number | undefined;
        };
        output: {
            id: string;
            url: string;
            finalUrl: string;
            title: (string) | (null);
            text: string;
            contentType: string;
            truncated: boolean;
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEB_FETCH_URL_REJECTED") | ("WEB_FETCH_UNSUPPORTED_CONTENT_TYPE") | ("WEB_FETCH_FAILED")>;
    };
    "research.web.searchResults.list": {
        input: {
            query: string;
            maxResults?: number | undefined;
            limit?: number | undefined;
            cursor?: string | undefined;
            searchDepth?: ("basic") | ("advanced") | undefined;
            country?: string | undefined;
            includeAnswer?: boolean | undefined;
        };
        output: {
            items: Array<{
                title: string;
                url: string;
                snippet: string;
                publishedAt: (string) | (null);
                score: (number) | (null);
            }>;
            nextCursor: (string) | (null);
        };
        error: ApiOperationError<("AUTH_ERROR") | ("FORBIDDEN") | ("VALIDATION_ERROR") | ("NOT_FOUND") | ("RATE_LIMIT") | ("IDEMPOTENCY_CONFLICT") | ("IDEMPOTENCY_IN_PROGRESS") | ("UPGRADE_REQUIRED") | ("SUBSCRIPTION_INACTIVE") | ("MOBILE_APP_UPDATE_REQUIRED") | ("WORKSPACE_NOT_PROVISIONED") | ("INTERNAL_ERROR") | ("WEB_SEARCH_PROVIDER_NOT_CONFIGURED") | ("WEB_SEARCH_PROVIDER_ERROR") | ("INVALID_CURSOR")>;
    };
};
export type ResearchOperationId = keyof ResearchContractMap;
export declare const researchOperationIds: readonly ["research.leads.attribution.get", "research.leads.candidateImports.create", "research.leads.candidates.list", "research.leads.crawls.create", "research.leads.discoveries.create", "research.leads.discoveries.get", "research.leads.discoveries.list", "research.leads.discoveryCrawls.create", "research.leads.emailChecks.create", "research.leads.enrichments.create", "research.leads.extractions.create", "research.leads.jobs.list", "research.leads.personalizations.create", "research.leads.personalizations.update", "research.leads.playbooks.create", "research.leads.playbooks.delete", "research.leads.playbooks.get", "research.leads.playbooks.list", "research.leads.playbooks.run", "research.leads.playbooks.update", "research.leads.playbookTemplates.list", "research.leads.reviewQueue.list", "research.leads.reviewQueue.update", "research.leads.scores.create", "research.leads.status.get", "research.leads.suppressions.delete", "research.leads.suppressions.list", "research.leads.suppressions.update", "research.web.pages.get", "research.web.searchResults.list"];
export declare const researchOperationMetadata: Readonly<Record<ResearchOperationId, PublicApiOperationMetadata>>;
/** `client.research` and `createResearchClient()`: methods named without the `research` prefix. */
export interface ResearchModuleClient {
    /**
     * Get research leads attribution.
     *
     * Read-only; requires account membership. Aggregates the account's lead-sourcing funnel over a
     * date range (discoveries and crawl jobs created in [startAt, endAt)): discovered, crawled,
     * scoredAboveThreshold (ICP score at or above minimumScore), imported, enrolled (imported clients
     * with a Sales Cadence enrollment), replied (an enrollment exited on replied, call_answered or
     * meeting_booked), meetingBooked, plus replyRate and bookingRate over enrolled; then for every
     * imported client, enrolled or not: dealsCreated (a deal that is not deleted), contractsSigned (a
     * signed contract), paidCustomers (a succeeded payment), collectedRevenueCents (succeeded payments
     * in the reporting currency, gross minus refunds) and closeRate (contractsSigned / imported).
     * Counts are clients, each counted once per group. Returns totals and groups by playbook, by
     * discovery and by detected signal (site technology, tracking technology / ad pixel, commercial
     * signal), best performers first. Imported candidates join their CRM client, its enrollments,
     * deals, contracts and payments by the stored client id, never by tags. Reads at most 1000 jobs
     * and discoveries (truncated says when more existed). Drill into a discovery with
     * research.leads.discoveries.get and a playbook with research.leads.playbooks.get.
     *
     * Operation `research.leads.attribution.get` (query, beta, contract v3).
     *
     * @example Last 90 days
     * ```ts
     * await moreflow.research.leadsAttributionGet({
     *   startAt: "2026-09-02T00:00:00.000Z",
     *   endAt: "2026-12-01T00:00:00.000Z"
     * });
     * ```
     *
     * @example One playbook in November
     * ```ts
     * await moreflow.research.leadsAttributionGet({
     *   playbookId: "3b8f1d2e-6a4c-4e9b-9d7a-2c5e8f1b0a64",
     *   startAt: "2026-11-01T00:00:00.000Z",
     *   endAt: "2026-12-01T00:00:00.000Z"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsAttributionGet(input?: ResearchContractMap["research.leads.attribution.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.attribution.get"]['output']>;
    /**
     * Create research leads candidate import.
     *
     * Creates a CRM client (source website, with the lead-sourcing provenance, detected technologies
     * and legal notice) for each selected candidate (all, or candidateIds) that has a contact with a
     * work email or phone and an ICP score of at least minimumScore. Every additional contact of a
     * candidate (contacts beyond the primary contact) is imported as its own client of the same
     * company under the same rules, deduplicated by its own email or phone, with its outcome in the
     * candidate contactImports; counts include them. An additional address on the domain the candidate
     * email check found undeliverable, or a disposable one, is ineligible. Skips suppressed emails and
     * domains, and candidates matching an existing client by email or phone. By default
     * (suppressAntiSpamClause) a candidate whose legal notice objects to unsolicited advertising is
     * suppressed with reason impressum_anti_spam_clause and its evidence, and
     * (persistAntiSpamSuppressions) its domain and emails are added to the account suppressions so
     * later jobs skip them too. Optional tags, plus the detected technology slugs when
     * tagDetectedTechnologies is true, are recorded in the client attribution. With
     * requireDeliverableEmail (default true) every selected candidate with a work email needs a
     * current check from research.leads.emailChecks.create (else LEAD_EMAILS_UNCHECKED); an
     * undeliverable_domain or disposable result imports as ineligible with that reason, while role
     * addresses and unknown results stay importable. Optional customFieldMappings copy candidate
     * signals (outreach_hook, detected_pain_point and suggested_subject_line from
     * research.leads.personalizations.create, detected_technologies, legal_notice_owner,
     * legal_notice_phone, source_url) into active text or textarea client custom fields (else
     * VALIDATION_ERROR naming the fieldIds, before any client is created); signals a candidate lacks
     * are left empty, and Sales Cadence steps render the fields as {{fieldId}}. Returns counts of
     * created, duplicates, suppressed and ineligible; requires account membership. Score first with
     * research.leads.scores.create.
     *
     * Operation `research.leads.candidateImports.create` (mutation, beta, contract v4).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_EMAILS_UNCHECKED`: requireDeliverableEmail is true and selected candidates have a work
     *   email without a current email check. Recovery: `research.leads.emailChecks.create`.
     *
     * @example Import candidates scoring 60 or more
     * ```ts
     * await moreflow.research.leadsCandidateImportsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   minimumScore: 60
     * });
     * ```
     *
     * @example Import two chosen candidates
     * ```ts
     * await moreflow.research.leadsCandidateImportsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   candidateIds: [
     *     "a3f81c6d-2b9e-4d47-8e5a-1c0f7b3d9e62",
     *     "0e6b4d2a-8c1f-4a93-b7e5-3d9c1a6f8b04"
     *   ]
     * });
     * ```
     *
     * @example Import with segment tags and detected technologies
     * ```ts
     * await moreflow.research.leadsCandidateImportsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   minimumScore: 60,
     *   tags: [
     *     "spring-campaign"
     *   ],
     *   tagDetectedTechnologies: true
     * });
     * ```
     *
     * @example Import with personalization mapped to custom fields
     * ```ts
     * await moreflow.research.leadsCandidateImportsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   customFieldMappings: [
     *     {
     *       signal: "outreach_hook",
     *       fieldId: "outreach_hook"
     *     },
     *     {
     *       signal: "suggested_subject_line",
     *       fieldId: "subject_line"
     *     }
     *   ]
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsCandidateImportsCreate(input: ResearchContractMap["research.leads.candidateImports.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.candidateImports.create"]['output']>;
    /**
     * List research leads candidates.
     *
     * Returns extracted B2B lead candidates for a lead-sourcing job (jobId), or for every job a
     * search-query discovery started (discoveryId, from research.leads.discoveryCrawls.create), with
     * cursor pagination. Optional filters apply before pagination, so pages and nextCursor stay exact:
     * technologies keeps candidates with any of the given technology slugs (case-insensitive),
     * excludeAntiSpamClause drops candidates whose legal notice objects to unsolicited advertising,
     * minimumScore keeps candidates with an ICP score at or above it (unscored candidates are
     * dropped), importStatus keeps candidates with that import outcome (unimported means not imported
     * yet), and emailCheck keeps candidates with that research.leads.emailChecks.create result
     * (unchecked means not checked yet). Pass the same filters with each cursor. Fails with
     * LEAD_CRAWL_NOT_FOUND or LEAD_DISCOVERY_NOT_FOUND outside the account.
     *
     * Operation `research.leads.candidates.list` (query, beta, contract v5).
     * Cursor-paginated: `iterate("research.leads.candidates.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_DISCOVERY_NOT_FOUND`: The lead discovery was not found. Recovery:
     *   `operations.discovery.get`.
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.candidates.list`.
     *
     * @example List candidates of a job
     * ```ts
     * await moreflow.research.leadsCandidatesList({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   limit: 25
     * });
     * ```
     *
     * @example List unimported, compliant candidates using a booking tool
     * ```ts
     * await moreflow.research.leadsCandidatesList({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   limit: 25,
     *   technologies: [
     *     "calendly"
     *   ],
     *   excludeAntiSpamClause: true,
     *   minimumScore: 60,
     *   importStatus: "unimported"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsCandidatesList(input?: ResearchContractMap["research.leads.candidates.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.candidates.list"]['output']>;
    /**
     * Create research leads crawl.
     *
     * Fetches public HTTPS pages breadth-first from rootUrl, staying on its host plus up to 9
     * allowedDomains, honoring robots.txt, and capped at maxDepth (0 to 2, default 1) and maxPages (1
     * to 25, default 10); legal-notice (Impressum) and contact links are fetched first. Each page
     * records detected website technologies (a built-in catalog plus optional customTechMatchers) and
     * legal-notice anti-spam findings. Returns the jobId with status (completed or failed) and page,
     * candidate and skipped-URL counts; requires account membership. Next call
     * research.leads.extractions.create; LEAD_CRAWL_URL_INVALID or LEAD_CRAWL_DOMAIN_INVALID mean a
     * non-HTTPS root or one outside the allowlist.
     *
     * Operation `research.leads.crawls.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_URL_INVALID`: The crawl root URL is invalid or not public HTTPS. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_DOMAIN_INVALID`: The crawl root is outside its allowlist. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: The lead crawl changed concurrently. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_FAILED`: The lead crawl could not complete. Recovery: `operations.discovery.get`.
     *
     * @example Crawl a coaching company website
     * ```ts
     * await moreflow.research.leadsCrawlsCreate({
     *   rootUrl: "https://www.coaching-akademie-berlin.de",
     *   maxDepth: 1,
     *   maxPages: 10
     * });
     * ```
     *
     * @example Crawl with a second allowed domain
     * ```ts
     * await moreflow.research.leadsCrawlsCreate({
     *   rootUrl: "https://www.mueller-consulting.de/team",
     *   allowedDomains: [
     *     "karriere.mueller-consulting.de"
     *   ],
     *   maxPages: 20
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsCrawlsCreate(input: ResearchContractMap["research.leads.crawls.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.crawls.create"]['output']>;
    /**
     * Create research leads discovery.
     *
     * source picks how domains are found (default web_search). web_search runs each query (1 to 20) as
     * a Tavily web search with maxResultsPerQuery results (1 to 10, default 5), optionally boosting a
     * country. google_places runs each query as a Google Places text search for local businesses
     * (maxResultsPerQuery places, optional regionCode and locationBias circle) and keeps businesses
     * with a website, with their place metadata (rating, reviewCount, formattedAddress, phone).
     * url_list takes 1 to 100 urls (URLs or bare domains, e.g. a CSV column) without any search or
     * charge; any entry that is not a website fails the call with VALIDATION_ERROR listing them in
     * details.invalidUrls. A source missing its field (queries, or urls for url_list) or given a field
     * of another source fails with VALIDATION_ERROR. Every source keeps one entry per domain (the
     * first result naming it, without a leading www) with its URL, title, snippet and query, and the
     * same dedupeStatus: existing_client when a CRM client already uses it (email domain or
     * lead-sourcing source URL), suppressed when the account suppressed the domain, already_discovered
     * when an earlier discovery found it, else new. Stores the discovery and returns its id; wallet
     * accounts are charged per web or Places search like research.web.searchResults.list (a wallet
     * refusal comes back as its own error). Requires account membership. Next: crawl the chosen
     * domains with research.leads.discoveryCrawls.create.
     *
     * Operation `research.leads.discoveries.create` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `WEB_SEARCH_PROVIDER_NOT_CONFIGURED`: The search provider of the source (Tavily for web_search,
     *   Google Places for google_places; details.provider) is not configured. Recovery:
     *   `operations.discovery.get`.
     * - `WEB_SEARCH_PROVIDER_ERROR`: The search provider of the source (details.provider) could not
     *   complete a search. Recovery: `operations.discovery.get`.
     *
     * @example Find coaching companies
     * ```ts
     * await moreflow.research.leadsDiscoveriesCreate({
     *   queries: [
     *     "Business Coaching Berlin",
     *     "Führungskräfte Coaching München"
     *   ],
     *   maxResultsPerQuery: 10,
     *   country: "germany"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsDiscoveriesCreate(input?: ResearchContractMap["research.leads.discoveries.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.discoveries.create"]['output']>;
    /**
     * Get research leads discovery.
     *
     * Read-only; requires account membership. Returns the discovery source and queries, every found
     * domain with its URL, title, snippet, dedupeStatus and Google Places metadata (google_places
     * only), how many crawl jobs it started and their aggregate status (running while any job runs,
     * failed when all failed, else succeeded). List its jobs with research.leads.jobs.list and its
     * candidates with research.leads.candidates.list (both with discoveryId). Fails with
     * LEAD_DISCOVERY_NOT_FOUND outside the account.
     *
     * Operation `research.leads.discoveries.get` (query, beta, contract v1).
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `LEAD_DISCOVERY_NOT_FOUND`: The lead discovery was not found. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Read a discovery
     * ```ts
     * await moreflow.research.leadsDiscoveriesGet({
     *   discoveryId: "7d1e3b5a-9c2f-4a8e-b0d6-1f4c8e2a9b37"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsDiscoveriesGet(input: ResearchContractMap["research.leads.discoveries.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.discoveries.get"]['output']>;
    /**
     * List research leads discoveries.
     *
     * Read-only; requires account membership. Returns the account's lead discoveries newest first,
     * each with its source, queries, country, Google Places region and location bias, how many domains
     * it found (domainCount), the playbook that started it, how many crawl jobs it started and their
     * aggregate status (running while any job runs, failed when all failed, else succeeded). The found
     * domains themselves are not listed: read one discovery in full with
     * research.leads.discoveries.get, its jobs with research.leads.jobs.list and its candidates with
     * research.leads.candidates.list (both with discoveryId). Pages with nextCursor; discoveries
     * created meanwhile are neither repeated nor skipped.
     *
     * Operation `research.leads.discoveries.list` (query, beta, contract v1).
     * Cursor-paginated: `iterate("research.leads.discoveries.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.discoveries.list`.
     *
     * @example Recent discoveries
     * ```ts
     * await moreflow.research.leadsDiscoveriesList({
     *   limit: 25
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsDiscoveriesList(input?: ResearchContractMap["research.leads.discoveries.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.discoveries.list"]['output']>;
    /**
     * Create research leads discovery crawl.
     *
     * Crawls each selected domain (1 to 100, as returned by research.leads.discoveries.create) from
     * https://<domain>/ with the same bounds as research.leads.crawls.create (maxDepth, maxPages,
     * robots.txt, legal-notice first), allowing its www host plus up to 8 allowedDomains. Every job
     * carries the discoveryId, so research.leads.jobs.list and research.leads.candidates.list can read
     * the whole discovery. Returns the started jobs, failures per domain, and their aggregate status.
     * Requires account membership. Fails with LEAD_DISCOVERY_NOT_FOUND, or
     * LEAD_DISCOVERY_DOMAINS_INVALID for domains outside the discovery. Next:
     * research.leads.extractions.create per job.
     *
     * Operation `research.leads.discoveryCrawls.create` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_DISCOVERY_NOT_FOUND`: The lead discovery was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_DISCOVERY_DOMAINS_INVALID`: Some domains are not part of the discovery. Recovery:
     *   `research.leads.discoveries.get`.
     * - `LEAD_CRAWL_URL_INVALID`: A selected domain could not be turned into a crawlable URL. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_DOMAIN_INVALID`: An allowedDomain entry is invalid. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: A crawl job changed concurrently while starting; retry. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_FAILED`: A domain crawl failed while fetching pages. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Crawl two discovered domains
     * ```ts
     * await moreflow.research.leadsDiscoveryCrawlsCreate({
     *   discoveryId: "7d1e3b5a-9c2f-4a8e-b0d6-1f4c8e2a9b37",
     *   domains: [
     *     "coaching-akademie-berlin.de",
     *     "mueller-consulting.de"
     *   ],
     *   maxDepth: 1,
     *   maxPages: 10
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsDiscoveryCrawlsCreate(input: ResearchContractMap["research.leads.discoveryCrawls.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.discoveryCrawls.create"]['output']>;
    /**
     * Create research leads email check.
     *
     * Runs the free address checks over the job’s candidates (all, or candidateIds) and stores each
     * result as candidate.emailCheck { result, method: dns, email, checkedAt }: deliverable (the
     * domain takes mail), undeliverable_domain (no MX/A/AAAA or a null MX), disposable
     * (disposable-mail domain), role_address (info@, noreply@, ...), no_email (no work email), or
     * unknown (DNS gave no usable answer in time; never counted as undeliverable). Each domain is
     * asked once, with the shared answer cache. Returns results [{ result, count }] for every result;
     * requires account membership. Filter with research.leads.candidates.list emailCheck, then import
     * with research.leads.candidateImports.create, which by default needs these checks.
     *
     * Operation `research.leads.emailChecks.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `research.leads.jobs.list`.
     * - `LEAD_CANDIDATES_NOT_FOUND`: No lead candidates matched; extract candidates first. Recovery:
     *   `research.leads.extractions.create`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while the checks ran; retry. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Check every candidate of a job
     * ```ts
     * await moreflow.research.leadsEmailChecksCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @example Check two candidates
     * ```ts
     * await moreflow.research.leadsEmailChecksCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   candidateIds: [
     *     "a3f81c6d-2b9e-4d47-8e5a-1c0f7b3d9e62",
     *     "0e6b4d2a-8c1f-4a93-b7e5-3d9c1a6f8b04"
     *   ]
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsEmailChecksCreate(input: ResearchContractMap["research.leads.emailChecks.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.emailChecks.create"]['output']>;
    /**
     * Create research leads enrichment.
     *
     * Looks up the job's candidates (all, or only candidateIds) at the enrichment provider and fills
     * website, industry, country, employee count, work email and job title on the job; it creates no
     * CRM records. Counts one API request in the account usage (no limit); requires account
     * membership. Fails with LEAD_CANDIDATES_NOT_FOUND when nothing matches (run
     * research.leads.extractions.create first), LEAD_ENRICHMENT_PROVIDER_NOT_CONFIGURED, or
     * LEAD_ENRICHMENT_FAILED.
     *
     * Operation `research.leads.enrichments.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CANDIDATES_NOT_FOUND`: No lead candidates were found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while enrichment ran. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_ENRICHMENT_PROVIDER_NOT_CONFIGURED`: Lead enrichment provider is not configured. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_ENRICHMENT_FAILED`: Lead enrichment could not complete. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Enrich every candidate of a job
     * ```ts
     * await moreflow.research.leadsEnrichmentsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @example Enrich two candidates
     * ```ts
     * await moreflow.research.leadsEnrichmentsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   candidateIds: [
     *     "a3f81c6d-2b9e-4d47-8e5a-1c0f7b3d9e62",
     *     "0e6b4d2a-8c1f-4a93-b7e5-3d9c1a6f8b04"
     *   ]
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsEnrichmentsCreate(input: ResearchContractMap["research.leads.enrichments.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.enrichments.create"]['output']>;
    /**
     * Create research leads extraction.
     *
     * Uses AI to extract up to 100 company and professional-contact candidates from the crawled page
     * text, with source URLs and evidence, publicly printed legal-notice details, and the technologies
     * and anti-spam findings the crawl detected on the candidate website, and stores them on the job
     * with stable ids (a repeat keeps the ids of unchanged candidates). Counts one AI request in the
     * account usage (no limit); requires account membership. Fails with LEAD_CRAWL_NOT_READY until the
     * crawl completed, LEAD_CRAWL_EMPTY when it fetched no pages, or LEAD_CRAWL_NOT_FOUND. Next:
     * research.leads.enrichments.create or research.leads.scores.create.
     *
     * Operation `research.leads.extractions.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_NOT_READY`: The crawl has not completed yet. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_EMPTY`: The crawl produced no public pages to extract. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while extraction ran. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_EXTRACTION_FAILED`: Lead extraction could not complete. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Extract candidates from a finished crawl
     * ```ts
     * await moreflow.research.leadsExtractionsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsExtractionsCreate(input: ResearchContractMap["research.leads.extractions.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.extractions.create"]['output']>;
    /**
     * List research leads jobs.
     *
     * Read-only; requires account membership. Returns the account's lead-sourcing jobs newest first,
     * each with its status, root URL, page and candidate counts, and per-step counts (candidates,
     * extracted, enriched, scored, emailChecked, imported; enrolled is null while the job does not
     * record enrollments). Filter by status or by the discovery that started the job; pass the same
     * filters with each cursor. Only the 1000 most recently changed jobs are considered. Read one job
     * with research.leads.status.get and its candidates with research.leads.candidates.list.
     *
     * Operation `research.leads.jobs.list` (query, beta, contract v1).
     * Cursor-paginated: `iterate("research.leads.jobs.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.jobs.list`.
     *
     * @example Recent jobs
     * ```ts
     * await moreflow.research.leadsJobsList({
     *   limit: 25
     * });
     * ```
     *
     * @example Finished jobs
     * ```ts
     * await moreflow.research.leadsJobsList({
     *   status: "succeeded",
     *   limit: 25
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsJobsList(input?: ResearchContractMap["research.leads.jobs.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.jobs.list"]['output']>;
    /**
     * Create research leads personalization.
     *
     * Uses AI to write, per selected candidate (all, or candidateIds), an outreachHook (1-2
     * sentences), a detectedPainPoint and a suggestedSubjectLine in offerContext.language, grounded
     * only in facts observed on the candidate: detected technologies and tracking tags, website
     * signals, legal-notice owner, extraction evidence, and excerpts of its own crawled pages. Results
     * that cite no given fact are dropped and counted as skipped, so copy never rests on invented
     * claims. Stores candidate.personalization (with the cited evidence, source ai) on the job,
     * replacing an earlier one; edit it with research.leads.personalizations.update. Charges one AI
     * personalization per selected candidate to the account wallet; requires account membership. Next:
     * research.leads.candidateImports.create with customFieldMappings to copy the fields into CRM
     * custom fields for Sales Cadence placeholders.
     *
     * Operation `research.leads.personalizations.create` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `research.leads.jobs.list`.
     * - `LEAD_CANDIDATES_NOT_FOUND`: No lead candidates matched; extract candidates first. Recovery:
     *   `research.leads.extractions.create`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while personalization ran; retry. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_PERSONALIZATION_FAILED`: The AI provider could not personalize the candidates. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Personalize every candidate in German
     * ```ts
     * await moreflow.research.leadsPersonalizationsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   offerContext: {
     *     offer: "Wir automatisieren das Onboarding neuer Coaching-Klienten.",
     *     targetAngle: "weniger manuelle Nacharbeit nach Buchungen",
     *     language: "de",
     *     tone: "friendly"
     *   }
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsPersonalizationsCreate(input: ResearchContractMap["research.leads.personalizations.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.personalizations.create"]['output']>;
    /**
     * Update research leads personalization.
     *
     * Replaces any of outreachHook, detectedPainPoint and suggestedSubjectLine on a candidate that
     * already has a personalization from research.leads.personalizations.create, marks it source
     * edited, and returns the updated candidate. No AI call and no charge; requires account
     * membership.
     *
     * Operation `research.leads.personalizations.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `research.leads.jobs.list`.
     * - `LEAD_CANDIDATES_NOT_FOUND`: The candidate was not found on the job. Recovery:
     *   `research.leads.candidates.list`.
     * - `LEAD_PERSONALIZATION_NOT_FOUND`: The candidate has no personalization yet; generate one first.
     *   Recovery: `research.leads.personalizations.create`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed concurrently; retry. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Shorten a subject line
     * ```ts
     * await moreflow.research.leadsPersonalizationsUpdate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   candidateId: "a3f81c6d-2b9e-4d47-8e5a-1c0f7b3d9e62",
     *   suggestedSubjectLine: "Kurze Frage zu Ihrem Onboarding"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsPersonalizationsUpdate(input: ResearchContractMap["research.leads.personalizations.update"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.personalizations.update"]['output']>;
    /**
     * Create research leads playbook.
     *
     * Stores a named playbook with discoveryConfig (same fields as research.leads.discoveries.create),
     * crawlConfig (maxDepth, maxPages, customTechMatchers), scoringCriteria (weighted ICP criteria for
     * research.leads.candidates.list), personalizationConfig (offerContext for
     * research.leads.personalizations.create), importConfig (tags, tagDetectedTechnologies,
     * customFieldMappings, suppressAntiSpamClause for research.leads.candidateImports.create) an
     * optional defaultCadenceId and an optional Lead Radar schedule (weekly or biweekly scheduled runs
     * that stop at research.leads.reviewQueue.list for human approval). With templateKey the starter
     * template from research.leads.playbookTemplates.list is copied and every config field you pass
     * replaces its value. Names are unique per account. Requires account membership. Next:
     * research.leads.playbooks.run.
     *
     * Operation `research.leads.playbooks.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_PLAYBOOK_TEMPLATE_NOT_FOUND`: templateKey names no starter template. Recovery:
     *   `research.leads.playbookTemplates.list`.
     * - `LEAD_PLAYBOOK_NAME_TAKEN`: Another playbook of the account already has the name. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_PLAYBOOK_CADENCE_NOT_FOUND`: defaultCadenceId is not a sales cadence of the account; pick
     *   one in the moreflow web app or pass null. Recovery: `operations.discovery.get`.
     *
     * @example Clone the DACH coaches template
     * ```ts
     * await moreflow.research.leadsPlaybooksCreate({
     *   name: "DACH coaches",
     *   templateKey: "dach-coaches-fragmented-tools"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsPlaybooksCreate(input: ResearchContractMap["research.leads.playbooks.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.create"]['output']>;
    /**
     * Delete research leads playbook.
     *
     * Deletes the playbook; discoveries and crawl jobs its runs started stay, no longer linked to it.
     * Requires account membership.
     *
     * Operation `research.leads.playbooks.delete` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_PLAYBOOK_NOT_FOUND`: The playbook was not found in the account. Recovery:
     *   `research.leads.playbooks.list`.
     *
     * @example Delete a playbook
     * ```ts
     * await moreflow.research.leadsPlaybooksDelete({
     *   playbookId: "3b9d2f61-7a4c-4e1b-9f08-5c2d6e7a1b94"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsPlaybooksDelete(input: ResearchContractMap["research.leads.playbooks.delete"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.delete"]['output']>;
    /**
     * Get research leads playbook.
     *
     * Read-only; requires account membership. Fails with LEAD_PLAYBOOK_NOT_FOUND outside the account.
     *
     * Operation `research.leads.playbooks.get` (query, beta, contract v2).
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `LEAD_PLAYBOOK_NOT_FOUND`: The playbook was not found in the account. Recovery:
     *   `research.leads.playbooks.list`.
     *
     * @example Read a playbook
     * ```ts
     * await moreflow.research.leadsPlaybooksGet({
     *   playbookId: "3b9d2f61-7a4c-4e1b-9f08-5c2d6e7a1b94"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsPlaybooksGet(input: ResearchContractMap["research.leads.playbooks.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.get"]['output']>;
    /**
     * List research leads playbooks.
     *
     * Read-only; requires account membership. Returns the account’s playbooks with their full
     * configuration, most recently updated first, paged with limit and cursor. Run one with
     * research.leads.playbooks.run.
     *
     * Operation `research.leads.playbooks.list` (query, beta, contract v3).
     * Cursor-paginated: `iterate("research.leads.playbooks.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.playbooks.list`.
     *
     * @example List playbooks
     * ```ts
     * await moreflow.research.leadsPlaybooksList({
     *   limit: 50
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsPlaybooksList(input?: ResearchContractMap["research.leads.playbooks.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.list"]['output']>;
    /**
     * Run research leads playbook.
     *
     * Loads the playbook, runs research.leads.discoveries.create with its discoveryConfig (charged per
     * search like that operation) and then crawls up to maxCrawlDomains of the domains with
     * dedupeStatus new using its crawlConfig, like research.leads.discoveryCrawls.create. The
     * discovery and every crawl job carry the playbookId. A retry with the same idempotency key
     * replays the same discovery and jobs instead of searching again. Requires account membership.
     * Next: research.leads.extractions.create per job, then research.leads.candidates.list with
     * discoveryId and the playbook scoringCriteria as criteria, research.leads.personalizations.create
     * with its personalizationConfig, and research.leads.candidateImports.create with its
     * importConfig.
     *
     * Operation `research.leads.playbooks.run` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_PLAYBOOK_NOT_FOUND`: The playbook was not found in the account. Recovery:
     *   `research.leads.playbooks.list`.
     * - `WEB_SEARCH_PROVIDER_NOT_CONFIGURED`: The search provider of the discovery source
     *   (details.provider) is not configured. Recovery: `operations.discovery.get`.
     * - `WEB_SEARCH_PROVIDER_ERROR`: The search provider of the discovery source (details.provider)
     *   could not complete a search. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_URL_INVALID`: A found domain could not be turned into a crawlable URL; reported per
     *   domain in failures. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_DOMAIN_INVALID`: A found domain is outside its crawl allowlist; reported per domain
     *   in failures. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: A crawl job changed concurrently while starting; reported per domain in
     *   failures, retry. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_FAILED`: A domain crawl failed while fetching pages; reported per domain in
     *   failures. Recovery: `operations.discovery.get`.
     *
     * @example Run a playbook
     * ```ts
     * await moreflow.research.leadsPlaybooksRun({
     *   playbookId: "3b9d2f61-7a4c-4e1b-9f08-5c2d6e7a1b94",
     *   maxCrawlDomains: 10
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsPlaybooksRun(input: ResearchContractMap["research.leads.playbooks.run"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.run"]['output']>;
    /**
     * Update research leads playbook.
     *
     * Replaces each given field (a config block or the schedule is replaced as a whole, not merged;
     * schedule.enabled false pauses the Lead Radar); pass null to clear description,
     * personalizationConfig or defaultCadenceId. Requires account membership. Earlier runs keep their
     * discoveries unchanged.
     *
     * Operation `research.leads.playbooks.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_PLAYBOOK_NOT_FOUND`: The playbook was not found in the account. Recovery:
     *   `research.leads.playbooks.list`.
     * - `LEAD_PLAYBOOK_NAME_TAKEN`: Another playbook of the account already has the name. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_PLAYBOOK_CADENCE_NOT_FOUND`: defaultCadenceId is not a sales cadence of the account; pick
     *   one in the moreflow web app or pass null. Recovery: `operations.discovery.get`.
     *
     * @example Rename a playbook
     * ```ts
     * await moreflow.research.leadsPlaybooksUpdate({
     *   playbookId: "3b9d2f61-7a4c-4e1b-9f08-5c2d6e7a1b94",
     *   name: "DACH coaches Q1"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsPlaybooksUpdate(input: ResearchContractMap["research.leads.playbooks.update"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.update"]['output']>;
    /**
     * List research leads playbook templates.
     *
     * Read-only; requires account membership. Returns the built-in vertical starter templates (for
     * example DACH coaches on fragmented tool stacks, paid-ads B2B agencies, local service businesses
     * via Google Places, course creators), each with a complete discoveryConfig, crawlConfig,
     * scoringCriteria, personalizationConfig and importConfig. Templates belong to no account; clone
     * one with research.leads.playbooks.create (templateKey) and adjust the copy.
     *
     * Operation `research.leads.playbookTemplates.list` (query, beta, contract v3).
     * Cursor-paginated: `iterate("research.leads.playbookTemplates.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.playbookTemplates.list`.
     *
     * @example List starter templates
     * ```ts
     * await moreflow.research.leadsPlaybookTemplatesList({
     *   limit: 50
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsPlaybookTemplatesList(input?: ResearchContractMap["research.leads.playbookTemplates.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbookTemplates.list"]['output']>;
    /**
     * List research leads review queue.
     *
     * Read-only; requires account membership. Returns the review-ready runs of scheduled playbooks
     * (research.leads.playbooks.* schedule), newest slot first and paged with limit and cursor, each
     * with its discoveryId, the minimumReviewScore it used and how many unimported candidates reached
     * it. Scheduled runs never import or enroll. Next: research.leads.candidates.list with
     * discoveryId, minimumScore = minimumReviewScore and importStatus unimported to review the
     * candidates, then research.leads.candidateImports.create per job with the playbook importConfig,
     * then enroll the imported clients into its defaultCadenceId sales cadence and clear the run with
     * research.leads.reviewQueue.update.
     *
     * Operation `research.leads.reviewQueue.list` (query, beta, contract v2).
     * Cursor-paginated: `iterate("research.leads.reviewQueue.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.reviewQueue.list`.
     *
     * @example List the review queue
     * ```ts
     * await moreflow.research.leadsReviewQueueList({
     *   limit: 20
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsReviewQueueList(input?: ResearchContractMap["research.leads.reviewQueue.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.reviewQueue.list"]['output']>;
    /**
     * Update research leads review queue.
     *
     * Requires account membership. Transitions a review-ready Lead Radar run to reviewed (keeping its
     * discovery, jobs and candidates intact) so research.leads.reviewQueue.list no longer returns it.
     * Idempotent when called again on an already reviewed run.
     *
     * Operation `research.leads.reviewQueue.update` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_RADAR_RUN_NOT_FOUND`: The review-ready Lead Radar run was not found in the account.
     *   Recovery: `research.leads.reviewQueue.list`.
     *
     * @example Mark a run reviewed
     * ```ts
     * await moreflow.research.leadsReviewQueueUpdate({
     *   runId: "6a0c2e4f-1b3d-4f5a-8c7e-9d0b1a2c3e4f"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsReviewQueueUpdate(input: ResearchContractMap["research.leads.reviewQueue.update"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.reviewQueue.update"]['output']>;
    /**
     * Create research leads score.
     *
     * Gives every candidate of the job an ICP score from 0 to 100: the share of the given criteria it
     * meets (industry and country match exactly, ignoring case; employee count within the range; a
     * work email when required; anyTechnologies needs at least one, requiredTechnologies all, and
     * excludedTechnologies none of the given technology slugs, compared case-insensitively against the
     * detected website technologies; requireLegalNotice needs a parsed legal notice).
     * excludeAntiSpamClause is a hard compliance rule: a candidate whose legal notice objects to
     * unsolicited advertising scores 0 regardless of other criteria, and any other candidate counts it
     * as met. Stores the scores on the job; nothing else is inferred. Requires account membership;
     * fails with LEAD_CRAWL_NOT_FOUND. Use the score as minimumScore in
     * research.leads.candidateImports.create.
     *
     * Operation `research.leads.scores.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while scoring ran. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Score against a coaching ICP
     * ```ts
     * await moreflow.research.leadsScoresCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   criteria: {
     *     industries: [
     *       "Unternehmensberatung",
     *       "Coaching"
     *     ],
     *     countries: [
     *       "Deutschland",
     *       "Österreich"
     *     ],
     *     minimumEmployeeCount: 5,
     *     maximumEmployeeCount: 200,
     *     requireWorkEmail: true
     *   }
     * });
     * ```
     *
     * @example Score by tech stack and legal-notice compliance
     * ```ts
     * await moreflow.research.leadsScoresCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   criteria: {
     *     anyTechnologies: [
     *       "calendly",
     *       "hubspot"
     *     ],
     *     requiredTechnologies: [
     *       "wordpress"
     *     ],
     *     excludedTechnologies: [
     *       "salesforce"
     *     ],
     *     requireLegalNotice: true,
     *     excludeAntiSpamClause: true
     *   }
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsScoresCreate(input: ResearchContractMap["research.leads.scores.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.scores.create"]['output']>;
    /**
     * Get research leads status.
     *
     * Read-only; requires account membership. Returns the job status (queued, running, succeeded,
     * failed or cancelled), its root URL, and how many pages were crawled, candidates extracted and
     * URLs skipped. Fails with LEAD_CRAWL_NOT_FOUND for a job outside the account; start one with
     * research.leads.crawls.create.
     *
     * Operation `research.leads.status.get` (query, beta, contract v2).
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Check a crawl job
     * ```ts
     * await moreflow.research.leadsStatusGet({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsStatusGet(input: ResearchContractMap["research.leads.status.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.status.get"]['output']>;
    /**
     * Delete research leads suppression.
     *
     * Deletes an active lead suppression entry by id so future lead candidate imports no longer skip
     * that email or domain. Fails with LEAD_SUPPRESSION_NOT_FOUND when no active suppression exists
     * for that id.
     *
     * Operation `research.leads.suppressions.delete` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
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
     * @example Delete a lead suppression
     * ```ts
     * await moreflow.research.leadsSuppressionsDelete({
     *   id: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsSuppressionsDelete(input: ResearchContractMap["research.leads.suppressions.delete"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.suppressions.delete"]['output']>;
    /**
     * List research leads suppressions.
     *
     * Returns active email and business domain suppressions that are skipped during
     * research.leads.candidateImports.create. Supports optional filtering by type and cursor
     * pagination.
     *
     * Operation `research.leads.suppressions.list` (query, beta, contract v2).
     * Cursor-paginated: `iterate("research.leads.suppressions.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.suppressions.list`.
     *
     * @example List active lead suppressions
     * ```ts
     * await moreflow.research.leadsSuppressionsList({
     *   limit: 50
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsSuppressionsList(input?: ResearchContractMap["research.leads.suppressions.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.suppressions.list"]['output']>;
    /**
     * Update research leads suppression.
     *
     * Records exactly one of email or domain (normalized) with a reason, so
     * research.leads.candidateImports.create skips any candidate with that work email or website
     * domain. Suppressing the same value again updates the reason. Requires account membership; fails
     * with LEAD_SUPPRESSION_INVALID for a value that does not normalize.
     *
     * Operation `research.leads.suppressions.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_SUPPRESSION_INVALID`: The suppression email or domain value is invalid. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Suppress a contact who objected
     * ```ts
     * await moreflow.research.leadsSuppressionsUpdate({
     *   email: "thomas.weber@beratung-weber.de",
     *   reason: "Widerspruch gegen Kontaktaufnahme per E-Mail"
     * });
     * ```
     *
     * @example Suppress an existing customer domain
     * ```ts
     * await moreflow.research.leadsSuppressionsUpdate({
     *   domain: "coaching-akademie-berlin.de",
     *   reason: "Bestehender Kunde"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    leadsSuppressionsUpdate(input: ResearchContractMap["research.leads.suppressions.update"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.suppressions.update"]['output']>;
    /**
     * Get research web page.
     *
     * Fetches one public HTTPS URL and returns its final URL after redirects, title, readable text up
     * to maximumCharacters (default 20000, max 40000), content type, and whether the text was
     * truncated. Requires account membership. Fails with WEB_FETCH_URL_REJECTED for non-public or
     * non-HTTPS URLs, WEB_FETCH_UNSUPPORTED_CONTENT_TYPE, or WEB_FETCH_FAILED; find URLs first with
     * research.web.searchResults.list.
     *
     * Operation `research.web.pages.get` (query, beta, contract v2).
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `WEB_FETCH_URL_REJECTED`: The URL was rejected by the web-fetch safety policy. Recovery:
     *   `operations.discovery.get`.
     * - `WEB_FETCH_UNSUPPORTED_CONTENT_TYPE`: The URL responded with an unsupported content type.
     *   Recovery: `operations.discovery.get`.
     * - `WEB_FETCH_FAILED`: The web page could not be fetched. Recovery: `operations.discovery.get`.
     *
     * @example Read a competitor page
     * ```ts
     * await moreflow.research.webPagesGet({
     *   url: "https://www.coaching-akademie-berlin.de/angebote"
     * });
     * ```
     *
     * @example Read only the start of a long article
     * ```ts
     * await moreflow.research.webPagesGet({
     *   url: "https://www.mueller-consulting.de/blog/kundengewinnung",
     *   maximumCharacters: 5000
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    webPagesGet(input: ResearchContractMap["research.web.pages.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.web.pages.get"]['output']>;
    /**
     * List research web search results.
     *
     * Returns up to maxResults (1 to 10, default 5) results with title, URL, snippet, and publish date
     * and score when known, in one page; includeAnswer adds a synthesized answer and searchDepth
     * advanced searches deeper at a higher cost. Requires account membership; wallet accounts are
     * charged per search (a wallet refusal comes back as its own error). Read a result in full with
     * research.web.pages.get. Fails with WEB_SEARCH_PROVIDER_NOT_CONFIGURED or
     * WEB_SEARCH_PROVIDER_ERROR.
     *
     * Operation `research.web.searchResults.list` (query, beta, contract v2).
     * Cursor-paginated: `iterate("research.web.searchResults.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `WEB_SEARCH_PROVIDER_NOT_CONFIGURED`: Web search provider is not configured. Recovery:
     *   `operations.discovery.get`.
     * - `WEB_SEARCH_PROVIDER_ERROR`: The web search provider could not complete the search. Recovery:
     *   `operations.discovery.get`.
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.web.searchResults.list`.
     *
     * @example Research a market
     * ```ts
     * await moreflow.research.webSearchResultsList({
     *   query: "Business Coaching Markt Deutschland 2026 Trends",
     *   maxResults: 5
     * });
     * ```
     *
     * @example Country search with an answer
     * ```ts
     * await moreflow.research.webSearchResultsList({
     *   query: "Förderprogramme für Coaching Selbstständige",
     *   country: "germany",
     *   includeAnswer: true
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    webSearchResultsList(input: ResearchContractMap["research.web.searchResults.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.web.searchResults.list"]['output']>;
}
/** The flat, module-prefixed methods `MoreflowApiClient` exposes for this module. */
export interface ResearchFlatMethods {
    /**
     * Get research leads attribution.
     *
     * Read-only; requires account membership. Aggregates the account's lead-sourcing funnel over a
     * date range (discoveries and crawl jobs created in [startAt, endAt)): discovered, crawled,
     * scoredAboveThreshold (ICP score at or above minimumScore), imported, enrolled (imported clients
     * with a Sales Cadence enrollment), replied (an enrollment exited on replied, call_answered or
     * meeting_booked), meetingBooked, plus replyRate and bookingRate over enrolled; then for every
     * imported client, enrolled or not: dealsCreated (a deal that is not deleted), contractsSigned (a
     * signed contract), paidCustomers (a succeeded payment), collectedRevenueCents (succeeded payments
     * in the reporting currency, gross minus refunds) and closeRate (contractsSigned / imported).
     * Counts are clients, each counted once per group. Returns totals and groups by playbook, by
     * discovery and by detected signal (site technology, tracking technology / ad pixel, commercial
     * signal), best performers first. Imported candidates join their CRM client, its enrollments,
     * deals, contracts and payments by the stored client id, never by tags. Reads at most 1000 jobs
     * and discoveries (truncated says when more existed). Drill into a discovery with
     * research.leads.discoveries.get and a playbook with research.leads.playbooks.get.
     *
     * Operation `research.leads.attribution.get` (query, beta, contract v3).
     *
     * @example Last 90 days
     * ```ts
     * await moreflow.researchLeadsAttributionGet({
     *   startAt: "2026-09-02T00:00:00.000Z",
     *   endAt: "2026-12-01T00:00:00.000Z"
     * });
     * ```
     *
     * @example One playbook in November
     * ```ts
     * await moreflow.researchLeadsAttributionGet({
     *   playbookId: "3b8f1d2e-6a4c-4e9b-9d7a-2c5e8f1b0a64",
     *   startAt: "2026-11-01T00:00:00.000Z",
     *   endAt: "2026-12-01T00:00:00.000Z"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsAttributionGet(input?: ResearchContractMap["research.leads.attribution.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.attribution.get"]['output']>;
    /**
     * Create research leads candidate import.
     *
     * Creates a CRM client (source website, with the lead-sourcing provenance, detected technologies
     * and legal notice) for each selected candidate (all, or candidateIds) that has a contact with a
     * work email or phone and an ICP score of at least minimumScore. Every additional contact of a
     * candidate (contacts beyond the primary contact) is imported as its own client of the same
     * company under the same rules, deduplicated by its own email or phone, with its outcome in the
     * candidate contactImports; counts include them. An additional address on the domain the candidate
     * email check found undeliverable, or a disposable one, is ineligible. Skips suppressed emails and
     * domains, and candidates matching an existing client by email or phone. By default
     * (suppressAntiSpamClause) a candidate whose legal notice objects to unsolicited advertising is
     * suppressed with reason impressum_anti_spam_clause and its evidence, and
     * (persistAntiSpamSuppressions) its domain and emails are added to the account suppressions so
     * later jobs skip them too. Optional tags, plus the detected technology slugs when
     * tagDetectedTechnologies is true, are recorded in the client attribution. With
     * requireDeliverableEmail (default true) every selected candidate with a work email needs a
     * current check from research.leads.emailChecks.create (else LEAD_EMAILS_UNCHECKED); an
     * undeliverable_domain or disposable result imports as ineligible with that reason, while role
     * addresses and unknown results stay importable. Optional customFieldMappings copy candidate
     * signals (outreach_hook, detected_pain_point and suggested_subject_line from
     * research.leads.personalizations.create, detected_technologies, legal_notice_owner,
     * legal_notice_phone, source_url) into active text or textarea client custom fields (else
     * VALIDATION_ERROR naming the fieldIds, before any client is created); signals a candidate lacks
     * are left empty, and Sales Cadence steps render the fields as {{fieldId}}. Returns counts of
     * created, duplicates, suppressed and ineligible; requires account membership. Score first with
     * research.leads.scores.create.
     *
     * Operation `research.leads.candidateImports.create` (mutation, beta, contract v4).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_EMAILS_UNCHECKED`: requireDeliverableEmail is true and selected candidates have a work
     *   email without a current email check. Recovery: `research.leads.emailChecks.create`.
     *
     * @example Import candidates scoring 60 or more
     * ```ts
     * await moreflow.researchLeadsCandidateImportsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   minimumScore: 60
     * });
     * ```
     *
     * @example Import two chosen candidates
     * ```ts
     * await moreflow.researchLeadsCandidateImportsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   candidateIds: [
     *     "a3f81c6d-2b9e-4d47-8e5a-1c0f7b3d9e62",
     *     "0e6b4d2a-8c1f-4a93-b7e5-3d9c1a6f8b04"
     *   ]
     * });
     * ```
     *
     * @example Import with segment tags and detected technologies
     * ```ts
     * await moreflow.researchLeadsCandidateImportsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   minimumScore: 60,
     *   tags: [
     *     "spring-campaign"
     *   ],
     *   tagDetectedTechnologies: true
     * });
     * ```
     *
     * @example Import with personalization mapped to custom fields
     * ```ts
     * await moreflow.researchLeadsCandidateImportsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   customFieldMappings: [
     *     {
     *       signal: "outreach_hook",
     *       fieldId: "outreach_hook"
     *     },
     *     {
     *       signal: "suggested_subject_line",
     *       fieldId: "subject_line"
     *     }
     *   ]
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsCandidateImportsCreate(input: ResearchContractMap["research.leads.candidateImports.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.candidateImports.create"]['output']>;
    /**
     * List research leads candidates.
     *
     * Returns extracted B2B lead candidates for a lead-sourcing job (jobId), or for every job a
     * search-query discovery started (discoveryId, from research.leads.discoveryCrawls.create), with
     * cursor pagination. Optional filters apply before pagination, so pages and nextCursor stay exact:
     * technologies keeps candidates with any of the given technology slugs (case-insensitive),
     * excludeAntiSpamClause drops candidates whose legal notice objects to unsolicited advertising,
     * minimumScore keeps candidates with an ICP score at or above it (unscored candidates are
     * dropped), importStatus keeps candidates with that import outcome (unimported means not imported
     * yet), and emailCheck keeps candidates with that research.leads.emailChecks.create result
     * (unchecked means not checked yet). Pass the same filters with each cursor. Fails with
     * LEAD_CRAWL_NOT_FOUND or LEAD_DISCOVERY_NOT_FOUND outside the account.
     *
     * Operation `research.leads.candidates.list` (query, beta, contract v5).
     * Cursor-paginated: `iterate("research.leads.candidates.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_DISCOVERY_NOT_FOUND`: The lead discovery was not found. Recovery:
     *   `operations.discovery.get`.
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.candidates.list`.
     *
     * @example List candidates of a job
     * ```ts
     * await moreflow.researchLeadsCandidatesList({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   limit: 25
     * });
     * ```
     *
     * @example List unimported, compliant candidates using a booking tool
     * ```ts
     * await moreflow.researchLeadsCandidatesList({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   limit: 25,
     *   technologies: [
     *     "calendly"
     *   ],
     *   excludeAntiSpamClause: true,
     *   minimumScore: 60,
     *   importStatus: "unimported"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsCandidatesList(input?: ResearchContractMap["research.leads.candidates.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.candidates.list"]['output']>;
    /**
     * Create research leads crawl.
     *
     * Fetches public HTTPS pages breadth-first from rootUrl, staying on its host plus up to 9
     * allowedDomains, honoring robots.txt, and capped at maxDepth (0 to 2, default 1) and maxPages (1
     * to 25, default 10); legal-notice (Impressum) and contact links are fetched first. Each page
     * records detected website technologies (a built-in catalog plus optional customTechMatchers) and
     * legal-notice anti-spam findings. Returns the jobId with status (completed or failed) and page,
     * candidate and skipped-URL counts; requires account membership. Next call
     * research.leads.extractions.create; LEAD_CRAWL_URL_INVALID or LEAD_CRAWL_DOMAIN_INVALID mean a
     * non-HTTPS root or one outside the allowlist.
     *
     * Operation `research.leads.crawls.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_URL_INVALID`: The crawl root URL is invalid or not public HTTPS. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_DOMAIN_INVALID`: The crawl root is outside its allowlist. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: The lead crawl changed concurrently. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_FAILED`: The lead crawl could not complete. Recovery: `operations.discovery.get`.
     *
     * @example Crawl a coaching company website
     * ```ts
     * await moreflow.researchLeadsCrawlsCreate({
     *   rootUrl: "https://www.coaching-akademie-berlin.de",
     *   maxDepth: 1,
     *   maxPages: 10
     * });
     * ```
     *
     * @example Crawl with a second allowed domain
     * ```ts
     * await moreflow.researchLeadsCrawlsCreate({
     *   rootUrl: "https://www.mueller-consulting.de/team",
     *   allowedDomains: [
     *     "karriere.mueller-consulting.de"
     *   ],
     *   maxPages: 20
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsCrawlsCreate(input: ResearchContractMap["research.leads.crawls.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.crawls.create"]['output']>;
    /**
     * Create research leads discovery.
     *
     * source picks how domains are found (default web_search). web_search runs each query (1 to 20) as
     * a Tavily web search with maxResultsPerQuery results (1 to 10, default 5), optionally boosting a
     * country. google_places runs each query as a Google Places text search for local businesses
     * (maxResultsPerQuery places, optional regionCode and locationBias circle) and keeps businesses
     * with a website, with their place metadata (rating, reviewCount, formattedAddress, phone).
     * url_list takes 1 to 100 urls (URLs or bare domains, e.g. a CSV column) without any search or
     * charge; any entry that is not a website fails the call with VALIDATION_ERROR listing them in
     * details.invalidUrls. A source missing its field (queries, or urls for url_list) or given a field
     * of another source fails with VALIDATION_ERROR. Every source keeps one entry per domain (the
     * first result naming it, without a leading www) with its URL, title, snippet and query, and the
     * same dedupeStatus: existing_client when a CRM client already uses it (email domain or
     * lead-sourcing source URL), suppressed when the account suppressed the domain, already_discovered
     * when an earlier discovery found it, else new. Stores the discovery and returns its id; wallet
     * accounts are charged per web or Places search like research.web.searchResults.list (a wallet
     * refusal comes back as its own error). Requires account membership. Next: crawl the chosen
     * domains with research.leads.discoveryCrawls.create.
     *
     * Operation `research.leads.discoveries.create` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `WEB_SEARCH_PROVIDER_NOT_CONFIGURED`: The search provider of the source (Tavily for web_search,
     *   Google Places for google_places; details.provider) is not configured. Recovery:
     *   `operations.discovery.get`.
     * - `WEB_SEARCH_PROVIDER_ERROR`: The search provider of the source (details.provider) could not
     *   complete a search. Recovery: `operations.discovery.get`.
     *
     * @example Find coaching companies
     * ```ts
     * await moreflow.researchLeadsDiscoveriesCreate({
     *   queries: [
     *     "Business Coaching Berlin",
     *     "Führungskräfte Coaching München"
     *   ],
     *   maxResultsPerQuery: 10,
     *   country: "germany"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsDiscoveriesCreate(input?: ResearchContractMap["research.leads.discoveries.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.discoveries.create"]['output']>;
    /**
     * Get research leads discovery.
     *
     * Read-only; requires account membership. Returns the discovery source and queries, every found
     * domain with its URL, title, snippet, dedupeStatus and Google Places metadata (google_places
     * only), how many crawl jobs it started and their aggregate status (running while any job runs,
     * failed when all failed, else succeeded). List its jobs with research.leads.jobs.list and its
     * candidates with research.leads.candidates.list (both with discoveryId). Fails with
     * LEAD_DISCOVERY_NOT_FOUND outside the account.
     *
     * Operation `research.leads.discoveries.get` (query, beta, contract v1).
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `LEAD_DISCOVERY_NOT_FOUND`: The lead discovery was not found. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Read a discovery
     * ```ts
     * await moreflow.researchLeadsDiscoveriesGet({
     *   discoveryId: "7d1e3b5a-9c2f-4a8e-b0d6-1f4c8e2a9b37"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsDiscoveriesGet(input: ResearchContractMap["research.leads.discoveries.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.discoveries.get"]['output']>;
    /**
     * List research leads discoveries.
     *
     * Read-only; requires account membership. Returns the account's lead discoveries newest first,
     * each with its source, queries, country, Google Places region and location bias, how many domains
     * it found (domainCount), the playbook that started it, how many crawl jobs it started and their
     * aggregate status (running while any job runs, failed when all failed, else succeeded). The found
     * domains themselves are not listed: read one discovery in full with
     * research.leads.discoveries.get, its jobs with research.leads.jobs.list and its candidates with
     * research.leads.candidates.list (both with discoveryId). Pages with nextCursor; discoveries
     * created meanwhile are neither repeated nor skipped.
     *
     * Operation `research.leads.discoveries.list` (query, beta, contract v1).
     * Cursor-paginated: `iterate("research.leads.discoveries.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.discoveries.list`.
     *
     * @example Recent discoveries
     * ```ts
     * await moreflow.researchLeadsDiscoveriesList({
     *   limit: 25
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsDiscoveriesList(input?: ResearchContractMap["research.leads.discoveries.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.discoveries.list"]['output']>;
    /**
     * Create research leads discovery crawl.
     *
     * Crawls each selected domain (1 to 100, as returned by research.leads.discoveries.create) from
     * https://<domain>/ with the same bounds as research.leads.crawls.create (maxDepth, maxPages,
     * robots.txt, legal-notice first), allowing its www host plus up to 8 allowedDomains. Every job
     * carries the discoveryId, so research.leads.jobs.list and research.leads.candidates.list can read
     * the whole discovery. Returns the started jobs, failures per domain, and their aggregate status.
     * Requires account membership. Fails with LEAD_DISCOVERY_NOT_FOUND, or
     * LEAD_DISCOVERY_DOMAINS_INVALID for domains outside the discovery. Next:
     * research.leads.extractions.create per job.
     *
     * Operation `research.leads.discoveryCrawls.create` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_DISCOVERY_NOT_FOUND`: The lead discovery was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_DISCOVERY_DOMAINS_INVALID`: Some domains are not part of the discovery. Recovery:
     *   `research.leads.discoveries.get`.
     * - `LEAD_CRAWL_URL_INVALID`: A selected domain could not be turned into a crawlable URL. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_DOMAIN_INVALID`: An allowedDomain entry is invalid. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: A crawl job changed concurrently while starting; retry. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_FAILED`: A domain crawl failed while fetching pages. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Crawl two discovered domains
     * ```ts
     * await moreflow.researchLeadsDiscoveryCrawlsCreate({
     *   discoveryId: "7d1e3b5a-9c2f-4a8e-b0d6-1f4c8e2a9b37",
     *   domains: [
     *     "coaching-akademie-berlin.de",
     *     "mueller-consulting.de"
     *   ],
     *   maxDepth: 1,
     *   maxPages: 10
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsDiscoveryCrawlsCreate(input: ResearchContractMap["research.leads.discoveryCrawls.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.discoveryCrawls.create"]['output']>;
    /**
     * Create research leads email check.
     *
     * Runs the free address checks over the job’s candidates (all, or candidateIds) and stores each
     * result as candidate.emailCheck { result, method: dns, email, checkedAt }: deliverable (the
     * domain takes mail), undeliverable_domain (no MX/A/AAAA or a null MX), disposable
     * (disposable-mail domain), role_address (info@, noreply@, ...), no_email (no work email), or
     * unknown (DNS gave no usable answer in time; never counted as undeliverable). Each domain is
     * asked once, with the shared answer cache. Returns results [{ result, count }] for every result;
     * requires account membership. Filter with research.leads.candidates.list emailCheck, then import
     * with research.leads.candidateImports.create, which by default needs these checks.
     *
     * Operation `research.leads.emailChecks.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `research.leads.jobs.list`.
     * - `LEAD_CANDIDATES_NOT_FOUND`: No lead candidates matched; extract candidates first. Recovery:
     *   `research.leads.extractions.create`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while the checks ran; retry. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Check every candidate of a job
     * ```ts
     * await moreflow.researchLeadsEmailChecksCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @example Check two candidates
     * ```ts
     * await moreflow.researchLeadsEmailChecksCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   candidateIds: [
     *     "a3f81c6d-2b9e-4d47-8e5a-1c0f7b3d9e62",
     *     "0e6b4d2a-8c1f-4a93-b7e5-3d9c1a6f8b04"
     *   ]
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsEmailChecksCreate(input: ResearchContractMap["research.leads.emailChecks.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.emailChecks.create"]['output']>;
    /**
     * Create research leads enrichment.
     *
     * Looks up the job's candidates (all, or only candidateIds) at the enrichment provider and fills
     * website, industry, country, employee count, work email and job title on the job; it creates no
     * CRM records. Counts one API request in the account usage (no limit); requires account
     * membership. Fails with LEAD_CANDIDATES_NOT_FOUND when nothing matches (run
     * research.leads.extractions.create first), LEAD_ENRICHMENT_PROVIDER_NOT_CONFIGURED, or
     * LEAD_ENRICHMENT_FAILED.
     *
     * Operation `research.leads.enrichments.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CANDIDATES_NOT_FOUND`: No lead candidates were found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while enrichment ran. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_ENRICHMENT_PROVIDER_NOT_CONFIGURED`: Lead enrichment provider is not configured. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_ENRICHMENT_FAILED`: Lead enrichment could not complete. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Enrich every candidate of a job
     * ```ts
     * await moreflow.researchLeadsEnrichmentsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @example Enrich two candidates
     * ```ts
     * await moreflow.researchLeadsEnrichmentsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   candidateIds: [
     *     "a3f81c6d-2b9e-4d47-8e5a-1c0f7b3d9e62",
     *     "0e6b4d2a-8c1f-4a93-b7e5-3d9c1a6f8b04"
     *   ]
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsEnrichmentsCreate(input: ResearchContractMap["research.leads.enrichments.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.enrichments.create"]['output']>;
    /**
     * Create research leads extraction.
     *
     * Uses AI to extract up to 100 company and professional-contact candidates from the crawled page
     * text, with source URLs and evidence, publicly printed legal-notice details, and the technologies
     * and anti-spam findings the crawl detected on the candidate website, and stores them on the job
     * with stable ids (a repeat keeps the ids of unchanged candidates). Counts one AI request in the
     * account usage (no limit); requires account membership. Fails with LEAD_CRAWL_NOT_READY until the
     * crawl completed, LEAD_CRAWL_EMPTY when it fetched no pages, or LEAD_CRAWL_NOT_FOUND. Next:
     * research.leads.enrichments.create or research.leads.scores.create.
     *
     * Operation `research.leads.extractions.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_NOT_READY`: The crawl has not completed yet. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_EMPTY`: The crawl produced no public pages to extract. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while extraction ran. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_EXTRACTION_FAILED`: Lead extraction could not complete. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Extract candidates from a finished crawl
     * ```ts
     * await moreflow.researchLeadsExtractionsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsExtractionsCreate(input: ResearchContractMap["research.leads.extractions.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.extractions.create"]['output']>;
    /**
     * List research leads jobs.
     *
     * Read-only; requires account membership. Returns the account's lead-sourcing jobs newest first,
     * each with its status, root URL, page and candidate counts, and per-step counts (candidates,
     * extracted, enriched, scored, emailChecked, imported; enrolled is null while the job does not
     * record enrollments). Filter by status or by the discovery that started the job; pass the same
     * filters with each cursor. Only the 1000 most recently changed jobs are considered. Read one job
     * with research.leads.status.get and its candidates with research.leads.candidates.list.
     *
     * Operation `research.leads.jobs.list` (query, beta, contract v1).
     * Cursor-paginated: `iterate("research.leads.jobs.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.jobs.list`.
     *
     * @example Recent jobs
     * ```ts
     * await moreflow.researchLeadsJobsList({
     *   limit: 25
     * });
     * ```
     *
     * @example Finished jobs
     * ```ts
     * await moreflow.researchLeadsJobsList({
     *   status: "succeeded",
     *   limit: 25
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsJobsList(input?: ResearchContractMap["research.leads.jobs.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.jobs.list"]['output']>;
    /**
     * Create research leads personalization.
     *
     * Uses AI to write, per selected candidate (all, or candidateIds), an outreachHook (1-2
     * sentences), a detectedPainPoint and a suggestedSubjectLine in offerContext.language, grounded
     * only in facts observed on the candidate: detected technologies and tracking tags, website
     * signals, legal-notice owner, extraction evidence, and excerpts of its own crawled pages. Results
     * that cite no given fact are dropped and counted as skipped, so copy never rests on invented
     * claims. Stores candidate.personalization (with the cited evidence, source ai) on the job,
     * replacing an earlier one; edit it with research.leads.personalizations.update. Charges one AI
     * personalization per selected candidate to the account wallet; requires account membership. Next:
     * research.leads.candidateImports.create with customFieldMappings to copy the fields into CRM
     * custom fields for Sales Cadence placeholders.
     *
     * Operation `research.leads.personalizations.create` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `research.leads.jobs.list`.
     * - `LEAD_CANDIDATES_NOT_FOUND`: No lead candidates matched; extract candidates first. Recovery:
     *   `research.leads.extractions.create`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while personalization ran; retry. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_PERSONALIZATION_FAILED`: The AI provider could not personalize the candidates. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Personalize every candidate in German
     * ```ts
     * await moreflow.researchLeadsPersonalizationsCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   offerContext: {
     *     offer: "Wir automatisieren das Onboarding neuer Coaching-Klienten.",
     *     targetAngle: "weniger manuelle Nacharbeit nach Buchungen",
     *     language: "de",
     *     tone: "friendly"
     *   }
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsPersonalizationsCreate(input: ResearchContractMap["research.leads.personalizations.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.personalizations.create"]['output']>;
    /**
     * Update research leads personalization.
     *
     * Replaces any of outreachHook, detectedPainPoint and suggestedSubjectLine on a candidate that
     * already has a personalization from research.leads.personalizations.create, marks it source
     * edited, and returns the updated candidate. No AI call and no charge; requires account
     * membership.
     *
     * Operation `research.leads.personalizations.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `research.leads.jobs.list`.
     * - `LEAD_CANDIDATES_NOT_FOUND`: The candidate was not found on the job. Recovery:
     *   `research.leads.candidates.list`.
     * - `LEAD_PERSONALIZATION_NOT_FOUND`: The candidate has no personalization yet; generate one first.
     *   Recovery: `research.leads.personalizations.create`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed concurrently; retry. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Shorten a subject line
     * ```ts
     * await moreflow.researchLeadsPersonalizationsUpdate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   candidateId: "a3f81c6d-2b9e-4d47-8e5a-1c0f7b3d9e62",
     *   suggestedSubjectLine: "Kurze Frage zu Ihrem Onboarding"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsPersonalizationsUpdate(input: ResearchContractMap["research.leads.personalizations.update"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.personalizations.update"]['output']>;
    /**
     * Create research leads playbook.
     *
     * Stores a named playbook with discoveryConfig (same fields as research.leads.discoveries.create),
     * crawlConfig (maxDepth, maxPages, customTechMatchers), scoringCriteria (weighted ICP criteria for
     * research.leads.candidates.list), personalizationConfig (offerContext for
     * research.leads.personalizations.create), importConfig (tags, tagDetectedTechnologies,
     * customFieldMappings, suppressAntiSpamClause for research.leads.candidateImports.create) an
     * optional defaultCadenceId and an optional Lead Radar schedule (weekly or biweekly scheduled runs
     * that stop at research.leads.reviewQueue.list for human approval). With templateKey the starter
     * template from research.leads.playbookTemplates.list is copied and every config field you pass
     * replaces its value. Names are unique per account. Requires account membership. Next:
     * research.leads.playbooks.run.
     *
     * Operation `research.leads.playbooks.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_PLAYBOOK_TEMPLATE_NOT_FOUND`: templateKey names no starter template. Recovery:
     *   `research.leads.playbookTemplates.list`.
     * - `LEAD_PLAYBOOK_NAME_TAKEN`: Another playbook of the account already has the name. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_PLAYBOOK_CADENCE_NOT_FOUND`: defaultCadenceId is not a sales cadence of the account; pick
     *   one in the moreflow web app or pass null. Recovery: `operations.discovery.get`.
     *
     * @example Clone the DACH coaches template
     * ```ts
     * await moreflow.researchLeadsPlaybooksCreate({
     *   name: "DACH coaches",
     *   templateKey: "dach-coaches-fragmented-tools"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsPlaybooksCreate(input: ResearchContractMap["research.leads.playbooks.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.create"]['output']>;
    /**
     * Delete research leads playbook.
     *
     * Deletes the playbook; discoveries and crawl jobs its runs started stay, no longer linked to it.
     * Requires account membership.
     *
     * Operation `research.leads.playbooks.delete` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_PLAYBOOK_NOT_FOUND`: The playbook was not found in the account. Recovery:
     *   `research.leads.playbooks.list`.
     *
     * @example Delete a playbook
     * ```ts
     * await moreflow.researchLeadsPlaybooksDelete({
     *   playbookId: "3b9d2f61-7a4c-4e1b-9f08-5c2d6e7a1b94"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsPlaybooksDelete(input: ResearchContractMap["research.leads.playbooks.delete"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.delete"]['output']>;
    /**
     * Get research leads playbook.
     *
     * Read-only; requires account membership. Fails with LEAD_PLAYBOOK_NOT_FOUND outside the account.
     *
     * Operation `research.leads.playbooks.get` (query, beta, contract v2).
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `LEAD_PLAYBOOK_NOT_FOUND`: The playbook was not found in the account. Recovery:
     *   `research.leads.playbooks.list`.
     *
     * @example Read a playbook
     * ```ts
     * await moreflow.researchLeadsPlaybooksGet({
     *   playbookId: "3b9d2f61-7a4c-4e1b-9f08-5c2d6e7a1b94"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsPlaybooksGet(input: ResearchContractMap["research.leads.playbooks.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.get"]['output']>;
    /**
     * List research leads playbooks.
     *
     * Read-only; requires account membership. Returns the account’s playbooks with their full
     * configuration, most recently updated first, paged with limit and cursor. Run one with
     * research.leads.playbooks.run.
     *
     * Operation `research.leads.playbooks.list` (query, beta, contract v3).
     * Cursor-paginated: `iterate("research.leads.playbooks.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.playbooks.list`.
     *
     * @example List playbooks
     * ```ts
     * await moreflow.researchLeadsPlaybooksList({
     *   limit: 50
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsPlaybooksList(input?: ResearchContractMap["research.leads.playbooks.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.list"]['output']>;
    /**
     * Run research leads playbook.
     *
     * Loads the playbook, runs research.leads.discoveries.create with its discoveryConfig (charged per
     * search like that operation) and then crawls up to maxCrawlDomains of the domains with
     * dedupeStatus new using its crawlConfig, like research.leads.discoveryCrawls.create. The
     * discovery and every crawl job carry the playbookId. A retry with the same idempotency key
     * replays the same discovery and jobs instead of searching again. Requires account membership.
     * Next: research.leads.extractions.create per job, then research.leads.candidates.list with
     * discoveryId and the playbook scoringCriteria as criteria, research.leads.personalizations.create
     * with its personalizationConfig, and research.leads.candidateImports.create with its
     * importConfig.
     *
     * Operation `research.leads.playbooks.run` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_PLAYBOOK_NOT_FOUND`: The playbook was not found in the account. Recovery:
     *   `research.leads.playbooks.list`.
     * - `WEB_SEARCH_PROVIDER_NOT_CONFIGURED`: The search provider of the discovery source
     *   (details.provider) is not configured. Recovery: `operations.discovery.get`.
     * - `WEB_SEARCH_PROVIDER_ERROR`: The search provider of the discovery source (details.provider)
     *   could not complete a search. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_URL_INVALID`: A found domain could not be turned into a crawlable URL; reported per
     *   domain in failures. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_DOMAIN_INVALID`: A found domain is outside its crawl allowlist; reported per domain
     *   in failures. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: A crawl job changed concurrently while starting; reported per domain in
     *   failures, retry. Recovery: `operations.discovery.get`.
     * - `LEAD_CRAWL_FAILED`: A domain crawl failed while fetching pages; reported per domain in
     *   failures. Recovery: `operations.discovery.get`.
     *
     * @example Run a playbook
     * ```ts
     * await moreflow.researchLeadsPlaybooksRun({
     *   playbookId: "3b9d2f61-7a4c-4e1b-9f08-5c2d6e7a1b94",
     *   maxCrawlDomains: 10
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsPlaybooksRun(input: ResearchContractMap["research.leads.playbooks.run"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.run"]['output']>;
    /**
     * Update research leads playbook.
     *
     * Replaces each given field (a config block or the schedule is replaced as a whole, not merged;
     * schedule.enabled false pauses the Lead Radar); pass null to clear description,
     * personalizationConfig or defaultCadenceId. Requires account membership. Earlier runs keep their
     * discoveries unchanged.
     *
     * Operation `research.leads.playbooks.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_PLAYBOOK_NOT_FOUND`: The playbook was not found in the account. Recovery:
     *   `research.leads.playbooks.list`.
     * - `LEAD_PLAYBOOK_NAME_TAKEN`: Another playbook of the account already has the name. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_PLAYBOOK_CADENCE_NOT_FOUND`: defaultCadenceId is not a sales cadence of the account; pick
     *   one in the moreflow web app or pass null. Recovery: `operations.discovery.get`.
     *
     * @example Rename a playbook
     * ```ts
     * await moreflow.researchLeadsPlaybooksUpdate({
     *   playbookId: "3b9d2f61-7a4c-4e1b-9f08-5c2d6e7a1b94",
     *   name: "DACH coaches Q1"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsPlaybooksUpdate(input: ResearchContractMap["research.leads.playbooks.update"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbooks.update"]['output']>;
    /**
     * List research leads playbook templates.
     *
     * Read-only; requires account membership. Returns the built-in vertical starter templates (for
     * example DACH coaches on fragmented tool stacks, paid-ads B2B agencies, local service businesses
     * via Google Places, course creators), each with a complete discoveryConfig, crawlConfig,
     * scoringCriteria, personalizationConfig and importConfig. Templates belong to no account; clone
     * one with research.leads.playbooks.create (templateKey) and adjust the copy.
     *
     * Operation `research.leads.playbookTemplates.list` (query, beta, contract v3).
     * Cursor-paginated: `iterate("research.leads.playbookTemplates.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.playbookTemplates.list`.
     *
     * @example List starter templates
     * ```ts
     * await moreflow.researchLeadsPlaybookTemplatesList({
     *   limit: 50
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsPlaybookTemplatesList(input?: ResearchContractMap["research.leads.playbookTemplates.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.playbookTemplates.list"]['output']>;
    /**
     * List research leads review queue.
     *
     * Read-only; requires account membership. Returns the review-ready runs of scheduled playbooks
     * (research.leads.playbooks.* schedule), newest slot first and paged with limit and cursor, each
     * with its discoveryId, the minimumReviewScore it used and how many unimported candidates reached
     * it. Scheduled runs never import or enroll. Next: research.leads.candidates.list with
     * discoveryId, minimumScore = minimumReviewScore and importStatus unimported to review the
     * candidates, then research.leads.candidateImports.create per job with the playbook importConfig,
     * then enroll the imported clients into its defaultCadenceId sales cadence and clear the run with
     * research.leads.reviewQueue.update.
     *
     * Operation `research.leads.reviewQueue.list` (query, beta, contract v2).
     * Cursor-paginated: `iterate("research.leads.reviewQueue.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.reviewQueue.list`.
     *
     * @example List the review queue
     * ```ts
     * await moreflow.researchLeadsReviewQueueList({
     *   limit: 20
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsReviewQueueList(input?: ResearchContractMap["research.leads.reviewQueue.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.reviewQueue.list"]['output']>;
    /**
     * Update research leads review queue.
     *
     * Requires account membership. Transitions a review-ready Lead Radar run to reviewed (keeping its
     * discovery, jobs and candidates intact) so research.leads.reviewQueue.list no longer returns it.
     * Idempotent when called again on an already reviewed run.
     *
     * Operation `research.leads.reviewQueue.update` (mutation, beta, contract v1).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_RADAR_RUN_NOT_FOUND`: The review-ready Lead Radar run was not found in the account.
     *   Recovery: `research.leads.reviewQueue.list`.
     *
     * @example Mark a run reviewed
     * ```ts
     * await moreflow.researchLeadsReviewQueueUpdate({
     *   runId: "6a0c2e4f-1b3d-4f5a-8c7e-9d0b1a2c3e4f"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsReviewQueueUpdate(input: ResearchContractMap["research.leads.reviewQueue.update"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.reviewQueue.update"]['output']>;
    /**
     * Create research leads score.
     *
     * Gives every candidate of the job an ICP score from 0 to 100: the share of the given criteria it
     * meets (industry and country match exactly, ignoring case; employee count within the range; a
     * work email when required; anyTechnologies needs at least one, requiredTechnologies all, and
     * excludedTechnologies none of the given technology slugs, compared case-insensitively against the
     * detected website technologies; requireLegalNotice needs a parsed legal notice).
     * excludeAntiSpamClause is a hard compliance rule: a candidate whose legal notice objects to
     * unsolicited advertising scores 0 regardless of other criteria, and any other candidate counts it
     * as met. Stores the scores on the job; nothing else is inferred. Requires account membership;
     * fails with LEAD_CRAWL_NOT_FOUND. Use the score as minimumScore in
     * research.leads.candidateImports.create.
     *
     * Operation `research.leads.scores.create` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     * - `LEAD_CRAWL_CONFLICT`: The lead job changed while scoring ran. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Score against a coaching ICP
     * ```ts
     * await moreflow.researchLeadsScoresCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   criteria: {
     *     industries: [
     *       "Unternehmensberatung",
     *       "Coaching"
     *     ],
     *     countries: [
     *       "Deutschland",
     *       "Österreich"
     *     ],
     *     minimumEmployeeCount: 5,
     *     maximumEmployeeCount: 200,
     *     requireWorkEmail: true
     *   }
     * });
     * ```
     *
     * @example Score by tech stack and legal-notice compliance
     * ```ts
     * await moreflow.researchLeadsScoresCreate({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53",
     *   criteria: {
     *     anyTechnologies: [
     *       "calendly",
     *       "hubspot"
     *     ],
     *     requiredTechnologies: [
     *       "wordpress"
     *     ],
     *     excludedTechnologies: [
     *       "salesforce"
     *     ],
     *     requireLegalNotice: true,
     *     excludeAntiSpamClause: true
     *   }
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsScoresCreate(input: ResearchContractMap["research.leads.scores.create"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.scores.create"]['output']>;
    /**
     * Get research leads status.
     *
     * Read-only; requires account membership. Returns the job status (queued, running, succeeded,
     * failed or cancelled), its root URL, and how many pages were crawled, candidates extracted and
     * URLs skipped. Fails with LEAD_CRAWL_NOT_FOUND for a job outside the account; start one with
     * research.leads.crawls.create.
     *
     * Operation `research.leads.status.get` (query, beta, contract v2).
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `LEAD_CRAWL_NOT_FOUND`: The lead-sourcing job was not found. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Check a crawl job
     * ```ts
     * await moreflow.researchLeadsStatusGet({
     *   jobId: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsStatusGet(input: ResearchContractMap["research.leads.status.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.status.get"]['output']>;
    /**
     * Delete research leads suppression.
     *
     * Deletes an active lead suppression entry by id so future lead candidate imports no longer skip
     * that email or domain. Fails with LEAD_SUPPRESSION_NOT_FOUND when no active suppression exists
     * for that id.
     *
     * Operation `research.leads.suppressions.delete` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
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
     * @example Delete a lead suppression
     * ```ts
     * await moreflow.researchLeadsSuppressionsDelete({
     *   id: "5c7e9a1b-3d2f-4e8a-b6c4-9f0d2a7e1b53"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsSuppressionsDelete(input: ResearchContractMap["research.leads.suppressions.delete"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.suppressions.delete"]['output']>;
    /**
     * List research leads suppressions.
     *
     * Returns active email and business domain suppressions that are skipped during
     * research.leads.candidateImports.create. Supports optional filtering by type and cursor
     * pagination.
     *
     * Operation `research.leads.suppressions.list` (query, beta, contract v2).
     * Cursor-paginated: `iterate("research.leads.suppressions.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.leads.suppressions.list`.
     *
     * @example List active lead suppressions
     * ```ts
     * await moreflow.researchLeadsSuppressionsList({
     *   limit: 50
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsSuppressionsList(input?: ResearchContractMap["research.leads.suppressions.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.suppressions.list"]['output']>;
    /**
     * Update research leads suppression.
     *
     * Records exactly one of email or domain (normalized) with a reason, so
     * research.leads.candidateImports.create skips any candidate with that work email or website
     * domain. Suppressing the same value again updates the reason. Requires account membership; fails
     * with LEAD_SUPPRESSION_INVALID for a value that does not normalize.
     *
     * Operation `research.leads.suppressions.update` (mutation, beta, contract v2).
     * Idempotent: the client sends a generated `Idempotency-Key` unless `options.idempotencyKey` is
     * set, and its retries reuse that key.
     * Set `confirm: true` only after explicit user confirmation when a prior call returned
     * `CONFIRMATION_REQUIRED`.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `CONFIRMATION_REQUIRED`: The caller must explicitly confirm the requested side effect: an OAuth
     *   agent connection gets details.approvalId, details.reviewUrl and details.approvalToken and
     *   retries after a person approves; other callers retry with confirm: true after the user confirms.
     *   Recovery: `operations.discovery.get`.
     * - `IDEMPOTENCY_KEY_REQUIRED`: The call has no Idempotency-Key header; resend the same request with
     *   a unique non-empty Idempotency-Key header (the header is the only idempotency input).
     * - `LEAD_SUPPRESSION_INVALID`: The suppression email or domain value is invalid. Recovery:
     *   `operations.discovery.get`.
     *
     * @example Suppress a contact who objected
     * ```ts
     * await moreflow.researchLeadsSuppressionsUpdate({
     *   email: "thomas.weber@beratung-weber.de",
     *   reason: "Widerspruch gegen Kontaktaufnahme per E-Mail"
     * });
     * ```
     *
     * @example Suppress an existing customer domain
     * ```ts
     * await moreflow.researchLeadsSuppressionsUpdate({
     *   domain: "coaching-akademie-berlin.de",
     *   reason: "Bestehender Kunde"
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchLeadsSuppressionsUpdate(input: ResearchContractMap["research.leads.suppressions.update"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.leads.suppressions.update"]['output']>;
    /**
     * Get research web page.
     *
     * Fetches one public HTTPS URL and returns its final URL after redirects, title, readable text up
     * to maximumCharacters (default 20000, max 40000), content type, and whether the text was
     * truncated. Requires account membership. Fails with WEB_FETCH_URL_REJECTED for non-public or
     * non-HTTPS URLs, WEB_FETCH_UNSUPPORTED_CONTENT_TYPE, or WEB_FETCH_FAILED; find URLs first with
     * research.web.searchResults.list.
     *
     * Operation `research.web.pages.get` (query, beta, contract v2).
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `WEB_FETCH_URL_REJECTED`: The URL was rejected by the web-fetch safety policy. Recovery:
     *   `operations.discovery.get`.
     * - `WEB_FETCH_UNSUPPORTED_CONTENT_TYPE`: The URL responded with an unsupported content type.
     *   Recovery: `operations.discovery.get`.
     * - `WEB_FETCH_FAILED`: The web page could not be fetched. Recovery: `operations.discovery.get`.
     *
     * @example Read a competitor page
     * ```ts
     * await moreflow.researchWebPagesGet({
     *   url: "https://www.coaching-akademie-berlin.de/angebote"
     * });
     * ```
     *
     * @example Read only the start of a long article
     * ```ts
     * await moreflow.researchWebPagesGet({
     *   url: "https://www.mueller-consulting.de/blog/kundengewinnung",
     *   maximumCharacters: 5000
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchWebPagesGet(input: ResearchContractMap["research.web.pages.get"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.web.pages.get"]['output']>;
    /**
     * List research web search results.
     *
     * Returns up to maxResults (1 to 10, default 5) results with title, URL, snippet, and publish date
     * and score when known, in one page; includeAnswer adds a synthesized answer and searchDepth
     * advanced searches deeper at a higher cost. Requires account membership; wallet accounts are
     * charged per search (a wallet refusal comes back as its own error). Read a result in full with
     * research.web.pages.get. Fails with WEB_SEARCH_PROVIDER_NOT_CONFIGURED or
     * WEB_SEARCH_PROVIDER_ERROR.
     *
     * Operation `research.web.searchResults.list` (query, beta, contract v2).
     * Cursor-paginated: `iterate("research.web.searchResults.list", input)` walks every page.
     *
     * Operation-specific errors (the standard ones are in `publicApiOperationMetadata`):
     * - `WEB_SEARCH_PROVIDER_NOT_CONFIGURED`: Web search provider is not configured. Recovery:
     *   `operations.discovery.get`.
     * - `WEB_SEARCH_PROVIDER_ERROR`: The web search provider could not complete the search. Recovery:
     *   `operations.discovery.get`.
     * - `INVALID_CURSOR`: The cursor is malformed, expired, or was issued for a different query.
     *   Recovery: `research.web.searchResults.list`.
     *
     * @example Research a market
     * ```ts
     * await moreflow.researchWebSearchResultsList({
     *   query: "Business Coaching Markt Deutschland 2026 Trends",
     *   maxResults: 5
     * });
     * ```
     *
     * @example Country search with an answer
     * ```ts
     * await moreflow.researchWebSearchResultsList({
     *   query: "Förderprogramme für Coaching Selbstständige",
     *   country: "germany",
     *   includeAnswer: true
     * });
     * ```
     *
     * @throws {MoreflowApiError} with a typed `code`, `category` and navigational `recovery`.
     */
    researchWebSearchResultsList(input: ResearchContractMap["research.web.searchResults.list"]['input'], options?: RequestOptions): Promise<ResearchContractMap["research.web.searchResults.list"]['output']>;
}
export declare const researchMethodEntries: ReadonlyArray<readonly [method: string, operationId: ResearchOperationId]>;
export declare function createResearchModuleClient(invoker: OperationInvoker): ResearchModuleClient;
